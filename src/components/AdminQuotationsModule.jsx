'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  FileText,
  FileDown,
  Loader2,
  Search,
  Bell,
  CheckCheck,
  Check,
  Download,
  RefreshCw,
  Phone,
  MapPin,
  Trash2,
  Eye,
  X,
  MessageSquare,
} from 'lucide-react';
import { formatPrice } from '../lib/constants';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { downloadQuotationPdf } from '../lib/quotationPdf';
import {
  isQuotationUnread,
  markQuotationAsSeen,
  markAllQuotationsAsSeen,
  deleteQuotationDownloadRecord,
  getQuotationKey,
} from '../lib/quotationTracking';

function buildBomDescription(productName, q) {
  const name = String(productName || '');
  if (/panel/i.test(name)) return q?.panel_summary || 'Tier-1 Solar PV Modules';
  if (/inverter/i.test(name)) return q?.inverter_title || 'High-efficiency Solar Inverter';
  if (/battery/i.test(name)) return q?.battery_summary || 'Solar Storage Battery Bank';
  if (/structure/i.test(name)) return 'Galvanized Steel Mounting Structure & Hardware';
  if (/protection|db/i.test(name)) return 'Metal DB, DC/AC Breakers, Changeover & SPD';
  if (/consumable/i.test(name)) return 'Cable Tray, Flexible Pipe, MC4 & PVC Conduit';
  if (/earthing/i.test(name)) return 'Copper Rod, Copper Wire, Chemical & Earthing Clamp';
  if (/ac\s*wire/i.test(name)) return '4-Core Pure Copper AC Cable';
  if (/dc\s*wire/i.test(name)) return 'DC Cable 6mm CU/XLPE Tin Coated';
  if (/transport/i.test(name)) return 'Equipment Delivery & Handling';
  if (/install/i.test(name)) return 'Complete Turnkey Installation & Commissioning';
  return '';
}

export async function downloadAdminQuotationPdf(q) {
  const rawItems = Array.isArray(q?.bom_items) ? q.bom_items : [];
  const lineItems = rawItems.map((it) => {
    const product = String(it?.product || 'Item').trim();
    const qtyStr = String(it?.qty || '1').trim();
    const explicitTotal = it?.total != null ? Number(it.total) : null;
    const explicitUnit = it?.unitPrice != null ? Number(it.unitPrice) : null;
    const displayStr = String(it?.displayPrice || '').trim();

    let total = Number.isFinite(explicitTotal) ? explicitTotal : null;
    let unitPrice = Number.isFinite(explicitUnit) ? explicitUnit : null;
    let displayPrice = displayStr;

    if (total == null && displayStr) {
      if (/as per actual/i.test(displayStr)) {
        displayPrice = 'As per actual';
      } else {
        const digitsMatch = displayStr.match(/[\d,]+(?:\.\d+)?/);
        if (digitsMatch && /\d/.test(digitsMatch[0])) {
          const parsedTotal = Number(digitsMatch[0].replace(/,/g, ''));
          if (Number.isFinite(parsedTotal) && parsedTotal > 0) {
            total = Math.round(parsedTotal);
            const qtyNumMatch = qtyStr.match(/(\d+(?:\.\d+)?)/);
            const qtyNum = qtyNumMatch ? Number(qtyNumMatch[1]) : 1;
            unitPrice = qtyNum > 0 ? Math.round(total / qtyNum) : total;
            displayPrice = '';
          }
        }
      }
    } else if (total != null && unitPrice == null) {
      const qtyNumMatch = qtyStr.match(/(\d+(?:\.\d+)?)/);
      const qtyNum = qtyNumMatch ? Number(qtyNumMatch[1]) : 1;
      unitPrice = qtyNum > 0 ? Math.round(total / qtyNum) : total;
    }

    return {
      product,
      description: String(it?.description || '').trim() || buildBomDescription(product, q),
      qty: qtyStr,
      unitPrice,
      total,
      displayPrice: displayPrice || undefined,
    };
  });

  const fallbackRows =
    lineItems.length === 0
      ? [
          [
            'System Capacity',
            q?.system_kw
              ? `${q.system_kw} kW (${String(q.system_type || 'hybrid').toUpperCase()})`
              : '—',
          ],
          ['Solar Panels', q?.panel_summary || '—'],
          ['Inverter', q?.inverter_title || '—'],
          ['Battery Storage', q?.battery_summary || '—'],
          ['Channel / Source', q?.channel || 'PDF Download'],
          ['Estimated Total', q?.total_amount ? formatPrice(q.total_amount) : '—'],
        ]
      : undefined;

  const itemsSubtotal = lineItems.reduce((sum, it) => sum + (Number(it.total) || 0), 0);
  return downloadQuotationPdf({
    quotationRef: q?.quotation_ref || undefined,
    createdAt: q?.created_at || undefined,
    systemSummary: q?.system_kw
      ? `${q.system_kw} kW ${String(q.system_type || 'hybrid').toUpperCase()} System`
      : '',
    customerName: q?.customer_name || 'Customer',
    customerPhone: q?.customer_phone || '',
    customerAddress: q?.customer_address || '',
    location: q?.city || 'Pakistan',
    lineItems,
    rows: fallbackRows,
    subtotal: Number(q?.total_amount) || itemsSubtotal || 0,
    discount: 0,
  });
}

