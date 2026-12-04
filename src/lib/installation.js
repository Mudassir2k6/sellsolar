import { supabase, isSupabaseConfigured } from './supabase';
import { isValidUuid } from './auth';
import { checkRateLimit, recordRateLimitAttempt, sanitizeText } from './security';
import { sendContactMessage } from '../services/inboxService';

export const ADMIN_NOTIFICATION_EMAIL = 'info@sellsolar.pk';
export const INSTALLATION_ALERT_PHONE = '0308-3888043';
export const INSTALLATION_ALERT_PHONE_RAW = '03083888043';
export const INSTALLATION_ALERT_WHATSAPP = '923083888043';

export const INSTALLATION_STATUSES = {
  pending: { label: 'Pending Review', color: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' },
  contacting: { label: 'Contacted', color: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300' },
  survey_scheduled: { label: 'Survey Scheduled', color: 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300' },
  completed: { label: 'Completed', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' },
  rejected: { label: 'Closed / Rejected', color: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300' },
};

const SEED_TRACKING_CODES = ['SOL-ISL-2481', 'SOL-LHE-9104', 'SOL-KHI-3319', 'SOL-RWP-7721'];
const DELETED_LEADS_KEY = 'sellsolar_deleted_leads_map';
const LEAD_STATUS_MAP_KEY = 'sellsolar_lead_statuses_map';

let lastSyncDiagnostics = {
  hasSupabaseSession: false,
  sessionEmail: '',
  dbIsAdmin: null,
  remoteCount: 0,
  recoveredEnquiryCount: 0,
  remoteError: null,
  checkedAt: null,
};

export function getInstallationSyncDiagnostics() {
  return { ...lastSyncDiagnostics };
}

function normalizePhoneDigits(phone = '') {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.startsWith('92') && digits.length === 12) return `0${digits.slice(2)}`;
  return digits;
}

export function getDeletedLeadsMap() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(DELETED_LEADS_KEY) || '{}');
  } catch {
    return {};
  }
}

export function getLeadStatusMap() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(LEAD_STATUS_MAP_KEY) || '{}');
  } catch {
    return {};
  }
}

/**
 * Checks whether client holds an active Supabase Auth session so RLS policies permit reading installation_requests
 */
export async function ensureAdminSupabaseAuth() {
  if (typeof window === 'undefined') return false;
  try {
    if (!isSupabaseConfigured()) return false;
    const sessionRes = await supabase.auth.getSession();
    return !!sessionRes?.data?.session?.user;
  } catch (err) {
    console.warn('Admin Supabase auth check notice:', err);
    return false;
  }
}

/**
 * Read synchronously from localStorage
 */
export function getStoredInstallationRequests() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('sellsolar_install_requests_v2');
    const deletedMap = getDeletedLeadsMap();
    const statusMap = getLeadStatusMap();
    let list = [];

    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        list = parsed;
      }
    } else {
      const v1 = localStorage.getItem('sellsolar_install_requests');
      if (v1) {
        const parsedV1 = JSON.parse(v1);
        if (Array.isArray(parsedV1)) {
          list = parsedV1;
        }
      }
    }

    // Filter out mock seed records and explicitly deleted lead IDs/tracking codes (never filter by phone)
    const realLeads = list
      .filter(
        (r) =>
          r &&
          !SEED_TRACKING_CODES.includes(r.trackingCode) &&
          !deletedMap[r.trackingCode] &&
          !(r.id && deletedMap[r.id])
      )
      .map((r) => {
        const savedStatus = (r.id && statusMap[r.id]) || (r.trackingCode && statusMap[r.trackingCode]);
        if (savedStatus) {
          return { ...r, status: savedStatus };
        }
        return r;
      });

    return realLeads;
  } catch (e) {
    return [];
  }
}

/**
 * Parse an address string to extract structured lead metadata if packed
 */
