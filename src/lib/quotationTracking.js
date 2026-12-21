import { supabase, isSupabaseConfigured } from './supabase';

export const QUOTATION_DOWNLOADS_KEY = 'sellsolar_quotation_downloads';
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

export async function recordQuotationDownload(payload = {}) {
  const row = {
    id: `qt-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
    customer_name: String(payload.customerName || '').trim() || 'Customer',
    customer_phone: String(payload.customerPhone || '').trim() || '',
    city: String(payload.city || '').trim() || '',
    system_kw: Number(payload.systemKw) || 0,
    system_type: String(payload.systemType || '').trim() || 'hybrid',
    total_amount: Math.round(Number(payload.totalAmount) || 0),
    quotation_ref: String(payload.quotationRef || '').trim() || '',
    created_at: new Date().toISOString(),
  };

  const existing = readLocalDownloads();
  writeLocalDownloads([row, ...existing]);

  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('quotation_downloads').insert({
        customer_name: row.customer_name,
        customer_phone: row.customer_phone,
        city: row.city,
        system_kw: row.system_kw,
        system_type: row.system_type,
        total_amount: row.total_amount,
        quotation_ref: row.quotation_ref,
      });
    } catch {
      /* table optional in Supabase; local tracking already saved */
    }
  }

  return row;
}

export async function fetchAdminQuotationDownloads() {
  const localItems = readLocalDownloads();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('quotation_downloads')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      if (!error && Array.isArray(data)) {
        const seen = new Set(data.map((d) => String(d.quotation_ref || d.id)));
        const merged = [
          ...data,
          ...localItems.filter((it) => !seen.has(String(it.quotation_ref || it.id))),
        ];
        return { items: merged };
      }
    } catch {
      /* fallback to local cache */
    }
  }

  return { items: localItems };
}