export default function AdminQuotationsModule({
  quotations = [],
  onRefresh,
  onShowToast,
  initialSelectedQuoteKey = null,
  onClearInitialQuoteKey,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'unread' | 'read'
  const [cityFilter, setCityFilter] = useState('all');
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    if (!initialSelectedQuoteKey || !quotations?.length) return;
    const match = quotations.find(
      (q) =>
        getQuotationKey(q) === initialSelectedQuoteKey ||
        String(q.id || '') === String(initialSelectedQuoteKey)
    );
    if (match) {
      setSelectedQuote(match);
      if (isQuotationUnread(match)) {
        markQuotationAsSeen(match);
        onRefresh?.();
      }
      onClearInitialQuoteKey?.();
    }
  }, [initialSelectedQuoteKey, quotations, onRefresh, onClearInitialQuoteKey]);

  const unreadCount = useMemo(
    () => (quotations || []).filter((q) => isQuotationUnread(q)).length,
    [quotations]
  );

  const citiesList = useMemo(() => {
    const set = new Set();
    (quotations || []).forEach((q) => {
      if (q?.city) set.add(q.city);
    });
    return Array.from(set).sort();
  }, [quotations]);

  const totalQuotedValue = useMemo(
    () => (quotations || []).reduce((sum, q) => sum + (Number(q?.total_amount) || 0), 0),
    [quotations]
  );

  const todayCount = useMemo(() => {
    const todayPrefix = new Date().toISOString().slice(0, 10);
    return (quotations || []).filter((q) => String(q?.created_at || '').startsWith(todayPrefix)).length;
  }, [quotations]);

  const filtered = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return (quotations || []).filter((item) => {
      const unread = isQuotationUnread(item);
      if (statusFilter === 'unread' && !unread) return false;
      if (statusFilter === 'read' && unread) return false;
      if (cityFilter !== 'all' && (item.city || '').toLowerCase() !== cityFilter.toLowerCase()) return false;
      if (qLower) {
        const hay = `${item.customer_name || ''} ${item.customer_phone || ''} ${item.customer_address || ''} ${item.city || ''} ${item.quotation_ref || ''} ${item.inverter_title || ''} ${item.system_kw || ''}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [quotations, statusFilter, cityFilter, searchQuery]);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh?.();
      onShowToast?.({ title: 'Synced', message: `Quotations refreshed (${quotations.length} records).`, type: 'success' });
    } finally {
      setRefreshing(false);
    }
  };

  const handleMarkAllSeen = () => {
    markAllQuotationsAsSeen(quotations);
    onRefresh?.();
    onShowToast?.({ title: 'Alerts Cleared', message: 'All quotation alerts marked as reviewed.', type: 'success' });
  };

  const handleMarkSingleSeen = (item) => {
    markQuotationAsSeen(item);
    onRefresh?.();
  };

  const handleDelete = (item) => {
    deleteQuotationDownloadRecord(item);
    if (selectedQuote?.id === item.id) setSelectedQuote(null);
    onRefresh?.();
    onShowToast?.({ title: 'Removed', message: `Quotation ${item.quotation_ref || ''} removed.`, type: 'info' });
  };

  const handleDownloadPdf = async (q) => {
    if (!q || downloadingId) return;
    const rowKey = q.id || q.quotation_ref || `${q.customer_name || 'quote'}-${q.created_at || ''}`;
    setDownloadingId(rowKey);
    try {
      const savedRef = await downloadAdminQuotationPdf(q);
      onShowToast?.({
        title: 'PDF Downloaded',
        message: `Saved SellSolar-Cost-Estimate-${savedRef}.pdf`,
        type: 'success',
      });
    } catch (err) {
      console.error('[AdminQuotationsModule] PDF generation failed:', err);
      onShowToast?.({
        title: 'PDF Failed',
        message: 'Could not generate PDF for this quotation. Please try again.',
        type: 'error',
      });
    } finally {
      setDownloadingId(null);
    }
  };

  const handleExportCsv = () => {
    if (!filtered.length) {
      onShowToast?.({ title: 'No Data', message: 'No quotations match current filters.', type: 'info' });
      return;
    }
    const headers = ['Ref', 'Date', 'Customer Name', 'Phone', 'Address', 'City', 'System kW', 'Type', 'Panels', 'Inverter', 'Battery', 'Total Amount', 'Channel', 'Alert Status'];
    const esc = (v) => {
      const raw = String(v ?? '');
      const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const rows = filtered.map((q) => [
      esc(q.quotation_ref),
      esc(q.created_at ? new Date(q.created_at).toISOString() : ''),
      esc(q.customer_name),
      esc(q.customer_phone),
      esc(q.customer_address),
      esc(q.city),
      esc(q.system_kw),
      esc(q.system_type),
      esc(q.panel_summary),
      esc(q.inverter_title),
      esc(q.battery_summary),
      esc(q.total_amount),
      esc(q.channel || 'PDF Download'),
      esc(isQuotationUnread(q) ? 'New Unread' : 'Reviewed'),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sellsolar-quotations-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-2">
            <FileText className="h-5 w-5 text-amber-500" />
            <span>Customer Solar Quotations &amp; Live Alerts</span>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-red-600 text-white animate-pulse">
                {unreadCount} New
              </span>
            )}
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Every customer who downloads or sends a quotation from Load Calculator is saved here with live admin alerts.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={handleMarkAllSeen}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              <span>Mark All Seen ({unreadCount})</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-bold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={handleManualRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Total Quotations</p>
          <p className="text-2xl font-black text-gray-900 dark:text-white mt-1">{quotations.length}</p>
        </div>
        <div className={`p-4 rounded-2xl border ${unreadCount > 0 ? 'bg-red-50/70 dark:bg-red-950/30 border-red-300 dark:border-red-800' : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800'}`}>
          <p className="text-[11px] font-bold text-red-700 dark:text-red-300 uppercase tracking-wider flex items-center gap-1">
            <Bell className="h-3 w-3" /> New Alerts
          </p>
          <p className="text-2xl font-black text-red-600 dark:text-red-400 mt-1">{unreadCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Today&apos;s Quotes</p>
          <p className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">{todayCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Quoted Volume</p>
          <p className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1 truncate">
            {formatPrice(totalQuotedValue)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-gray-900 p-3 rounded-2xl border border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'all', label: `All (${quotations.length})` },
            { id: 'unread', label: `New Alerts (${unreadCount})` },
            { id: 'read', label: `Reviewed (${Math.max(0, quotations.length - unreadCount)})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                statusFilter === tab.id
                  ? tab.id === 'unread'
                    ? 'bg-red-600 text-white'
                    : 'bg-amber-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 text-xs font-bold text-gray-700 dark:text-gray-200 outline-none cursor-pointer"
          >
            <option value="all">All Cities</option>
            {citiesList.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <div className="relative">
            <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, phone, ref, address..."
              className="pl-8 pr-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs text-gray-800 dark:text-gray-200 outline-none focus:ring-1 focus:ring-amber-500 w-52 sm:w-64"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
              <tr>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Customer &amp; Address</th>
                <th className="p-3.5">Contact</th>
                <th className="p-3.5">System &amp; Specs</th>
                <th className="p-3.5">Estimated Total</th>
                <th className="p-3.5">Ref / Date</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400">
                    No solar quotations recorded yet.
                  </td>
                </tr>
              ) : (
                filtered.map((q) => {
                  const unread = isQuotationUnread(q);
                  const cleanDigits = String(q.customer_phone || '').replace(/\D/g, '');
                  const waHref = cleanDigits.length >= 10
                    ? buildWhatsAppUrl(
                        cleanDigits,
                        `Assalam-o-Alaikum ${q.customer_name || ''}, regarding your SellSolar ${q.system_kw} kW (${String(q.system_type || '').toUpperCase()}) quotation (${q.quotation_ref || ''}) of ${formatPrice(q.total_amount)} — would you like to schedule a rooftop site survey?`
                      )
                    : null;

                  const rowKey = q.id || q.quotation_ref || `${q.customer_name || 'quote'}-${q.created_at || ''}`;
                  const isDownloading = downloadingId === rowKey;

                  return (
                    <tr
                      key={q.id || q.quotation_ref}
                      className={`transition-colors ${
                        unread
                          ? 'bg-red-50/40 dark:bg-red-950/15 hover:bg-red-50/70 dark:hover:bg-red-950/25'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-800/40'
                      }`}
                    >
                      <td className="p-3.5 whitespace-nowrap">
                        {unread ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white animate-pulse">
                            <Bell className="h-2.5 w-2.5" /> NEW
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                            <Check className="h-2.5 w-2.5" /> Seen
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 max-w-[230px]">
                        <div className="font-extrabold text-gray-900 dark:text-white truncate">
                          {q.customer_name || 'Customer'}
                        </div>
                        <div className="text-[11px] text-gray-500 dark:text-gray-400 flex items-start gap-1 mt-0.5">
                          <MapPin className="h-3 w-3 shrink-0 mt-0.5 text-amber-500" />
                          <span className="line-clamp-2">
                            {q.customer_address ? `${q.customer_address} · ` : ''}
                            {q.city || 'Pakistan'}
                          </span>
                        </div>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <div className="font-mono font-bold text-gray-800 dark:text-gray-200">
                          {q.customer_phone || '—'}
                        </div>
                        {cleanDigits.length >= 10 && (
                          <div className="flex items-center gap-1.5 mt-1">
                            <a
                              href={`tel:${cleanDigits}`}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-[10px] font-bold hover:underline"
                            >
                              <Phone className="h-2.5 w-2.5" /> Call
                            </a>
                            {waHref && (
                              <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold hover:underline"
                              >
                                <MessageSquare className="h-2.5 w-2.5" /> WhatsApp
                              </a>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="p-3.5 max-w-[220px]">
                        <div className="font-extrabold text-amber-600 dark:text-amber-400">
                          {q.system_kw ? `${q.system_kw} kW` : '—'} {q.system_type ? `(${String(q.system_type).toUpperCase()})` : ''}
                        </div>
                        {q.inverter_title ? (
                          <div className="text-[10px] text-gray-600 dark:text-gray-300 truncate">{q.inverter_title}</div>
                        ) : null}
                        {q.panel_summary ? (
                          <div className="text-[10px] text-gray-400 truncate">{q.panel_summary}</div>
                        ) : null}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <div className="font-black text-emerald-600 dark:text-emerald-400">
                          {q.total_amount ? formatPrice(q.total_amount) : '—'}
                        </div>
                        <div className="text-[10px] text-gray-400">{q.channel || 'PDF Download'}</div>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <div className="font-mono text-[11px] font-bold text-gray-600 dark:text-gray-300">
                          {q.quotation_ref || '—'}
                        </div>
                        <div className="text-[10px] text-gray-400">
                          {q.created_at ? new Date(q.created_at).toLocaleString('en-PK') : '—'}
                        </div>
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDownloadPdf(q)}
                            disabled={isDownloading}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold cursor-pointer disabled:opacity-60"
                            title="Download Quotation PDF"
                          >
                            {isDownloading ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <FileDown className="h-3 w-3" />
                            )}
                            <span>PDF</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedQuote(q);
                              if (unread) handleMarkSingleSeen(q);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 text-[11px] font-bold cursor-pointer"
                            title="View Full Customer Details & BOM"
                          >
                            <Eye className="h-3 w-3" />
                            <span>View</span>
                          </button>
                          {unread && (
                            <button
                              type="button"
                              onClick={() => handleMarkSingleSeen(q)}
                              className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 cursor-pointer"
                              title="Mark Alert as Seen"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDelete(q)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                            title="Remove record"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quotation Detail Modal */}
      {selectedQuote && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedQuote(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-3">
              <div>
                <div className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400">
                  {selectedQuote.quotation_ref || 'QUOTATION'} · {selectedQuote.channel || 'PDF Download'}
                </div>
                <h3 className="text-lg font-black text-gray-900 dark:text-white">
                  {selectedQuote.customer_name || 'Customer'} ({selectedQuote.system_kw} kW {String(selectedQuote.system_type || '').toUpperCase()})
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {selectedQuote.created_at ? new Date(selectedQuote.created_at).toLocaleString('en-PK') : ''}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(selectedQuote)}
                  disabled={Boolean(downloadingId)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-60"
                  title="Download Quotation PDF"
                >
                  {downloadingId ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileDown className="h-3.5 w-3.5" />
                  )}
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedQuote(null)}
                  className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-gray-50 dark:bg-gray-800/40 p-3.5 rounded-xl border border-gray-100 dark:border-gray-800">
              <div>
                <span className="text-gray-400 font-bold block">Customer Name</span>
                <span className="font-extrabold text-gray-900 dark:text-white">{selectedQuote.customer_name || '—'}</span>
              </div>
              <div>
                <span className="text-gray-400 font-bold block">Mobile / WhatsApp</span>
                <span className="font-mono font-bold text-gray-900 dark:text-white">{selectedQuote.customer_phone || '—'}</span>
              </div>
              <div>
                <span className="text-gray-400 font-bold block">City / Region</span>
                <span className="font-bold text-gray-900 dark:text-white">{selectedQuote.city || '—'}</span>
              </div>
              <div>
                <span className="text-gray-400 font-bold block">Estimated Total</span>
                <span className="font-black text-emerald-600 dark:text-emerald-400">
                  {selectedQuote.total_amount ? formatPrice(selectedQuote.total_amount) : '—'}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-gray-400 font-bold block">Site Address</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{selectedQuote.customer_address || '—'}</span>
              </div>
              {selectedQuote.panel_summary && (
                <div className="sm:col-span-2">
                  <span className="text-gray-400 font-bold block">Panels</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{selectedQuote.panel_summary}</span>
                </div>
              )}
              {selectedQuote.inverter_title && (
                <div>
                  <span className="text-gray-400 font-bold block">Inverter</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{selectedQuote.inverter_title}</span>
                </div>
              )}
              {selectedQuote.battery_summary && (
                <div>
                  <span className="text-gray-400 font-bold block">Battery</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{selectedQuote.battery_summary}</span>
                </div>
              )}
            </div>

            {Array.isArray(selectedQuote.bom_items) && selectedQuote.bom_items.length > 0 && (
              <div className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 dark:bg-gray-800 text-[10px] font-black uppercase text-gray-500">
                    <tr>
                      <th className="p-2.5">#</th>
                      <th className="p-2.5">Component</th>
                      <th className="p-2.5 text-center">Qty</th>
                      <th className="p-2.5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {selectedQuote.bom_items.map((it, i) => (
                      <tr key={`${it.product}-${i}`}>
                        <td className="p-2.5 text-gray-400">{i + 1}</td>
                        <td className="p-2.5 font-bold text-gray-900 dark:text-white">{it.product}</td>
                        <td className="p-2.5 text-center text-gray-600 dark:text-gray-300">{it.qty}</td>
                        <td className="p-2.5 text-right font-extrabold text-gray-900 dark:text-white">
                          {it.displayPrice || formatPrice(it.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
