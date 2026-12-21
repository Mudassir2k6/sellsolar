import { supabase, isSupabaseConfigured } from './supabase';

const LOCAL_QUOTATIONS_KEY = 'sellsolar_quotation_downloads';
export const QUOTATION_DOWNLOAD_EVENT = 'sellsolar_quotation_downloaded';

function readLocal() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_QUOTATIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocal(list) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_QUOTATIONS_KEY, JSON.stringify(list.slice(0, 200)));
  } catch {}
  window.dispatchEvent(new Event(QUOTATION_DOWNLOAD_EVENT));
}

export async function recordQuotationDownload(payload) {
  const record = {
    customer_name: String(payload?.customerName || '').trim().slice(0, 120),
    customer_phone: String(payload?.customerPhone || '').trim().slice(0, 30),
    city: String(payload?.city || '').trim().slice(0, 80),
    system_kw: Number(payload?.systemKw) || 0,
    system_type: String(payload?.systemType || '').trim().slice(0, 40),
    total_amount: Math.round(Number(payload?.totalAmount) || 0),
    quotation_ref: String(payload?.quotationRef || '').trim().slice(0, 40),
  };

  const localEntry = {
    id: `local-${Date.now()}`,
    ...record,
    created_at: new Date().toISOString(),
  };
  writeLocal([localEntry, ...readLocal()]);

  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.from('quotation_downloads').insert(record);
    } catch (err) {
      console.warn('Quotation tracking notice:', err?.message || err);
    }
  }
}

export async function fetchAdminQuotationDownloads() {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('quotation_downloads')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      if (!error && Array.isArray(data)) {
        return { items: data, totalCount: data.length, error: '' };
      }
    } catch {}
  }
  const local = readLocal();
  return { items: local, totalCount: local.length, error: '' };
}