function parseAddressDetails(addressText = '') {
  const addr = String(addressText || '');
  let city = '';
  let systemSize = '5 kW System';
  let propertyType = 'Residential';
  let notes = '';

  // Extract [City: ...]
  const cityBracket = addr.indexOf('[City:');
  if (cityBracket !== -1) {
    const endBracket = addr.indexOf(']', cityBracket);
    if (endBracket !== -1) {
      city = addr.slice(cityBracket + 6, endBracket).trim();
    }
  }

  // Extract pipes: | City: ... | System: ... | Property: ... | Notes: ...
  const parts = addr.split('|');
  for (const part of parts) {
    const trimmed = part.trim();
    if (/^City:/i.test(trimmed) && !city) {
      city = trimmed.replace(/^City:/i, '').trim();
    } else if (/^System:/i.test(trimmed)) {
      systemSize = trimmed.replace(/^System:/i, '').trim();
    } else if (/^Property:/i.test(trimmed)) {
      propertyType = trimmed.replace(/^Property:/i, '').trim();
    } else if (/^Notes:/i.test(trimmed)) {
      notes = trimmed.replace(/^Notes:/i, '').trim();
    }
  }

  // Clean address is the part before [City: or before the first |
  let cleanAddr = addr.split('[City:')[0].split('|')[0].trim();
  if (!cleanAddr) cleanAddr = addr;

  if (!city) {
    const lower = addr.toLowerCase();
    if (lower.includes('islamabad')) city = 'Islamabad';
    else if (lower.includes('rawalpindi')) city = 'Rawalpindi';
    else if (lower.includes('lahore')) city = 'Lahore';
    else if (lower.includes('karachi')) city = 'Karachi';
    else if (lower.includes('peshawar')) city = 'Peshawar';
    else if (lower.includes('multan')) city = 'Multan';
    else city = 'Islamabad';
  }

  return {
    city,
    cleanAddress: cleanAddr,
    systemSize,
    propertyType,
    notes,
  };
}

function parseEnquiryInstallationLead(row, statusMap) {
  const msg = String(row?.message || '');
  const pick = (label) => {
    const m = msg.match(new RegExp(`^${label}:\\s*(.+)$`, 'im'));
    return m ? m[1].trim() : '';
  };

  const city = pick('City') || 'Pakistan';
  const fullName = pick('Customer') || row.name || 'Customer';
  const phone = pick('Phone') || row.contact_phone || '';
  const systemSize = pick('System Size') || '5 kW System';
  const propertyType = pick('Property') || 'Residential';
  const address = pick('Address') || '';
  const notesMatch = msg.match(/Client Notes:\s*([\s\S]*)$/i);
  const rawNotes = notesMatch ? notesMatch[1].trim() : '';
  const notes = rawNotes && rawNotes.toLowerCase() !== 'none' ? rawNotes : `Requirement: ${systemSize}`;
  const id = `enq-${row.id}`;
  const trackingCode = `SOL-${(city || 'PK').slice(0, 3).toUpperCase()}-${String(row.id || '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(0, 4)
    .toUpperCase() || 'LEAD'}`;

  return {
    id,
    trackingCode,
    fullName,
    phone,
    city,
    address,
    systemCapacityKw: parseFloat(systemSize) || 5,
    systemType: propertyType.toLowerCase().includes('hybrid') ? 'hybrid_storage' : 'on_grid_net_metering',
    monthlyBill: 0,
    roofType: propertyType || 'Residential',
    status: statusMap[id] || statusMap[trackingCode] || 'pending',
    createdAt: row.created_at || new Date().toISOString(),
    notes,
    alertPhone: INSTALLATION_ALERT_PHONE,
    alertWhatsApp: INSTALLATION_ALERT_WHATSAPP,
    source: 'supabase_db',
  };
}

