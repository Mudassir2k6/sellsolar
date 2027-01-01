import { trackEvent } from '../lib/analytics';

export function getDateRange(filterType = 'all', customStart = null, customEnd = null) {
  const now = new Date();
  const formatYMD = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = formatYMD(now);

  if (filterType === 'today') {
    return {
      start: todayStr,
      end: todayStr,
      label: 'Today (' + now.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }) + ')',
    };
  }

  if (filterType === 'last_day' || filterType === 'yesterday') {
    const y = new Date(now);
    y.setDate(y.getDate() - 1);
    const yStr = formatYMD(y);
    return {
      start: yStr,
      end: yStr,
      label: 'Yesterday (' + y.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }) + ')',
    };
  }

  if (filterType === 'last_week' || filterType === '7_days') {
    const w = new Date(now);
    w.setDate(w.getDate() - 6);
    return {
      start: formatYMD(w),
      end: todayStr,
      label:
        'Last 7 Days (' +
        w.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }) +
        ' – ' +
        now.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }) +
        ')',
    };
  }

  if (filterType === '14_days') {
    const w = new Date(now);
    w.setDate(w.getDate() - 13);
    return {
      start: formatYMD(w),
      end: todayStr,
      label:
        w.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }) +
        ' – ' +
        now.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }),
    };
  }

  if (filterType === '30_days') {
    const w = new Date(now);
    w.setDate(w.getDate() - 29);
    return {
      start: formatYMD(w),
      end: todayStr,
      label:
        w.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }) +
        ' – ' +
        now.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' }),
    };
  }

  if (filterType === 'this_month') {
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    return {
      start: formatYMD(firstDay),
      end: todayStr,
      label: 'This Month (' + now.toLocaleDateString('en-PK', { month: 'long', year: 'numeric' }) + ')',
    };
  }

  if (filterType === 'last_month') {
    const firstDayLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastDayLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    return {
      start: formatYMD(firstDayLastMonth),
      end: formatYMD(lastDayLastMonth),
      label: 'Last Month (' + firstDayLastMonth.toLocaleDateString('en-PK', { month: 'long', year: 'numeric' }) + ')',
    };
  }

  if (filterType === 'custom' && customStart && customEnd) {
    return {
      start: customStart,
      end: customEnd,
      label: `Custom (${customStart} to ${customEnd})`,
    };
  }

  return { start: null, end: null, label: 'All Time' };
}

const VISITOR_ANALYTICS_KEY = 'sellsolar_visitor_analytics';
const PRODUCT_VIEWS_KEY = 'sellsolar_product_views';
const INQUIRIES_COUNT_KEY = 'sellsolar_inquiries_analytics';
const CLEAN_ZERO_MIGRATION_FLAG = 'sellsolar_analytics_zero_v5';
const SESSION_ID_KEY = 'sellsolar_session_id';
const SESSION_CHANNEL_KEY = 'sellsolar_session_channel';
const SESSION_REFERRER_KEY = 'sellsolar_session_referrer';

export const DEFAULT_TRAFFIC_CHANNELS = {
  'Google Search': 0,
  'AI Search': 0,
  'Instagram': 0,
  'TikTok': 0,
  'Facebook': 0,
  'WhatsApp': 0,
  'YouTube': 0,
  'Other Search': 0,
  'Direct Access': 0,
  'Other Referral': 0,
};

function createEmptyAnalyticsStore() {
  return {
    totalVisits: 0,
    uniqueVisitors: 0,
    dailyVisits: {},
    hourlyVisits: {},
    pageVisits: {},
    trafficSources: { ...DEFAULT_TRAFFIC_CHANNELS },
    referrerDomains: {},
    deviceShare: {
      Mobile: 0,
      Desktop: 0,
      Tablet: 0,
    },
    visitedSessions: {},
    activeSessions: {},
    dailyRecords: {},
    searchLogs: [],
    activityLogs: [],
  };
}

// Auto-purge any legacy mock traffic on initial load to guarantee pure 0 baseline
if (typeof window !== 'undefined') {
  try {
    if (!localStorage.getItem(CLEAN_ZERO_MIGRATION_FLAG)) {
      localStorage.removeItem(VISITOR_ANALYTICS_KEY);
      localStorage.removeItem(PRODUCT_VIEWS_KEY);
      localStorage.removeItem(INQUIRIES_COUNT_KEY);
      localStorage.setItem(CLEAN_ZERO_MIGRATION_FLAG, 'true');
    }
  } catch {}
}

function normalizeChannelName(rawChannel) {
  const c = String(rawChannel || '').trim();
  if (!c) return 'Direct Access';
  if (c === 'Direct') return 'Direct Access';
  if (c === 'Google Organic') return 'Google Search';
  if (c === 'WhatsApp Shares') return 'WhatsApp';
  if (c === 'Social Media') return 'Other Referral';
  if (Object.prototype.hasOwnProperty.call(DEFAULT_TRAFFIC_CHANNELS, c)) return c;
  return 'Other Referral';
}

export function formatRouteLabel(path = '/') {
  const clean = String(path || '/').split('?')[0].toLowerCase();
  if (clean === '/' || clean === '') return 'Home & Solar Marketplace';
  if (clean.startsWith('/prices')) return "Today's Solar Rates";
  if (clean.startsWith('/calculator')) return 'Solar Load Calculator';
  if (clean.startsWith('/install')) return 'Turnkey Solar Installation';
  if (clean.startsWith('/dealers')) return 'Verified Solar Dealers';
  if (clean.startsWith('/verification')) return 'Tier-1 Panel Verification';
  if (clean.startsWith('/post-ad')) return 'Post Solar Ad';
  if (clean.startsWith('/listing')) return 'Equipment Listing Detail';
  if (clean.startsWith('/blog')) return 'Solar Blog & Guides';
  if (clean.startsWith('/admin')) return 'Admin Panel';
  if (clean.startsWith('/dashboard')) return 'User Dashboard';
  if (clean.startsWith('/social-insights')) return 'Solar Hashtag Insights';
  return clean;
}

