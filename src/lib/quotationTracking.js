import { supabase, isSupabaseConfigured } from './supabase';
import { sanitizeText } from './security';
import { sendContactMessage, markMessageAsRead } from '../services/inboxService';

export const QUOTATION_DOWNLOADS_KEY = 'sellsolar_quotation_downloads';
export const QUOTATION_SEEN_MAP_KEY = 'sellsolar_quotation_seen_map';
export const QUOTATION_DELETED_MAP_KEY = 'sellsolar_quotation_deleted_map';
export const QUOTATION_DOWNLOAD_EVENT = 'sellsolar_quotation_downloads_updated';

function readLocalDownloads() {
  if (typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(QUOTATION_DOWNLOADS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalDownloads(items) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(QUOTATION_DOWNLOADS_KEY, JSON.stringify((items || []).slice(0, 200)));
  } catch {
    /* ignore quota errors */
  }
  window.dispatchEvent(new Event(QUOTATION_DOWNLOAD_EVENT));
}

export function getSeenQuotationsMap() {
  if (typeof window === 'undefined') return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(QUOTATION_SEEN_MAP_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveSeenQuotationsMap(map) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(QUOTATION_SEEN_MAP_KEY, JSON.stringify(map || {}));
  } catch {
    /* ignore quota errors */
  }
}

function getDeletedQuotationsMap() {
  if (typeof window === 'undefined') return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(QUOTATION_DELETED_MAP_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveDeletedQuotationsMap(map) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(QUOTATION_DELETED_MAP_KEY, JSON.stringify(map || {}));
  } catch {
    /* ignore quota errors */
  }
}

export function getQuotationKey(item) {
  if (!item) return '';
  return String(item.quotation_ref || item.id || '').trim();
}

export function isQuotationUnread(item, seenMap = getSeenQuotationsMap()) {
  if (!item) return false;
  if (item.is_read === true) return false;
  const key = getQuotationKey(item);
  const idKey = item.id ? String(item.id) : '';
  if (key && seenMap[key]) return false;
  if (idKey && seenMap[idKey]) return false;
  return true;
}

export function markQuotationAsSeen(item) {
  if (!item) return;
  const seenMap = getSeenQuotationsMap();
  const key = getQuotationKey(item);
  if (key) seenMap[key] = true;
  if (item.id) seenMap[String(item.id)] = true;
  if (item.enquiry_id) seenMap[String(item.enquiry_id)] = true;
  saveSeenQuotationsMap(seenMap);

  const local = readLocalDownloads().map((it) => {
    if ((key && getQuotationKey(it) === key) || (item.id && it.id === item.id)) {
      return { ...it, is_read: true };
    }
    return it;
  });
  writeLocalDownloads(local);

  if (item.enquiry_id) {
    markMessageAsRead(`sb-${item.enquiry_id}`);
  }

  if (isSupabaseConfigured() && supabase) {
    const uuidLike = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (item.id && uuidLike.test(String(item.id))) {
      supabase
        .from('quotation_downloads')
        .update({ is_read: true })
        .eq('id', item.id)
        .then(() => {}, () => {});
    }
    if (item.enquiry_id && uuidLike.test(String(item.enquiry_id))) {
      supabase
        .from('enquiries')
        .update({ is_read: true, status: 'read' })
        .eq('id', item.enquiry_id)
        .then(() => {}, () => {});
    }
  }
}

export function markAllQuotationsAsSeen(items = []) {
  const seenMap = getSeenQuotationsMap();
  (items || []).forEach((it) => {
    const k = getQuotationKey(it);
    if (k) seenMap[k] = true;
    if (it?.id) seenMap[String(it.id)] = true;
    if (it?.enquiry_id) {
      seenMap[String(it.enquiry_id)] = true;
      markMessageAsRead(`sb-${it.enquiry_id}`);
    }
  });
  saveSeenQuotationsMap(seenMap);

  const local = readLocalDownloads().map((it) => ({ ...it, is_read: true }));
  writeLocalDownloads(local);

  if (isSupabaseConfigured() && supabase) {
    supabase
      .from('quotation_downloads')
      .update({ is_read: true })
      .eq('is_read', false)
      .then(() => {}, () => {});
    supabase
      .from('enquiries')
      .update({ is_read: true, status: 'read' })
      .eq('category', 'Solar Quotation')
      .eq('is_read', false)
      .then(() => {}, () => {});
  }
}

export function deleteQuotationDownloadRecord(item) {
  if (!item) return [];
  const delMap = getDeletedQuotationsMap();
  const key = getQuotationKey(item);
  if (key) delMap[key] = true;
  if (item.id) delMap[String(item.id)] = true;
  if (item.enquiry_id) delMap[`enq-${item.enquiry_id}`] = true;
  saveDeletedQuotationsMap(delMap);

  const next = readLocalDownloads().filter(
    (it) => !(key && getQuotationKey(it) === key) && !(item.id && it.id === item.id)
  );
  writeLocalDownloads(next);

  if (isSupabaseConfigured() && supabase) {
    const uuidLike = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (item.id && uuidLike.test(String(item.id))) {
      supabase.from('quotation_downloads').delete().eq('id', item.id).then(() => {}, () => {});
    }
    if (item.enquiry_id && uuidLike.test(String(item.enquiry_id))) {
      supabase.from('enquiries').delete().eq('id', item.enquiry_id).then(() => {}, () => {});
    }
  }
  return next;
}

function parseQuotationFromEnquiryRow(row) {
  const msg = String(row?.message || '');
  const pick = (label) => {
    const m = msg.match(new RegExp(`^${label}:\\s*(.+)$`, 'im'));
    return m ? m[1].trim() : '';
  };

  const ref = pick('Ref') || `SS-${String(row.id || '').slice(0, 6).toUpperCase()}`;
  const rawName = pick('Customer');
  const customerName = (rawName && !/^website visitor$/i.test(rawName) ? rawName : '') || row.name || rawName || 'Customer';
  const rawPhone = pick('Phone');
  const customerPhone = (rawPhone && !/^not provided$/i.test(rawPhone) ? rawPhone : '') || row.contact_phone || '';
  const rawAddress = pick('Address');
  const customerAddress = rawAddress && !/^not provided$/i.test(rawAddress) ? rawAddress : '';
  const city = pick('City') || '';
  const sysKwRaw = pick('System');
  const kwMatch = sysKwRaw.match(/(\d+(?:\.\d+)?)\s*kW/i);
  const typeMatch = sysKwRaw.match(/\(([a-zA-Z_-]+)\)/);
  const panelSummary = pick('Panels') || '';
  const inverterTitle = pick('Inverter') || '';
  const batterySummary = pick('Battery') || '';
  const channel = pick('Channel') || 'PDF Download';
  const totalStr = pick('Total').replace(/[^0-9]/g, '');
  const bomSection = msg.match(/Itemized BOM:\s*([\s\S]*)$/i)?.[1] || '';
  const bomItems = bomSection
    ? bomSection
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const m = line.match(/^\d+\.\s*(.+?)\s*\(([^)]+)\):\s*(.+)$/);
          if (m) return { product: m[1].trim(), qty: m[2].trim(), displayPrice: m[3].trim() };
          return { product: line, qty: '1', displayPrice: '' };
        })
    : [];

  return {
    id: `enq-${row.id}`,
    enquiry_id: row.id,
    customer_name: customerName,
    customer_phone: customerPhone,
    customer_address: customerAddress,
    city,
    system_kw: kwMatch ? parseFloat(kwMatch[1]) : 0,
    system_type: typeMatch ? typeMatch[1].toLowerCase() : 'hybrid',
    panel_summary: panelSummary,
    inverter_title: inverterTitle,
    battery_summary: batterySummary,
    total_amount: Number(totalStr) || 0,
    quotation_ref: ref,
    channel,
    bom_items: bomItems,
    is_read: Boolean(row.is_read) || row.status === 'read' || row.status === 'replied',
    created_at: row.created_at || new Date().toISOString(),
    source: 'supabase_enquiry',
  };
}

