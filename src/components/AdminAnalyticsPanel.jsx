'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  LayoutGrid,
  Activity,
  Search,
  Calendar,
  Globe,
  ChartColumn,
  Tag,
  RefreshCw,
  Download,
  RotateCcw,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Save,
  TrendingUp,
  ArrowUpRight,
  Smartphone,
  Monitor,
  Tablet,
} from 'lucide-react';
import {
  getGoogleIntegrationsStatus,
  syncGoogleAnalyticsConfig,
  syncGoogleVerificationTag,
} from '../lib/analytics';

const CHANNEL_COLORS = {
  'Direct Access': '#1d4ed8',
  'Google Search': '#0f766e',
  'AI Search': '#7c3aed',
  Instagram: '#db2777',
  TikTok: '#0f172a',
  Facebook: '#ea580c',
  WhatsApp: '#16a34a',
  YouTube: '#dc2626',
  'Other Search': '#0891b2',
  'Other Referral': '#64748b',
};

const ACTIVITY_LABELS = {
  page_view: 'Page Visit',
  search: 'Search',
  product_view: 'Product View',
  quotation: 'Quotation',
  inquiry: 'Seller Contact',
  install_lead: 'Install Lead',
  ad_post: 'Ad Action',
  auth: 'Account',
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
  return dt.toLocaleDateString('en-PK', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function WebsiteTrafficLineChart({ series = [], mode = 'traffic' }) {
  const [hoverIdx, setHoverIdx] = useState(null);

  const safeSeries = Array.isArray(series) && series.length > 0 ? series : [];
  const width = 680;
  const height = 220;
  const padLeft = 38;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 28;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const valuesA = safeSeries.map((d) => (mode === 'visitors' ? d.sessions : d.pageViews) || 0);
  const valuesB = safeSeries.map((d) => (mode === 'visitors' ? d.searches : d.sessions) || 0);
  const rawMax = Math.max(4, ...valuesA, ...valuesB);
  const niceStep = Math.max(1, Math.ceil(rawMax / 4));
  const yMax = niceStep * 4;
  const yTicks = [0, niceStep, niceStep * 2, niceStep * 3, yMax];

  const count = safeSeries.length;
  const xFor = (i) => (count <= 1 ? padLeft + innerW / 2 : padLeft + (i / (count - 1)) * innerW);
  const yFor = (val) => padTop + innerH - (Math.min(yMax, Math.max(0, val)) / yMax) * innerH;

  const pointsA = safeSeries.map((d, i) => `${xFor(i).toFixed(1)},${yFor(valuesA[i]).toFixed(1)}`).join(' ');
  const pointsB = safeSeries.map((d, i) => `${xFor(i).toFixed(1)},${yFor(valuesB[i]).toFixed(1)}`).join(' ');

  const areaPathA =
    safeSeries.length > 0
      ? `M ${xFor(0).toFixed(1)},${(padTop + innerH).toFixed(1)} L ${safeSeries
          .map((d, i) => `${xFor(i).toFixed(1)},${yFor(valuesA[i]).toFixed(1)}`)
          .join(' L ')} L ${xFor(safeSeries.length - 1).toFixed(1)},${(padTop + innerH).toFixed(1)} Z`
      : '';

  const labelStep = count > 16 ? Math.ceil(count / 7) : count > 9 ? 2 : 1;
  const hovered = hoverIdx !== null && safeSeries[hoverIdx] ? safeSeries[hoverIdx] : null;

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-[220px] overflow-visible"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="sellsolarTrafficArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal Gridlines & Y Labels */}
        {yTicks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Area Fill */}
        {areaPathA && <path d={areaPathA} fill="url(#sellsolarTrafficArea)" />}

        {/* Lines */}
        {safeSeries.length > 1 && (
          <>
            <polyline
              fill="none"
              stroke="#1d4ed8"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={pointsA}
            />
            <polyline
              fill="none"
              stroke={mode === 'visitors' ? '#7c3aed' : '#0f766e'}
              strokeWidth="1.75"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={pointsB}
            />
          </>
        )}

        {/* Hover Vertical Guide */}
        {hovered && (
          <line
            x1={xFor(hoverIdx)}
            x2={xFor(hoverIdx)}
            y1={padTop}
            y2={padTop + innerH}
            stroke="#94a3b8"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
        )}

        {/* Data Dots & Interactive Hit Columns */}
        {safeSeries.map((d, i) => {
          const cx = xFor(i);
          const cyA = yFor(valuesA[i]);
          const cyB = yFor(valuesB[i]);
          const showXLabel = i % labelStep === 0 || i === count - 1;
          const colW = count <= 1 ? innerW : innerW / count;
          return (
            <g key={d.date}>
              <circle cx={cx} cy={cyA} r={hoverIdx === i ? 4.5 : 2.8} fill="#1d4ed8" stroke="#fff" strokeWidth="1.5" />
              <circle
                cx={cx}
                cy={cyB}
                r={hoverIdx === i ? 4 : 2.5}
                fill={mode === 'visitors' ? '#7c3aed' : '#0f766e'}
                stroke="#fff"
                strokeWidth="1.5"
              />
              {showXLabel && (
                <text
                  x={cx}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-slate-400 dark:fill-slate-500 text-[10px] font-sans"
                >
                  {d.shortLabel}
                </text>
              )}
              <rect
                x={cx - colW / 2}
                y={padTop}
                width={Math.max(12, colW)}
                height={innerH + padBottom}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(i)}
                onClick={() => setHoverIdx(i)}
              />
            </g>
          );
        })}
      </svg>

      {hovered && (
        <div className="mt-1 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] flex flex-wrap items-center justify-between gap-3">
          <span className="font-semibold">{formatDayLabel(hovered.date)}</span>
          <div className="flex items-center gap-4 tabular-nums">
            <span>Page views: <strong>{hovered.pageViews}</strong></span>
            <span>Sessions: <strong>{hovered.sessions}</strong></span>
            <span>Searches: <strong>{hovered.searches}</strong></span>
            {hovered.topPageCount > 0 && (
              <span className="text-slate-300">Top: {hovered.topPagePath} ({hovered.topPageCount})</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PeakVisitorHoursChart({ hours = [], peakSummary = {} }) {
  const [hoveredHour, setHoveredHour] = useState(null);

  const safeHours = Array.isArray(hours) && hours.length === 24 ? hours : [];
  const width = 760;
  const height = 185;
  const padLeft = 34;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 26;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const rawMax = Math.max(4, ...safeHours.map((h) => h.visits || 0));
  const step = Math.max(1, Math.ceil(rawMax / 4));
  const yMax = step * 4;
  const yTicks = [0, step, step * 2, step * 3, yMax];

  const slotW = innerW / 24;
  const barW = Math.max(10, slotW * 0.62);
  const yFor = (val) => padTop + innerH - (Math.min(yMax, Math.max(0, val)) / yMax) * innerH;

  const activeItem =
    hoveredHour !== null
      ? safeHours[hoveredHour]
      : peakSummary?.hasData && peakSummary.hour !== null
      ? safeHours[peakSummary.hour]
      : null;

  return (
    <div className="w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-[185px] overflow-visible"
        onMouseLeave={() => setHoveredHour(null)}
      >
        {yTicks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {safeHours.map((item, idx) => {
          const x = padLeft + idx * slotW + (slotW - barW) / 2;
          const visits = item.visits || 0;
          const barH = visits > 0 ? Math.max(4, (visits / yMax) * innerH) : 2;
          const y = padTop + innerH - barH;
          const isHovered = hoveredHour === idx;
          const showLabel = idx % 3 === 0 || idx === 23;
          const barFill = item.isPeak
            ? '#d97706'
            : visits > 0
            ? isHovered
              ? '#1e40af'
              : '#1d4ed8'
            : '#e2e8f0';

          return (
            <g key={item.hour}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx={3}
                fill={barFill}
                className={visits === 0 ? 'dark:fill-slate-800 transition-opacity' : 'transition-opacity'}
                opacity={hoveredHour !== null && !isHovered ? 0.65 : 1}
              />
              {showLabel && (
                <text
                  x={x + barW / 2}
                  y={height - 6}
                  textAnchor="middle"
                  className={`text-[10px] font-sans ${
                    item.isPeak ? 'fill-amber-600 dark:fill-amber-400 font-semibold' : 'fill-slate-400 dark:fill-slate-500'
                  }`}
                >
                  {item.shortLabel}
                </text>
              )}
              <rect
                x={padLeft + idx * slotW}
                y={padTop}
                width={slotW}
                height={innerH + padBottom}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredHour(idx)}
                onClick={() => setHoveredHour(idx)}
              />
            </g>
          );
        })}
      </svg>

      <div className="mt-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-800 text-[11px] flex flex-wrap items-center justify-between gap-2 tabular-nums">
        {activeItem ? (
          <>
            <span className="font-semibold text-slate-900 dark:text-white">
              {hoveredHour !== null ? 'Selected Hour:' : 'Peak Time Window:'} {activeItem.fullRange} (PKT)
            </span>
            <span className="text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">{activeItem.visits}</strong> visits · {activeItem.percentage}% of recorded hourly traffic
            </span>
          </>
        ) : (
          <span className="text-slate-500 dark:text-slate-400">
            Hover any hour bar to inspect exact traffic. Peak hour highlights automatically as users browse.
          </span>
        )}
      </div>
    </div>
  );
}

function TrafficDonutChart({ entries = [], total = 0, hoveredChannel, onHoverChannel }) {
  const radius = 56;
  const strokeWidth = 22;
  const circumference = 2 * Math.PI * radius;
  const nonZero = entries.filter(([, count]) => Number(count) > 0);

  let cumulativeFraction = 0;
  const segments = nonZero.map(([channel, count]) => {
    const fraction = total > 0 ? Number(count) / total : 0;
    const dashLength = fraction * circumference;
    const dashOffset = -cumulativeFraction * circumference;
    cumulativeFraction += fraction;
    return {
      channel,
      count: Number(count),
      fraction,
      dashLength,
      dashOffset,
      color: CHANNEL_COLORS[channel] || '#64748b',
    };
  });

  return (
    <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 160 160" className="w-40 h-40 -rotate-90">
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="currentColor"
          className="text-slate-100 dark:text-slate-800"
          strokeWidth={strokeWidth}
        />
        {segments.map((seg) => {
          const isHovered = hoveredChannel === seg.channel;
          return (
            <circle
              key={seg.channel}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
              strokeDasharray={`${Math.max(0, seg.dashLength - 1.5)} ${circumference}`}
              strokeDashoffset={seg.dashOffset}
              className="transition-all duration-150 cursor-pointer"
              onMouseEnter={() => onHoverChannel?.(seg.channel)}
              onMouseLeave={() => onHoverChannel?.(null)}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="text-xl font-bold text-slate-900 dark:text-white tabular-nums leading-tight">
          {hoveredChannel
            ? (entries.find(([c]) => c === hoveredChannel)?.[1] || 0).toLocaleString()
            : total.toLocaleString()}
        </span>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          {hoveredChannel ? hoveredChannel.split(' ')[0] : 'visits'}
        </span>
      </div>
    </div>
  );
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
  const [subTab, setSubTab] = useState('overview');
  const [chartMode, setChartMode] = useState('traffic');
  const [showDailyValues, setShowDailyValues] = useState(false);
  const [hoveredChannel, setHoveredChannel] = useState(null);
  const [activityFilter, setActivityFilter] = useState('all');

  const [gaIdInput, setGaIdInput] = useState(settings?.gaMeasurementId || '');
  const [gscTokenInput, setGscTokenInput] = useState(settings?.gscVerificationToken || '');
  const [gscPropertyInput, setGscPropertyInput] = useState(settings?.gscPropertyUrl || 'https://sellsolar.pk');
  const [savingGoogle, setSavingGoogle] = useState(false);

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
    [
      gaIdInput,
      gscTokenInput,
      gscPropertyInput,
      settings?.gaMeasurementId,
      settings?.gscVerificationToken,
      settings?.gscPropertyUrl,
    ]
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
        title: res?.ok ? 'Saved Live' : 'Saved Locally',
        message: 'Google Analytics & Google Search Console settings updated.',
        type: res?.ok ? 'success' : 'info',
      });
    } catch {
      showToast?.({ title: 'Save Failed', message: 'Could not persist Google settings.', type: 'error' });
    } finally {
      setSavingGoogle(false);
    }
  };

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
      }));

    const combined = [...tracked, ...quoteItems, ...installItems, ...msgItems];
    combined.sort((a, b) => String(b.timestamp || '').localeCompare(String(a.timestamp || '')));
    if (activityFilter === 'all') return combined.slice(0, 100);
    return combined.filter((item) => item.type === activityFilter).slice(0, 100);
  }, [analytics, quotationDownloads, installationRequests, inboxMessages, activityFilter, formatPrice]);

  const trafficEntries = useMemo(() => {
    const src = analytics?.trafficSources || {};
    return Object.entries(src).sort((a, b) => (Number(b[1]) || 0) - (Number(a[1]) || 0));
  }, [analytics?.trafficSources]);

  const totalTrafficHits = useMemo(
    () => trafficEntries.reduce((sum, [, cnt]) => sum + (Number(cnt) || 0), 0),
    [trafficEntries]
  );

  // Visitor journey funnel stages grounded in actual recorded actions
  const funnelStages = useMemo(() => {
    const visits = analytics?.totalVisits || 0;
    const uniqueSess = analytics?.uniqueVisitors || 0;
    const ratesViews = (analytics?.topVisitedPages || [])
      .filter((p) => p.path === '/prices' || p.path.startsWith('/listing'))
      .reduce((s, p) => s + (p.count || 0), 0);
    const viewedStage = (analytics?.totalProductViews || 0) + ratesViews;
    const searchesStage = analytics?.totalSearchesCount || 0;
    const quotesStage = quotationDownloads.length;
    const leadsStage = installationRequests.length + (analytics?.totalInquiries || 0) + inboxMessages.length;

    const base = Math.max(uniqueSess, visits > 0 ? 1 : 0, viewedStage, searchesStage, quotesStage, leadsStage);
    const pct = (val) => (base > 0 ? Math.min(100, Number(((val / base) * 100).toFixed(1))) : 0);

    return [
      { label: 'Any website activity', count: uniqueSess || visits, pct: base > 0 ? 100 : 0 },
      { label: 'Rates or product viewed', count: viewedStage, pct: pct(viewedStage) },
      { label: 'Search performed', count: searchesStage, pct: pct(searchesStage) },
      { label: 'Quotation generated', count: quotesStage, pct: pct(quotesStage) },
      { label: 'Turnkey lead or inquiry', count: leadsStage, pct: pct(leadsStage) },
    ];
  }, [analytics, quotationDownloads.length, installationRequests.length, inboxMessages.length]);

  const maxPageCount = useMemo(() => {
    const top = analytics?.topVisitedPages?.[0]?.count || 0;
    return Math.max(1, top);
  }, [analytics?.topVisitedPages]);

  const handleExportCsv = () => {
    const rows = [
      ['Section', 'Item', 'Value', 'Extra'],
      ['Summary', 'Unique Visitors', String(analytics?.uniqueVisitors || 0), analytics?.activeFilterLabel || ''],
      ['Summary', 'Page Views', String(analytics?.totalVisits || 0), `${analytics?.viewsPerSession || 0} per session`],
      ['Summary', 'Active Now (5m)', String(analytics?.activeNowCount || 0), ''],
      ['Summary', 'Total Searches', String(analytics?.totalSearchesCount || 0), ''],
      ...trafficEntries.map(([ch, cnt]) => ['Traffic Channel', ch, String(cnt), '']),
      ...(analytics?.topVisitedPages || []).map((p) => ['Top Page', p.path, String(p.count), `${p.percentage}%`]),
      ...(analytics?.topSearches || []).map((s) => ['Top Search', s.term, String(s.count), s.lastSource || '']),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sellsolar-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const nowTimeLabel = new Date().toLocaleTimeString('en-PK', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const subTabs = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'activity', label: 'User Activity', icon: Activity },
    { id: 'searches', label: 'Searches', icon: Search },
    { id: 'daily-pages', label: 'Daily Pages', icon: Calendar },
    { id: 'gsc', label: 'Google Search', icon: Globe },
    { id: 'ga4', label: 'Google Analytics', icon: ChartColumn },
    { id: 'products', label: 'Product Views', icon: Tag },
  ];

  const periodPresets = [
    { id: '7_days', label: '7 days' },
    { id: '14_days', label: '14 days' },
    { id: '30_days', label: '30 days' },
    { id: 'all', label: 'All time' },
    { id: 'today', label: 'Today' },
    { id: 'custom', label: 'Custom' },
  ];

  return (
    <div className="space-y-5">
      {/* Top Breadcrumb + View Site */}
      <div className="flex items-center justify-between gap-4">
        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <span>Admin</span>
          <span>/</span>
          <span>Reports</span>
          <span>/</span>
          <span className="font-semibold text-slate-900 dark:text-white">Analytics</span>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          View site
        </a>
      </div>

      {/* Main Title Row & Timeframe Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Analytics</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            <span>{analytics?.activeFilterLabel || 'All Time'}</span>
            <span className="mx-1.5">·</span>
            <span>Pakistan time</span>
            <span className="mx-1.5">·</span>
            <span>Updated {nowTimeLabel}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-0.5">
            {periodPresets.map((p) => {
              const active = analyticsDateFilter === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setAnalyticsDateFilter(p.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setAnalyticsTick((t) => t + 1)}
            title="Refresh metrics"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            title="Download CSV report"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Reset all visitor traffic, page views, searches, and activity counters to 0? (Real installation leads & quotations remain safely kept)'
                )
              ) {
                resetAllAnalyticsToZero();
                setAnalyticsTick((p) => p + 1);
                showToast?.({
                  title: 'Traffic Reset to 0',
                  message: 'Visitor traffic, searches, and page counters reset to 0.',
                  type: 'success',
                });
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-rose-300 text-slate-600 dark:text-slate-300 hover:text-rose-600 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to 0
          </button>
        </div>
      </div>

      {analyticsDateFilter === 'custom' && (
        <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Custom dates:</span>
          <input
            type="date"
            value={analyticsCustomStart}
            onChange={(e) => setAnalyticsCustomStart(e.target.value)}
            className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
          />
          <span className="text-slate-400">to</span>
          <input
            type="date"
            value={analyticsCustomEnd}
            onChange={(e) => setAnalyticsCustomEnd(e.target.value)}
            className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
          />
        </div>
      )}

      {/* Clean Sub-Navigation Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* OVERVIEW TAB */}
      {subTab === 'overview' && (
        <div className="space-y-4">
          {/* 4-Column Top KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600 inline-block" />
                <span>Unique visitors</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
                {(analytics?.uniqueVisitors || 0).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Distinct browsers</p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-600 inline-block" />
                <span>Page views</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
                {(analytics?.totalVisits || 0).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                {analytics?.viewsPerSession || 0} views per session
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-600 inline-block" />
                <span>Active now</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
                {(analytics?.activeNowCount || 0).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Past 5 minutes</p>
            </div>

            <div
              onClick={() => selectTab?.('installation-leads')}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer transition-colors"
            >
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-violet-600 inline-block" />
                <span>Quotes &amp; leads</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2 tabular-nums">
                {(quotationDownloads.length + installationRequests.length).toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                {quotationDownloads.length} quotes · {installationRequests.length} leads
              </p>
            </div>
          </div>

          {/* Middle 12-Col Split: Website Traffic Line Chart (8) + Top Pages Bars (4) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-8 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">Website traffic</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Daily sessions, page openings, and searched queries
                    </p>
                  </div>
                  <div className="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 bg-slate-50 dark:bg-slate-800">
                    <button
                      type="button"
                      onClick={() => setChartMode('traffic')}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium cursor-pointer ${
                        chartMode === 'traffic'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      Traffic
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMode('visitors')}
                      className={`px-2.5 py-1 text-xs rounded-md font-medium cursor-pointer ${
                        chartMode === 'visitors'
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      Visitors
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300 mt-3 mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-700 inline-block" />
                    {chartMode === 'visitors' ? 'Sessions' : 'Page views'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`w-2.5 h-2.5 rounded-full inline-block ${
                        chartMode === 'visitors' ? 'bg-violet-600' : 'bg-teal-700'
                      }`}
                    />
                    {chartMode === 'visitors' ? 'Searches' : 'Sessions'}
                  </span>
                </div>

                <WebsiteTrafficLineChart series={analytics?.dailyChartSeries || []} mode={chartMode} />
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <button
                  type="button"
                  onClick={() => setShowDailyValues((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  {showDailyValues ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                  <span>View daily values</span>
                </button>

                {showDailyValues && (
                  <div className="overflow-x-auto max-h-48 overflow-y-auto border border-slate-100 dark:border-slate-800 rounded-lg">
                    <table className="w-full text-left text-xs tabular-nums">
                      <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
                        <tr>
                          <th className="py-1.5 px-2.5 font-medium">Date</th>
                          <th className="py-1.5 px-2.5 font-medium">Page views</th>
                          <th className="py-1.5 px-2.5 font-medium">Sessions</th>
                          <th className="py-1.5 px-2.5 font-medium">Most viewed page</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {[...(analytics?.dailyChartSeries || [])].reverse().map((d) => (
                          <tr key={d.date}>
                            <td className="py-1.5 px-2.5 text-slate-700 dark:text-slate-300">{d.shortLabel}</td>
                            <td className="py-1.5 px-2.5 font-semibold text-slate-900 dark:text-white">{d.pageViews}</td>
                            <td className="py-1.5 px-2.5 text-slate-600 dark:text-slate-400">{d.sessions}</td>
                            <td className="py-1.5 px-2.5 text-blue-700 dark:text-blue-400 font-mono text-[11px]">
                              {d.topPageCount > 0 ? `${d.topPagePath} (${d.topPageCount})` : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    Today <strong className="text-slate-900 dark:text-white">{analytics?.todayVisits || 0}</strong> views
                  </span>
                  <span>
                    Last 7 days <strong className="text-slate-900 dark:text-white">{analytics?.last7DaysVisits || 0}</strong>
                  </span>
                  <span>
                    Last 30 days <strong className="text-slate-900 dark:text-white">{analytics?.last30DaysVisits || 0}</strong>
                  </span>
                  <span>
                    All-time views <strong className="text-slate-900 dark:text-white">{analytics?.allTimeTotalVisits || 0}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Top Pages List with Bars */}
            <div className="lg:col-span-4 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Top pages</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Recorded page views
                  {analytics?.todayTopPage ? ` · Today #1: ${analytics.todayTopPage.path}` : ''}
                </p>

                <div className="mt-4 space-y-3">
                  {(!analytics?.topVisitedPages || analytics.topVisitedPages.length === 0) ? (
                    <p className="text-xs text-slate-400 py-8 text-center">
                      No page views recorded yet.
                    </p>
                  ) : (
                    analytics.topVisitedPages.slice(0, 8).map((page) => {
                      const barPct = Math.round((page.count / maxPageCount) * 100);
                      return (
                        <div key={page.path}>
                          <div className="flex items-center justify-between gap-2 text-xs mb-1">
                            <span className="font-mono text-slate-700 dark:text-slate-300 truncate" title={page.label}>
                              {page.path}
                            </span>
                            <span className="font-semibold text-slate-900 dark:text-white tabular-nums shrink-0">
                              {page.count.toLocaleString()}
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-blue-700 dark:bg-blue-500"
                              style={{ width: `${barPct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSubTab('daily-pages')}
                className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
              >
                <span>Daily top pages breakdown</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Bottom 12-Col Split: Visitor Journey Stages (6) + Traffic Source Donut Chart (6) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Visitor Journey Stages */}
            <div className="lg:col-span-6 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Visitor activity stages</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                How users interact across SellSolar.pk from first visit to quote or inquiry.
              </p>

              <div className="mt-4 space-y-3.5">
                {funnelStages.map((stage) => (
                  <div key={stage.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-700 dark:text-slate-300">{stage.label}</span>
                      <div className="flex items-center gap-4 tabular-nums">
                        <span className="font-semibold text-slate-900 dark:text-white">{stage.count.toLocaleString()}</span>
                        <span className="w-10 text-right text-slate-400">{stage.pct}%</span>
                      </div>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-blue-700 dark:bg-blue-500"
                        style={{ width: `${stage.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Traffic Source Donut Chart + Legend */}
            <div className="lg:col-span-6 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">First traffic source</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Traffic by channel: Google Search, AI Search, Instagram, TikTok, and Direct.
              </p>

              <div className="mt-4 flex flex-col sm:flex-row items-center gap-6">
                <TrafficDonutChart
                  entries={trafficEntries}
                  total={totalTrafficHits}
                  hoveredChannel={hoveredChannel}
                  onHoverChannel={setHoveredChannel}
                />

                <div className="flex-1 w-full space-y-1.5">
                  {trafficEntries.slice(0, 8).map(([channel, count]) => {
                    const num = Number(count) || 0;
                    const pct = totalTrafficHits > 0 ? ((num / totalTrafficHits) * 100).toFixed(1) : '0.0';
                    const color = CHANNEL_COLORS[channel] || '#64748b';
                    return (
                      <div
                        key={channel}
                        onMouseEnter={() => setHoveredChannel(channel)}
                        onMouseLeave={() => setHoveredChannel(null)}
                        className={`flex items-center justify-between text-xs py-0.5 px-1.5 rounded transition-colors cursor-default ${
                          hoveredChannel === channel ? 'bg-slate-50 dark:bg-slate-800/70' : ''
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
                          <span>{channel}</span>
                        </span>
                        <div className="flex items-center gap-4 tabular-nums">
                          <span className="font-semibold text-slate-900 dark:text-white">{num.toLocaleString()}</span>
                          <span className="w-11 text-right text-slate-400">{pct}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Peak Visitor Hours (24-Hour Pakistan Time Graphic) */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Peak visitor hours</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Hourly traffic distribution in Pakistan time (PKT) showing when the highest number of users visit.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-amber-600 inline-block" />
                  Peak hour{analytics?.peakHourSummary?.hasData ? `: ${analytics.peakHourSummary.fullRange}` : ''}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-700 inline-block" />
                  Regular hour
                </span>
              </div>
            </div>

            <PeakVisitorHoursChart
              hours={analytics?.hourlyTraffic || []}
              peakSummary={analytics?.peakHourSummary || {}}
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              {(analytics?.timeOfDayBreakdown || []).map((slot) => (
                <div key={slot.id} className="text-xs">
                  <div className="text-slate-500 dark:text-slate-400">
                    {slot.label} · {slot.window}
                  </div>
                  <div className="mt-0.5 font-semibold text-slate-900 dark:text-white tabular-nums">
                    {slot.visits.toLocaleString()} visits <span className="text-slate-400 font-normal">({slot.share}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Previews for Searches & User Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Top Searches Preview */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">Top searches</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Most searched equipment &amp; brand terms</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubTab('searches')}
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  All searches →
                </button>
              </div>
              {(!analytics?.topSearches || analytics.topSearches.length === 0) ? (
                <p className="text-xs text-slate-400 py-6 text-center">No searches logged yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {analytics.topSearches.slice(0, 5).map((s, idx) => (
                    <div key={`${s.term}_${idx}`}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-slate-800 dark:text-slate-200">&ldquo;{s.term}&rdquo;</span>
                        <span className="tabular-nums text-slate-600 dark:text-slate-400">
                          <strong className="text-slate-900 dark:text-white">{s.count}x</strong> · {s.percentage}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full rounded-full bg-teal-600" style={{ width: `${Math.max(8, s.percentage)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent User Actions Preview */}
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent user activity</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Latest actions visitors took on site</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubTab('activity')}
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Full timeline →
                </button>
              </div>
              {mergedActivityTimeline.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No user activity logged yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {mergedActivityTimeline.slice(0, 5).map((act) => (
                    <div key={act.id} className="py-2 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 dark:text-white truncate">{act.label}</p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {ACTIVITY_LABELS[act.type] || act.type} · {act.channel || 'Direct Access'}
                        </p>
                      </div>
                      <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                        {formatDateTimePK(act.timestamp)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed pt-1">
            Unique visitors count distinct browser sessions per selected period. Search logs, channel attributions (Google Search, AI Search, Instagram, TikTok, Direct), daily page leaders, and user actions update automatically from real site traffic.
          </p>
        </div>
      )}

      {/* SUB-TAB 2: USER ACTIVITY */}
      {subTab === 'activity' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Website User Activity Timeline</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Everything users did: pages visited, searches run, equipment viewed, quotes generated, inquiries, and install leads.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              {[
                { id: 'all', label: 'All' },
                { id: 'page_view', label: 'Pages' },
                { id: 'search', label: 'Searches' },
                { id: 'product_view', label: 'Products' },
                { id: 'quotation', label: 'Quotations' },
                { id: 'inquiry', label: 'Inquiries' },
                { id: 'install_lead', label: 'Leads' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActivityFilter(pill.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                    activityFilter === pill.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold sticky top-0">
                <tr>
                  <th className="p-3">Type</th>
                  <th className="p-3">Action</th>
                  <th className="p-3">Detail / Page</th>
                  <th className="p-3">Channel</th>
                  <th className="p-3 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {mergedActivityTimeline.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      No user activity recorded yet for this filter.
                    </td>
                  </tr>
                ) : (
                  mergedActivityTimeline.map((act) => (
                    <tr key={act.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {ACTIVITY_LABELS[act.type] || act.type}
                      </td>
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">{act.label}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300 max-w-sm truncate">{act.detail || act.path}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {act.channel || 'Direct Access'}
                      </td>
                      <td className="p-3 text-right text-slate-500 tabular-nums whitespace-nowrap">
                        {formatDateTimePK(act.timestamp)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SEARCHES (WHAT WAS SEARCHED & TOP SEARCHES) */}
      {subTab === 'searches' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-blue-700" /> Top searches
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Most frequently searched keywords</p>
              </div>
              <span className="text-xs font-mono text-slate-500">{(analytics?.topSearches || []).length} terms</span>
            </div>
            <div className="p-4 space-y-3 max-h-[480px] overflow-y-auto">
              {(!analytics?.topSearches || analytics.topSearches.length === 0) ? (
                <p className="text-xs text-slate-400 py-8 text-center">No searches logged yet.</p>
              ) : (
                analytics.topSearches.map((item, idx) => (
                  <div key={`${item.term}_${idx}`}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {idx + 1}. &ldquo;{item.term}&rdquo;
                      </span>
                      <span className="tabular-nums text-slate-600 dark:text-slate-300">
                        <strong>{item.count}x</strong> · {item.percentage}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-blue-700" style={{ width: `${Math.max(5, item.percentage)}%` }} />
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {item.lastSource} · Last: {formatDateTimePK(item.lastSearchedAt)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Recent search queries</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Live log of what visitors typed</p>
              </div>
              <span className="text-xs font-mono text-slate-500">{analytics?.totalSearchesCount || 0} total</span>
            </div>
            <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold sticky top-0">
                  <tr>
                    <th className="p-3">Query</th>
                    <th className="p-3">Search Bar</th>
                    <th className="p-3">Channel</th>
                    <th className="p-3 text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {(!analytics?.recentSearches || analytics.recentSearches.length === 0) ? (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-slate-400">
                        No searches recorded yet.
                      </td>
                    </tr>
                  ) : (
                    analytics.recentSearches.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="p-3 font-semibold text-slate-900 dark:text-white">&ldquo;{s.term}&rdquo;</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">
                          <div>{s.source}</div>
                          {s.matchedItem && <div className="text-[11px] text-slate-400 truncate max-w-[160px]">{s.matchedItem}</div>}
                        </td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{s.channel || 'Direct Access'}</td>
                        <td className="p-3 text-right text-slate-500 tabular-nums whitespace-nowrap">
                          {formatDateTimePK(s.timestamp)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: DAILY MOST-VIEWED PAGES & DEVICES */}
      {subTab === 'daily-pages' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Daily most-viewed pages</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Page with the highest views for each recorded date</p>
              </div>
              <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold sticky top-0">
                    <tr>
                      <th className="p-3">Date</th>
                      <th className="p-3">#1 Most Viewed Page</th>
                      <th className="p-3">Top Views</th>
                      <th className="p-3">Day Visits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {(!analytics?.dailyTopPages || analytics.dailyTopPages.length === 0) ? (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-slate-400">
                          No daily page data recorded yet.
                        </td>
                      </tr>
                    ) : (
                      analytics.dailyTopPages.map((d) => (
                        <tr key={d.date} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                          <td className="p-3">
                            <div className="font-semibold text-slate-900 dark:text-white">{formatDayLabel(d.date)}</div>
                            <div className="text-[11px] text-slate-400">{d.uniqueVisitors} visitors</div>
                          </td>
                          <td className="p-3">
                            <div className="font-semibold text-blue-700 dark:text-blue-400">{d.topPageLabel}</div>
                            <div className="text-[11px] font-mono text-slate-400">{d.topPagePath}</div>
                          </td>
                          <td className="p-3 font-semibold text-slate-900 dark:text-white">
                            {d.topPageCount} ({d.topPageShare}%)
                          </td>
                          <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">{d.totalVisits}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Devices</h3>
                <div className="space-y-2.5 text-xs tabular-nums">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <Smartphone className="h-3.5 w-3.5 text-blue-600" /> Mobile
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{analytics?.devicePercentages?.mobile || 0}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <Monitor className="h-3.5 w-3.5 text-teal-600" /> Desktop
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{analytics?.devicePercentages?.desktop || 0}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <Tablet className="h-3.5 w-3.5 text-violet-600" /> Tablet
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{analytics?.devicePercentages?.tablet || 0}%</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Top referrers</h3>
                {(!analytics?.topReferrers || analytics.topReferrers.length === 0) ? (
                  <p className="text-xs text-slate-400">No external referrer domains yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs tabular-nums">
                    {analytics.topReferrers.map((r) => (
                      <div key={r.domain} className="py-1.5 flex items-center justify-between">
                        <span className="font-mono text-slate-700 dark:text-slate-300 truncate max-w-[160px]">{r.domain}</span>
                        <span className="font-semibold text-slate-900 dark:text-white">{r.count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5 & 6: GOOGLE SEARCH CONSOLE & GOOGLE ANALYTICS */}
      {(subTab === 'gsc' || subTab === 'ga4') && (
        <form
          onSubmit={handleSaveGoogleIntegrations}
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {subTab === 'gsc'
                  ? 'Google Search Console Configuration'
                  : 'Google Analytics 4 (GA4) Configuration'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Configure your live Measurement ID and Search Console HTML verification tag for SellSolar.pk.
              </p>
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              <span>{googleStatus.isGaConfigured ? `GA4 Active (${googleStatus.measurementId})` : 'GA4 Not Set'}</span>
              <span className="mx-1.5">·</span>
              <span>{googleStatus.isGscConfigured ? 'GSC Verified Tag Active' : 'GSC Tag Not Set'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                GA4 Measurement ID
              </label>
              <input
                type="text"
                value={gaIdInput}
                onChange={(e) => setGaIdInput(e.target.value)}
                placeholder="G-XXXXXXXXXX"
                className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Search Console Verification Token / Meta Tag
              </label>
              <input
                type="text"
                value={gscTokenInput}
                onChange={(e) => setGscTokenInput(e.target.value)}
                placeholder="Paste code or <meta name='google-site-verification' ...>"
                className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Search Console Property URL
              </label>
              <input
                type="url"
                value={gscPropertyInput}
                onChange={(e) => setGscPropertyInput(e.target.value)}
                placeholder="https://sellsolar.pk"
                className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <a
                href="https://analytics.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Open Google Analytics <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={`https://search.google.com/search-console?resource_id=${encodeURIComponent(googleStatus.propertyUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Open Search Console <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-medium text-emerald-700 dark:text-emerald-400"
              >
                <ShieldCheck className="h-3.5 w-3.5" /> sitemap.xml
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-medium text-slate-600 dark:text-slate-300"
              >
                robots.txt
              </a>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-medium text-slate-600 dark:text-slate-300"
              >
                llms.txt
              </a>
            </div>

            <button
              type="submit"
              disabled={savingGoogle}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              {savingGoogle ? 'Saving...' : 'Save Live'}
            </button>
          </div>
        </form>
      )}

      {/* SUB-TAB 7: PRODUCT VIEWS */}
      {subTab === 'products' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Equipment Views &amp; Buyer Inquiries
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Marketplace listings ranked by recorded views and buyer contact inquiries.
              </p>
            </div>
            <div className="text-xs text-slate-500 tabular-nums">
              <span>{analytics.totalFeatured} Featured</span>
              <span className="mx-1.5">·</span>
              <span>{analytics.totalHotSell} Hot Sell</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs tabular-nums">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">Solar Equipment</th>
                  <th className="p-3">Brand &amp; Category</th>
                  <th className="p-3">City</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Views</th>
                  <th className="p-3">Inquiries</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(analytics.topViewedProducts || []).map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono text-slate-400">{idx + 1}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2.5">
                        {item.image_url ? (
                          <img
                            src={item.image_url}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded-lg object-cover shrink-0"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = getEquipmentFallbackImage?.(item.category, item.title) || '';
                            }}
                          />
                        ) : null}
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 dark:text-white truncate max-w-xs">{item.title}</p>
                          <p className="text-[11px] text-slate-400 capitalize">{item.condition || 'Used'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-slate-500">
                      {item.brand} · {CATEGORIES[item.category] || item.category}
                    </td>
                    <td className="p-3 text-slate-500">{item.city}</td>
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">{formatPrice?.(item.price)}</td>
                    <td className="p-3 font-mono font-semibold text-blue-700 dark:text-blue-400">
                      {(item.totalViews || 0).toLocaleString()}
                    </td>
                    <td className="p-3 font-mono text-slate-700 dark:text-slate-300">
                      {item.inquiriesCount || 0}
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured?.(item.id)}
                          className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer ${
                            item.is_featured
                              ? 'bg-amber-500 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                          }`}
                        >
                          {item.is_featured ? featuredStatusText?.(item) || 'Featured' : 'Feature'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleHotSell?.(item.id)}
                          className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer ${
                            item.is_hot_sell ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                          }`}
                        >
                          {item.is_hot_sell ? 'Hot' : 'Mark Hot'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleSold?.(item.id)}
                          className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer ${
                            item.is_sold || item.status === 'sold'
                              ? 'bg-slate-700 text-white'
                              : 'bg-emerald-600 text-white'
                          }`}
                        >
                          {item.is_sold || item.status === 'sold' ? 'Sold' : 'Active'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