export function detectTrafficChannel() {
  if (typeof window === 'undefined') return { channel: 'Direct Access', domain: '' };

  try {
    const cached = sessionStorage.getItem(SESSION_CHANNEL_KEY);
    const cachedDomain = sessionStorage.getItem(SESSION_REFERRER_KEY) || '';
    if (cached) {
      return { channel: normalizeChannelName(cached), domain: cachedDomain };
    }
  } catch {}

  let channel = 'Direct Access';
  let refDomain = '';

  try {
    const params = new URLSearchParams(window.location.search || '');
    const utmSource = (params.get('utm_source') || '').toLowerCase().trim();
    const utmMedium = (params.get('utm_medium') || '').toLowerCase().trim();
    const refParam = (params.get('ref') || '').toLowerCase().trim();
    const hasGclid = params.has('gclid');
    const hasFbclid = params.has('fbclid');
    const hasTtclid = params.has('ttclid');
    const hasIgshid = params.has('igshid');

    const rawRef = typeof document !== 'undefined' ? (document.referrer || '').trim() : '';
    let refHost = '';
    if (rawRef) {
      try {
        const u = new URL(rawRef);
        refHost = u.hostname.toLowerCase();
        if (refHost && refHost === window.location.hostname.toLowerCase()) {
          refHost = '';
        }
      } catch {
        refHost = rawRef.toLowerCase();
      }
    }

    const signal = `${utmSource} ${utmMedium} ${refParam} ${refHost}`.trim();

    if (
      /chatgpt|chat\.openai|openai\.com|perplexity\.ai|gemini\.google|bard\.google|claude\.ai|copilot\.microsoft|grok\.com|meta\.ai|phind\.com|you\.com|ai_search|aisearch/.test(
        signal
      )
    ) {
      channel = 'AI Search';
      refDomain = refHost || utmSource || 'ai-search';
    } else if (hasIgshid || /instagram\.com|l\.instagram|utm_source=ig\b|\big\b/.test(signal)) {
      channel = 'Instagram';
      refDomain = refHost || 'instagram.com';
    } else if (hasTtclid || /tiktok\.com|vm\.tiktok|vt\.tiktok/.test(signal)) {
      channel = 'TikTok';
      refDomain = refHost || 'tiktok.com';
    } else if (hasFbclid || /facebook\.com|fb\.com|m\.facebook|l\.facebook/.test(signal)) {
      channel = 'Facebook';
      refDomain = refHost || 'facebook.com';
    } else if (/whatsapp|wa\.me/.test(signal)) {
      channel = 'WhatsApp';
      refDomain = refHost || 'whatsapp.com';
    } else if (/youtube\.com|youtu\.be/.test(signal)) {
      channel = 'YouTube';
      refDomain = refHost || 'youtube.com';
    } else if (hasGclid || /(^|[.\s])google\./.test(signal) || utmSource === 'google') {
      channel = 'Google Search';
      refDomain = refHost || 'google.com';
    } else if (/bing\.com|duckduckgo\.com|yahoo\.com|yandex\.|baidu\.com/.test(signal)) {
      channel = 'Other Search';
      refDomain = refHost || utmSource;
    } else if (refHost) {
      channel = 'Other Referral';
      refDomain = refHost;
    } else if (utmSource) {
      channel = 'Other Referral';
      refDomain = utmSource;
    } else {
      channel = 'Direct Access';
      refDomain = '';
    }

    try {
      sessionStorage.setItem(SESSION_CHANNEL_KEY, channel);
      if (refDomain) sessionStorage.setItem(SESSION_REFERRER_KEY, refDomain);
    } catch {}
  } catch {}

  return { channel, domain: refDomain };
}

function detectDeviceType() {
  if (typeof navigator === 'undefined') return 'Desktop';
  const ua = (navigator.userAgent || '').toLowerCase();
  if (/tablet|ipad/i.test(ua)) return 'Tablet';
  if (/mobile|iphone|android/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function readAnalyticsStore() {
  if (typeof window === 'undefined') return createEmptyAnalyticsStore();
  try {
    const raw = localStorage.getItem(VISITOR_ANALYTICS_KEY);
    if (!raw) return createEmptyAnalyticsStore();
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.totalVisits >= 5000) {
      const fresh = createEmptyAnalyticsStore();
      localStorage.setItem(VISITOR_ANALYTICS_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return {
      ...createEmptyAnalyticsStore(),
      ...parsed,
    };
  } catch {
    return createEmptyAnalyticsStore();
  }
}

function writeAnalyticsStore(data) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(VISITOR_ANALYTICS_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event('sellsolar_analytics_updated'));
  } catch (err) {
    console.warn('Analytics write warning:', err);
  }
}

function getTodayYMD() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function touchActiveSession(data) {
  if (typeof window === 'undefined') return;
  try {
    let sid = sessionStorage.getItem(SESSION_ID_KEY);
    if (!sid) {
      sid = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      sessionStorage.setItem(SESSION_ID_KEY, sid);
    }
    const nowMs = Date.now();
    const cutoff = nowMs - 5 * 60 * 1000;
    const prevMap = data.activeSessions && typeof data.activeSessions === 'object' ? data.activeSessions : {};
    const cleaned = {};
    for (const [k, ts] of Object.entries(prevMap)) {
      if (Number(ts) >= cutoff) cleaned[k] = Number(ts);
    }
    cleaned[sid] = nowMs;
    data.activeSessions = cleaned;
  } catch {}
}

function getPakistanHour(dateInput = null) {
  const dt = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(dt.getTime())) return 0;
  try {
    const hStr = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      hour12: false,
    }).format(dt);
    const parsed = Number(hStr);
    if (Number.isFinite(parsed)) return parsed % 24;
  } catch {}
  return dt.getHours();
}