export async function recordQuotationDownload(payload = {}) {
  const cleanName = sanitizeText(payload.customerName || 'Customer', 100) || 'Customer';
  const cleanPhone = sanitizeText(payload.customerPhone || '', 30);
  const cleanAddress = sanitizeText(payload.customerAddress || '', 250);
  const cleanCity = sanitizeText(payload.city || '', 60);
  const cleanPanel = sanitizeText(payload.panelSummary || '', 160);
  const cleanInverter = sanitizeText(payload.inverterTitle || '', 160);
  const cleanBattery = sanitizeText(payload.batterySummary || '', 160);
  const cleanChannel = sanitizeText(payload.channel || 'PDF Download', 40) || 'PDF Download';
  const cleanRef = sanitizeText(payload.quotationRef || '', 40);
  const systemKw = Number(payload.systemKw) || 0;
  const systemType = sanitizeText(payload.systemType || 'hybrid', 30) || 'hybrid';
  const totalAmount = Math.round(Number(payload.totalAmount) || 0);

  const safeBomItems = Array.isArray(payload.bomItems)
    ? payload.bomItems.slice(0, 20).map((it) => ({
        product: sanitizeText(it?.product || '', 80),
        qty: sanitizeText(it?.qty || '1', 30),
        unitPrice: it?.unitPrice != null ? Math.round(Number(it.unitPrice) || 0) : null,
        total: it?.total != null ? Math.round(Number(it.total) || 0) : null,
        displayPrice: it?.displayPrice ? sanitizeText(it.displayPrice, 40) : '',
      }))
    : [];

  const row = {
    id: `qt-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
    customer_name: cleanName,
    customer_phone: cleanPhone,
    customer_address: cleanAddress,
    city: cleanCity,
    system_kw: systemKw,
    system_type: systemType,
    panel_summary: cleanPanel,
    inverter_title: cleanInverter,
    battery_summary: cleanBattery,
    total_amount: totalAmount,
    quotation_ref: cleanRef || `SS-${Date.now().toString().slice(-6)}`,
    channel: cleanChannel,
    bom_items: safeBomItems,
    is_read: false,
    created_at: new Date().toISOString(),
  };

  // Deduplicate rapid repeated clicks on the exact same quotation within 90s
  const existing = readLocalDownloads();
  const nowMs = Date.now();
  const recentDup = existing.find((it) => {
    const t = new Date(it.created_at).getTime();
    if (row.quotation_ref && it.quotation_ref === row.quotation_ref) return true;
    return (
      Math.abs(nowMs - t) < 90000 &&
      it.customer_phone === row.customer_phone &&
      it.total_amount === row.total_amount &&
      it.channel === row.channel
    );
  });
  if (recentDup) {
    return recentDup;
  }

  writeLocalDownloads([row, ...existing]);

  if (isSupabaseConfigured() && supabase) {
    // 1. Insert into structured quotation_downloads table (if migration has been applied)
    try {
      await supabase.from('quotation_downloads').insert({
        customer_name: row.customer_name,
        customer_phone: row.customer_phone,
        customer_address: row.customer_address,
        city: row.city,
        system_kw: row.system_kw,
        system_type: row.system_type,
        panel_summary: row.panel_summary,
        inverter_title: row.inverter_title,
        battery_summary: row.battery_summary,
        total_amount: row.total_amount,
        quotation_ref: row.quotation_ref,
        channel: row.channel,
        bom_items: row.bom_items,
        is_read: false,
      });
    } catch {
      /* table optional if SQL migration hasn't run yet; enquiry alert below handles cross-device DB sync */
    }

    // 2. Always persist into live Supabase `enquiries` + dispatch admin email & live Inbox Alert badge
    try {
      const phoneDigits = cleanPhone.replace(/\D/g, '') || 'visitor';
      const bomText = safeBomItems
        .map((it, idx) => `${idx + 1}. ${it.product} (${it.qty}): ${it.displayPrice || `Rs. ${Number(it.total || 0).toLocaleString()}`}`)
        .join('\n');
      const formattedMsg = [
        `Ref: ${row.quotation_ref}`,
        `Channel: ${row.channel}`,
        `Customer: ${row.customer_name}`,
        `Phone: ${row.customer_phone || 'Not provided'}`,
        `Address: ${row.customer_address || 'Not provided'}`,
        `City: ${row.city || 'Pakistan'}`,
        `System: ${row.system_kw} kW (${row.system_type.toUpperCase()})`,
        row.panel_summary ? `Panels: ${row.panel_summary}` : '',
        row.inverter_title ? `Inverter: ${row.inverter_title}` : '',
        row.battery_summary ? `Battery: ${row.battery_summary}` : '',
        `Total: Rs. ${row.total_amount.toLocaleString()}`,
        bomText ? `\nItemized BOM:\n${bomText}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      await sendContactMessage({
        name: row.customer_name,
        email: `${phoneDigits}@quotation.sellsolar.pk`,
        phone: row.customer_phone,
        subject: `Solar Quotation [${row.quotation_ref}]: ${row.system_kw} kW (${row.city || 'PK'}) — ${row.customer_name}`,
        message: formattedMsg,
        category: 'Solar Quotation',
        recipientEmail: 'info@sellsolar.pk',
      });
    } catch {
      /* non-blocking */
    }
  }

  return row;
}

