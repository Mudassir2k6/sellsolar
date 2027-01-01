'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  ChartColumn,
  Search,
  Globe,
  Sparkles,
  Calendar,
  Eye,
  Users,
  Clock,
  Tag,
  Wrench,
  RotateCcw,
  Flame,
  CheckCircle2,
  ExternalLink,
  Activity,
  TrendingUp,
  FileText,
  MessageSquare,
  Smartphone,
  Monitor,
  Tablet,
  ShieldCheck,
  ArrowUpRight,
  Save,
} from 'lucide-react';
import {
  getGoogleIntegrationsStatus,
  syncGoogleAnalyticsConfig,
  syncGoogleVerificationTag,
} from '../lib/analytics';

const CHANNEL_STYLE_MAP = {
  'Google Search': { badge: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300', bar: 'bg-blue-500', short: 'G' },
  'AI Search': { badge: 'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300', bar: 'bg-violet-500', short: 'AI' },
  Instagram: { badge: 'bg-pink-100 text-pink-700 dark:bg-pink-950/70 dark:text-pink-300', bar: 'bg-pink-500', short: 'IG' },
  TikTok: { badge: 'bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100', bar: 'bg-slate-800 dark:bg-slate-300', short: 'TT' },
  Facebook: { badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300', bar: 'bg-indigo-500', short: 'FB' },
  WhatsApp: { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300', bar: 'bg-emerald-500', short: 'WA' },
  YouTube: { badge: 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300', bar: 'bg-red-500', short: 'YT' },
  'Other Search': { badge: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300', bar: 'bg-cyan-500', short: 'SR' },
  'Direct Access': { badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300', bar: 'bg-amber-500', short: 'DA' },
  'Other Referral': { badge: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300', bar: 'bg-gray-500', short: 'RF' },
};

const ACTIVITY_BADGE_MAP = {
  page_view: { label: 'Page Visit', cls: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300' },
  search: { label: 'Search', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300' },
  product_view: { label: 'Product View', cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300' },
  quotation: { label: 'Quotation', cls: 'bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300' },
  inquiry: { label: 'Seller Contact', cls: 'bg-pink-100 text-pink-700 dark:bg-pink-950/70 dark:text-pink-300' },
  install_lead: { label: 'Install Lead', cls: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300' },
  ad_post: { label: 'Ad Action', cls: 'bg-teal-100 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300' },
  auth: { label: 'Account', cls: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
};

function formatDateTimePK(isoStr) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return String(isoStr);
  return d.toLocaleString('en-PK', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDayLabel(ymd) {
  if (!ymd) return '—';
  const parts = String(ymd).split('-');
  if (parts.length !== 3) return ymd;
  const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dt.getTime())) return ymd;
  return dt.toLocaleDateString('en-PK', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
}

export default function AdminAnalyticsPanel({
  analytics,
  analyticsDateFilter,
  setAnalyticsDateFilter,
  analyticsCustomStart,
  setAnalyticsCustomStart,
  analyticsCustomEnd,
  setAnalyticsCustomEnd,
  resetAllAnalyticsToZero,
  setAnalyticsTick,
  installationRequests = [],
  pendingLeadsCount = 0,
  quotationDownloads = [],
  inboxMessages = [],
  selectTab,
  showToast,
  settings = {},
  updateSiteSettings,
  handleToggleFeatured,
  handleToggleHotSell,
  handleToggleSold,
  featuredStatusText,
  getEquipmentFallbackImage,
  formatPrice,
  CATEGORIES = {},
}) {
  const [gaIdInput, setGaIdInput] = useState(settings?.gaMeasurementId || '');
  const [gscTokenInput, setGscTokenInput] = useState(settings?.gscVerificationToken || '');
  const [gscPropertyInput, setGscPropertyInput] = useState(settings?.gscPropertyUrl || 'https://sellsolar.pk');
  const [savingGoogle, setSavingGoogle] = useState(false);
  const [activityFilter, setActivityFilter] = useState('all');

  useEffect(() => {
    setGaIdInput(settings?.gaMeasurementId || '');
    setGscTokenInput(settings?.gscVerificationToken || '');
    setGscPropertyInput(settings?.gscPropertyUrl || 'https://sellsolar.pk');
  }, [settings?.gaMeasurementId, settings?.gscVerificationToken, settings?.gscPropertyUrl]);

  const googleStatus = useMemo(
    () =>
      getGoogleIntegrationsStatus({
        gaMeasurementId: gaIdInput || settings?.gaMeasurementId,
        gscVerificationToken: gscTokenInput || settings?.gscVerificationToken,
        gscPropertyUrl: gscPropertyInput || settings?.gscPropertyUrl,
      }),
    [gaIdInput, gscTokenInput, gscPropertyInput, settings?.gaMeasurementId, settings?.gscVerificationToken, settings?.gscPropertyUrl]
  );

  const handleSaveGoogleIntegrations = async (e) => {
    e?.preventDefault();
    const cleanGa = String(gaIdInput || '').trim().toUpperCase();
    if (cleanGa && !/^(G|GT)-[A-Z0-9]{6,}$/i.test(cleanGa)) {
      showToast?.({
        title: 'Invalid GA4 Measurement ID',
        message: 'Measurement ID should look like G-XXXXXXXXXX.',
        type: 'error',
      });
      return;
    }
    setSavingGoogle(true);
    try {
      const nextPayload = {
        ...settings,
        gaMeasurementId: cleanGa,
        gscVerificationToken: String(gscTokenInput || '').trim(),
        gscPropertyUrl: String(gscPropertyInput || 'https://sellsolar.pk').trim() || 'https://sellsolar.pk',
      };
      if (cleanGa) syncGoogleAnalyticsConfig(cleanGa);
      if (nextPayload.gscVerificationToken) syncGoogleVerificationTag(nextPayload.gscVerificationToken);
      const res = await Promise.resolve(updateSiteSettings?.(nextPayload));
      showToast?.({
        title: res?.ok ? 'Google Analytics & Search Console Saved Live' : 'Saved Locally',
        message: cleanGa
          ? `GA4 (${cleanGa}) and Search Console verification updated across the site.`
          : 'Google integration settings updated.',
        type: res?.ok ? 'success' : 'info',
      });
    } catch {
      showToast?.({
        title: 'Save Failed',
        message: 'Could not persist Google settings.',
        type: 'error',
      });
    } finally {
      setSavingGoogle(false);
    }
  };

  // Merge tracked browser user actions with live cross-device platform actions (Quotations, Installation Leads, Inbox)
  const mergedActivityTimeline = useMemo(() => {
    const tracked = (analytics?.recentActivities || []).map((a) => ({
      ...a,
      origin: 'Website Tracker',
    }));

    const rangeStart = analytics?.dateRange?.start;
    const rangeEnd = analytics?.dateRange?.end;
    const inRange = (iso) => {
      if (!rangeStart || !rangeEnd) return true;
      const d = String(iso || '').slice(0, 10);
      if (!d) return true;
      return d >= rangeStart && d <= rangeEnd;
    };

    const quoteItems = (quotationDownloads || [])
      .filter((q) => inRange(q?.created_at || q?.timestamp))
      .slice(0, 40)
      .map((q, idx) => ({
        id: `q_${q.id || q.quotation_ref || idx}`,
        type: 'quotation',
        label: `Requested ${q.system_kw || '?'}kW ${String(q.system_type || 'Solar').toUpperCase()} Quote`,
        detail: `${q.customer_name || 'Customer'} (${q.customer_phone || 'Verified'}) · ${q.city || 'Pakistan'} · ${formatPrice?.(q.total_amount || 0) || ''}`,
        path: '/calculator',
        channel: q.channel || 'Quote',
        timestamp: q.created_at || q.timestamp || new Date().toISOString(),
        origin: 'Synced Quote',
      }));

    const installItems = (installationRequests || [])
      .filter((l) => inRange(l?.created_at || l?.date))
      .slice(0, 30)
      .map((l, idx) => ({
        id: `inst_${l.id || idx}`,
        type: 'install_lead',
        label: `Submitted Turnkey Solar Survey (${l.systemSize || l.system_size || 'Custom'})`,
        detail: `${l.fullName || l.name || 'Customer'} · ${l.city || 'Pakistan'}`,
        path: '/install',
        channel: 'Turnkey Form',
        timestamp: l.created_at || l.date || new Date().toISOString(),
        origin: 'Install Lead',
      }));

    const msgItems = (inboxMessages || [])
      .filter((m) => inRange(m?.created_at || m?.date))
      .slice(0, 30)
      .map((m, idx) => ({
        id: `msg_${m.id || idx}`,
        type: 'inquiry',
        label: `Sent Inquiry: ${m.subject || m.category || 'Support / Equipment'}`,
        detail: `${m.senderName || m.sender_name || m.senderEmail || 'Visitor'}`,
        path: '/',
        channel: 'Website Inbox',
        timestamp: m.created_at || m.date || new Date().toISOString(),
        origin: 'Inbox',
      }));

    const combined = [...tracked, ...quoteItems, ...installItems, ...msgItems];
    combined.sort((a, b) => String(b.timestamp || '').localeCompare(String(a.timestamp || '')));
    if (activityFilter === 'all') return combined.slice(0, 80);
    return combined.filter((item) => item.type === activityFilter).slice(0, 80);
  }, [analytics, quotationDownloads, installationRequests, inboxMessages, activityFilter, formatPrice]);

  const trafficEntries = useMemo(() => {
    const src = analytics?.trafficSources || {};
    return Object.entries(src).sort((a, b) => (b[1] || 0) - (a[1] || 0));
  }, [analytics?.trafficSources]);

  const totalTrafficHits = useMemo(
    () => trafficEntries.reduce((sum, [, cnt]) => sum + (Number(cnt) || 0), 0),
    [trafficEntries]
  );

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
            <ChartColumn className="h-6 w-6 text-amber-500" />
            Google Analytics, Search Console & Traffic Intelligence
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Live GA4 & Search Console setup, channel attribution (Google, AI Search, Instagram, TikTok, Direct), daily top pages, searches, and user actions.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Do you want to reset all visitor traffic, page views, searches, and activity statistics to 0? (Real installation leads & quotations remain safely kept)'
                )
              ) {
                resetAllAnalyticsToZero();
                setAnalyticsTick((p) => p + 1);
                showToast?.({
                  title: 'Analytics Reset to 0',
                  message: 'Visitor traffic, searches, daily page counters, and activity logs have been reset to 0.',
                  type: 'success',
                });
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-rose-500" />
            <span>Reset Traffic to 0</span>
          </button>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Tracking Active
          </span>
        </div>
      </div>

      {/* SECTION 1: GOOGLE ANALYTICS 4 (GA4) & GOOGLE SEARCH CONSOLE HUB */}
      <form
        onSubmit={handleSaveGoogleIntegrations}
        className="rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-gradient-to-br from-white via-blue-50/30 to-white dark:from-gray-900 dark:via-blue-950/20 dark:to-gray-900 p-5 shadow-xs space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
              <Globe className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Google Analytics (GA4) & Google Search Console
            </h2>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
              Connect your live GA4 Measurement ID and Google Search Console verification tag directly from the Admin Panel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                googleStatus.isGaConfigured
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                  : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
              }`}
            >
              {googleStatus.isGaConfigured ? `GA4 Connected (${googleStatus.measurementId})` : 'GA4 Measurement ID Needed'}
            </span>
            <span
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                googleStatus.isGscConfigured
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                  : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
              }`}
            >
              {googleStatus.isGscConfigured ? 'Search Console Tag Active' : 'GSC Verification Tag Needed'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block mb-1">
              Google Analytics 4 Measurement ID
            </label>
            <input
              type="text"
              value={gaIdInput}
              onChange={(e) => setGaIdInput(e.target.value)}
              placeholder="G-XXXXXXXXXX"
              className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block mb-1">
              Google Search Console Verification Code
            </label>
            <input
              type="text"
              value={gscTokenInput}
              onChange={(e) => setGscTokenInput(e.target.value)}
              placeholder="Paste verification code or full <meta> tag"
              className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block mb-1">
              Search Console Property URL
            </label>
            <input
              type="url"
              value={gscPropertyInput}
              onChange={(e) => setGscPropertyInput(e.target.value)}
              placeholder="https://sellsolar.pk"
              className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <a
              href="https://analytics.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-bold text-gray-700 dark:text-gray-200 hover:border-blue-400"
            >
              Open Google Analytics <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={`https://search.google.com/search-console?resource_id=${encodeURIComponent(googleStatus.propertyUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-bold text-gray-700 dark:text-gray-200 hover:border-blue-400"
            >
              Open Search Console <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 font-bold text-emerald-700 dark:text-emerald-300"
            >
              <ShieldCheck className="h-3 w-3" /> Sitemap XML Ready
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-bold text-gray-600 dark:text-gray-300"
            >
              robots.txt
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800 font-bold text-violet-700 dark:text-violet-300"
            >
              <Sparkles className="h-3 w-3" /> llms.txt (AI Search SEO)
            </a>
          </div>

          <button
            type="submit"
            disabled={savingGoogle}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {savingGoogle ? 'Saving...' : 'Save & Activate GA4 / GSC'}
          </button>
        </div>
      </form>

      {/* Date Filter Bar */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <Calendar className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <span>Date Range Filter</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                  {analytics.activeFilterLabel || 'All Time'}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Filter traffic channels, daily most-viewed pages, top searches, and user actions by date.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Time' },
              { id: 'today', label: 'Today' },
              { id: 'last_day', label: 'Yesterday' },
              { id: 'last_week', label: 'Last 7 Days' },
              { id: 'this_month', label: 'This Month' },
              { id: 'last_month', label: 'Last Month' },
              { id: 'custom', label: 'Custom Range' },
            ].map((pill) => {
              const isActive = analyticsDateFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setAnalyticsDateFilter(pill.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-white shadow-xs ring-2 ring-amber-300 dark:ring-amber-700'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {analyticsDateFilter === 'custom' && (
          <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">From:</label>
              <input
                type="date"
                value={analyticsCustomStart}
                onChange={(e) => setAnalyticsCustomStart(e.target.value)}
                className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">To:</label>
              <input
                type="date"
                value={analyticsCustomEnd}
                onChange={(e) => setAnalyticsCustomEnd(e.target.value)}
                className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            {(analyticsCustomStart || analyticsCustomEnd) && (
              <button
                type="button"
                onClick={() => {
                  setAnalyticsCustomStart('');
                  setAnalyticsCustomEnd('');
                }}
                className="text-xs text-rose-500 hover:underline font-semibold cursor-pointer"
              >
                Clear Dates
              </button>
            )}
          </div>
        )}
      </div>

      {/* SECTION 2: KPI CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Visits</span>
            <Eye className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-gray-900 dark:text-white mt-1.5">
            {(analytics.totalVisits || 0).toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-semibold">
            {analytics.todayVisits || 0} visits today
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Unique Visitors</span>
            <Users className="h-4 w-4 text-purple-500" />
          </div>
          <p className="text-2xl font-black text-gray-900 dark:text-white mt-1.5">
            {(analytics.uniqueVisitors || 0).toLocaleString()}
          </p>
          <p className="text-[11px] text-purple-600 dark:text-purple-400 mt-1 font-semibold">Distinct sessions</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Today&apos;s Top Page</span>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </div>
          <p className="text-sm font-black text-gray-900 dark:text-white mt-2 truncate" title={analytics.todayTopPage?.label || 'No visits yet'}>
            {analytics.todayTopPage ? analytics.todayTopPage.label : 'No visits today'}
          </p>
          <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-1 font-semibold">
            {analytics.todayTopPage
              ? `${analytics.todayTopPage.count} views (${analytics.todayTopPage.share}%)`
              : 'Counting live from 0'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Searches</span>
            <Search className="h-4 w-4 text-amber-600" />
          </div>
          <p className="text-2xl font-black text-gray-900 dark:text-white mt-1.5">
            {(analytics.totalSearchesCount || 0).toLocaleString()}
          </p>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1 font-semibold">
            {(analytics.topSearches || []).length} unique queries
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Product Views</span>
            <Tag className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-gray-900 dark:text-white mt-1.5">
            {(analytics.totalProductViews || 0).toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-semibold">
            {analytics.totalInquiries || 0} seller inquiries
          </p>
        </div>

        <div
          onClick={() => selectTab?.('installation-leads')}
          className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 shadow-xs cursor-pointer hover:border-indigo-400 transition-all"
          title="Open Turnkey Installation Leads"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">Turnkey Leads</span>
            <Wrench className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="flex items-baseline justify-between mt-1.5">
            <p className="text-2xl font-black text-indigo-950 dark:text-indigo-100">
              {installationRequests.length}
            </p>
            {pendingLeadsCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white">
                {pendingLeadsCount} New
              </span>
            )}
          </div>
          <p className="text-[11px] text-indigo-600 dark:text-indigo-400 mt-1 font-semibold">
            {quotationDownloads.length} quotes saved →
          </p>
        </div>
      </div>

      {/* SECTION 3: TRAFFIC ACQUISITION CHANNELS (GOOGLE, AI SEARCH, INSTAGRAM, TIKTOK, DIRECT...) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                <Globe className="h-4 w-4 text-purple-600" />
                Traffic Acquisition Channels (Google, AI Search, Instagram, TikTok & Direct)
              </h3>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Detects organic search, AI assistants (ChatGPT, Gemini, Perplexity, Claude, Grok), social apps, and direct visits via referrer & UTM signals.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-[11px] font-mono font-bold text-gray-700 dark:text-gray-300">
              {totalTrafficHits.toLocaleString()} Total Hits
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {trafficEntries.map(([channel, count]) => {
              const num = Number(count) || 0;
              const pct = totalTrafficHits > 0 ? Math.round((num / totalTrafficHits) * 100) : 0;
              const st = CHANNEL_STYLE_MAP[channel] || CHANNEL_STYLE_MAP['Other Referral'];
              return (
                <div
                  key={channel}
                  className="p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-800/30"
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="inline-flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200">
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-[10px] font-black ${st.badge}`}>
                        {st.short}
                      </span>
                      {channel}
                    </span>
                    <span className="font-mono text-gray-600 dark:text-gray-300 font-bold">
                      {num.toLocaleString()} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-200/80 dark:bg-gray-800 overflow-hidden">
                    <div className={`h-full rounded-full ${st.bar}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Device Breakdown & Top Referrers */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs">
            <h3 className="text-sm font-black text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-amber-500" />
              Device Breakdown
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                <Smartphone className="h-4 w-4 text-amber-500 mx-auto mb-1" />
                <p className="text-[10px] text-gray-400 font-bold uppercase">Mobile</p>
                <p className="text-lg font-black text-amber-500">{analytics.devicePercentages?.mobile || 0}%</p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                <Monitor className="h-4 w-4 text-blue-500 mx-auto mb-1" />
                <p className="text-[10px] text-gray-400 font-bold uppercase">Desktop</p>
                <p className="text-lg font-black text-blue-500">{analytics.devicePercentages?.desktop || 0}%</p>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                <Tablet className="h-4 w-4 text-purple-500 mx-auto mb-1" />
                <p className="text-[10px] text-gray-400 font-bold uppercase">Tablet</p>
                <p className="text-lg font-black text-purple-500">{analytics.devicePercentages?.tablet || 0}%</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs">
            <h3 className="text-sm font-black text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <ArrowUpRight className="h-4 w-4 text-blue-500" />
              Referring Domains
            </h3>
            {(!analytics.topReferrers || analytics.topReferrers.length === 0) ? (
              <p className="text-xs text-gray-400 py-4 text-center">
                No external referring domains recorded yet. External links (Google, Instagram, ChatGPT, TikTok) will list here automatically.
              </p>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {analytics.topReferrers.map((ref) => (
                  <div key={ref.domain} className="py-2 flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-gray-700 dark:text-gray-300 truncate max-w-[180px]">
                      {ref.domain}
                    </span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">{ref.count} visits</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 4: DAILY MOST-VIEWED PAGES + ALL TRACKED ROUTES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Most-Viewed Pages */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-500" />
                Daily Most-Viewed Pages
              </h3>
              <p className="text-[11px] text-gray-400">Shows which page got the highest views each day</p>
            </div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">
              {(analytics.dailyTopPages || []).length} Days
            </span>
          </div>

          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider sticky top-0">
                <tr>
                  <th className="p-3">Date</th>
                  <th className="p-3">#1 Most Viewed Page</th>
                  <th className="p-3">Top Views</th>
                  <th className="p-3">Day Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {(!analytics.dailyTopPages || analytics.dailyTopPages.length === 0) ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-400">
                      No daily page breakdown recorded yet. Real daily page leaders will appear automatically as visitors open pages.
                    </td>
                  </tr>
                ) : (
                  analytics.dailyTopPages.map((day) => (
                    <tr key={day.date} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-3 whitespace-nowrap">
                        <div className="font-bold text-gray-900 dark:text-white">{formatDayLabel(day.date)}</div>
                        <div className="text-[10px] text-gray-400">{day.uniqueVisitors} unique visitors</div>
                      </td>
                      <td className="p-3">
                        <div className="font-bold text-blue-600 dark:text-blue-400">{day.topPageLabel}</div>
                        <div className="text-[10px] font-mono text-gray-400">{day.topPagePath}</div>
                      </td>
                      <td className="p-3 font-bold text-gray-900 dark:text-white">
                        {day.topPageCount}{' '}
                        <span className="text-[10px] font-normal text-gray-400">({day.topPageShare}%)</span>
                      </td>
                      <td className="p-3 font-mono font-bold text-amber-600 dark:text-amber-400">
                        {day.totalVisits}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* All Visited Pages & Routes */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="h-4 w-4 text-amber-500" />
                Top Visited Pages & Routes
              </h3>
              <p className="text-[11px] text-gray-400">Traffic distribution across all pages</p>
            </div>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono">
              {analytics.topVisitedPages?.length || 0} Routes
            </span>
          </div>

          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider sticky top-0">
                <tr>
                  <th className="p-3">Page & Route</th>
                  <th className="p-3">Visits</th>
                  <th className="p-3">Share</th>
                  <th className="p-3 text-right">Open</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {(!analytics.topVisitedPages || analytics.topVisitedPages.length === 0) ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-400">
                      No route visits recorded yet.
                    </td>
                  </tr>
                ) : (
                  analytics.topVisitedPages.map((page) => (
                    <tr key={page.path} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-3">
                        <div className="font-bold text-gray-900 dark:text-white">{page.label}</div>
                        <div className="text-[10px] font-mono text-amber-600 dark:text-amber-400">{page.path}</div>
                      </td>
                      <td className="p-3 font-bold text-gray-900 dark:text-white">{page.count.toLocaleString()}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(100, page.percentage)}%` }} />
                          </div>
                          <span className="text-[11px] font-mono text-gray-500">{page.percentage}%</span>
                        </div>
                      </td>
                      <td className="p-3 text-right">
                        <a
                          href={page.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500 hover:text-amber-600"
                        >
                          View ↗
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SECTION 5: TOP SEARCHES LEADERBOARD + WHAT WAS SEARCHED LIVE FEED */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Searches Leaderboard */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                Top Searches (Most Searched Terms)
              </h3>
              <p className="text-[11px] text-gray-400">Ranked keywords searched across navbar, rates & dealer directory</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">
              {(analytics.topSearches || []).length} Unique
            </span>
          </div>

          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider sticky top-0">
                <tr>
                  <th className="p-3">Rank</th>
                  <th className="p-3">Search Query</th>
                  <th className="p-3">Count</th>
                  <th className="p-3">Source & Last Hit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {(!analytics.topSearches || analytics.topSearches.length === 0) ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-400">
                      No searches recorded yet. User searches on Solar Marketplace, Today&apos;s Rates, and Dealers will rank here automatically.
                    </td>
                  </tr>
                ) : (
                  analytics.topSearches.map((item, idx) => (
                    <tr key={`${item.term}_${idx}`} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-3 font-mono font-black text-gray-400">#{idx + 1}</td>
                      <td className="p-3">
                        <span className="font-bold text-gray-900 dark:text-white">&ldquo;{item.term}&rdquo;</span>
                        <div className="text-[10px] text-gray-400">{item.percentage}% of searches</div>
                      </td>
                      <td className="p-3 font-mono font-black text-emerald-600 dark:text-emerald-400">
                        {item.count}x
                      </td>
                      <td className="p-3">
                        <div className="text-[11px] font-semibold text-gray-700 dark:text-gray-300">{item.lastSource}</div>
                        <div className="text-[10px] text-gray-400">{formatDateTimePK(item.lastSearchedAt)}</div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Searches Feed ("Kon si cheaz search hoi hai") */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                <Search className="h-4 w-4 text-amber-500" />
                Recent Searches Feed (What Visitors Searched)
              </h3>
              <p className="text-[11px] text-gray-400">Exact search phrases, matched products, and traffic channel</p>
            </div>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono">
              {analytics.totalSearchesCount || 0} Total
            </span>
          </div>

          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider sticky top-0">
                <tr>
                  <th className="p-3">Searched Term</th>
                  <th className="p-3">Search Bar / Matched</th>
                  <th className="p-3">Channel</th>
                  <th className="p-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {(!analytics.recentSearches || analytics.recentSearches.length === 0) ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-400">
                      No search events recorded yet.
                    </td>
                  </tr>
                ) : (
                  analytics.recentSearches.map((s) => (
                    <tr key={s.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-3 font-bold text-gray-900 dark:text-white">&ldquo;{s.term}&rdquo;</td>
                      <td className="p-3">
                        <div className="font-semibold text-gray-700 dark:text-gray-300">{s.source}</div>
                        {(s.matchedItem || (s.category && s.category !== 'all')) && (
                          <div className="text-[10px] text-gray-400 truncate max-w-[180px]">
                            {s.matchedItem ? `Matched: ${s.matchedItem}` : `Category: ${s.category}`}
                          </div>
                        )}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                          {s.channel || 'Direct Access'}
                        </span>
                      </td>
                      <td className="p-3 whitespace-nowrap text-[11px] text-gray-500">{formatDateTimePK(s.timestamp)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SECTION 6: USER ACTIVITY TIMELINE ("User na kya keya hai website pa") */}
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
              <Activity className="h-4 w-4 text-purple-600" />
              Live User Activity Log (What Visitors Did on Website)
            </h3>
            <p className="text-[11px] text-gray-400">
              Chronological feed of page visits, searches, product views, quotations generated, seller contacts, and installation leads.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Actions' },
              { id: 'page_view', label: 'Page Visits' },
              { id: 'search', label: 'Searches' },
              { id: 'product_view', label: 'Product Views' },
              { id: 'quotation', label: 'Quotations' },
              { id: 'inquiry', label: 'Inquiries' },
              { id: 'install_lead', label: 'Install Leads' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setActivityFilter(pill.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  activityFilter === pill.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider sticky top-0">
              <tr>
                <th className="p-3">Action</th>
                <th className="p-3">What User Did</th>
                <th className="p-3">Page / Detail</th>
                <th className="p-3">Source Channel</th>
                <th className="p-3">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {mergedActivityTimeline.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">
                    No user actions recorded for the selected filter yet.
                  </td>
                </tr>
              ) : (
                mergedActivityTimeline.map((act) => {
                  const badge = ACTIVITY_BADGE_MAP[act.type] || {
                    label: act.type || 'Action',
                    cls: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
                  };
                  return (
                    <tr key={act.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-black ${badge.cls}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-gray-900 dark:text-white">{act.label}</td>
                      <td className="p-3 text-gray-600 dark:text-gray-300 max-w-sm truncate" title={act.detail || act.path}>
                        {act.detail || act.path}
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                          {act.channel || 'Direct Access'}
                        </span>
                      </td>
                      <td className="p-3 whitespace-nowrap text-[11px] text-gray-500">
                        {formatDateTimePK(act.timestamp)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 7: DETAILED EQUIPMENT VIEWS & BUYER INQUIRIES (PRESERVED) */}
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
              <Flame className="h-4 w-4 text-rose-500" />
              Detailed Equipment Views & Buyer Inquiries
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Classified marketplace listings ranked by total views and buyer contact inquiries (WhatsApp & phone calls).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
              ⭐ {analytics.totalFeatured} Featured
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300">
              🔥 {analytics.totalHotSell} Hot Sell
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
              <tr>
                <th className="p-3.5">Rank</th>
                <th className="p-3.5">Solar Equipment</th>
                <th className="p-3.5">Brand & Category</th>
                <th className="p-3.5">City</th>
                <th className="p-3.5">Price</th>
                <th className="p-3.5">Total Views</th>
                <th className="p-3.5">Buyer Inquiries</th>
                <th className="p-3.5">Badges</th>
                <th className="p-3.5 text-right">Quick Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {(analytics.topViewedProducts || []).map((item, idx) => (
                <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                  <td className="p-3.5 font-mono font-bold text-gray-400">#{idx + 1}</td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-2.5">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-xl object-cover shrink-0"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = getEquipmentFallbackImage?.(item.category, item.title) || '';
                          }}
                        />
                      ) : null}
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 dark:text-white truncate max-w-xs">{item.title}</p>
                        <p className="text-[10px] text-gray-400 capitalize">{item.condition || 'Used'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3.5 text-gray-500">
                    {item.brand} • <span>{CATEGORIES[item.category] || item.category}</span>
                  </td>
                  <td className="p-3.5 text-gray-500">{item.city}</td>
                  <td className="p-3.5 font-bold text-amber-600 dark:text-amber-400">
                    {formatPrice?.(item.price)}
                  </td>
                  <td className="p-3.5 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {(item.totalViews || 0).toLocaleString()} views
                  </td>
                  <td className="p-3.5 font-mono font-bold text-purple-600 dark:text-purple-400">
                    {item.inquiriesCount || 0} inquiries
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-1">
                      {item.is_featured && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-black text-[9px]">
                          ⭐ FEATURED
                        </span>
                      )}
                      {item.is_hot_sell && (
                        <span className="px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 font-black text-[9px]">
                          🔥 HOT
                        </span>
                      )}
                      {!item.is_featured && !item.is_hot_sell && (
                        <span className="text-[10px] text-gray-400">Standard</span>
                      )}
                    </div>
                  </td>
                  <td className="p-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured?.(item.id)}
                        className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                          item.is_featured
                            ? 'bg-amber-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 hover:text-amber-600'
                        }`}
                      >
                        ⭐ {item.is_featured ? (featuredStatusText?.(item) || 'Featured') : 'Feature'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleHotSell?.(item.id)}
                        className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                          item.is_hot_sell
                            ? 'bg-rose-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 hover:text-rose-600'
                        }`}
                      >
                        🔥 {item.is_hot_sell ? 'Hot' : 'Hot Sell'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleSold?.(item.id)}
                        className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                          item.is_sold || item.status === 'sold'
                            ? 'bg-gray-700 text-white dark:bg-gray-700'
                            : 'bg-emerald-500 text-white'
                        }`}
                      >
                        {item.is_sold || item.status === 'sold' ? '🏷️ Sold' : '✅ Active'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
