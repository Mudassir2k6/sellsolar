'use client';

/**
 * Builds and downloads the solar sizing Cost Estimate / Quotation as a standard A4 PDF file.
 * jsPDF is loaded on demand so it never weighs on the first page load.
 *
 * Pure ASCII strings render via built-in Helvetica for tiny PDFs; non-ASCII text
 * (e.g. Urdu customer names or addresses) renders crisp via an offscreen canvas image.
 */

function isAsciiOnly(v) {
  return /^[\x20-\x7E\r\n\t]*$/.test(String(v ?? ''));
}

function cleanDisplayText(v) {
  return String(v ?? '').replace(/\s+/g, ' ').trim();
}

function safeAsciiText(v) {
  return String(v ?? '').replace(/[^\x20-\x7E]/g, ' ').replace(/\s+/g, ' ').trim();
}

function fmtRs(n) {
  const num = Math.round(Number(n) || 0);
  return num.toLocaleString('en-US');
}

function renderUnicodeLineToImage(text, { fontSizePt = 9, bold = false, color = '#111827', maxWidthPt = 420 } = {}) {
  if (typeof document === 'undefined' || !text) return null;
  try {
    const scale = 3; // ~216 DPI crisp vector-like text
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const pxSize = Math.round(fontSizePt * 1.333 * scale);
    const weight = bold ? '700' : '400';
    const fontFamily = '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Segoe UI", Tahoma, Arial, sans-serif';
    ctx.font = `${weight} ${pxSize}px ${fontFamily}`;

    const measured = Math.ceil(ctx.measureText(text).width) + 12 * scale;
    const maxW = Math.round(maxWidthPt * scale);
    const widthPx = Math.min(Math.max(40, measured), maxW);
    const heightPx = Math.round(pxSize * 1.85);

    canvas.width = widthPx;
    canvas.height = heightPx;

    ctx.font = `${weight} ${pxSize}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.textBaseline = 'middle';
    const hasRtl = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text);
    if (hasRtl) {
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.fillText(text, widthPx - 4 * scale, heightPx / 2);
    } else {
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.fillText(text, 2 * scale, heightPx / 2);
    }

    return {
      dataUrl: canvas.toDataURL('image/png'),
      wPt: widthPx / scale,
      hPt: heightPx / scale,
      isRtl: hasRtl,
    };
  } catch {
    return null;
  }
}

function drawTextAuto(doc, rawText, x, y, opts = {}) {
  const str = cleanDisplayText(rawText);
  if (!str) return;
  if (isAsciiOnly(str)) {
    doc.text(str, x, y, opts);
    return;
  }
  const img = renderUnicodeLineToImage(str, {
    fontSizePt: opts.fontSizePt || 8.5,
    bold: Boolean(opts.bold),
    color: opts.color || '#111827',
    maxWidthPt: opts.maxWidthPt || 380,
  });
  if (img && img.dataUrl) {
    const drawX = opts.align === 'right' ? x - img.wPt : x;
    doc.addImage(img.dataUrl, 'PNG', drawX, y - img.hPt * 0.68, img.wPt, img.hPt);
  } else {
    doc.text(safeAsciiText(str), x, y, opts);
  }
}

export async function downloadQuotationPdf(quote) {
  const mod = await import('jspdf');
  const JsPDFCtor =
    mod?.jsPDF ||
    mod?.default?.jsPDF ||
    (typeof mod?.default === 'function' ? mod.default : null);
  if (typeof JsPDFCtor !== 'function') {
    throw new Error('jsPDF constructor unavailable');
  }
  const doc = new JsPDFCtor({ unit: 'pt', format: 'a4' });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 36;
  const innerW = pageW - margin * 2;
  const parsedIssueDate = quote?.createdAt || quote?.issueDate ? new Date(quote.createdAt || quote.issueDate) : null;
  const now = parsedIssueDate && !Number.isNaN(parsedIssueDate.getTime()) ? parsedIssueDate : new Date();
  const validUntil = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const fmtDate = (d) =>
    `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  const dateLabel = fmtDate(now);
  const validUntilLabel = fmtDate(validUntil);
  const ref =
    quote.quotationRef ||
    `SS-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours() * 60 + now.getMinutes()).padStart(4, '0')}`;

  // ---- Top Header (Company Info + Logo / Estimate Meta) ----
  let y = 32;
  const leftW = innerW * 0.54;
  const rightX = margin + leftW + 12;
  const rightW = innerW - leftW - 12;

  // Company block (left)
  doc.setDrawColor(209, 213, 219);
  doc.setLineWidth(0.7);
  doc.rect(margin, y, leftW, 92);

  const companyRows = [
    ['Company Name:', 'SellSolar.pk'],
    ['Office Location:', 'Islamabad, Pakistan'],
    ['Helpline / WA:', '0308-3888043'],
    ['Email ID:', 'info@sellsolar.pk'],
    ['Website:', 'https://sellsolar.pk'],
  ];
  let cy = y + 16;
  companyRows.forEach(([k, v]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(55, 65, 81);
    doc.text(k, margin + 8, cy);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(17, 24, 39);
    doc.text(v, margin + 84, cy);
    cy += 16.5;
  });

  // Logo + Estimate Meta block (right)
  doc.rect(rightX, y, rightW, 92);
  doc.setFillColor(245, 158, 11);
  doc.roundedRect(rightX + 8, y + 7, 26, 26, 5, 5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('SS', rightX + 21, y + 24, { align: 'center' });

  doc.setTextColor(17, 24, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.5);
  doc.text('SellSolar.pk', rightX + 41, y + 19);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(107, 114, 128);
  doc.text('Solar Marketplace & Live Rates', rightX + 41, y + 30);

  doc.setDrawColor(229, 231, 235);
  doc.line(rightX, y + 39, rightX + rightW, y + 39);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(55, 65, 81);
  doc.text('Estimate Ref:', rightX + 8, y + 53);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(17, 24, 39);
  doc.text(safeAsciiText(ref), rightX + rightW - 8, y + 53, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(55, 65, 81);
  doc.text('Issue Date:', rightX + 8, y + 68);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(17, 24, 39);
  doc.text(dateLabel, rightX + rightW - 8, y + 68, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(180, 83, 9);
  doc.text('Valid Until (7 Days):', rightX + 8, y + 83);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(180, 83, 9);
  doc.text(validUntilLabel, rightX + rightW - 8, y + 83, { align: 'right' });

  // ---- Estimate Title Banner ----
  y += 102;
  doc.setFillColor(124, 83, 102);
  doc.rect(margin, y, innerW, 24, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('COST ESTIMATE / PRELIMINARY QUOTATION', margin + 10, y + 16);
  if (quote.systemSummary) {
    doc.setFontSize(8.5);
    doc.text(safeAsciiText(quote.systemSummary), pageW - margin - 10, y + 16, { align: 'right' });
  }

  // ---- Customer Details Box (Supports Urdu / Unicode cleanly) ----
  y += 28;
  const custName = cleanDisplayText(quote.customerName);
  const custPhone = cleanDisplayText(quote.customerPhone);
  const custAddress = cleanDisplayText(quote.customerAddress);
  const custCity = cleanDisplayText(quote.location);

  if (custName || custPhone || custAddress || custCity) {
    const hasAddressLine = Boolean(custAddress);
    const boxH = hasAddressLine ? 38 : 24;
    doc.setDrawColor(229, 231, 235);
    doc.setFillColor(249, 250, 251);
    doc.rect(margin, y, innerW, boxH, 'FD');

    let rowY = y + 15;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(55, 65, 81);
    doc.text('Prepared For:', margin + 8, rowY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(17, 24, 39);
    drawTextAuto(doc, custName || 'Customer', margin + 70, rowY, {
      fontSizePt: 8.5,
      bold: true,
      color: '#111827',
      maxWidthPt: 185,
    });

    if (custPhone) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(55, 65, 81);
      doc.text('Phone:', margin + 265, rowY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(17, 24, 39);
      doc.text(safeAsciiText(custPhone), margin + 300, rowY);
    }

    if (custCity) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(55, 65, 81);
      doc.text('City:', margin + 392, rowY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(17, 24, 39);
      doc.text(safeAsciiText(custCity).slice(0, 22), margin + 416, rowY);
    }

    if (hasAddressLine) {
      rowY += 16;
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(55, 65, 81);
      doc.text('Site Address:', margin + 8, rowY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(17, 24, 39);
      drawTextAuto(doc, custAddress, margin + 70, rowY, {
        fontSizePt: 8.5,
        bold: false,
        color: '#111827',
        maxWidthPt: innerW - 80,
      });
    }

    y += boxH + 6;
  }

  // ---- Sizing, Tariff, Savings & Payback Highlights Strip ----
  const tariffStr = quote.tariff ? `Rs. ${fmtRs(quote.tariff)}/kWh` : '—';
  const monthlyUnitsStr = quote.monthlyGenUnits ? `~${fmtRs(quote.monthlyGenUnits)} units/mo` : '—';
  const monthlySavStr = quote.monthlySavings ? `Rs. ${fmtRs(quote.monthlySavings)}/mo` : '—';
  const paybackStr = quote.paybackYears ? `~${safeAsciiText(quote.paybackYears)} Years` : '—';

  doc.setDrawColor(253, 230, 138);
  doc.setFillColor(255, 251, 235);
  doc.rect(margin, y, innerW, 30, 'FD');

  const metaCols = [
    ['WAPDA / KE Tariff', tariffStr],
    ['Est. Generation', monthlyUnitsStr],
    ['Est. Monthly Savings', monthlySavStr],
    ['Est. Payback Period', paybackStr],
  ];
  const metaColW = innerW / metaCols.length;
  metaCols.forEach(([lbl, val], i) => {
    const mx = margin + i * metaColW;
    if (i > 0) {
      doc.setDrawColor(253, 230, 138);
      doc.line(mx, y + 4, mx, y + 26);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(146, 64, 14);
    doc.text(lbl.toUpperCase(), mx + 8, y + 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 24, 39);
    doc.text(val, mx + 8, y + 23);
  });
  y += 38;

  // ---- Itemized Table (ITEM NO | PRODUCT | DESCRIPTION | QTY | UNIT PRICE | TOTAL) ----
  const lineItems = Array.isArray(quote.lineItems) ? quote.lineItems : [];
  if (lineItems.length > 0) {
    const cols = [
      { label: 'ITEM NO', w: 40, align: 'center' },
      { label: 'PRODUCT', w: 88, align: 'left' },
      { label: 'DESCRIPTION', w: innerW - 40 - 88 - 50 - 68 - 74, align: 'left' },
      { label: 'QTY', w: 50, align: 'center' },
      { label: 'UNIT PRICE', w: 68, align: 'right' },
      { label: 'TOTAL', w: 74, align: 'right' },
    ];

    const drawTableHeader = (topY) => {
      doc.setFillColor(124, 83, 102);
      doc.rect(margin, topY, innerW, 21, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      let cx = margin;
      cols.forEach((col) => {
        const tx =
          col.align === 'center'
            ? cx + col.w / 2
            : col.align === 'right'
              ? cx + col.w - 6
              : cx + 6;
        doc.text(col.label, tx, topY + 13.5, { align: col.align });
        cx += col.w;
      });
      return topY + 21;
    };

    y = drawTableHeader(y);

    lineItems.forEach((item, idx) => {
      const descLines = doc.splitTextToSize(safeAsciiText(item.description), cols[2].w - 10);
      const rowH = Math.max(21, descLines.length * 10.5 + 9);
      if (y + rowH > pageH - 155) {
        doc.addPage();
        y = drawTableHeader(40);
      }

      if (idx % 2 === 0) {
        doc.setFillColor(249, 250, 251);
        doc.rect(margin, y, innerW, rowH, 'F');
      }

      doc.setDrawColor(209, 213, 219);
      doc.rect(margin, y, innerW, rowH);
      let cx = margin;
      cols.forEach((col, cIdx) => {
        if (cIdx > 0) doc.line(cx, y, cx, y + rowH);
        cx += col.w;
      });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(17, 24, 39);

      const textY = y + 13.5;
      doc.text(String(idx + 1), margin + cols[0].w / 2, textY, { align: 'center' });
      doc.setFont('helvetica', 'bold');
      const prodLines = doc.splitTextToSize(safeAsciiText(item.product), cols[1].w - 10);
      doc.text(prodLines[0] || '', margin + cols[0].w + 6, textY);
      doc.setFont('helvetica', 'normal');
      doc.text(descLines, margin + cols[0].w + cols[1].w + 6, textY);
      const qtyX = margin + cols[0].w + cols[1].w + cols[2].w + cols[3].w / 2;
      doc.text(safeAsciiText(item.qty), qtyX, textY, { align: 'center' });
      const unitStr = item.displayPrice ? safeAsciiText(item.displayPrice) : fmtRs(item.unitPrice);
      const totStr = item.displayPrice ? safeAsciiText(item.displayPrice) : fmtRs(item.total);
      const unitX = margin + cols[0].w + cols[1].w + cols[2].w + cols[3].w + cols[4].w - 6;
      doc.text(unitStr, unitX, textY, { align: 'right' });
      doc.setFont('helvetica', 'bold');
      const totX = margin + innerW - 6;
      doc.text(totStr, totX, textY, { align: 'right' });

      y += rowH;
    });
  } else if (Array.isArray(quote.rows)) {
    const labelW = 190;
    quote.rows.forEach(([label, value], i) => {
      const valueLines = doc.splitTextToSize(safeAsciiText(value), innerW - labelW - 16);
      const rowH = Math.max(24, valueLines.length * 13 + 10);
      if (y + rowH > pageH - 135) {
        doc.addPage();
        y = 50;
      }
      if (i % 2 === 0) {
        doc.setFillColor(249, 250, 251);
        doc.rect(margin, y - 14, innerW, rowH, 'F');
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(55, 65, 81);
      doc.text(safeAsciiText(label), margin + 8, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(17, 24, 39);
      doc.text(valueLines, margin + labelW, y);
      y += rowH;
    });
  }

  // ---- Bottom Summary: Terms, Validity & Disclaimer (left) + Estimate Totals (right) ----
  if (y + 130 > pageH - 42) {
    doc.addPage();
    y = 44;
  }
  y += 10;

  const itemsSum = lineItems.reduce((sum, it) => sum + (Number(it?.total) || 0), 0);
  const subtotal = Number(quote.subtotal) || itemsSum || 0;
  const discount = Number(quote.discount) || 0;
  const finalPrice = Math.max(0, subtotal - discount);

  const totBoxW = 196;
  const totBoxX = pageW - margin - totBoxW;
  const termsW = totBoxX - margin - 14;

  // Left: Estimate Terms, Warranty & Disclaimer
  const termsRaw = [
    `• Validity: Estimate valid for 7 days (until ${validUntilLabel}) subject to stock & USD/PKR rate.`,
    '• Warranty: Tier-1 PV panels (12-yr product / 25-yr linear); Inverter/Battery per brand policy.',
    '• Payment Terms: Standard turnkey schedule (equipment advance, delivery, & commissioning balance).',
    '• Disclaimer: This is a preliminary cost estimate only and does not constitute a firm offer. The final cable and structure scope will be confirmed after a physical site survey.',
  ];
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  const wrappedTermsLines = termsRaw.flatMap((line) => doc.splitTextToSize(line, termsW - 16));
  const termsBoxH = Math.max(84, 24 + wrappedTermsLines.length * 10.5 + 8);

  doc.setDrawColor(229, 231, 235);
  doc.setFillColor(249, 250, 251);
  doc.rect(margin, y, termsW, termsBoxH, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(55, 65, 81);
  doc.text('ESTIMATE TERMS, WARRANTY & DISCLAIMER', margin + 8, y + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(75, 85, 99);
  let ty = y + 25;
  wrappedTermsLines.forEach((line) => {
    doc.text(line, margin + 8, ty);
    ty += 10.5;
  });

  // Right: Totals box
  const hasDiscount = discount > 0;
  const totBoxH = hasDiscount ? 62 : 44;
  doc.setDrawColor(209, 213, 219);
  doc.rect(totBoxX, y, totBoxW, totBoxH);
  doc.line(totBoxX, y + 20, totBoxX + totBoxW, y + 20);
  if (hasDiscount) {
    doc.line(totBoxX, y + 40, totBoxX + totBoxW, y + 40);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(55, 65, 81);
  doc.text('SUBTOTAL', totBoxX + 8, y + 13);
  doc.text(`Rs. ${fmtRs(subtotal)}`, totBoxX + totBoxW - 8, y + 13, { align: 'right' });

  let finalRowY = y + 20;
  if (hasDiscount) {
    doc.setFont('helvetica', 'normal');
    doc.text('Discount', totBoxX + 8, y + 33);
    doc.text(`-Rs. ${fmtRs(discount)}`, totBoxX + totBoxW - 8, y + 33, { align: 'right' });
    finalRowY = y + 40;
  }

  const finalRowH = hasDiscount ? 22 : 24;
  doc.setFillColor(243, 244, 246);
  doc.rect(totBoxX, finalRowY, totBoxW, finalRowH, 'F');
  doc.rect(totBoxX, finalRowY, totBoxW, finalRowH);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(17, 24, 39);
  doc.text('ESTIMATED TOTAL', totBoxX + 8, finalRowY + 15);
  doc.text(`Rs. ${fmtRs(finalPrice)}`, totBoxX + totBoxW - 8, finalRowY + 15, { align: 'right' });

  // ---- Footer ----
  doc.setDrawColor(229, 231, 235);
  doc.line(margin, pageH - 42, pageW - margin, pageH - 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(107, 114, 128);
  doc.text(
    'Generated on SellSolar.pk Load Calculator — Preliminary Cost Estimate based on live Pakistan market rates',
    margin,
    pageH - 27
  );
  doc.setTextColor(217, 119, 6);
  doc.textWithLink('https://sellsolar.pk/calculator', margin, pageH - 15, { url: 'https://sellsolar.pk/calculator' });

  const filename = `SellSolar-Cost-Estimate-${ref}.pdf`;
  try {
    doc.save(filename);
  } catch {
    const blob = doc.output('blob');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  return ref;
}