export async function fetchAdminQuotationDownloads() {
  const localItems = readLocalDownloads();
  const seenMap = getSeenQuotationsMap();
  const deletedMap = getDeletedQuotationsMap();

  const applyFlags = (list) => {
    const byKey = new Map();
    list.forEach((item) => {
      if (!item) return;
      const key = getQuotationKey(item);
      if (deletedMap[key] || (item.id && deletedMap[String(item.id)]) || (item.enquiry_id && deletedMap[`enq-${item.enquiry_id}`])) {
        return;
      }
      const normalized = {
        ...item,
        is_read: !isQuotationUnread(item, seenMap),
      };
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, normalized);
      } else {
        // Merge richest metadata & read status
        byKey.set(key, {
          ...existing,
          ...normalized,
          customer_address: normalized.customer_address || existing.customer_address || '',
          panel_summary: normalized.panel_summary || existing.panel_summary || '',
          inverter_title: normalized.inverter_title || existing.inverter_title || '',
          battery_summary: normalized.battery_summary || existing.battery_summary || '',
          bom_items: (normalized.bom_items?.length ? normalized.bom_items : existing.bom_items) || [],
          enquiry_id: normalized.enquiry_id || existing.enquiry_id || null,
          is_read: existing.is_read || normalized.is_read,
        });
      }
    });

    return Array.from(byKey.values()).sort(
      (a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
    );
  };

  if (isSupabaseConfigured() && supabase) {
    const collected = [...localItems];
    try {
      const [qtRes, enqRes] = await Promise.allSettled([
        supabase.from('quotation_downloads').select('*').order('created_at', { ascending: false }).limit(100),
        supabase
          .from('enquiries')
          .select('*')
          .eq('category', 'Solar Quotation')
          .order('created_at', { ascending: false })
          .limit(100),
      ]);

      if (qtRes.status === 'fulfilled' && !qtRes.value.error && Array.isArray(qtRes.value.data)) {
        collected.push(...qtRes.value.data);
      }
      if (enqRes.status === 'fulfilled' && !enqRes.value.error && Array.isArray(enqRes.value.data)) {
        collected.push(...enqRes.value.data.map(parseQuotationFromEnquiryRow));
      }

      return { items: applyFlags(collected) };
    } catch {
      /* fallback to local cache */
    }
  }

  return { items: applyFlags(localItems) };
}
