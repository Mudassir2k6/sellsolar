'use client';

/**
 * Builds and downloads the solar sizing quotation as a standard A4 PDF file.
 * jsPDF is loaded on demand so it never weighs on the first page load.
 *
 * Only standard PDF fonts are used (no emoji), so the file renders identically everywhere.
 */

function safeText(v) {
  return String(v ?? '').replace(/[^\x20-\x7E]/g, ' ').replace(/\s+/g, ' ').trim();
}

function fmtRs(n) {
  const num = Math.round(Number(n) || 0);
  return num.toLocaleString('en-US');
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
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const dateLabel = `${dd}/${mm}/${yyyy}`;
  const ref =
    quote.quotationRef ||
    `SS-${yyyy}${mm}${dd}-${String(now.getHours() * 60 + now.getMinutes()).padStart(4, '0')}`;

  // ---- Top Header (Word-style Company Info + Logo / Quotation Meta) ----
  let y = 34;
  const leftW = innerW * 0.56;
  const rightX = margin + leftW + 12;
  const rightW = innerW - leftW - 12;

  // Company block (left)
  doc.setDrawColor(209, 213, 219);
  doc.setLineWidth(0.7);
  doc.rect(margin, y, leftW, 86);

  const companyRows = [
    ['Company Name:', 'SellSolar.pk'],
    ['Address:', quote.location ? `${safeText(quote.location)}, Pakistan` : 'Islamabad, Pakistan'],
    ['Phone No.:', '0308-3888043'],
    ['Email ID:', 'info@sellsolar.pk'],
    ['Website:', 'https://sellsolar.pk'],
  ];
  let cy = y + 15;
  companyRows.forEach(([k, v]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(55, 65, 81);
    doc.text(k, margin + 8, cy);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(17, 24, 39);
    doc.text(v, margin + 82, cy);
    cy += 16;
  });

  // Logo + Quotation Meta block (right)
  doc.rect(rightX, y, rightW, 86);
  doc.setFillColor(245, 158, 11);
  doc.roundedRect(rightX + 8, y + 8, 28, 28, 5, 5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('SS', rightX + 22, y + 26, { align: 'center' });

  doc.setTextColor(17, 24, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('SellSolar.pk', rightX + 44, y + 21);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(107, 114, 128);
  doc.text('Solar Marketplace & Live Rates', rightX + 44, y + 32);

  doc.setDrawColor(229, 231, 235);
  doc.line(rightX, y + 42, rightX + rightW, y + 42);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(55, 65, 81);
  doc.text('Quotation No.:', rightX + 8, y + 57);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(17, 24, 39);
  doc.text(ref, rightX + rightW - 8, y + 57, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(55, 65, 81);
  doc.text('Quotation Date:', rightX + 8, y + 73);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(17, 24, 39);
  doc.text(dateLabel, rightX + rightW - 8, y + 73, { align: 'right' });

  // ---- Quotation Title Banner + Customer Info ----
  y += 96;
  doc.setFillColor(124, 83, 102); // classic plum/slate header matching template
  doc.rect(margin, y, innerW, 22, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('QUOTATION', margin + 10, y + 15);
  if (quote.systemSummary) {
    doc.setFontSize(8.5);
    doc.text(safeText(quote.systemSummary), pageW - margin - 10, y + 15, { align: 'right' });
  }

  y += 28;
  if (quote.customerName || quote.customerPhone || quote.location) {
    doc.setDrawColor(229, 231, 235);
    doc.setFillColor(249, 250, 251);
    doc.rect(margin, y, innerW, 24, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(55, 65, 81);
    const custParts = [];
    if (quote.customerName) custParts.push(`Customer: ${safeText(quote.customerName)}`);
    if (quote.customerPhone) custParts.push(`Phone: ${safeText(quote.customerPhone)}`);
    if (quote.location) custParts.push(`City: ${safeText(quote.location)}`);
    doc.text(custParts.join('   |   '), margin + 8, y + 15);
    y += 32;
  } else {
    y += 4;
  }

  // ---- Itemized Table (ITEM NO | PRODUCT | DESCRIPTION | QTY | UNIT PRICE | TOTAL) ----
  const lineItems = Array.isArray(quote.lineItems) ? quote.lineItems : [];
  if (lineItems.length > 0) {
    const cols = [
      { label: 'ITEM NO', w: 42, align: 'center' },
      { label: 'PRODUCT', w: 92, align: 'left' },
      { label: 'DESCRIPTION', w: innerW - 42 - 92 - 48 - 68 - 72, align: 'left' },
      { label: 'QTY', w: 48, align: 'center' },
      { label: 'UNIT PRICE', w: 68, align: 'right' },
      { label: 'TOTAL', w: 72, align: 'right' },
    ];

    const drawTableHeader = (topY) => {
      doc.setFillColor(124, 83, 102);
      doc.rect(margin, topY, innerW, 22, 'F');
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
        doc.text(col.label, tx, topY + 14, { align: col.align });
        cx += col.w;
      });
      return topY + 22;
    };

    y = drawTableHeader(y);

    lineItems.forEach((item, idx) => {
      const descLines = doc.splitTextToSize(safeText(item.description), cols[2].w - 10);
      const rowH = Math.max(22, descLines.length * 11 + 10);
      if (y + rowH > pageH - 140) {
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

      const textY = y + 14;
      // Col 0: Item No
      doc.text(String(idx + 1), margin + cols[0].w / 2, textY, { align: 'center' });
      // Col 1: Product
      doc.setFont('helvetica', 'bold');
      const prodLines = doc.splitTextToSize(safeText(item.product), cols[1].w - 10);
      doc.text(prodLines[0] || '', margin + cols[0].w + 6, textY);
      // Col 2: Description
      doc.setFont('helvetica', 'normal');
      doc.text(descLines, margin + cols[0].w + cols[1].w + 6, textY);
      // Col 3: Qty
      const qtyX = margin + cols[0].w + cols[1].w + cols[2].w + cols[3].w / 2;
      doc.text(safeText(item.qty), qtyX, textY, { align: 'center' });
      // Col 4: Unit Price
      const unitX = margin + cols[0].w + cols[1].w + cols[2].w + cols[3].w + cols[4].w - 6;
      doc.text(fmtRs(item.unitPrice), unitX, textY, { align: 'right' });
      // Col 5: Total
      doc.setFont('helvetica', 'bold');
      const totX = margin + innerW - 6;
      doc.text(fmtRs(item.total), totX, textY, { align: 'right' });

      y += rowH;
    });
  } else if (Array.isArray(quote.rows)) {
    const labelW = 190;
    quote.rows.forEach(([label, value], i) => {
      const valueLines = doc.splitTextToSize(safeText(value), innerW - labelW - 16);
      const rowH = Math.max(24, valueLines.length * 13 + 10);
      if (y + rowH > pageH - 120) {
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
      doc.text(safeText(label), margin + 8, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(17, 24, 39);
      doc.text(valueLines, margin + labelW, y);
      y += rowH;
    });
  }

  // ---- Bottom Summary: Serial Numbers (left) + Subtotal/Discount/Final Price (right) ----
  if (y + 115 > pageH - 40) {
    doc.addPage();
    y = 44;
  }
  y += 10;

  const subtotal = Number(quote.subtotal) || 0;
  const discount = Number(quote.discount) || 0;
  const finalPrice = Math.max(0, subtotal - discount);

  // Left: SN# fields + Declaration
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(55, 65, 81);
  doc.text('Panel SN#: ____________________________', margin, y + 12);
  doc.text('Battery SN#: ___________________________', margin, y + 26);
  doc.text('Inverter SN#: __________________________', margin, y + 40);

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.5);
  doc.setTextColor(75, 85, 99);
  doc.text('I declare that the above information is true and correct to the best of my knowledge.', margin, y + 60);
  doc.setFont('helvetica', 'normal');
  doc.text('Signature: ______________________     Date: ____________', margin, y + 78);

  // Right: Totals box
  const totBoxW = 190;
  const totBoxX = pageW - margin - totBoxW;
  doc.setDrawColor(209, 213, 219);
  doc.rect(totBoxX, y, totBoxW, 60);
  doc.line(totBoxX, y + 20, totBoxX + totBoxW, y + 20);
  doc.line(totBoxX, y + 40, totBoxX + totBoxW, y + 40);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(55, 65, 81);
  doc.text('SUBTOTAL', totBoxX + 8, y + 13);
  doc.text(fmtRs(subtotal), totBoxX + totBoxW - 8, y + 13, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.text('Discount', totBoxX + 8, y + 33);
  doc.text(fmtRs(discount), totBoxX + totBoxW - 8, y + 33, { align: 'right' });

  doc.setFillColor(243, 244, 246);
  doc.rect(totBoxX, y + 40, totBoxW, 20, 'F');
  doc.rect(totBoxX, y + 40, totBoxW, 20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(17, 24, 39);
  doc.text('FINAL PRICE (Rs.)', totBoxX + 8, y + 53);
  doc.text(`Rs. ${fmtRs(finalPrice)}`, totBoxX + totBoxW - 8, y + 53, { align: 'right' });

  // ---- Footer ----
  doc.setDrawColor(229, 231, 235);
  doc.line(margin, pageH - 42, pageW - margin, pageH - 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(107, 114, 128);
  doc.text('Calculated on SellSolar.pk Load Calculator — Live Pakistan Solar Market Rates', margin, pageH - 27);
  doc.setTextColor(217, 119, 6);
  doc.textWithLink('https://sellsolar.pk/calculator', margin, pageH - 15, { url: 'https://sellsolar.pk/calculator' });

  const filename = `SellSolar-Quotation-${ref}.pdf`;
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