function formatHourShort(h) {
  const hr = ((Number(h) % 24) + 24) % 24;
  if (hr === 0) return '12a';
  if (hr < 12) return `${hr}a`;
  if (hr === 12) return '12p';
  return `${hr - 12}p`;
}

function formatHourLabel(h) {
  const hr = ((Number(h) % 24) + 24) % 24;
  const suffix = hr >= 12 ? 'PM' : 'AM';
  const h12 = hr % 12 === 0 ? 12 : hr % 12;
  return `${h12}:00 ${suffix}`;
}

function formatHourRange(h) {
  const start = formatHourLabel(h);
  const end = formatHourLabel((Number(h) + 1) % 24);
  return `${start} – ${end}`;
}

function ensureDailyRecord(data, dateStr) {
  if (!data.dailyRecords) data.dailyRecords = {};
  if (!data.dailyRecords[dateStr]) {
    data.dailyRecords[dateStr] = {
      visits: 0,
      uniqueVisitors: 0,
      pageVisits: {},
      hourlyVisits: {},
      trafficSources: { ...DEFAULT_TRAFFIC_CHANNELS },
      deviceShare: { Mobile: 0, Desktop: 0, Tablet: 0 },
      sessions: [],
      searches: {},
      actions: {},
    };
  }
  return data.dailyRecords[dateStr];
}

export function resetAllAnalyticsToZero() {
  if (typeof window === 'undefined') return;
  try {
    const zeroData = createEmptyAnalyticsStore();
    localStorage.setItem(VISITOR_ANALYTICS_KEY, JSON.stringify(zeroData));
    localStorage.removeItem(PRODUCT_VIEWS_KEY);
    localStorage.removeItem(INQUIRIES_COUNT_KEY);
    window.dispatchEvent(new Event('sellsolar_analytics_updated'));
    return zeroData;
  } catch (e) {
    console.warn('Failed to reset analytics:', e);
  }
}

export function recordUserActivity(type, details = {}) {
  if (typeof window === 'undefined' || !type) return;
  try {
    const data = readAnalyticsStore();
    const todayStr = getTodayYMD();
    const { channel } = detectTrafficChannel();
    const device = detectDeviceType();
    const cleanPath = String(details.path || window.location.pathname || '/');

    const entry = {
      id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      type: String(type),
      label: String(details.label || type),
      detail: String(details.detail || ''),
      path: cleanPath,
      channel,
      device,
      date: todayStr,
      timestamp: new Date().toISOString(),
    };

    if (!Array.isArray(data.activityLogs)) data.activityLogs = [];
    // Prevent identical duplicate logs within 2 seconds
    const prev = data.activityLogs[0];
    if (
      prev &&
      prev.type === entry.type &&
      prev.detail === entry.detail &&
      prev.path === entry.path &&
      Date.now() - new Date(prev.timestamp).getTime() < 2000
    ) {
      return;
    }

    data.activityLogs = [entry, ...data.activityLogs].slice(0, 400);
    const dayRec = ensureDailyRecord(data, todayStr);
    if (!dayRec.actions) dayRec.actions = {};
    dayRec.actions[entry.type] = (dayRec.actions[entry.type] || 0) + 1;
    touchActiveSession(data);

    writeAnalyticsStore(data);
  } catch (err) {
    console.warn('Activity log warning:', err);
  }
}