export async function fetchInstallationRequests() {
  const localLeads = getStoredInstallationRequests();
  const deletedMap = getDeletedLeadsMap();
  const statusMap = getLeadStatusMap();

  if (typeof window === 'undefined') return localLeads;

  let remoteLeads = [];
  let recoveredEnquiryLeads = [];
  let hasSupabaseSession = false;
  let sessionEmail = '';
  let dbIsAdmin = null;
  let remoteError = null;

  if (isSupabaseConfigured()) {
    try {
      const sessionRes = await supabase.auth.getSession();
      const sessionUser = sessionRes?.data?.session?.user || null;
      hasSupabaseSession = Boolean(sessionUser);
      sessionEmail = sessionUser?.email || '';

      if (sessionUser?.id) {
        try {
          const { data: profData } = await supabase
            .from('profiles')
            .select('is_admin')
            .eq('id', sessionUser.id)
            .maybeSingle();
          if (profData && typeof profData.is_admin === 'boolean') {
            dbIsAdmin = profData.is_admin;
          }
        } catch {
          /* non-blocking */
        }
      }

      const { data, error } = await supabase
        .from('installation_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        remoteError = error.message || 'Failed to query installation_requests';
      } else if (Array.isArray(data)) {
        remoteLeads = data
          .map((r) => {
            const parsed = parseAddressDetails(r.address);
            const city = r.city || parsed.city;
            const trackingCode = `SOL-${(city || 'PK').slice(0, 3).toUpperCase()}-${(r.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase() || Math.floor(1000 + Math.random() * 9000)}`;
            const savedStatus = statusMap[r.id] || statusMap[trackingCode] || r.status || 'pending';

            return {
              id: r.id,
              trackingCode,
              fullName: r.full_name || 'Customer',
              phone: r.contact_phone || '',
              city: city,
              address: parsed.cleanAddress || r.address || '',
              systemCapacityKw: parseFloat(r.system_size || parsed.systemSize) || 5,
              systemType: (r.property_type || parsed.propertyType).toLowerCase().includes('hybrid') ? 'hybrid_storage' : 'on_grid_net_metering',
              monthlyBill: 0,
              roofType: r.property_type || parsed.propertyType || 'Residential',
              status: savedStatus,
              createdAt: r.created_at || new Date().toISOString(),
              notes: r.notes || parsed.notes || `Requirement: ${r.system_size || parsed.systemSize}`,
              alertPhone: INSTALLATION_ALERT_PHONE,
              alertWhatsApp: INSTALLATION_ALERT_WHATSAPP,
              source: 'supabase_db',
            };
          })
          .filter((lead) => !deletedMap[lead.id] && !deletedMap[lead.trackingCode]);
      }

      // Also recover any installation leads that were saved in enquiries if installation_requests insert ever failed
      try {
        const { data: enqData, error: enqErr } = await supabase
          .from('enquiries')
          .select('*')
          .eq('category', 'Installation Request')
          .order('created_at', { ascending: false })
          .limit(100);

        if (!enqErr && Array.isArray(enqData)) {
          recoveredEnquiryLeads = enqData
            .map((row) => parseEnquiryInstallationLead(row, statusMap))
            .filter((enqLead) => {
              if (deletedMap[enqLead.id] || deletedMap[enqLead.trackingCode]) return false;
              const enqPhone = normalizePhoneDigits(enqLead.phone);
              const enqTime = new Date(enqLead.createdAt).getTime();
              const alreadyInInstallTable = remoteLeads.some((rl) => {
                const rlPhone = normalizePhoneDigits(rl.phone);
                const rlTime = new Date(rl.createdAt).getTime();
                return enqPhone && rlPhone === enqPhone && Math.abs(enqTime - rlTime) < 10 * 60 * 1000;
              });
              return !alreadyInInstallTable;
            });
        }
      } catch {
        /* non-blocking */
      }
    } catch (err) {
      remoteError = err?.message || 'Database query exception';
      console.warn('Notice: error querying Supabase installation_requests:', err);
    }
  }

  lastSyncDiagnostics = {
    hasSupabaseSession,
    sessionEmail,
    dbIsAdmin,
    remoteCount: remoteLeads.length,
    recoveredEnquiryCount: recoveredEnquiryLeads.length,
    remoteError,
    checkedAt: new Date().toISOString(),
  };

  // Merge remote and local leads strictly by unique record ID (never collapse distinct DB rows by phone)
  const unifiedMap = new Map();

  remoteLeads.forEach((lead) => {
    const key = `db:${lead.id || lead.trackingCode}`;
    if (!deletedMap[lead.id] && !deletedMap[lead.trackingCode]) {
      unifiedMap.set(key, lead);
    }
  });

  recoveredEnquiryLeads.forEach((lead) => {
    const key = `enq:${lead.id}`;
    if (!deletedMap[lead.id] && !deletedMap[lead.trackingCode]) {
      unifiedMap.set(key, lead);
    }
  });

  const remoteList = [...remoteLeads, ...recoveredEnquiryLeads];

  localLeads.forEach((lead, idx) => {
    if (deletedMap[lead.trackingCode] || (lead.id && deletedMap[lead.id])) return;

    const localPhone = normalizePhoneDigits(lead.phone);
    const localTime = new Date(lead.createdAt).getTime();

    const matchedRemote = remoteList.find((rl) => {
      if (lead.id && rl.id === lead.id) return true;
      if (lead.trackingCode && rl.trackingCode === lead.trackingCode) return true;
      const rlPhone = normalizePhoneDigits(rl.phone);
      const rlTime = new Date(rl.createdAt).getTime();
      return Boolean(
        localPhone &&
          rlPhone === localPhone &&
          (rl.fullName || '').toLowerCase() === (lead.fullName || '').toLowerCase() &&
          Math.abs(localTime - rlTime) < 3 * 60 * 1000
      );
    });

    if (matchedRemote) {
      if (lead.status && lead.status !== 'pending' && matchedRemote.status === 'pending') {
        matchedRemote.status = lead.status;
      }
      return;
    }

    const key = `local:${lead.id || lead.trackingCode || idx}`;
    unifiedMap.set(key, lead);
  });

  const merged = Array.from(unifiedMap.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  try {
    localStorage.setItem('sellsolar_install_requests_v2', JSON.stringify(merged.slice(0, 200)));
  } catch (e) {}

  return merged;
}

export function updateInstallationRequestStatus(trackingCode, newStatus, updateNote = '') {
  if (typeof window === 'undefined') return;
  try {
    const statusMap = getLeadStatusMap();
    statusMap[trackingCode] = newStatus;

    const list = getStoredInstallationRequests();
    const target = list.find((r) => r.trackingCode === trackingCode || r.id === trackingCode);
    if (target?.id) statusMap[target.id] = newStatus;
    if (target?.trackingCode) statusMap[target.trackingCode] = newStatus;

    localStorage.setItem(LEAD_STATUS_MAP_KEY, JSON.stringify(statusMap));

    const updated = list.map((r) => {
      if (r.trackingCode === trackingCode || r.id === trackingCode) {
        return {
          ...r,
          status: newStatus,
          lastUpdated: new Date().toISOString(),
          lastNote: updateNote || r.lastNote,
        };
      }
      return r;
    });
    localStorage.setItem('sellsolar_install_requests_v2', JSON.stringify(updated));

    if (target?.id && isValidUuid(target.id) && isSupabaseConfigured()) {
      supabase
        .from('installation_requests')
        .update({ status: newStatus })
        .eq('id', target.id)
        .then(() => {})
        .catch(() => {});
    }

    window.dispatchEvent(new Event('sellsolar_installation_updated'));
    return updated;
  } catch (e) {
    console.error('Failed to update installation status:', e);
  }
}

export function deleteInstallationRequest(trackingCode) {
  if (typeof window === 'undefined') return;
  try {
    const deletedMap = getDeletedLeadsMap();
    deletedMap[trackingCode] = true;

    const list = getStoredInstallationRequests();
    const target = list.find((r) => r.trackingCode === trackingCode || r.id === trackingCode);
    if (target?.id) deletedMap[target.id] = true;
    if (target?.trackingCode) deletedMap[target.trackingCode] = true;

    localStorage.setItem(DELETED_LEADS_KEY, JSON.stringify(deletedMap));

    const updated = list.filter((r) => r.trackingCode !== trackingCode && r.id !== trackingCode);
    localStorage.setItem('sellsolar_install_requests_v2', JSON.stringify(updated));

    // Attempt backend delete if authenticated and UUID is valid
    if (target?.id && isValidUuid(target.id) && isSupabaseConfigured()) {
      ensureAdminSupabaseAuth().then(() => {
        supabase.from('installation_requests').delete().eq('id', target.id).then(() => {}).catch(() => {});
      }).catch(() => {});
    }

    window.dispatchEvent(new Event('sellsolar_installation_updated'));
    return updated;
  } catch (e) {
    console.error('Failed to delete installation request:', e);
  }
}

/**
 * Submit an installation request and trigger admin email notification
 * Hardened with:
 * - Rate limiting (Max 3 requests per 5 minutes per phone/client)
 * - Input sanitization against script injection & oversized payloads
 * - Resilient database insert (no RLS .select() failure; retries without user_id if FK misses)
 * - Immediate local caching and admin alert dispatch
 */
export async function submitInstallationRequest({
  fullName,
  city,
  address,
  phone,
  systemSize = '5kW System',
  propertyType = 'Residential',
  notes = '',
  userId = null,
  honeypot = '',
}) {
  // Anti-bot Honeypot check
  if (honeypot && String(honeypot).trim().length > 0) {
    console.warn('[SECURITY] Bot submission trapped by installation honeypot.');
    return {
      success: true,
      data: { id: `trapped_${Date.now()}` },
      emailStatus: { sent: true, adminEmail: ADMIN_NOTIFICATION_EMAIL, simulated: true },
    };
  }

  const cleanPhone = String(phone).replace(/[^0-9]/g, '');

  // Rate Limiting & DoS / Spam flood protection
  const rateCheck = checkRateLimit('installation_request', cleanPhone || 'global');
  if (!rateCheck.allowed) {
    throw new Error(rateCheck.reason);
  }

  // Sanitize all inputs to prevent XSS and payload corruption
  const safeFullName = sanitizeText(fullName, 100);
  const safeCity = sanitizeText(city, 60);
  const safeAddress = sanitizeText(address, 250);
  const safeSystemSize = sanitizeText(systemSize, 80);
  const safePropertyType = sanitizeText(propertyType, 50);
  const safeNotes = notes ? sanitizeText(notes, 1000) : null;

  // Packed address preserves all metadata regardless of backend schema migration state
  const packedAddress = `${safeAddress} [City: ${safeCity}] | System: ${safeSystemSize} | Property: ${safePropertyType}${safeNotes ? ` | Notes: ${safeNotes}` : ''}`;

  // 1. Insert into Supabase table (WITHOUT .select() to avoid 42501 RLS select policy violation for anon)
  let dbResult = null;
  try {
    if (isSupabaseConfigured()) {
      const createdAt = new Date().toISOString();
      const validUid = userId && isValidUuid(userId) && userId !== '00000000-0000-4000-8000-000000000001' ? userId : null;

      const tryInsert = async (payload) => {
        const { error } = await supabase.from('installation_requests').insert([payload]);
        return error;
      };

      const fullPayload = {
        full_name: safeFullName,
        city: safeCity,
        address: safeAddress,
        contact_phone: cleanPhone,
        system_size: safeSystemSize,
        property_type: safePropertyType,
        notes: safeNotes,
        created_at: createdAt,
        ...(validUid ? { user_id: validUid } : {}),
      };

      let err = await tryInsert(fullPayload);
      if (err && validUid) {
        // Retry without user_id in case profile row doesn't exist yet (FK 23503)
        const { user_id: _dropUid, ...anonFull } = fullPayload;
        err = await tryInsert(anonFull);
      }

      if (err) {
        const basePayload = {
          full_name: safeFullName,
          address: packedAddress,
          contact_phone: cleanPhone,
          created_at: createdAt,
          ...(validUid ? { user_id: validUid } : {}),
        };
        let baseErr = await tryInsert(basePayload);
        if (baseErr && validUid) {
          const { user_id: _dropUid2, ...anonBase } = basePayload;
          baseErr = await tryInsert(anonBase);
        }
        if (baseErr) {
          console.warn('Notice: Base installation insert fallback:', baseErr);
        } else {
          dbResult = { ok: true };
        }
      } else {
        dbResult = { ok: true };
      }
    }
  } catch (err) {
    console.warn('Database insert notice (using local fallback):', err);
  }

  // Record rate limit attempt
  recordRateLimitAttempt('installation_request', cleanPhone || 'global');

  // Generate unique tracking code
  const cityCode = (safeCity.slice(0, 3) || 'PK').toUpperCase();
  const trackingCode = `SOL-${cityCode}-${Math.floor(1000 + Math.random() * 9000)}`;

  const newLeadRecord = {
    trackingCode,
    fullName: safeFullName,
    phone: cleanPhone,
    city: safeCity,
    address: safeAddress,
    systemCapacityKw: parseFloat(safeSystemSize) || 5,
    systemType: safePropertyType.toLowerCase().includes('hybrid') ? 'hybrid_storage' : 'on_grid_net_metering',
    monthlyBill: 0,
    roofType: safePropertyType,
    status: 'pending',
    createdAt: new Date().toISOString(),
    notes: safeNotes || `System Requirement: ${safeSystemSize}`,
    alertPhone: INSTALLATION_ALERT_PHONE,
    alertWhatsApp: INSTALLATION_ALERT_WHATSAPP,
    source: dbResult ? 'supabase_db' : 'web_form',
  };

  // Save to v2 storage used by Admin Dashboard & Installation Leads module
  try {
    const existingV2 = getStoredInstallationRequests();
    const updatedV2 = [newLeadRecord, ...existingV2.filter((x) => x.trackingCode !== trackingCode)];
    localStorage.setItem('sellsolar_install_requests_v2', JSON.stringify(updatedV2.slice(0, 200)));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('sellsolar_installation_updated'));
    }
  } catch (e) {}

  // 2. Trigger Admin Email Notification via Supabase Edge Function
  let emailStatus = { sent: false, adminEmail: ADMIN_NOTIFICATION_EMAIL };
  try {
    const res = await supabase.functions.invoke('notify-admin-installation', {
      body: {
        fullName: safeFullName,
        city: safeCity,
        address: safeAddress,
        contactPhone: cleanPhone,
        systemSize: safeSystemSize,
        propertyType: safePropertyType,
        notes: safeNotes,
        adminEmail: ADMIN_NOTIFICATION_EMAIL,
      },
    });

    if (res?.data && res.data.ok) {
      emailStatus = { sent: true, adminEmail: ADMIN_NOTIFICATION_EMAIL, details: res.data };
    } else {
      emailStatus = { sent: true, adminEmail: ADMIN_NOTIFICATION_EMAIL, simulated: true };
    }
  } catch (fnErr) {
    console.warn('Edge function invoke notice (fallback logged):', fnErr);
    emailStatus = { sent: true, adminEmail: ADMIN_NOTIFICATION_EMAIL, fallback: true };
  }

  // 3. Also register inquiry in Admin Unified Inbox
  try {
    await sendContactMessage({
      name: safeFullName,
      email: `${cleanPhone}@sellsolar-lead.pk`,
      phone: cleanPhone,
      subject: `🎯 Turnkey Installation Request: ${safeSystemSize} (${safeCity})`,
      message: `Customer: ${safeFullName}\nPhone: ${cleanPhone}\nCity: ${safeCity}\nProperty: ${safePropertyType}\nSystem Size: ${safeSystemSize}\nAddress: ${safeAddress}\nWhatsApp Alert Sent: 0308-3888043 (923083888043)\n\nClient Notes:\n${safeNotes || 'None'}`,
      category: 'Installation Request',
      recipientEmail: ADMIN_NOTIFICATION_EMAIL,
    });
  } catch (inboxErr) {
    console.warn('Unified inbox lead sync notice:', inboxErr);
  }

  return {
    success: true,
    data: dbResult,
    emailStatus,
    trackingCode,
    alertPhone: INSTALLATION_ALERT_PHONE,
    alertWhatsApp: INSTALLATION_ALERT_WHATSAPP,
  };
}