export function recordSearchQuery(rawTerm, meta = {}) {
  if (typeof window === 'undefined') return;
  const term = String(rawTerm || '').replace(/\s+/g, ' ').trim();
  if (term.length < 2) return;

  try {
    const data = readAnalyticsStore();
    const todayStr = getTodayYMD();
    const normalizedTerm = term.toLowerCase();
    const source = String(meta.source || 'Site Search');
    const category = String(meta.category || 'all');
    const matchedItem = String(meta.matchedItem || '');
    const cleanPath = String(meta.path || window.location.pathname || '/');
    const { channel } = detectTrafficChannel();

    if (!Array.isArray(data.searchLogs)) data.searchLogs = [];

    // Deduplicate identical search within 4 seconds
    const recentDup = data.searchLogs.find(
      (item) =>
        item.normalizedTerm === normalizedTerm &&
        item.source === source &&
        Date.now() - new Date(item.timestamp).getTime() < 4000
    );
    if (recentDup) return;

    const searchEntry = {
      id: `srch_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      term,
      normalizedTerm,
      source,
      category,
      matchedItem,
      channel,
      path: cleanPath,
      date: todayStr,
      timestamp: new Date().toISOString(),
    };

    data.searchLogs = [searchEntry, ...data.searchLogs].slice(0, 400);

    const dayRec = ensureDailyRecord(data, todayStr);
    if (!dayRec.searches) dayRec.searches = {};
    dayRec.searches[normalizedTerm] = {
      term,
      count: (dayRec.searches[normalizedTerm]?.count || 0) + 1,
      lastSource: source,
      lastCategory: category,
      lastTimestamp: searchEntry.timestamp,
    };

    // Log user activity inside the same write cycle
    if (!Array.isArray(data.activityLogs)) data.activityLogs = [];
    data.activityLogs = [
      {
        id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        type: 'search',
        label: `Searched "${term}"`,
        detail: `${source}${category && category !== 'all' ? ` · ${category}` : ''}${matchedItem ? ` → ${matchedItem}` : ''}`,
        path: cleanPath,
        channel,
        device: detectDeviceType(),
        date: todayStr,
        timestamp: searchEntry.timestamp,
      },
      ...data.activityLogs,
    ].slice(0, 400);

    if (!dayRec.actions) dayRec.actions = {};
    dayRec.actions.search = (dayRec.actions.search || 0) + 1;

    writeAnalyticsStore(data);

    trackEvent('search', {
      search_term: term,
      search_source: source,
      search_category: category,
    });
  } catch (err) {
    console.warn('Search record warning:', err);
  }
}

export function recordPageView(path = '/') {
  if (typeof window === 'undefined') return;
  try {
    const data = readAnalyticsStore();
    const todayStr = getTodayYMD();

    data.totalVisits = (data.totalVisits || 0) + 1;

    let sessionId = sessionStorage.getItem(SESSION_ID_KEY);
    const isNewSession = !sessionId;
    if (!sessionId) {
      sessionId = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      sessionStorage.setItem(SESSION_ID_KEY, sessionId);
      data.uniqueVisitors = (data.uniqueVisitors || 0) + 1;
    }

    if (!data.dailyVisits) data.dailyVisits = {};
    data.dailyVisits[todayStr] = (data.dailyVisits[todayStr] || 0) + 1;

    if (!data.pageVisits) data.pageVisits = {};
    const cleanPath = String(path || '/').split('?')[0] || '/';
    data.pageVisits[cleanPath] = (data.pageVisits[cleanPath] || 0) + 1;

    const { channel: detectedSource, domain: refDomain } = detectTrafficChannel();
    if (!data.trafficSources) {
      data.trafficSources = { ...DEFAULT_TRAFFIC_CHANNELS };
    }
    data.trafficSources[detectedSource] = (data.trafficSources[detectedSource] || 0) + 1;

    if (refDomain && isNewSession) {
      if (!data.referrerDomains) data.referrerDomains = {};
      data.referrerDomains[refDomain] = (data.referrerDomains[refDomain] || 0) + 1;
    }

    const detectedDev = detectDeviceType();
    if (!data.deviceShare) {
      data.deviceShare = { Mobile: 0, Desktop: 0, Tablet: 0 };
    }
    data.deviceShare[detectedDev] = (data.deviceShare[detectedDev] || 0) + 1;

    const dayRec = ensureDailyRecord(data, todayStr);
    dayRec.visits = (dayRec.visits || 0) + 1;
    if (sessionId && !dayRec.sessions.includes(sessionId)) {
      dayRec.sessions.push(sessionId);
      dayRec.uniqueVisitors = dayRec.sessions.length;
    }
    dayRec.pageVisits[cleanPath] = (dayRec.pageVisits[cleanPath] || 0) + 1;
    const pkHour = String(getPakistanHour());
    if (!data.hourlyVisits || typeof data.hourlyVisits !== 'object') data.hourlyVisits = {};
    data.hourlyVisits[pkHour] = (data.hourlyVisits[pkHour] || 0) + 1;
    if (!dayRec.hourlyVisits || typeof dayRec.hourlyVisits !== 'object') dayRec.hourlyVisits = {};
    dayRec.hourlyVisits[pkHour] = (dayRec.hourlyVisits[pkHour] || 0) + 1;
    if (!dayRec.trafficSources) dayRec.trafficSources = { ...DEFAULT_TRAFFIC_CHANNELS };
    dayRec.trafficSources[detectedSource] = (dayRec.trafficSources[detectedSource] || 0) + 1;
    dayRec.deviceShare[detectedDev] = (dayRec.deviceShare[detectedDev] || 0) + 1;

    // Record concise page visit activity (skip admin panel noise unless visited directly)
    if (!cleanPath.startsWith('/admin')) {
      if (!Array.isArray(data.activityLogs)) data.activityLogs = [];
      const prev = data.activityLogs[0];
      const nowIso = new Date().toISOString();
      if (!prev || prev.type !== 'page_view' || prev.path !== cleanPath || Date.now() - new Date(prev.timestamp).getTime() > 4000) {
        data.activityLogs = [
          {
            id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            type: 'page_view',
            label: `Visited ${formatRouteLabel(cleanPath)}`,
            detail: `${cleanPath} · Source: ${detectedSource}`,
            path: cleanPath,
            channel: detectedSource,
            device: detectedDev,
            date: todayStr,
            timestamp: nowIso,
          },
          ...data.activityLogs,
        ].slice(0, 400);
        if (!dayRec.actions) dayRec.actions = {};
        dayRec.actions.page_view = (dayRec.actions.page_view || 0) + 1;
      }
    }

    touchActiveSession(data);
    writeAnalyticsStore(data);
  } catch (err) {
    console.warn('Analytics record warning:', err);
  }
}

export function recordProductView(listingId, meta = {}) {
  if (!listingId || typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(PRODUCT_VIEWS_KEY);
    const viewsMap = raw ? JSON.parse(raw) : {};
    viewsMap[listingId] = (viewsMap[listingId] || 0) + 1;
    localStorage.setItem(PRODUCT_VIEWS_KEY, JSON.stringify(viewsMap));

    const listingsRaw = localStorage.getItem('sellsolar_custom_listings');
    if (listingsRaw) {
      const list = JSON.parse(listingsRaw);
      const updated = list.map((item) =>
        item.id === listingId ? { ...item, views_count: (item.views_count || 0) + 1 } : item
      );
      localStorage.setItem('sellsolar_custom_listings', JSON.stringify(updated));
    }

    recordUserActivity('product_view', {
      label: `Viewed Equipment Listing`,
      detail: meta?.title ? `${meta.title}${meta.city ? ` (${meta.city})` : ''}` : `Listing ID: ${listingId}`,
      path: `/listing/${listingId}`,
    });
    trackEvent('view_item', { item_id: String(listingId), item_name: meta?.title || '' });
  } catch (err) {
    console.warn('Product view record warning:', err);
  }
}

export function recordProductInquiry(listingId, channel = 'whatsapp', meta = {}) {
  if (!listingId || typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(INQUIRIES_COUNT_KEY);
    const inquiriesMap = raw ? JSON.parse(raw) : {};
    if (!inquiriesMap[listingId]) {
      inquiriesMap[listingId] = { total: 0, whatsapp: 0, phone: 0, form: 0 };
    }
    inquiriesMap[listingId].total = (inquiriesMap[listingId].total || 0) + 1;
    inquiriesMap[listingId][channel] = (inquiriesMap[listingId][channel] || 0) + 1;
    localStorage.setItem(INQUIRIES_COUNT_KEY, JSON.stringify(inquiriesMap));

    recordUserActivity('inquiry', {
      label: `Contacted Seller via ${String(channel).toUpperCase()}`,
      detail: meta?.title ? `${meta.title} (${listingId})` : `Listing ${listingId}`,
      path: `/listing/${listingId}`,
    });
    trackEvent('generate_lead', { item_id: String(listingId), contact_channel: channel });
  } catch (err) {
    console.warn('Inquiry record warning:', err);
  }
}

function mergeTrafficBuckets(rawSources = {}) {
  const merged = { ...DEFAULT_TRAFFIC_CHANNELS };
  for (const [key, val] of Object.entries(rawSources || {})) {
    const norm = normalizeChannelName(key);
    merged[norm] = (merged[norm] || 0) + (Number(val) || 0);
  }
  return merged;
}

export function getAnalyticsSummary(listings = [], dateFilter = 'all', customStart = null, customEnd = null) {
  let store = createEmptyAnalyticsStore();
  let productViewsMap = {};
  let productInquiriesMap = {};

  if (typeof window !== 'undefined') {
    try {
      store = readAnalyticsStore();
      const pvRaw = localStorage.getItem(PRODUCT_VIEWS_KEY);
      if (pvRaw) productViewsMap = JSON.parse(pvRaw);
      const inqRaw = localStorage.getItem(INQUIRIES_COUNT_KEY);
      if (inqRaw) productInquiriesMap = JSON.parse(inqRaw);
    } catch {}
  }

  const totalVisits = store.totalVisits || 0;
  const uniqueVisitors = store.uniqueVisitors || 0;
  const todayStr = getTodayYMD();
  const dailyVisits = { ...(store.dailyVisits || {}) };
  const todayVisits = dailyVisits[todayStr] || 0;
  const pageVisits = { ...(store.pageVisits || {}) };
  const trafficSources = mergeTrafficBuckets(store.trafficSources);
  const deviceShare = { Mobile: 0, Desktop: 0, Tablet: 0, ...(store.deviceShare || {}) };

  const enrichedListings = (listings || []).map((item) => {
    const trackedViews = productViewsMap[item.id] || 0;
    const totalViews = trackedViews;
    const trackedInq = (productInquiriesMap[item.id] && productInquiriesMap[item.id].total) || 0;
    return {
      ...item,
      totalViews,
      inquiriesCount: trackedInq,
    };
  });

  const topViewedProducts = [...enrichedListings].sort((a, b) => b.totalViews - a.totalViews);
  const totalProductViews = enrichedListings.reduce((sum, item) => sum + (item.totalViews || 0), 0);
  const totalInquiries = enrichedListings.reduce((sum, item) => sum + (item.inquiriesCount || 0), 0);
  const totalFeatured = enrichedListings.filter((item) => !!item.is_featured).length;
  const totalHotSell = enrichedListings.filter((item) => !!item.is_hot_sell).length;

  const dateRange = getDateRange(dateFilter, customStart, customEnd);
  let filteredTotalVisits = totalVisits;
  let filteredUniqueVisitors = uniqueVisitors;
  let filteredPageVisits = { ...pageVisits };
  let filteredTrafficSources = { ...trafficSources };
  let filteredDeviceShare = { ...deviceShare };

  const dRecs = store?.dailyRecords || {};
  const inDateRange = (dStr) => {
    if (!dateRange.start || !dateRange.end) return true;
    return dStr >= dateRange.start && dStr <= dateRange.end;
  };

  if (dateRange.start && dateRange.end) {
    let rangeVisits = 0;
    let rangeUnique = 0;
    const rangePages = {};
    const rangeSources = { ...DEFAULT_TRAFFIC_CHANNELS };
    const rangeDevices = { Mobile: 0, Desktop: 0, Tablet: 0 };
    let hasGranularData = false;

    for (const [dStr, rec] of Object.entries(dRecs)) {
      if (inDateRange(dStr)) {
        hasGranularData = true;
        rangeVisits += rec.visits || 0;
        rangeUnique += rec.uniqueVisitors || rec.sessions?.length || 0;
        for (const [p, c] of Object.entries(rec.pageVisits || {})) {
          rangePages[p] = (rangePages[p] || 0) + c;
        }
        const recChannels = mergeTrafficBuckets(rec.trafficSources || {});
        for (const [s, c] of Object.entries(recChannels)) {
          rangeSources[s] = (rangeSources[s] || 0) + c;
        }
        for (const [dev, c] of Object.entries(rec.deviceShare || {})) {
          rangeDevices[dev] = (rangeDevices[dev] || 0) + c;
        }
      }
    }

    if (!hasGranularData) {
      for (const [dStr, cnt] of Object.entries(dailyVisits)) {
        if (inDateRange(dStr)) rangeVisits += cnt;
      }
      if (dateRange.start === todayStr && dateRange.end === todayStr && rangeVisits === 0 && todayVisits > 0) {
        rangeVisits = todayVisits;
      }
      const ratio = totalVisits > 0 ? rangeVisits / totalVisits : 0;
      rangeUnique = Math.round(uniqueVisitors * ratio);
      for (const [p, c] of Object.entries(pageVisits)) {
        rangePages[p] = Math.round(c * ratio);
      }
      for (const [s, c] of Object.entries(trafficSources)) {
        rangeSources[s] = Math.round(c * ratio);
      }
      for (const [dev, c] of Object.entries(deviceShare)) {
        rangeDevices[dev] = Math.round(c * ratio);
      }
    }

    filteredTotalVisits = rangeVisits;
    filteredUniqueVisitors = rangeUnique;
    filteredPageVisits = rangePages;
    filteredTrafficSources = rangeSources;
    filteredDeviceShare = rangeDevices;
  }

  // Top Visited Pages across selected range
  const topVisitedPages = Object.entries(filteredPageVisits)
    .filter(([, count]) => count > 0 || dateFilter === 'all')
    .map(([path, count]) => ({
      path,
      label: formatRouteLabel(path),
      count,
      percentage: filteredTotalVisits > 0 ? Math.round((count / filteredTotalVisits) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // Daily Most-Viewed Pages breakdown (sorted newest day first)
  const dailyTopPages = Object.entries(dRecs)
    .filter(([dStr]) => inDateRange(dStr))
    .map(([date, rec]) => {
      const entries = Object.entries(rec.pageVisits || {})
        .filter(([, c]) => c > 0)
        .sort((a, b) => b[1] - a[1]);
      const [topPath = '/', topCount = 0] = entries[0] || [];
      const dayVisits = rec.visits || 0;
      return {
        date,
        totalVisits: dayVisits,
        uniqueVisitors: rec.uniqueVisitors || rec.sessions?.length || 0,
        topPagePath: entries.length > 0 ? topPath : '—',
        topPageLabel: entries.length > 0 ? formatRouteLabel(topPath) : 'No visits',
        topPageCount: topCount,
        topPageShare: dayVisits > 0 ? Math.round((topCount / dayVisits) * 100) : 0,
        pages: entries.slice(0, 5).map(([p, c]) => ({
          path: p,
          label: formatRouteLabel(p),
          count: c,
        })),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const todayRec = dRecs[todayStr];
  const todayPageEntries = Object.entries(todayRec?.pageVisits || {})
    .filter(([, c]) => c > 0)
    .sort((a, b) => b[1] - a[1]);
  const todayTopPage = todayPageEntries.length
    ? {
        path: todayPageEntries[0][0],
        label: formatRouteLabel(todayPageEntries[0][0]),
        count: todayPageEntries[0][1],
        share: todayVisits > 0 ? Math.round((todayPageEntries[0][1] / todayVisits) * 100) : 100,
      }
    : null;

  // Filtered Search Logs & Top Searches
  const allSearchLogs = Array.isArray(store.searchLogs) ? store.searchLogs : [];
  const filteredSearchLogs = allSearchLogs.filter((s) => inDateRange(s.date || String(s.timestamp || '').slice(0, 10)));
  const searchCountsMap = new Map();
  filteredSearchLogs.forEach((item) => {
    const key = item.normalizedTerm || String(item.term || '').toLowerCase().trim();
    if (!key) return;
    const prev = searchCountsMap.get(key);
    if (!prev) {
      searchCountsMap.set(key, {
        term: item.term,
        count: 1,
        lastSearchedAt: item.timestamp,
        lastSource: item.source || 'Site Search',
        lastCategory: item.category || 'all',
        sources: new Set([item.source || 'Site Search']),
      });
    } else {
      prev.count += 1;
      if (item.timestamp > prev.lastSearchedAt) {
        prev.lastSearchedAt = item.timestamp;
        prev.term = item.term;
        prev.lastSource = item.source || prev.lastSource;
        prev.lastCategory = item.category || prev.lastCategory;
      }
      if (item.source) prev.sources.add(item.source);
    }
  });

  const totalSearchesCount = filteredSearchLogs.length;
  const topSearches = Array.from(searchCountsMap.values())
    .map((entry) => ({
      term: entry.term,
      count: entry.count,
      percentage: totalSearchesCount > 0 ? Math.round((entry.count / totalSearchesCount) * 100) : 0,
      lastSearchedAt: entry.lastSearchedAt,
      lastSource: entry.lastSource,
      lastCategory: entry.lastCategory,
      sources: Array.from(entry.sources),
    }))
    .sort((a, b) => b.count - a.count || b.lastSearchedAt.localeCompare(a.lastSearchedAt));

  // Filtered User Activity Logs
  const allActivities = Array.isArray(store.activityLogs) ? store.activityLogs : [];
  const recentActivities = allActivities.filter((a) => inDateRange(a.date || String(a.timestamp || '').slice(0, 10)));
  const activityCountsByType = {};
  recentActivities.forEach((a) => {
    activityCountsByType[a.type] = (activityCountsByType[a.type] || 0) + 1;
  });

  // Top Referrer Domains
  const topReferrers = Object.entries(store.referrerDomains || {})
    .map(([domain, count]) => ({ domain, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const totalDev =
    (filteredDeviceShare.Mobile || 0) +
    (filteredDeviceShare.Desktop || 0) +
    (filteredDeviceShare.Tablet || 0);
  const devicePercentages = {
    mobile: totalDev > 0 ? Math.round(((filteredDeviceShare.Mobile || 0) / totalDev) * 100) : 0,
    desktop: totalDev > 0 ? Math.round(((filteredDeviceShare.Desktop || 0) / totalDev) * 100) : 0,
    tablet: totalDev > 0 ? Math.round(((filteredDeviceShare.Tablet || 0) / totalDev) * 100) : 0,
  };

  const productRatio = totalVisits > 0 ? filteredTotalVisits / totalVisits : 1;
  const filteredProductViews = Math.round(totalProductViews * productRatio);

  // Build continuous daily series for charts
  const parseYmdLocal = (ymd) => {
    const [yy, mm, dd] = String(ymd).split('-').map(Number);
    return new Date(yy, (mm || 1) - 1, dd || 1);
  };
  const fmtYmdLocal = (dt) => {
    const yy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const dd = String(dt.getDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  };
  const fmtShortLabel = (dt) =>
    dt.toLocaleDateString('en-PK', { day: 'numeric', month: 'short' });

  let seriesStartStr = dateRange.start;
  let seriesEndStr = dateRange.end || todayStr;
  if (!seriesStartStr) {
    const recordedDates = Object.keys(dRecs).sort();
    const defaultStart = new Date();
    defaultStart.setDate(defaultStart.getDate() - 6);
    const defaultStartStr = fmtYmdLocal(defaultStart);
    seriesStartStr = recordedDates.length > 0 && recordedDates[0] < defaultStartStr
      ? recordedDates[0]
      : defaultStartStr;
    // Cap default chart window at 30 days so lines remain crisp
    const maxWindowStart = new Date();
    maxWindowStart.setDate(maxWindowStart.getDate() - 29);
    const maxWindowStr = fmtYmdLocal(maxWindowStart);
    if (seriesStartStr < maxWindowStr) seriesStartStr = maxWindowStr;
  }

  const dailyChartSeries = [];
  if (seriesStartStr && seriesEndStr) {
    const cursor = parseYmdLocal(seriesStartStr);
    const endDt = parseYmdLocal(seriesEndStr);
    let safety = 0;
    while (cursor <= endDt && safety < 62) {
      safety += 1;
      const ymd = fmtYmdLocal(cursor);
      const rec = dRecs[ymd];
      const dayPages = rec?.pageVisits || {};
      const sortedPages = Object.entries(dayPages)
        .filter(([, c]) => c > 0)
        .sort((a, b) => b[1] - a[1]);
      const topEntry = sortedPages[0];
      const dayPageViews = rec?.visits || dailyVisits[ymd] || 0;
      const daySessions = rec?.uniqueVisitors || rec?.sessions?.length || (dayPageViews > 0 ? 1 : 0);
      const daySearchCount = Object.values(rec?.searches || {}).reduce(
        (sum, s) => sum + (Number(s?.count) || 0),
        0
      );
      dailyChartSeries.push({
        date: ymd,
        shortLabel: fmtShortLabel(cursor),
        pageViews: dayPageViews,
        sessions: daySessions,
        searches: daySearchCount,
        topPagePath: topEntry ? topEntry[0] : '—',
        topPageLabel: topEntry ? formatRouteLabel(topEntry[0]) : 'No visits',
        topPageCount: topEntry ? topEntry[1] : 0,
      });
      cursor.setDate(cursor.getDate() + 1);
    }
  }

  // Rolling 7d / 30d totals for footer metrics
  const nowCutoff7 = new Date();
  nowCutoff7.setDate(nowCutoff7.getDate() - 6);
  const start7Str = fmtYmdLocal(nowCutoff7);
  const nowCutoff30 = new Date();
  nowCutoff30.setDate(nowCutoff30.getDate() - 29);
  const start30Str = fmtYmdLocal(nowCutoff30);

  let last7DaysVisits = 0;
  let last7DaysUnique = 0;
  let last30DaysVisits = 0;
  let last30DaysUnique = 0;
  for (const [dStr, rec] of Object.entries(dRecs)) {
    const v = rec?.visits || 0;
    const u = rec?.uniqueVisitors || rec?.sessions?.length || 0;
    if (dStr >= start7Str && dStr <= todayStr) {
      last7DaysVisits += v;
      last7DaysUnique += u;
    }
    if (dStr >= start30Str && dStr <= todayStr) {
      last30DaysVisits += v;
      last30DaysUnique += u;
    }
  }

  // Real active sessions in past 5 minutes
  const cutoff5m = Date.now() - 5 * 60 * 1000;
  const activeNowCount = Object.values(store.activeSessions || {}).filter(
    (ts) => Number(ts) >= cutoff5m
  ).length;

  const viewsPerSession =
    filteredUniqueVisitors > 0
      ? Number((filteredTotalVisits / filteredUniqueVisitors).toFixed(1))
      : 0;

  // Build 24-hour Pakistan Time (PKT) traffic distribution for peak-hour graphic
  const hourlyBuckets = Array(24).fill(0);
  if (dateRange.start && dateRange.end) {
    for (const [dStr, rec] of Object.entries(dRecs)) {
      if (inDateRange(dStr) && rec?.hourlyVisits) {
        for (const [hKey, cnt] of Object.entries(rec.hourlyVisits)) {
          const h = Number(hKey);
          if (Number.isInteger(h) && h >= 0 && h < 24) {
            hourlyBuckets[h] += Number(cnt) || 0;
          }
        }
      }
    }
  } else {
    for (const [hKey, cnt] of Object.entries(store.hourlyVisits || {})) {
      const h = Number(hKey);
      if (Number.isInteger(h) && h >= 0 && h < 24) {
        hourlyBuckets[h] += Number(cnt) || 0;
      }
    }
    if (hourlyBuckets.every((c) => c === 0)) {
      for (const rec of Object.values(dRecs)) {
        if (rec?.hourlyVisits) {
          for (const [hKey, cnt] of Object.entries(rec.hourlyVisits)) {
            const h = Number(hKey);
            if (Number.isInteger(h) && h >= 0 && h < 24) {
              hourlyBuckets[h] += Number(cnt) || 0;
            }
          }
        }
      }
    }
  }

  // Fallback for visits recorded in activityLogs before hourlyVisits tracking
  if (hourlyBuckets.every((c) => c === 0) && recentActivities.length > 0) {
    recentActivities.forEach((act) => {
      if (act?.type === 'page_view' && act?.timestamp) {
        const h = getPakistanHour(act.timestamp);
        if (h >= 0 && h < 24) hourlyBuckets[h] += 1;
      }
    });
  }

  const totalHourlyVisits = hourlyBuckets.reduce((s, c) => s + c, 0);
  const maxHourlyVisits = Math.max(0, ...hourlyBuckets);
  const hourlyTraffic = hourlyBuckets.map((visits, hour) => ({
    hour,
    shortLabel: formatHourShort(hour),
    label: formatHourLabel(hour),
    fullRange: formatHourRange(hour),
    visits,
    percentage: totalHourlyVisits > 0 ? Math.round((visits / totalHourlyVisits) * 100) : 0,
    isPeak: maxHourlyVisits > 0 && visits === maxHourlyVisits,
  }));

  const peakHourEntry =
    maxHourlyVisits > 0
      ? hourlyTraffic.find((h) => h.visits === maxHourlyVisits) || null
      : null;

  const sumHoursRange = (hoursList) => hoursList.reduce((acc, hr) => acc + (hourlyBuckets[hr] || 0), 0);
  const morningCount = sumHoursRange([6, 7, 8, 9, 10, 11]);
  const afternoonCount = sumHoursRange([12, 13, 14, 15, 16]);
  const eveningCount = sumHoursRange([17, 18, 19, 20]);
  const nightCount = sumHoursRange([21, 22, 23, 0, 1, 2, 3, 4, 5]);
  const timeOfDayBreakdown = [
    { id: 'morning', label: 'Morning', window: '6 AM – 12 PM', visits: morningCount, share: totalHourlyVisits > 0 ? Math.round((morningCount / totalHourlyVisits) * 100) : 0 },
    { id: 'afternoon', label: 'Afternoon', window: '12 PM – 5 PM', visits: afternoonCount, share: totalHourlyVisits > 0 ? Math.round((afternoonCount / totalHourlyVisits) * 100) : 0 },
    { id: 'evening', label: 'Evening', window: '5 PM – 9 PM', visits: eveningCount, share: totalHourlyVisits > 0 ? Math.round((eveningCount / totalHourlyVisits) * 100) : 0 },
    { id: 'night', label: 'Night', window: '9 PM – 6 AM', visits: nightCount, share: totalHourlyVisits > 0 ? Math.round((nightCount / totalHourlyVisits) * 100) : 0 },
  ];

  const peakHourSummary = peakHourEntry
    ? {
        hasData: true,
        hour: peakHourEntry.hour,
        label: peakHourEntry.label,
        fullRange: peakHourEntry.fullRange,
        visits: peakHourEntry.visits,
        share: peakHourEntry.percentage,
        totalHourlyVisits,
      }
    : {
        hasData: false,
        hour: null,
        label: 'No data yet',
        fullRange: '—',
        visits: 0,
        share: 0,
        totalHourlyVisits: 0,
      };

  return {
    totalVisits: filteredTotalVisits,
    allTimeTotalVisits: totalVisits,
    uniqueVisitors: filteredUniqueVisitors,
    viewsPerSession,
    activeNowCount,
    todayVisits,
    last7DaysVisits,
    last7DaysUnique,
    last30DaysVisits,
    last30DaysUnique,
    todayTopPage,
    dailyVisits,
    dailyChartSeries,
    hourlyTraffic,
    peakHourSummary,
    timeOfDayBreakdown,
    dailyTopPages,
    topVisitedPages,
    trafficSources: filteredTrafficSources,
    topReferrers,
    deviceShare: filteredDeviceShare,
    devicePercentages,
    totalProductViews: filteredProductViews,
    allTimeProductViews: totalProductViews,
    totalInquiries,
    totalFeatured,
    totalHotSell,
    topViewedProducts,
    topSearches,
    recentSearches: filteredSearchLogs.slice(0, 50),
    totalSearchesCount,
    recentActivities: recentActivities.slice(0, 80),
    activityCountsByType,
    activeFilter: dateFilter,
    activeFilterLabel: dateRange.label,
    dateRange,
  };
}
