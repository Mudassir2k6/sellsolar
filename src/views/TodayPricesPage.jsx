import React, { useState, useMemo, useRef, useEffect, useDeferredValue } from 'react';
import {
  Sun,
  Zap,
  BatteryCharging,
  Layers,
  Search,
  TrendingDown,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Clock,
  MapPin,
  CheckCircle2,
  Calculator,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Award,
  BarChart3,
  Flame,
  Filter,
  Boxes,
  Wrench,
  Cable,
  ArrowDownRight,
  Equal,
  Users,
  Sparkles,
  X,
} from 'lucide-react';
import {
  SOLAR_PRICES_DATA,
  MARKET_SUMMARY,
  TODAY_DATE_STR,
  LAST_MIDNIGHT_UPDATE,
  ISLAMABAD_DAILY_SHEETS,
  getActiveDailyRates,
  getSyncedSolarCatalog,
  getCategorySearchKeywords,
  matchesRateSearchQuery,
  prepareRateSearchQuery,
  compileRateSearchIndex,
  matchesCompiledRateSearch,
  scoreRateSearchMatch,
} from '../data/todayPricesData';
import { syncDailyRatesFromSupabase } from '../lib/dailyRatesSync';
import { getPakistanDateDetails } from '../lib/dateUtils';
import { formatPrice } from '../lib/constants';
import { recordSearchQuery } from '../services/analyticsService';

function PaginationControls({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [],
  targetScrollId,
  itemLabel = 'items',
}) {
  const numericOptions = pageSizeOptions.filter((opt) => typeof opt === 'number');
  const minThreshold = numericOptions.length > 0 ? Math.min(...numericOptions) : (typeof pageSize === 'number' ? pageSize : 10);

  if (totalItems === 0) return null;
  if (totalItems <= minThreshold && totalPages <= 1) return null;

  const numericSize = pageSize === 'all' ? Math.max(1, totalItems) : pageSize;
  const startIdx = (currentPage - 1) * numericSize + 1;
  const endIdx = Math.min(currentPage * numericSize, totalItems);

  const getPageNumbers = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
    if (currentPage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };

  const handlePageClick = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
    if (targetScrollId && typeof document !== 'undefined') {
      const el = document.getElementById(targetScrollId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSizeSelect = (opt) => {
    if (!onPageSizeChange || opt === pageSize) return;
    const isShrinking = opt !== 'all' && (pageSize === 'all' || opt < pageSize);
    onPageSizeChange(opt);
    if (isShrinking && targetScrollId && typeof document !== 'undefined') {
      const el = document.getElementById(targetScrollId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const pages = getPageNumbers();

  return (
    <div className="p-3.5 sm:p-4 bg-gray-50/90 dark:bg-gray-800/60 border-t border-gray-100 dark:border-gray-800 flex flex-col lg:flex-row items-center justify-between gap-3 flex-wrap">
      {/* Items count summary */}
      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium text-center sm:text-left">
        {pageSize === 'all' || totalPages <= 1 ? (
          <>
            Showing all <span className="font-bold text-gray-900 dark:text-white">{totalItems}</span> {itemLabel}
          </>
        ) : (
          <>
            Showing <span className="font-bold text-gray-900 dark:text-white">{startIdx}</span> to{' '}
            <span className="font-bold text-gray-900 dark:text-white">{endIdx}</span> of{' '}
            <span className="font-bold text-gray-900 dark:text-white">{totalItems}</span> {itemLabel}
            <span className="hidden xs:inline"> • Page <span className="font-bold text-gray-900 dark:text-white">{currentPage}</span> of <span className="font-bold text-gray-900 dark:text-white">{totalPages}</span></span>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {/* Per-page selector (10, 25, 50, 100, All) */}
        {onPageSizeChange && pageSizeOptions.length > 0 && (
          <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-1 shadow-2xs">
            <span className="pl-2 pr-1 text-[11px] font-semibold text-gray-500 dark:text-gray-400 select-none">
              Show:
            </span>
            {pageSizeOptions.map((opt) => {
              const isActive = pageSize === opt;
              const label = opt === 'all' ? 'All' : String(opt);
              return (
                <button
                  key={`size-${label}`}
                  type="button"
                  onClick={() => handleSizeSelect(opt)}
                  aria-label={`Show ${label} items per page`}
                  aria-pressed={isActive}
                  className={`h-6 min-w-7 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gray-900 dark:bg-amber-500 text-white dark:text-slate-950 shadow-2xs'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Navigation buttons: Previous, Page Numbers, Next */}
        {totalPages > 1 && (
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {/* Previous Button */}
            <button
              type="button"
              onClick={() => handlePageClick(currentPage - 1)}
              disabled={currentPage <= 1}
              aria-label="Previous Page"
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                currentPage <= 1
                  ? 'text-gray-400 dark:text-gray-600 bg-gray-100/60 dark:bg-gray-800/30 cursor-not-allowed border border-gray-200/50 dark:border-gray-800/60'
                  : 'text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-900 hover:bg-amber-50 dark:hover:bg-amber-950/40 hover:text-amber-700 dark:hover:text-amber-300 border border-gray-300 dark:border-gray-700 shadow-2xs cursor-pointer active:scale-95'
              }`}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {pages.map((p, idx) =>
                p === '...' ? (
                  <span key={`ellipsis-${idx}`} className="px-1.5 text-xs font-bold text-gray-400 dark:text-gray-500 select-none">
                    …
                  </span>
                ) : (
                  <button
                    key={`page-btn-${p}`}
                    type="button"
                    onClick={() => handlePageClick(p)}
                    aria-label={`Page ${p}`}
                    aria-current={p === currentPage ? 'page' : undefined}
                    className={`h-7 min-w-7 px-2 flex items-center justify-center rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      p === currentPage
                        ? 'bg-amber-500 text-slate-950 shadow-xs ring-1 ring-amber-500 font-extrabold'
                        : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-950/40 hover:text-amber-700 dark:hover:text-amber-300 border border-gray-200 dark:border-gray-700 active:scale-95'
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={() => handlePageClick(currentPage + 1)}
              disabled={currentPage >= totalPages}
              aria-label="Next Page"
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                currentPage >= totalPages
                  ? 'text-gray-400 dark:text-gray-600 bg-gray-100/60 dark:bg-gray-800/30 cursor-not-allowed border border-gray-200/50 dark:border-gray-800/60'
                  : 'text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-900 hover:bg-amber-50 dark:hover:bg-amber-950/40 hover:text-amber-700 dark:hover:text-amber-300 border border-gray-300 dark:border-gray-700 shadow-2xs cursor-pointer active:scale-95'
              }`}
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TodayPricesPage({ onNavigate, onSelectCategory }) {
  const pktDateInfo = useMemo(() => getPakistanDateDetails(), []);
  const todayDateLabel = pktDateInfo.shortDate; // e.g. "11-Sep-2026"
  const yesterdayDateLabel = pktDateInfo.yesterdayShortDate || '10-Sep-2026';

  const [pageTab, setPageTab] = useState('rates'); // 'rates' | 'catalog'
  const [selectedCategory, setSelectedCategory] = useState('all'); // 'all', 'panel', 'inverter', 'battery', 'complete_system', 'structure_accessories'
  const [selectedBrand, setSelectedBrand] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'price_asc', 'price_desc', 'name'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [dailySheetDate, setDailySheetDate] = useState('today'); // 'today' | 'yesterday' | 'compare'
  const [showDailySheetDetail, setShowDailySheetDetail] = useState(true);
  const [sheetSearchQuery, setSheetSearchQuery] = useState('');
  const [sheetCategory, setSheetCategory] = useState('all'); // 'all' | 'panel' | 'inverter' | 'battery' | 'complete_system' | 'structure_accessories'
  const [sheetFilterStatus, setSheetFilterStatus] = useState('all');
  const [sheetMobileView, setSheetMobileView] = useState('cards'); // 'cards' | 'table'

  // Pagination state for Daily Rate Sheet & Catalog
  const [sheetCurrentPage, setSheetCurrentPage] = useState(1);
  const [sheetPageSize, setSheetPageSize] = useState(10); // 10 | 25 | 50 | 100 | 'all'
  const [catalogCurrentPage, setCatalogCurrentPage] = useState(1);
  const [catalogPageSize, setCatalogPageSize] = useState(9); // 9 | 24 | 50 | 100 | 'all'
  const [isExpandedGuide, setIsExpandedGuide] = useState(false);
  const [rateSheetZoomType, setRateSheetZoomType] = useState(null); // null | 'structure' | 'ntech'
  const [ratesVersion, setRatesVersion] = useState(0);

  useEffect(() => {
    syncDailyRatesFromSupabase();
    const handleRatesUpdate = () => {
      setRatesVersion((v) => v + 1);
    };
    window.addEventListener('sellsolar_daily_rates_updated', handleRatesUpdate);
    return () => window.removeEventListener('sellsolar_daily_rates_updated', handleRatesUpdate);
  }, []);

  // Synchronized category selector ensuring top filter tabs, daily rate sheet, and product catalog update in unison
  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    setSheetCategory(catId);
    setSelectedBrand('');
    setSheetFilterStatus('all');
    setSheetSearchQuery('');
    setSheetCurrentPage(1);
    setCatalogCurrentPage(1);
  };
  // Coming from the home hero rate card or GlobalNavbarSearch: pre-select category/search,
  // scroll to the live rate sheet, and flash a highlight around it.
  const [flashRateSheet, setFlashRateSheet] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let scrollTimer = null;
    let stopTimer = null;

    const applyRatesFocus = (detail = {}) => {
      const focusCat = detail.category || 'all';
      const searchText = (detail.search || '').trim();
      const directItem = detail.directRate || null;

      handleSelectCategory(focusCat);
      setPageTab('rates');
      setShowDailySheetDetail(true);

      if (searchText) {
        setGlobalSearch(directItem?.fullName || searchText);
        setSheetSearchQuery(searchText);
        setSearchQuery(searchText);
        setSearchHintsOpen(false);
        setActiveHintIndex(-1);
      } else {
        setGlobalSearch('');
      }
      setSelectedDirectRate(directItem);

      if (scrollTimer) window.clearTimeout(scrollTimer);
      if (stopTimer) window.clearTimeout(stopTimer);
      scrollTimer = window.setTimeout(() => {
        const el = document.getElementById('live-rate-sheet');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setFlashRateSheet(true);
      }, 280);
      stopTimer = window.setTimeout(() => setFlashRateSheet(false), 4200);
    };

    let focus = null;
    let search = '';
    let directRate = null;
    try {
      focus = window.sessionStorage.getItem('sellsolar_rates_focus');
      search = window.sessionStorage.getItem('sellsolar_rates_search') || '';
      const rawDirect = window.sessionStorage.getItem('sellsolar_rates_direct');
      if (rawDirect) directRate = JSON.parse(rawDirect);
      window.sessionStorage.removeItem('sellsolar_rates_focus');
      window.sessionStorage.removeItem('sellsolar_rates_search');
      window.sessionStorage.removeItem('sellsolar_rates_direct');
    } catch {
      /* storage unavailable */
    }
    if (focus || search || directRate) {
      applyRatesFocus({ category: focus || 'all', search, directRate });
    }

    const handleCustomFocus = (ev) => {
      try {
        window.sessionStorage.removeItem('sellsolar_rates_focus');
        window.sessionStorage.removeItem('sellsolar_rates_search');
        window.sessionStorage.removeItem('sellsolar_rates_direct');
      } catch {}
      applyRatesFocus(ev?.detail || {});
    };

    window.addEventListener('sellsolar:rates-focus', handleCustomFocus);
    return () => {
      window.removeEventListener('sellsolar:rates-focus', handleCustomFocus);
      if (scrollTimer) window.clearTimeout(scrollTimer);
      if (stopTimer) window.clearTimeout(stopTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Global hero search: one box that filters BOTH the daily rate sheet and the equipment catalog
  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedDirectRate, setSelectedDirectRate] = useState(null);
  const [searchHintsOpen, setSearchHintsOpen] = useState(false);
  const [activeHintIndex, setActiveHintIndex] = useState(-1);
  const searchContainerRef = useRef(null);

  // Daily sheet search live suggestion dropdown state
  const [sheetHintsOpen, setSheetHintsOpen] = useState(false);
  const [sheetActiveHintIndex, setSheetActiveHintIndex] = useState(-1);
  const sheetSearchContainerRef = useRef(null);

  // Catalog search live suggestion dropdown state
  const [catalogHintsOpen, setCatalogHintsOpen] = useState(false);
  const [catalogActiveHintIndex, setCatalogActiveHintIndex] = useState(-1);
  const catalogSearchContainerRef = useRef(null);

  // Keep keystrokes instant across heavy table/catalog filtering
  const deferredSheetSearchQuery = useDeferredValue(sheetSearchQuery);
  const deferredCatalogSearchQuery = useDeferredValue(searchQuery);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setSearchHintsOpen(false);
      }
      if (sheetSearchContainerRef.current && !sheetSearchContainerRef.current.contains(e.target)) {
        setSheetHintsOpen(false);
      }
      if (catalogSearchContainerRef.current && !catalogSearchContainerRef.current.contains(e.target)) {
        setCatalogHintsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchHintsOpen(false);
        setSheetHintsOpen(false);
        setCatalogHintsOpen(false);
        setStructureSheetZoomOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Execute search across rate sheet and catalog ONLY on submit, hint selection, or chip click.
  // Typing in search bar does NOT alter or filter the table below ("list neeche na change ho").
  const executeSearch = (searchTerm, directItem = null) => {
    const term = (searchTerm || '').trim();
    setSheetSearchQuery(term);
    setSearchQuery(term);
    setSheetCategory('all');
    setSelectedCategory('all');
    setSelectedBrand('');
    setSheetFilterStatus('all');
    setShowDailySheetDetail(true);
    setSheetCurrentPage(1);
    setCatalogCurrentPage(1);
    setSearchHintsOpen(false);
    setActiveHintIndex(-1);
    setSheetHintsOpen(false);
    setSheetActiveHintIndex(-1);
    setCatalogHintsOpen(false);
    setCatalogActiveHintIndex(-1);

    if (directItem) {
      setSelectedDirectRate(directItem);
      if (term.length >= 2) {
        recordSearchQuery(term, {
          source: "Today's Rates Search",
          category: directItem?.category || 'rates',
          matchedItem: directItem?.fullName || directItem?.model || '',
          path: '/prices',
        });
      }
    } else if (term) {
      const prepared = prepareRateSearchQuery(term);
      let bestItem = null;
      let bestScore = -1;
      for (let i = 0; i < allRateItemsPool.length; i += 1) {
        const item = allRateItemsPool[i];
        if (!matchesCompiledRateSearch(item._searchIdx, prepared)) continue;
        const sc = scoreRateSearchMatch(item._exactIdx, item._searchIdx, prepared, item.source === 'sheet');
        if (sc > bestScore) {
          bestScore = sc;
          bestItem = item;
        }
      }
      setSelectedDirectRate(bestItem);
      if (term.length >= 2) {
        recordSearchQuery(term, {
          source: "Today's Rates Search",
          category: bestItem?.category || 'rates',
          matchedItem: bestItem?.fullName || bestItem?.model || '',
          path: '/prices',
        });
      }
    } else {
      setSelectedDirectRate(null);
    }
  };

  const clearSearch = () => {
    setGlobalSearch('');
    setSheetSearchQuery('');
    setSearchQuery('');
    setSelectedDirectRate(null);
    setSearchHintsOpen(false);
    setActiveHintIndex(-1);
    setSheetHintsOpen(false);
    setSheetActiveHintIndex(-1);
    setCatalogHintsOpen(false);
    setCatalogActiveHintIndex(-1);
  };

  const handleSelectHint = (item) => {
    const displayText = item.fullName || `${item.brand} ${item.model}`;
    const searchTerm = item.model || displayText;
    setGlobalSearch(displayText);
    executeSearch(searchTerm, item);
    jumpToResults(item.source === 'sheet' ? 'rates' : 'catalog');
  };

  const handleSearchKeyDown = (e) => {
    if (!searchHintsOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setSearchHintsOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveHintIndex((prev) => (prev < searchHints.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveHintIndex((prev) => (prev > 0 ? prev - 1 : searchHints.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeHintIndex >= 0 && searchHints[activeHintIndex]) {
        handleSelectHint(searchHints[activeHintIndex]);
      } else {
        executeSearch(globalSearch);
        jumpToResults('rates');
      }
    } else if (e.key === 'Escape') {
      setSearchHintsOpen(false);
    }
  };

  const handleSelectSheetHint = (item) => {
    const searchTerm = item.model || item.fullName || `${item.brand} ${item.model}`;
    if (item.source === 'catalog') {
      setSheetHintsOpen(false);
      setSheetActiveHintIndex(-1);
      setSelectedDirectRate(item);
      openItemInCatalog(item.category, item.brand, item.model);
      return;
    }
    setSheetSearchQuery(searchTerm);
    setSheetFilterStatus('all');
    if (sheetCategory !== 'all' && item.category && sheetCategory !== item.category) {
      setSheetCategory('all');
      setSelectedCategory('all');
    }
    setSelectedDirectRate(item);
    setSheetCurrentPage(1);
    setSheetHintsOpen(false);
    setSheetActiveHintIndex(-1);
  };

  const jumpToResults = (tab) => {
    setPageTab(tab);
    if (typeof window === 'undefined') return;
    window.setTimeout(() => {
      const el = document.getElementById(tab === 'catalog' ? 'catalog-results' : 'live-rate-sheet');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 70);
  };

  // Switch to Equipment Catalog pre-filtered to a specific item (falling back cleanly to brand/category if no exact model entry)
  const openItemInCatalog = (itemCat, brand = '', model = '') => {
    const targetCat = itemCat || 'all';
    const catPool = SOLAR_PRICES_DATA.filter((i) => targetCat === 'all' || i.category === targetCat);
    const hasModelMatch =
      model &&
      catPool.some((i) =>
        matchesRateSearchQuery([i.brand, i.model, i.type, i.capacity, i.badge], model)
      );
    const hasBrandMatch =
      brand &&
      catPool.some((i) =>
        matchesRateSearchQuery([i.brand, i.model], brand)
      );

    setPageTab('catalog');
    setSelectedCategory(targetCat);
    setSelectedBrand('');
    setSearchQuery(hasModelMatch ? model : hasBrandMatch ? brand : '');
    setCatalogCurrentPage(1);

    if (typeof window === 'undefined') return;
    window.setTimeout(() => {
      const target = document.getElementById('catalog-results');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  // Pre-indexed unified searchable item pool with live rates for direct search & hints
  const allRateItemsPool = useMemo(() => {
    const isYesterday = dailySheetDate === 'yesterday';
    const sheet = isYesterday
      ? (ISLAMABAD_DAILY_SHEETS['yesterday'] || ISLAMABAD_DAILY_SHEETS[yesterdayDateLabel] || ISLAMABAD_DAILY_SHEETS['05-Oct-2026'] || ISLAMABAD_DAILY_SHEETS['16-Sep-2026'])
      : getActiveDailyRates(todayDateLabel || '05-Oct-2026');

    const pool = [];
    const seen = new Set();

    const pushIndexed = (entry) => {
      entry._exactIdx = compileRateSearchIndex([entry.fullName, entry.brand, entry.model]);
      entry._searchIdx = compileRateSearchIndex([
        entry.fullName,
        entry.brand,
        entry.model,
        entry.category,
        entry.categoryLabel,
        entry.type,
        entry.unit,
        entry.badge,
        entry.rate != null ? String(entry.rate) : '',
        entry.formattedRate,
        entry.note,
        entry.searchKeywords,
      ]);
      pool.push(entry);
    };

    // 1. Panels from daily sheet
    (sheet?.rates || []).forEach((item, idx) => {
      const key = `sheet-panel-${item.brand}-${item.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        pushIndexed({
          id: `sheet-panel-${idx}`,
          brand: item.brand,
          model: item.model,
          fullName: `${item.brand} ${item.model}`,
          category: 'panel',
          categoryLabel: 'Solar Panel',
          type: item.type || 'Solar PV Module',
          rate: item.rate,
          formattedRate: `Rs ${item.rate}/W`,
          unit: 'Per Watt Wholesale',
          change: item.change,
          status: item.status,
          badge: item.badge || 'Ready Stock',
          source: 'sheet',
          prevRate: item.prevRate,
          warranty: item.warranty || '12-Yr Product, 25-30 Yr Performance',
          note: item.note,
          searchKeywords: `${getCategorySearchKeywords('panel')} ${item.capacity || ''} ${item.note || ''}`,
        });
      }
    });

    // 2. Inverters from daily sheet
    (sheet?.inverterRates || []).forEach((item, idx) => {
      const key = `sheet-inv-${item.brand}-${item.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const fRate = typeof item.rate === 'number' ? (item.rate >= 1000 ? `Rs ${item.rate.toLocaleString('en-PK')}` : `Rs ${item.rate}`) : (item.rate || item.priceDisplay || 'Rs. N/A');
        pushIndexed({
          id: `sheet-inv-${idx}`,
          brand: item.brand,
          model: item.model,
          fullName: `${item.brand} ${item.model}`,
          category: 'inverter',
          categoryLabel: 'Inverter',
          type: item.type || '',
          rate: item.rate,
          prevRate: item.prevRate,
          formattedRate: fRate,
          unit: item.capacity || item.type || 'Inverter Unit',
          change: item.change,
          status: item.status,
          badge: item.badge || item.capacity || 'Ready Stock',
          warranty: item.warranty || '5 Years Warranty',
          note: item.note,
          source: 'sheet',
          searchKeywords: `${getCategorySearchKeywords('inverter')} ${item.capacity || ''} ${item.note || ''}`,
        });
      }
    });

    // 3. Batteries from daily sheet
    (sheet?.batteryRates || []).forEach((item, idx) => {
      const key = `sheet-bat-${item.brand}-${item.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const fRate = typeof item.rate === 'number' ? (item.rate >= 1000 ? `Rs ${item.rate.toLocaleString('en-PK')}` : `Rs ${item.rate}`) : (item.rate || item.priceDisplay || 'Rs. N/A');
        pushIndexed({
          id: `sheet-bat-${idx}`,
          brand: item.brand,
          model: item.model,
          fullName: `${item.brand} ${item.model}`,
          category: 'battery',
          categoryLabel: 'Battery',
          type: item.type || '',
          rate: item.rate,
          prevRate: item.prevRate,
          formattedRate: fRate,
          unit: item.capacity || item.type || 'Battery Unit',
          change: item.change,
          status: item.status,
          badge: item.badge || item.capacity || 'Ready Stock',
          warranty: item.warranty || '10 Years (6000 Cycles)',
          note: item.note,
          source: 'sheet',
          searchKeywords: `${getCategorySearchKeywords('battery')} ${item.capacity || ''} ${item.note || ''}`,
        });
      }
    });

    // 4. ESS / Energy Storage
    (sheet?.essRates || []).forEach((item, idx) => {
      const key = `sheet-ess-${item.brand}-${item.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const fRate = typeof item.rate === 'number' ? `Rs ${item.rate.toLocaleString('en-PK')}` : (item.rate || item.priceDisplay || 'Rs. N/A');
        pushIndexed({
          id: `sheet-ess-${idx}`,
          brand: item.brand,
          model: item.model,
          fullName: `${item.brand} ${item.model}`,
          category: 'ess',
          categoryLabel: 'ESS / Energy Storage',
          type: item.type || 'Energy Storage System (ESS)',
          rate: item.rate,
          prevRate: item.prevRate,
          formattedRate: fRate,
          unit: item.capacity || item.type || 'Power Station / ESS',
          change: item.change,
          badge: item.badge || 'Energy Storage',
          warranty: item.warranty || '3-Year Replacement Warranty',
          note: item.note,
          source: 'sheet',
          searchKeywords: `${getCategorySearchKeywords('ess')} ${item.capacity || ''} ${item.note || ''}`,
        });
      }
    });

    // 5. Cables & Wiring
    (sheet?.cableRates || []).forEach((item, idx) => {
      const key = `sheet-cable-${item.brand}-${item.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const fRate = typeof item.rate === 'number' ? `Rs ${item.rate}/M` : (item.rate || item.priceDisplay || 'Rs. N/A');
        pushIndexed({
          id: `sheet-cable-${idx}`,
          brand: item.brand,
          model: item.model,
          fullName: `${item.brand} ${item.model}`,
          category: 'cables_wiring',
          categoryLabel: 'Solar Cable',
          type: item.type || '',
          rate: item.rate,
          prevRate: item.prevRate,
          formattedRate: fRate,
          unit: item.capacity || item.type || 'Pure Copper DC Wire',
          badge: item.badge || 'Pure Copper',
          warranty: item.warranty || '25-Yr Outdoor Rating',
          note: item.note,
          source: 'sheet',
          searchKeywords: `${getCategorySearchKeywords('cables_wiring')} ${item.capacity || ''} ${item.note || ''}`,
        });
      }
    });

    // 6. Accessories
    (sheet?.accessoriesRates || []).forEach((item, idx) => {
      const key = `sheet-acc-${item.brand}-${item.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const fRate = typeof item.rate === 'number' ? `Rs ${item.rate.toLocaleString('en-PK')}` : (item.rate || item.priceDisplay || 'Rs. N/A');
        pushIndexed({
          id: `sheet-acc-${idx}`,
          brand: item.brand,
          model: item.model,
          fullName: `${item.brand} ${item.model}`,
          category: 'solar_accessories',
          categoryLabel: 'Protection & BOS',
          type: item.type || '',
          rate: item.rate,
          prevRate: item.prevRate,
          formattedRate: fRate,
          unit: item.capacity || item.type || 'Electrical Protection',
          badge: item.badge || 'DC Protection',
          warranty: item.warranty || '2-Yr Replacement',
          note: item.note,
          source: 'sheet',
          searchKeywords: `${getCategorySearchKeywords('solar_accessories')} ${item.capacity || ''} ${item.note || ''}`,
        });
      }
    });

    // 7. Complete Systems
    (sheet?.systemRates || []).forEach((item, idx) => {
      const key = `sheet-sys-${item.brand}-${item.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const fRate = typeof item.rate === 'number' ? `Rs ${item.rate.toLocaleString('en-PK')}` : (item.rate || item.priceDisplay || 'Rs. N/A');
        pushIndexed({
          id: `sheet-sys-${idx}`,
          brand: item.brand,
          model: item.model,
          fullName: `${item.brand} ${item.model}`,
          category: 'complete_system',
          categoryLabel: 'Solar System',
          type: item.type || '',
          rate: item.rate,
          prevRate: item.prevRate,
          formattedRate: fRate,
          unit: item.capacity || 'Turnkey Installation Package',
          badge: item.badge || 'Complete Setup',
          warranty: item.warranty || '25-Yr Panels, 5-Yr Inverter',
          note: item.note,
          source: 'sheet',
          searchKeywords: `${getCategorySearchKeywords('complete_system')} ${item.capacity || ''} ${item.note || ''}`,
        });
      }
    });

    // 8. Structures & Mounts
    (sheet?.structureRates || []).forEach((item, idx) => {
      const key = `sheet-struct-${item.brand}-${item.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const fRate = typeof item.rate === 'number' ? `Rs ${item.rate.toLocaleString('en-PK')}` : (item.rate || item.priceDisplay || 'Rs. N/A');
        pushIndexed({
          id: `sheet-struct-${idx}`,
          brand: item.brand,
          model: item.model,
          fullName: `${item.brand} ${item.model}`,
          category: 'structure_accessories',
          categoryLabel: 'GI Structure',
          type: item.type || '',
          rate: item.rate,
          prevRate: item.prevRate,
          formattedRate: fRate,
          unit: item.capacity || item.type || 'Mounting Frame',
          badge: item.badge || 'Galvanized',
          warranty: item.warranty || 'Hot-Dip Galvanized Finish',
          note: item.note,
          source: 'sheet',
          searchKeywords: `${getCategorySearchKeywords('structure_accessories')} ${item.capacity || ''} ${item.note || ''}`,
        });
      }
    });

    // 9. Items from SOLAR_PRICES_DATA
    SOLAR_PRICES_DATA.forEach((catItem) => {
      const key = `cat-${catItem.brand}-${catItem.model}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const fRate = catItem.pricePerWatt
          ? `Rs ${catItem.pricePerWatt}/W`
          : catItem.unitPriceMin
          ? `Rs ${formatPrice(catItem.unitPriceMin)}`
          : (catItem.trendPercent === 'Rs. N/A' ? 'Rs. N/A' : 'Market Rate');
        const catLabel =
          catItem.category === 'panel'
            ? 'Solar Panel'
            : catItem.category === 'inverter'
            ? 'Inverter'
            : catItem.category === 'battery'
            ? 'Battery'
            : catItem.category === 'ess'
            ? 'ESS / Energy Storage'
            : catItem.category === 'complete_system'
            ? 'Solar System'
            : catItem.category === 'structure_accessories'
            ? 'GI Structure'
            : catItem.category === 'cables_wiring'
            ? 'Solar Cable'
            : catItem.category === 'solar_accessories'
            ? 'Protection & BOS'
            : 'Equipment';
        pushIndexed({
          id: `catalog-${catItem.id}`,
          brand: catItem.brand,
          model: catItem.model,
          fullName: `${catItem.brand} ${catItem.model}`,
          category: catItem.category,
          categoryLabel: catLabel,
          type: catItem.type || '',
          rate: catItem.pricePerWatt || catItem.unitPriceMin,
          formattedRate: fRate,
          unit: catItem.capacity || catItem.type || 'Verified Specification',
          badge: catItem.badge || (catItem.popular ? 'Popular' : 'Benchmark'),
          warranty: catItem.warranty || '',
          note: catItem.description || '',
          source: 'catalog',
          searchKeywords: `${getCategorySearchKeywords(catItem.category)} ${catItem.description || ''}`,
        });
      }
    });

    return pool;
  }, [dailySheetDate, todayDateLabel, yesterdayDateLabel, ratesVersion]);

  // All matching rate spotlight items ranked by relevance (e.g. both Power Tank 500W/1KWh & Power Tank 1000)
  const matchedDirectRates = useMemo(() => {
    const prepared = prepareRateSearchQuery(deferredSheetSearchQuery);
    if (prepared.empty) return [];
    const scored = [];
    for (let i = 0; i < allRateItemsPool.length; i += 1) {
      const item = allRateItemsPool[i];
      if (!matchesCompiledRateSearch(item._searchIdx, prepared)) continue;
      scored.push({
        item,
        score: scoreRateSearchMatch(item._exactIdx, item._searchIdx, prepared, item.source === 'sheet'),
      });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.map((entry) => entry.item);
  }, [allRateItemsPool, deferredSheetSearchQuery]);

  // Autocomplete hints filtered & relevance-ranked instantly on keystrokes
  const searchHints = useMemo(() => {
    const prepared = prepareRateSearchQuery(globalSearch);
    if (prepared.empty) {
      return allRateItemsPool
        .filter((item) =>
          ['jinko', 'x 20', '645w', '585w', '625w', 'knox', 'nitrox', 'narada', 'power tank', 'fast'].some((k) =>
            item._exactIdx.spaced.includes(k)
          )
        )
        .slice(0, 10);
    }
    const scored = [];
    for (let i = 0; i < allRateItemsPool.length; i += 1) {
      const item = allRateItemsPool[i];
      if (!matchesCompiledRateSearch(item._searchIdx, prepared)) continue;
      scored.push({
        item,
        score: scoreRateSearchMatch(item._exactIdx, item._searchIdx, prepared, item.source === 'sheet') + (item.source === 'sheet' ? 8 : 0),
      });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 12).map((entry) => entry.item);
  }, [allRateItemsPool, globalSearch]);

  // Daily sheet live search suggestions (instant, zero deferred lag)
  const sheetSearchHints = useMemo(() => {
    const prepared = prepareRateSearchQuery(sheetSearchQuery);
    const sheetPool = allRateItemsPool.filter((item) => item.source === 'sheet');
    if (prepared.empty) {
      const scoped =
        sheetCategory !== 'all'
          ? sheetPool.filter((item) => item.category === sheetCategory)
          : sheetPool.filter((item) =>
              ['jinko', 'x 20', '645w', '585w', 'dyness', 'growatt', 'knox', 'narada', 'power tank', 'fast'].some((k) =>
                item._exactIdx.spaced.includes(k)
              )
            );
      return (scoped.length > 0 ? scoped : sheetPool).slice(0, 8);
    }
    const scored = [];
    for (let i = 0; i < allRateItemsPool.length; i += 1) {
      const item = allRateItemsPool[i];
      if (!matchesCompiledRateSearch(item._searchIdx, prepared)) continue;
      const categoryBonus = sheetCategory !== 'all' && item.category === sheetCategory ? 12 : 0;
      const sheetBonus = item.source === 'sheet' ? 14 : 0;
      scored.push({
        item,
        score: scoreRateSearchMatch(item._exactIdx, item._searchIdx, prepared, item.source === 'sheet') + categoryBonus + sheetBonus,
      });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 10).map((entry) => entry.item);
  }, [allRateItemsPool, sheetSearchQuery, sheetCategory]);

  const handleSheetSearchKeyDown = (e) => {
    if (!sheetHintsOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setSheetHintsOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (sheetSearchHints.length > 0) {
        setSheetActiveHintIndex((prev) => (prev < sheetSearchHints.length - 1 ? prev + 1 : 0));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (sheetSearchHints.length > 0) {
        setSheetActiveHintIndex((prev) => (prev > 0 ? prev - 1 : sheetSearchHints.length - 1));
      }
    } else if (e.key === 'Enter') {
      if (sheetHintsOpen && sheetActiveHintIndex >= 0 && sheetSearchHints[sheetActiveHintIndex]) {
        e.preventDefault();
        handleSelectSheetHint(sheetSearchHints[sheetActiveHintIndex]);
      } else {
        setSheetHintsOpen(false);
        setSheetActiveHintIndex(-1);
      }
    } else if (e.key === 'Escape') {
      setSheetHintsOpen(false);
      setSheetActiveHintIndex(-1);
    }
  };

  // Calculator state removed — full calculator lives at /calculator

  // Categories list
  const categoryTabs = [
    {
      id: 'all',
      label: 'All Solar Rates',
      icon: Layers,
      count: SOLAR_PRICES_DATA.length,
      color: 'text-primary-600',
      activeBg: 'bg-primary-500 text-white',
    },
    {
      id: 'panel',
      label: 'Solar Panels',
      sublabel: 'Per Watt & Plate Rates',
      icon: Sun,
      count: SOLAR_PRICES_DATA.filter((i) => i.category === 'panel').length,
      color: 'text-amber-500',
      activeBg: 'bg-amber-500 text-white',
    },
    {
      id: 'inverter',
      label: 'Inverters',
      sublabel: 'Hybrid & On-Grid',
      icon: Zap,
      count: SOLAR_PRICES_DATA.filter((i) => i.category === 'inverter').length,
      color: 'text-blue-500',
      activeBg: 'bg-blue-600 text-white',
    },
    {
      id: 'battery',
      label: 'Batteries',
      sublabel: 'Lithium & Tubular',
      icon: BatteryCharging,
      count: SOLAR_PRICES_DATA.filter((i) => i.category === 'battery').length,
      color: 'text-emerald-600',
      activeBg: 'bg-emerald-600 text-white',
    },
    {
      id: 'ess',
      label: 'ESS & Storage',
      sublabel: 'Power Tank & Cabinets',
      icon: Boxes,
      count: SOLAR_PRICES_DATA.filter((i) => i.category === 'ess').length,
      color: 'text-violet-600',
      activeBg: 'bg-violet-600 text-white',
    },
    {
      id: 'complete_system',
      label: 'Complete Systems',
      sublabel: '3kW to 20kW Packages',
      icon: Boxes,
      count: SOLAR_PRICES_DATA.filter((i) => i.category === 'complete_system').length,
      color: 'text-indigo-600',
      activeBg: 'bg-indigo-600 text-white',
    },
    {
      id: 'structure_accessories',
      label: 'Structures & Mounts',
      sublabel: 'GI Frames & Channel',
      icon: Wrench,
      count: SOLAR_PRICES_DATA.filter((i) => i.category === 'structure_accessories').length,
      color: 'text-slate-600',
      activeBg: 'bg-slate-700 text-white',
    },
    {
      id: 'cables_wiring',
      label: 'Cables & Wiring',
      sublabel: 'Fast & Pakistan Cables',
      icon: Cable,
      count: SOLAR_PRICES_DATA.filter((i) => i.category === 'cables_wiring').length,
      color: 'text-amber-700',
      activeBg: 'bg-amber-700 text-white',
    },
    {
      id: 'solar_accessories',
      label: 'Protection & BOS',
      sublabel: 'Breakers, SPDs, DB Box',
      icon: ShieldCheck,
      count: SOLAR_PRICES_DATA.filter((i) => i.category === 'solar_accessories').length,
      color: 'text-sky-600',
      activeBg: 'bg-sky-600 text-white',
    },
  ];

  // Unique brands according to current category
  const availableBrands = useMemo(() => {
    const items =
      selectedCategory === 'all'
        ? SOLAR_PRICES_DATA
        : SOLAR_PRICES_DATA.filter((i) => i.category === selectedCategory);
    return Array.from(new Set(items.map((i) => i.brand))).sort();
  }, [selectedCategory]);

  // Synced & pre-indexed Equipment Catalog (rebuilt only when live rates update, never on keystrokes)
  const syncedCatalog = useMemo(() => {
    return getSyncedSolarCatalog(SOLAR_PRICES_DATA).map((item) => ({
      ...item,
      _exactIdx: compileRateSearchIndex([item.brand, item.model]),
      _searchIdx: compileRateSearchIndex([
        item.brand,
        item.model,
        item.type,
        item.description,
        item.capacity,
        item.badge,
        item.warranty,
        getCategorySearchKeywords(item.category),
      ]),
    }));
  }, [ratesVersion]);

  const catalogSearchHints = useMemo(() => {
    const pq = prepareRateSearchQuery(searchQuery);
    if (pq.empty) {
      return syncedCatalog.filter((item) => item.popular).slice(0, 8);
    }
    return syncedCatalog
      .filter((item) => matchesCompiledRateSearch(item._searchIdx, pq))
      .map((item) => ({
        item,
        score: scoreRateSearchMatch(item._exactIdx, item._searchIdx, pq, Boolean(item.popular)),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((entry) => entry.item);
  }, [syncedCatalog, searchQuery]);

  // Filtered & Sorted items (sub-millisecond filtering over pre-indexed catalog)
  const filteredItems = useMemo(() => {
    const prepared = prepareRateSearchQuery(deferredCatalogSearchQuery);
    let result = syncedCatalog.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedBrand && item.brand !== selectedBrand) return false;
      if (!prepared.empty && !matchesCompiledRateSearch(item._searchIdx, prepared)) return false;
      return true;
    });

    if (!prepared.empty && sortBy === 'popular') {
      return result
        .map((item) => ({
          item,
          score: scoreRateSearchMatch(item._exactIdx, item._searchIdx, prepared, Boolean(item.popular)),
        }))
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.item);
    }

    if (sortBy === 'popular') {
      return [...result].sort((a, b) => (a.popular === b.popular ? 0 : a.popular ? -1 : 1));
    }
    if (sortBy === 'price_asc') {
      return [...result].sort((a, b) => (a.pricePerWatt || a.unitPriceMin) - (b.pricePerWatt || b.unitPriceMin));
    }
    if (sortBy === 'price_desc') {
      return [...result].sort((a, b) => (b.pricePerWatt || b.unitPriceMax) - (a.pricePerWatt || a.unitPriceMax));
    }
    if (sortBy === 'name') {
      return [...result].sort((a, b) => a.model.localeCompare(b.model));
    }
    return result;
  }, [syncedCatalog, selectedCategory, selectedBrand, deferredCatalogSearchQuery, sortBy]);

  // Pre-indexed Daily Sheet items (rebuilt only when sheet date/category/ratesVersion change)
  const baseSheetRates = useMemo(() => {
    const isYesterday = dailySheetDate === 'yesterday';
    const sheet = isYesterday
      ? (ISLAMABAD_DAILY_SHEETS['yesterday'] || ISLAMABAD_DAILY_SHEETS[yesterdayDateLabel] || ISLAMABAD_DAILY_SHEETS['15-Sep-2026'] || ISLAMABAD_DAILY_SHEETS['14-Sep-2026'])
      : getActiveDailyRates(todayDateLabel || '05-Oct-2026');

    const mapCategory = (arr, cat) =>
      (arr || []).map((i) => ({
        ...i,
        itemCategory: cat,
        _exactIdx: compileRateSearchIndex([i.brand, i.model]),
        _searchIdx: compileRateSearchIndex([
          i.brand,
          i.model,
          i.type,
          i.capacity,
          i.badge,
          i.rate != null ? String(i.rate) : '',
          i.priceDisplay,
          i.note,
          i.warranty,
          getCategorySearchKeywords(cat),
        ]),
      }));

    if (sheetCategory === 'inverter') return mapCategory(sheet?.inverterRates, 'inverter');
    if (sheetCategory === 'battery') return mapCategory(sheet?.batteryRates, 'battery');
    if (sheetCategory === 'ess') return mapCategory(sheet?.essRates, 'ess');
    if (sheetCategory === 'complete_system') return mapCategory(sheet?.systemRates, 'complete_system');
    if (sheetCategory === 'cables_wiring') return mapCategory(sheet?.cableRates, 'cables_wiring');
    if (sheetCategory === 'solar_accessories') return mapCategory(sheet?.accessoriesRates, 'solar_accessories');
    if (sheetCategory === 'structure_accessories') return mapCategory(sheet?.structureRates, 'structure_accessories');
    if (sheetCategory === 'panel') return mapCategory(sheet?.rates, 'panel');

    return [
      ...mapCategory(sheet?.rates, 'panel'),
      ...mapCategory(sheet?.inverterRates, 'inverter'),
      ...mapCategory(sheet?.batteryRates, 'battery'),
      ...mapCategory(sheet?.essRates, 'ess'),
      ...mapCategory(sheet?.cableRates, 'cables_wiring'),
      ...mapCategory(sheet?.accessoriesRates, 'solar_accessories'),
      ...mapCategory(sheet?.systemRates, 'complete_system'),
      ...mapCategory(sheet?.structureRates, 'structure_accessories'),
    ];
  }, [dailySheetDate, sheetCategory, todayDateLabel, yesterdayDateLabel, ratesVersion]);

  // Filtered Islamabad Daily Sheet Rates (sub-millisecond filtering + relevance ranking on search)
  const displayedSheetRates = useMemo(() => {
    const prepared = prepareRateSearchQuery(deferredSheetSearchQuery);
    const filtered = baseSheetRates.filter((item) => {
      // Status change filter
      if (sheetFilterStatus === 'changed' && item.change === 0) return false;

      // Category specific filters
      if (sheetCategory === 'panel') {
        if (sheetFilterStatus === 'jinko' && !item.brand.toLowerCase().includes('jinko')) return false;
        if (sheetFilterStatus === 'longi' && !item.brand.toLowerCase().includes('longi')) return false;
        if (sheetFilterStatus === 'canadian' && !item.brand.toLowerCase().includes('canadian')) return false;
        if (sheetFilterStatus === 'inverex' && !item.brand.toLowerCase().includes('inverex')) return false;
        if (sheetFilterStatus === 'ja' && !item.brand.toLowerCase().includes('ja')) return false;
        if (sheetFilterStatus === 'astronergy' && !item.brand.toLowerCase().includes('astronergy')) return false;
        if (sheetFilterStatus === 'korean' && !item.brand.toLowerCase().includes('korean')) return false;
        if (sheetFilterStatus === 'aiko' && !item.brand.toLowerCase().includes('aiko')) return false;
        if (sheetFilterStatus === 'osda' && !item.brand.toLowerCase().includes('osda')) return false;
        if (sheetFilterStatus === 'trina' && !item.brand.toLowerCase().includes('trina')) return false;
        if (sheetFilterStatus === 'trox' && !item.brand.toLowerCase().includes('trox')) return false;
        if (sheetFilterStatus === 'yingli' && !item.brand.toLowerCase().includes('yingli')) return false;
        if (sheetFilterStatus === 'tcl' && !item.brand.toLowerCase().includes('tcl')) return false;
        if (sheetFilterStatus === 'lefn' && !item.brand.toLowerCase().includes('lefn')) return false;
        if (sheetFilterStatus === 'jesko' && !item.brand.toLowerCase().includes('jesko') && !item.brand.toLowerCase().includes('jesco')) return false;
      } else if (sheetCategory === 'inverter') {
        if (sheetFilterStatus === 'daewoo' && !item.brand.toLowerCase().includes('daewoo')) return false;
        if (sheetFilterStatus === 'sofar' && !item.brand.toLowerCase().includes('sofar')) return false;
        if (sheetFilterStatus === 'pawa' && !item.brand.toLowerCase().includes('pawa')) return false;
        if (sheetFilterStatus === 'growatt' && !item.brand.toLowerCase().includes('growatt')) return false;
        if (sheetFilterStatus === 'knox' && !item.brand.toLowerCase().includes('knox') && !item.brand.toLowerCase().includes('zapher')) return false;
        if (sheetFilterStatus === 'asw' && !item.brand.toLowerCase().includes('asw') && !item.model.toLowerCase().includes('asw')) return false;
        if (sheetFilterStatus === 'xerox' && !item.brand.toLowerCase().includes('xerox') && !item.model.toLowerCase().includes('xerox')) return false;
        if (sheetFilterStatus === 'saj' && !item.brand.toLowerCase().includes('saj') && !item.model.toLowerCase().includes('saj')) return false;
        if (sheetFilterStatus === 'lcd' && !item.brand.toLowerCase().includes('lcd') && !item.model.toLowerCase().includes('lcd')) return false;
        if (sheetFilterStatus === 'solis' && !item.brand.toLowerCase().includes('solis') && !item.model.toLowerCase().includes('solis')) return false;
        if (sheetFilterStatus === 'goodwe' && !item.brand.toLowerCase().includes('goodwe')) return false;
        if (sheetFilterStatus === 'zapher' && !item.brand.toLowerCase().includes('zapher') && !item.model.toLowerCase().includes('zapher')) return false;
        if (sheetFilterStatus === 'xenon' && !item.brand.toLowerCase().includes('xenon') && !item.brand.toLowerCase().includes('xynex') && !item.model.toLowerCase().includes('xenon') && !item.model.toLowerCase().includes('zynex') && !item.model.toLowerCase().includes('xynex')) return false;
        if (sheetFilterStatus === 'krypton' && !item.brand.toLowerCase().includes('krypton') && !item.model.toLowerCase().includes('krypton')) return false;
        if (sheetFilterStatus === 'itel' && !item.brand.toLowerCase().includes('itel')) return false;
        if (sheetFilterStatus === 'inverex' && !item.brand.toLowerCase().includes('inverex')) return false;
        if (sheetFilterStatus === 'hybrid' && !item.type?.toLowerCase().includes('hybrid')) return false;
        if (sheetFilterStatus === 'ip54' && !`${item.type || ''} ${item.model || ''} ${item.badge || ''}`.toLowerCase().includes('ip-54') && !`${item.type || ''} ${item.model || ''} ${item.badge || ''}`.toLowerCase().includes('ip54')) return false;
        if (sheetFilterStatus === 'ip66' && !`${item.type || ''} ${item.model || ''} ${item.badge || ''}`.toLowerCase().includes('ip-66') && !`${item.type || ''} ${item.model || ''} ${item.badge || ''}`.toLowerCase().includes('ip66')) return false;
        if (sheetFilterStatus === 'ongrid' && !item.type?.toLowerCase().includes('on-grid') && !item.type?.toLowerCase().includes('grid-tied') && !item.type?.toLowerCase().includes('string')) return false;
      } else if (sheetCategory === 'battery') {
        if (sheetFilterStatus === 'dyness' && !item.brand.toLowerCase().includes('dyness')) return false;
        if (sheetFilterStatus === 'jesko' && !item.brand.toLowerCase().includes('jesko') && !item.brand.toLowerCase().includes('jesco')) return false;
        if (sheetFilterStatus === 'zetara' && !item.brand.toLowerCase().includes('zetara')) return false;
        if (sheetFilterStatus === 'inverex' && !item.brand.toLowerCase().includes('inverex')) return false;
        if (sheetFilterStatus === 'daewoo' && !item.brand.toLowerCase().includes('daewoo')) return false;
        if (sheetFilterStatus === 'growatt' && !item.brand.toLowerCase().includes('growatt')) return false;
        if (sheetFilterStatus === 'knox' && !item.brand.toLowerCase().includes('knox')) return false;
        if (sheetFilterStatus === 'hv_pack' && !item.model.toLowerCase().includes('hv') && !item.model.toLowerCase().includes('powerstack')) return false;
        if (sheetFilterStatus === 'zilo' && !item.brand.toLowerCase().includes('zilo')) return false;
        if (sheetFilterStatus === 'goodwe' && !item.brand.toLowerCase().includes('goodwe')) return false;
        if (sheetFilterStatus === 'ip20' && !`${item.type || ''} ${item.model || ''} ${item.badge || ''} ${item.capacity || ''}`.toLowerCase().includes('ip20') && !`${item.type || ''} ${item.model || ''} ${item.badge || ''} ${item.capacity || ''}`.toLowerCase().includes('ip-20')) return false;
        if (sheetFilterStatus === 'ip65' && !`${item.type || ''} ${item.model || ''} ${item.badge || ''} ${item.capacity || ''}`.toLowerCase().includes('ip65') && !`${item.type || ''} ${item.model || ''} ${item.badge || ''} ${item.capacity || ''}`.toLowerCase().includes('ip-65')) return false;
        if (sheetFilterStatus === 'lithium' && !item.type?.toLowerCase().includes('lithium') && !item.type?.toLowerCase().includes('lifepo4') && !item.type?.toLowerCase().includes('lfp') && !item.brand?.toLowerCase().includes('lithium') && !item.model?.toLowerCase().includes('powerwall') && !item.model?.toLowerCase().includes('powerbase') && !item.model?.toLowerCase().includes('powerstack')) return false;
        if (sheetFilterStatus === 'tubular' && !item.type?.toLowerCase().includes('tubular')) return false;
        if (sheetFilterStatus === 'itel' && !item.brand.toLowerCase().includes('itel')) return false;
        if (sheetFilterStatus === 'narada' && !item.brand.toLowerCase().includes('narada')) return false;
      } else if (sheetCategory === 'cables_wiring') {
        if (sheetFilterStatus === 'fast' && !item.brand.toLowerCase().includes('fast')) return false;
        if (sheetFilterStatus === 'pakistan' && !item.brand.toLowerCase().includes('pakistan')) return false;
        if (sheetFilterStatus === 'mci' && !item.brand.toLowerCase().includes('mci')) return false;
        if (sheetFilterStatus === 'ntech' && !item.brand.toLowerCase().includes('ntech')) return false;
        if (sheetFilterStatus === 'jukai' && !item.brand.toLowerCase().includes('jukai')) return false;
        if (sheetFilterStatus === 'newage' && !item.brand.toLowerCase().includes('newage')) return false;
      } else if (sheetCategory === 'solar_accessories') {
        const accText = `${item.brand || ''} ${item.model || ''} ${item.type || ''} ${item.capacity || ''} ${item.badge || ''}`.toLowerCase();
        if (sheetFilterStatus === 'knox' && !accText.includes('knox') && !accText.includes('hv box') && !accText.includes('base wheel')) return false;
        if (sheetFilterStatus === 'eastron' && !accText.includes('eastron')) return false;
        if (sheetFilterStatus === 'xerox' && !accText.includes('xerox')) return false;
        if (sheetFilterStatus === 'smart_meter' && !accText.includes('meter')) return false;
        if (sheetFilterStatus === 'chint' && !item.brand.toLowerCase().includes('chint') && !item.model.toLowerCase().includes('chint')) return false;
        if (sheetFilterStatus === 'cnc' && !item.brand.toLowerCase().includes('cnc') && !item.model.toLowerCase().includes('cnc')) return false;
        if (sheetFilterStatus === 'tomzen' && !item.brand.toLowerCase().includes('tomzen') && !item.model.toLowerCase().includes('tomz')) return false;
        if (sheetFilterStatus === 'breaker' && !accText.includes('breaker') && !accText.includes('mcb') && !accText.includes('mccb') && !accText.includes('brk')) return false;
        if (sheetFilterStatus === 'spd' && !accText.includes('surge') && !accText.includes('spd')) return false;
        if (sheetFilterStatus === 'db' && !accText.includes('db ') && !accText.includes('box') && !accText.includes('enclosure') && !accText.includes('way')) return false;
        if (sheetFilterStatus === 'opas' && !accText.includes('opas') && !accText.includes('changeover') && !accText.includes('mts') && !accText.includes('protector')) return false;
        if (sheetFilterStatus === 'fuse_safety' && !accText.includes('fuse') && !accText.includes('fire')) return false;
        if (sheetFilterStatus === 'earthing' && !accText.includes('copper rod') && !accText.includes('earthing') && !accText.includes('arrester') && !accText.includes('mc4') && !accText.includes('cable tie') && !accText.includes('pvc pipe') && !accText.includes('accufit')) return false;
      } else if (sheetCategory === 'ess') {
        if (sheetFilterStatus === 'goodwe' && !item.brand.toLowerCase().includes('goodwe')) return false;
        if (sheetFilterStatus === 'solis' && !item.brand.toLowerCase().includes('solis')) return false;
        if (sheetFilterStatus === 'inverex' && !item.brand.toLowerCase().includes('inverex')) return false;
        if (sheetFilterStatus === 'powertank' && !item.model?.toLowerCase().includes('power tank') && !item.model?.toLowerCase().includes('powertank') && !item.model?.toLowerCase().includes('power rover')) return false;
        if (sheetFilterStatus === 'cabinet' && !item.model?.toLowerCase().includes('all-in-one') && !item.type?.toLowerCase().includes('all-in-one') && !item.model?.toLowerCase().includes('8kwh') && !item.model?.toLowerCase().includes('bess')) return false;
        if (sheetFilterStatus === 'itel' && !item.brand.toLowerCase().includes('itel')) return false;
      } else if (sheetCategory === 'complete_system') {
        if (sheetFilterStatus === 'zapher' && !item.brand.toLowerCase().includes('zapher') && !item.model.toLowerCase().includes('zapher')) return false;
        if (sheetFilterStatus === 'residential' && !item.badge?.toLowerCase().includes('marla') && !item.badge?.toLowerCase().includes('kanal')) return false;
        if (sheetFilterStatus === 'commercial' && !item.badge?.toLowerCase().includes('plaza') && !item.badge?.toLowerCase().includes('factory') && !item.brand.toLowerCase().includes('zapher')) return false;
      } else if (sheetCategory === 'structure_accessories') {
        const structText = `${item.brand || ''} ${item.model || ''} ${item.type || ''} ${item.capacity || ''} ${item.badge || ''}`.toLowerCase();
        if (sheetFilterStatus === 'frames' && !structText.includes('l2') && !structText.includes('l3') && !structText.includes('frame') && !structText.includes('mounting frame')) return false;
        if (sheetFilterStatus === 'steel' && !structText.includes('girder') && !structText.includes('channel') && !structText.includes('pipe') && !structText.includes('plate')) return false;
        if (sheetFilterStatus === 'hardware' && !structText.includes('clamp') && !structText.includes('bolt') && !structText.includes('nut') && !structText.includes('disk') && !structText.includes('disc') && !structText.includes('paint') && !structText.includes('spray') && !structText.includes('epoxy') && !structText.includes('electrode') && !structText.includes('roller') && !structText.includes('kerosene')) return false;
        if (sheetFilterStatus === 'protection' && !structText.includes('lightning') && !structText.includes('earthing') && !structText.includes('earth') && !structText.includes('breaker') && !structText.includes('surge')) return false;
        if (sheetFilterStatus === 'cable' && !structText.includes('wire') && !structText.includes('cable')) return false;
      } else if (sheetCategory === 'all') {
        if (sheetFilterStatus === 'panel' && item.itemCategory !== 'panel') return false;
        if (sheetFilterStatus === 'inverter' && item.itemCategory !== 'inverter') return false;
        if (sheetFilterStatus === 'battery' && item.itemCategory !== 'battery') return false;
        if (sheetFilterStatus === 'cables_wiring' && item.itemCategory !== 'cables_wiring') return false;
        if (sheetFilterStatus === 'solar_accessories' && item.itemCategory !== 'solar_accessories') return false;
        if (sheetFilterStatus === 'ess' && item.itemCategory !== 'ess') return false;
        if (sheetFilterStatus === 'dyness' && !item.brand.toLowerCase().includes('dyness')) return false;
        if (sheetFilterStatus === 'daewoo' && !item.brand.toLowerCase().includes('daewoo')) return false;
        if (sheetFilterStatus === 'growatt' && !item.brand.toLowerCase().includes('growatt')) return false;
        if (sheetFilterStatus === 'knox' && !item.brand.toLowerCase().includes('knox') && !item.brand.toLowerCase().includes('zapher')) return false;
        if (sheetFilterStatus === 'goodwe' && !item.brand.toLowerCase().includes('goodwe')) return false;
        if (sheetFilterStatus === 'itel' && !item.brand.toLowerCase().includes('itel')) return false;
        if (sheetFilterStatus === 'solis' && !item.brand.toLowerCase().includes('solis')) return false;
        if (sheetFilterStatus === 'system' && item.itemCategory !== 'complete_system') return false;
        if (sheetFilterStatus === 'structure_accessories' && item.itemCategory !== 'structure_accessories') return false;
      }

      if (prepared.empty) return true;
      return matchesCompiledRateSearch(item._searchIdx, prepared);
    });

    if (prepared.empty) return filtered;

    return filtered
      .map((item) => ({
        item,
        score: scoreRateSearchMatch(item._exactIdx, item._searchIdx, prepared, true),
      }))
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);
  }, [baseSheetRates, sheetCategory, sheetFilterStatus, deferredSheetSearchQuery]);

  // Pagination calculations for Daily Rate Sheet (Wholesale Trade Sheet)
  const effectiveSheetPageSize = sheetPageSize === 'all' ? Math.max(1, displayedSheetRates.length) : sheetPageSize;
  const totalSheetPages = Math.max(1, Math.ceil(displayedSheetRates.length / effectiveSheetPageSize));
  const safeSheetPage = Math.min(sheetCurrentPage, totalSheetPages);
  const paginatedSheetRates = useMemo(() => {
    if (sheetPageSize === 'all') return displayedSheetRates;
    const start = (safeSheetPage - 1) * sheetPageSize;
    return displayedSheetRates.slice(start, start + sheetPageSize);
  }, [displayedSheetRates, safeSheetPage, sheetPageSize]);

  // Pagination calculations for Product Catalog
  const effectiveCatalogPageSize = catalogPageSize === 'all' ? Math.max(1, filteredItems.length) : catalogPageSize;
  const totalCatalogPages = Math.max(1, Math.ceil(filteredItems.length / effectiveCatalogPageSize));
  const safeCatalogPage = Math.min(catalogCurrentPage, totalCatalogPages);
  const paginatedCatalogItems = useMemo(() => {
    if (catalogPageSize === 'all') return filteredItems;
    const start = (safeCatalogPage - 1) * catalogPageSize;
    return filteredItems.slice(start, start + catalogPageSize);
  }, [filteredItems, safeCatalogPage, catalogPageSize]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-20 pt-28 sm:pt-32 lg:pt-36 text-gray-900 dark:text-gray-100 transition-colors">
      {/* Compact Top Hero Banner */}
      <section className="relative overflow-visible bg-gradient-to-r from-primary-900 via-gray-900 to-gray-900 py-6 sm:py-8 text-white border-b border-gray-800 z-40">
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none overflow-hidden" />
        <div className="container-page relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                  <Clock className="h-3 w-3 text-amber-400" />
                  Live Rates &bull; {TODAY_DATE_STR}
                </div>
                <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" />
                  Wholesale Benchmark
                </div>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                Today's Solar Prices in <span className="text-amber-400">Pakistan (PKR)</span>
              </h1>

              {/* Global item search with live hints & direct rate selection */}
              <div ref={searchContainerRef} className="mt-3.5 w-full max-w-xl relative z-30">
                <form
                  role="search"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (activeHintIndex >= 0 && searchHints[activeHintIndex]) {
                      handleSelectHint(searchHints[activeHintIndex]);
                    } else {
                      executeSearch(globalSearch);
                      jumpToResults('rates');
                    }
                  }}
                >
                  <label htmlFor="prices-global-search" className="sr-only">
                    Search solar item prices and live rates
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-400" />
                    <input
                      id="prices-global-search"
                      type="text"
                      value={globalSearch}
                      onChange={(e) => {
                        setGlobalSearch(e.target.value);
                        setSearchHintsOpen(true);
                        setActiveHintIndex(-1);
                      }}
                      onFocus={() => setSearchHintsOpen(true)}
                      onKeyDown={handleSearchKeyDown}
                      placeholder="Search any item: Jinko X-20 645, Longi 645, Power Tank, Dyness, Knox..."
                      autoComplete="off"
                      className="w-full rounded-xl border border-white/20 bg-white/10 py-3 pl-10 pr-24 text-sm text-white placeholder-gray-300 backdrop-blur-md transition-all focus:border-amber-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-amber-400/40 shadow-inner"
                    />
                    {globalSearch ? (
                      <button
                        type="button"
                        id="prices-global-search-clear"
                        onClick={clearSearch}
                        className="absolute right-[4.8rem] top-1/2 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-gray-300 hover:text-white transition-colors cursor-pointer"
                      >
                        Clear
                      </button>
                    ) : null}
                    <button
                      type="submit"
                      id="prices-global-search-submit"
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-all hover:bg-amber-400 active:scale-95 shadow-sm cursor-pointer"
                    >
                      Search
                    </button>

                    {/* Live Hints Dropdown anchored directly below search bar */}
                    {searchHintsOpen && (
                      <div className="absolute left-0 right-0 top-full mt-2 z-[90] rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-slate-900 shadow-2xl p-2 text-slate-900 dark:text-slate-100 max-h-[380px] overflow-y-auto ring-1 ring-black/5 dark:ring-white/10">
                        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 text-[11px] font-bold">
                          <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
                            <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                            {globalSearch.trim()
                              ? `Matching Rates for "${globalSearch.trim()}" (${searchHints.length} items)`
                              : 'Live Daily Rates Today (Click to select & view rate)'}
                          </span>
                          <span className="text-[10px] text-slate-600 dark:text-amber-400 font-semibold">Wholesale Pakistan</span>
                        </div>

                        {searchHints.length === 0 ? (
                          <div className="p-4 text-center text-xs text-slate-600 dark:text-slate-300">
                            No exact match for "{globalSearch}". Try typing "ESS", "Energy Storage", "Power Tank", "Longi", "Dyness", or "6kW".
                          </div>
                        ) : (
                          <div className="divide-y divide-slate-100 dark:divide-slate-800 mt-1.5">
                            {searchHints.map((item, idx) => (
                              <button
                                key={item.id || idx}
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  handleSelectHint(item);
                                }}
                                className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-all text-left cursor-pointer group ${
                                  activeHintIndex === idx
                                    ? 'bg-amber-50 dark:bg-amber-950/50 ring-1 ring-amber-400'
                                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/80 active:bg-amber-50 dark:active:bg-slate-800'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                                  <span
                                    className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border ${
                                      item.category === 'panel'
                                        ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/30'
                                        : item.category === 'inverter'
                                        ? 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30'
                                        : item.category === 'battery'
                                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30'
                                        : item.category === 'cables_wiring'
                                        ? 'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-500/20 dark:text-orange-300 dark:border-orange-500/30'
                                        : 'bg-violet-100 text-violet-900 border-violet-300 dark:bg-violet-500/20 dark:text-violet-300 dark:border-violet-500/30'
                                    }`}
                                  >
                                    {item.categoryLabel}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300 truncate">
                                      {item.fullName}
                                    </div>
                                    <div className="text-[11px] text-slate-600 dark:text-slate-300 truncate flex items-center gap-1.5 mt-0.5">
                                      <span className="font-medium text-slate-700 dark:text-slate-200">{item.brand}</span>
                                      {item.badge && <span className="font-semibold text-emerald-700 dark:text-emerald-400">&bull; {item.badge}</span>}
                                      {item.unit && <span className="hidden sm:inline text-slate-500 dark:text-slate-400">&bull; {item.unit}</span>}
                                    </div>
                                  </div>
                                </div>

                                <div className="shrink-0 text-right pl-2">
                                  <div className="text-xs sm:text-sm font-extrabold text-amber-700 dark:text-amber-300 font-mono group-hover:scale-105 transition-transform">
                                    {item.formattedRate}
                                  </div>
                                  <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
                                    Select Rate &rarr;
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </form>

                {/* Direct Selected Rate Spotlight Card */}
                {selectedDirectRate && (
                  <div className="mt-3 p-3.5 sm:p-4 rounded-2xl bg-slate-900 border-2 border-amber-400/60 shadow-2xl">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/25 px-2 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-400/40 uppercase tracking-wide">
                            Direct Rate Result
                          </span>
                          <span className="text-[11px] text-gray-300 font-semibold">
                            {selectedDirectRate.categoryLabel} &bull; {selectedDirectRate.brand}
                          </span>
                          {selectedDirectRate.badge && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                              {selectedDirectRate.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-white">
                          {selectedDirectRate.fullName}
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-gray-200">
                          {selectedDirectRate.unit && (
                            <span className="rounded-md bg-white/10 px-2 py-0.5 font-semibold text-amber-200">
                              {selectedDirectRate.unit}
                            </span>
                          )}
                          {selectedDirectRate.type && selectedDirectRate.type !== selectedDirectRate.unit && (
                            <span className="rounded-md bg-white/10 px-2 py-0.5 text-gray-200">
                              {selectedDirectRate.type}
                            </span>
                          )}
                          {selectedDirectRate.warranty && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-300 border border-emerald-500/30">
                              <ShieldCheck className="h-3 w-3 shrink-0" />
                              {selectedDirectRate.warranty}
                            </span>
                          )}
                        </div>
                        {selectedDirectRate.note ? (
                          <div className="text-[11px] text-gray-300 mt-1.5 leading-relaxed">
                            {selectedDirectRate.note}
                          </div>
                        ) : (
                          <div className="text-[11px] text-gray-300 mt-1">
                            Verified wholesale ready stock benchmark &bull; Updated {TODAY_DATE_STR}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-3 sm:self-center shrink-0">
                        <div className="text-right">
                          <div className="text-[10px] uppercase font-bold text-amber-300/90 tracking-wider">Live Rate Today</div>
                          <div className="text-lg sm:text-2xl font-black text-amber-400 font-mono tracking-tight">
                            {selectedDirectRate.formattedRate}
                          </div>
                          {selectedDirectRate.change !== undefined && selectedDirectRate.change !== 0 && (
                            <div className={`text-[10px] font-bold ${selectedDirectRate.change < 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {selectedDirectRate.change < 0 ? `↓ Dropped Rs ${Math.abs(selectedDirectRate.change)}` : `↑ Increased Rs ${selectedDirectRate.change}`}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDirectRate(null);
                            clearSearch();
                          }}
                          className="rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 p-2 text-xs font-semibold text-gray-200 transition-colors cursor-pointer"
                          title="Clear selected rate"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Multiple Matched Models Comparison Strip (e.g. Power Tank 500W/1KWh + Power Tank 1000) */}
                    {matchedDirectRates.length > 1 && (
                      <div className="mt-3 pt-2.5 border-t border-white/10">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                          All Matching Models ({matchedDirectRates.length}) — Click to inspect specs:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                          {matchedDirectRates.slice(0, 6).map((mItem) => {
                            const isCurrent = selectedDirectRate?.id === mItem.id;
                            return (
                              <button
                                key={mItem.id}
                                type="button"
                                onClick={() => setSelectedDirectRate(mItem)}
                                className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-all cursor-pointer border ${
                                  isCurrent
                                    ? 'bg-amber-500/20 border-amber-400 text-white shadow-sm'
                                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-200'
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="text-xs font-bold truncate">{mItem.fullName}</div>
                                  <div className="text-[10px] text-gray-400 truncate">{mItem.unit}</div>
                                </div>
                                <div className="text-xs font-extrabold text-amber-400 font-mono shrink-0">
                                  {mItem.formattedRate}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="text-gray-300">
                        Showing {displayedSheetRates.length} in Daily Rate Sheet &bull; {filteredItems.length} in Equipment Catalog
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => jumpToResults('rates')}
                          className="inline-flex items-center gap-1 font-bold text-amber-300 hover:text-amber-200 hover:underline cursor-pointer"
                        >
                          View in Daily Rate Sheet ({displayedSheetRates.length}) &darr;
                        </button>
                        {filteredItems.length > 0 && (
                          <button
                            type="button"
                            onClick={() => jumpToResults('catalog')}
                            className="inline-flex items-center gap-1 font-bold text-emerald-300 hover:text-emerald-200 hover:underline cursor-pointer"
                          >
                            View Spec Cards ({filteredItems.length}) &darr;
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Search Results Summary (always shown when search is active) / Popular Badges */}
                {sheetSearchQuery.trim() ? (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="text-gray-300">Results for "{sheetSearchQuery.trim()}":</span>
                    <button
                      type="button"
                      id="prices-global-search-goto-rates"
                      onClick={() => jumpToResults('rates')}
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 font-semibold text-emerald-200 hover:brightness-110 cursor-pointer"
                    >
                      {displayedSheetRates.length} in Daily Rate Sheet <ArrowRight className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      id="prices-global-search-goto-catalog"
                      onClick={() => jumpToResults('catalog')}
                      className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/20 px-2.5 py-0.5 font-semibold text-amber-200 hover:brightness-110 cursor-pointer"
                    >
                      {filteredItems.length} in Equipment Catalog <ArrowRight className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-semibold text-gray-200 hover:bg-white/20 cursor-pointer"
                    >
                      <X className="h-3 w-3" /> Clear
                    </button>
                  </div>
                ) : !selectedDirectRate ? (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="text-gray-400">Popular:</span>
                    {['Jinko X-20', 'Longi', 'Canadian', 'ESS', 'Power Tank', 'Dyness', 'Itel', 'Hybrid', 'Lithium'].map((term) => (
                      <button
                        key={term}
                        type="button"
                        id={`prices-global-search-chip-${term.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                        onClick={() => {
                          setGlobalSearch(term);
                          executeSearch(term);
                          jumpToResults('rates');
                        }}
                        className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-medium text-gray-200 transition-colors hover:border-amber-400/50 hover:text-amber-300 cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
{/* Compact 3-stat inline chips */}
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
              {[
                { id:'panel', icon: Sun, color:'text-amber-400', bg:'bg-amber-500/15 border-amber-400/30', val: MARKET_SUMMARY.panelsPerWattAvg || 'Rs 33–44/W', label:'Panels' },
                { id:'inverter', icon: Zap, color:'text-blue-400', bg:'bg-blue-500/15 border-blue-400/30', val: MARKET_SUMMARY.invertersAvg || 'Rs 112K–549K', label:'Inverters' },
                { id:'battery', icon: BatteryCharging, color:'text-emerald-400', bg:'bg-emerald-500/15 border-emerald-400/30', val: MARKET_SUMMARY.batteriesAvg || 'Rs 32K–265K', label:'Batteries' },
              ].map(({ id, icon: Icon, color, bg, val, label }) => (
                <button
                  key={id}
                  id={`hero-stat-${id}-avg`}
                  onClick={() => handleSelectCategory(id)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 border text-left transition-all cursor-pointer ${bg} hover:brightness-110`}
                >
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${color}`} />
                  <div>
                    <div className={`text-[10px] font-bold uppercase tracking-wide ${color}`}>{label}</div>
                    <div className="text-xs font-bold text-white leading-tight">{val}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container-page mt-4">

        {/* ===== PAGE-LEVEL TAB SWITCHER ===== */}
        <div className="mb-3 flex items-center justify-center">
          <div className="inline-flex items-center gap-1 rounded-2xl bg-white dark:bg-gray-900 p-1.5 shadow-lg ring-1 ring-gray-200/80 dark:ring-gray-800">
            <button
              id="prices-tab-rates"
              onClick={() => setPageTab('rates')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                pageTab === 'rates'
                  ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-md shadow-primary-500/25'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              📊 Daily Rate Sheet
            </button>
            <button
              id="prices-tab-catalog"
              onClick={() => setPageTab('catalog')}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                pageTab === 'catalog'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/25'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
              }`}
            >
              <Layers className="h-4 w-4" />
              🛒 Equipment Catalog
            </button>
          </div>
        </div>

        {/* Sticky Mobile/Desktop Category Quick-Bar */}
        <div className="sticky top-[68px] lg:top-[104px] z-30 -mx-4 sm:mx-0 px-3 sm:px-4 py-2 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-y sm:border sm:rounded-2xl border-gray-200/80 dark:border-gray-800 shadow-xs mb-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-hide">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 shrink-0 mr-1 hidden sm:inline-block">
              Quick Rates:
            </span>
            {categoryTabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`sticky-tab-${tab.id}`}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer ${
                    isSelected
                      ? tab.activeBg + ' shadow-xs'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
            <div className="h-4 w-px bg-gray-200 dark:bg-gray-700 mx-1 shrink-0" />
            <a
              href="#regional-markets"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold shrink-0 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              <MapPin className="h-3.5 w-3.5 text-rose-500" />
              <span>Cities</span>
            </a>
            <a
              href="#buying-guide"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold shrink-0 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>Advice</span>
            </a>
          </div>
        </div>

        {/* Top Category Filter Tabs Bar */}
        <div className="rounded-2xl bg-white dark:bg-gray-900 p-2 shadow-lg ring-1 ring-gray-200/80 dark:ring-gray-800 mb-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {categoryTabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`filter-tab-${tab.id}`}
                  onClick={() => {
                    handleSelectCategory(tab.id);
                  }}
                  className={`group relative flex items-center gap-2.5 sm:gap-3 rounded-xl p-2.5 sm:px-3.5 sm:py-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? tab.activeBg + ' shadow-md'
                      : 'bg-gray-50 dark:bg-gray-800/60 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-105 ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 shadow-sm'
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-xs sm:text-sm truncate">{tab.label}</span>
                      <span
                        className={`text-[10px] sm:text-xs px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
                          isSelected
                            ? 'bg-white/25 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </div>
                    {tab.sublabel && (
                      <p
                        className={`text-[10px] truncate mt-0.5 ${
                          isSelected ? 'text-white/80' : 'text-gray-400 dark:text-gray-500'
                        }`}
                      >
                        {tab.sublabel}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Daily Rate Sheet Tab Content */}
        {pageTab === 'rates' && (
        <>
        {/* Verified Live Daily Trade Sheet & Date Comparison */}
        <div id="live-rate-sheet" className={`rounded-2xl bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-5 sm:p-6 shadow-sm border border-gray-200/90 dark:border-gray-800 mb-8 transition-all duration-500 scroll-mt-36 sm:scroll-mt-40 lg:scroll-mt-44 ${flashRateSheet ? 'ring-4 ring-amber-400 ring-offset-2 dark:ring-offset-gray-950 shadow-2xl shadow-amber-500/30' : ''}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 dark:bg-amber-400/10 px-3.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 border border-amber-500/30 shadow-2xs">
              <MapPin className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              Verified Ready Stock Sheet • Twin Cities Hub ({todayDateLabel})
            </span>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 font-semibold">
              <span>Showing {displayedSheetRates.length} total items</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                  <CheckCircle2 className="h-3 w-3" />
                  Verified Physical Stock
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  College Rd, I-9 Industrial & Blue Area (Rawalpindi/Twin Cities)
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                {sheetSearchQuery.trim()
                  ? `Search Results for "${sheetSearchQuery.trim()}" (${displayedSheetRates.length})`
                  : sheetCategory === 'panel'
                  ? 'Solar Panels — Ready Stock Available'
                  : sheetCategory === 'inverter'
                  ? 'Solar Inverters — Verified Ready Stock & Daily Benchmarks'
                  : sheetCategory === 'battery'
                  ? 'Solar Batteries — Lithium LiFePO4 & Tall Tubular Benchmarks'
                  : sheetCategory === 'ess'
                  ? 'ESS & Storage — Power Tanks & Integrated Cabinet Benchmarks'
                  : sheetCategory === 'cables_wiring'
                  ? 'Solar DC Cables & Wiring — Pure Copper XLPO Benchmarks'
                  : sheetCategory === 'solar_accessories'
                  ? 'Protection & Solar Accessories — Breakers, SPDs & Enclosures'
                  : sheetCategory === 'complete_system'
                  ? 'Turnkey Solar Systems — Residential & Commercial Packages'
                  : sheetCategory === 'structure_accessories'
                  ? 'Structures & BOS — Galvanized Mountings, DC Cables & Protections'
                  : 'All Solar Equipment — Verified Ready Stock Trade Rates'}
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                {sheetSearchQuery.trim()
                  ? `Showing verified ${todayDateLabel} wholesale rate entries matching "${sheetSearchQuery.trim()}" with full specifications, warranty & comparison.`
                  : sheetCategory === 'panel'
                  ? `Wholesale ready stock trade sheet (${todayDateLabel}) for Tier-1 N-Type TOPCon & Bifacial modules.`
                  : sheetCategory === 'inverter'
                  ? `Wholesale ready stock trade sheet (${todayDateLabel}) for Hybrid (IP65) & On-Grid Net Metering Inverters.`
                  : sheetCategory === 'battery'
                  ? `Wholesale ready stock trade sheet (${todayDateLabel}) for Lithium Iron Phosphate (LiFePO4) & Deep Cycle Tubular batteries.`
                  : sheetCategory === 'ess'
                  ? `Wholesale ready stock trade sheet (${todayDateLabel}) for GoodWe x Soluna, GoodWe Lynx/BAT & Solis + Lithium Battery Combo Deals, Itel Power Tanks, and ESS cabinets.`
                  : sheetCategory === 'cables_wiring'
                  ? `Wholesale trade rates (${todayDateLabel}) for pure copper double-insulated DC solar wire (Fast, Pakistan Cables, MCI).`
                  : sheetCategory === 'solar_accessories'
                  ? `Wholesale trade rates (${todayDateLabel}) for DC/AC breakers, surge protectors (Chint, CNC, Tomzen), and earthing kits.`
                  : sheetCategory === 'complete_system'
                  ? `Turnkey solar setup benchmarks (${todayDateLabel}) including Tier-1 plates, inverters, and net-metering.`
                  : sheetCategory === 'structure_accessories'
                  ? `Wholesale trade rates (${todayDateLabel}) for heavy GI structures, pure copper DC wire, and surge protections.`
                  : `Comprehensive live rate sheet (${todayDateLabel}) across panels, inverters, batteries, ESS storage, cables, protection, and complete systems.`}
              </p>
            </div>

            {/* Date Selection Toggle */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl border border-gray-200 dark:border-gray-700 self-start md:self-auto">
              <button
                onClick={() => setDailySheetDate('today')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  dailySheetDate === 'today' || dailySheetDate === todayDateLabel
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {todayDateLabel} (Live)
              </button>
              <button
                onClick={() => setDailySheetDate('yesterday')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  dailySheetDate === 'yesterday' || dailySheetDate === yesterdayDateLabel
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {yesterdayDateLabel} (Sheet)
              </button>
              <button
                onClick={() => setDailySheetDate('compare')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  dailySheetDate === 'compare'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Compare Jump
              </button>
            </div>
          </div>

          {/* Active Search Filter Callout (brings matched rate rows directly into view when searching) */}
          {sheetSearchQuery.trim() && (
            <div className="my-3.5 p-3.5 sm:p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300/80 dark:border-amber-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Search className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white">
                    Filtered by "{sheetSearchQuery.trim()}" — {displayedSheetRates.length} verified rate{displayedSheetRates.length === 1 ? '' : 's'}
                  </div>
                  <div className="text-[11px] text-gray-600 dark:text-gray-300">
                    Showing detailed model specs, live {todayDateLabel} price, warranty, and catalog match links below.
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {filteredItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => jumpToResults('catalog')}
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors cursor-pointer"
                  >
                    Open Spec Cards ({filteredItems.length}) <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearSearch}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 px-3 py-1.5 text-xs font-bold text-gray-700 dark:text-gray-200 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> Show All Rates
                </button>
              </div>
            </div>
          )}

          {/* Tier-1 Verification Callout & Quick Summary (hidden while a focused search is active so matched rows appear immediately) */}
          {!sheetSearchQuery.trim() && (
          <>
          <div className="my-4 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-gray-900 to-gray-900 border border-emerald-500/30 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-white">
            <div className="flex items-start gap-3">
              <div className="h-9 w-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-white">
                    Tier 1 Solar Panels Official Verification
                  </h4>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    9 Official Portals
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-gray-300 mt-0.5">
                  Verify serial numbers & barcodes directly with Canadian Solar, Jinko, LONGi, JA Solar, Astronergy, Trina, Sunova, Huasun, and Yingli.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate && onNavigate('verification')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shrink-0 shadow-sm cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Verify Barcodes & Links</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Quick Summary Highlights - Dynamic based on category */}
          {sheetCategory === 'panel' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Jinko Solar & LONGi</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 39.90 – 42.65/W</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Jinko 585W (40.00) • 645W (40.75) • Longi 645BF (42.65)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Canadian, Aiko & Inverex</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 40.50 – 42.00/W</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Canadian 615/625 (40.50) / 710 (41.25) • Aiko 640 (41.75) • Inverex 620/625 (42.00)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">OSDA, Trox & LEFN</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 34.50 – 36.00/W</span>
                  <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    Best Value
                  </span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Osda 585/615 (34.50) • Trox 590 (34.50) • LEFN 630 (36.00)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Astronergy & JA Solar</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 37.25 – 38.50/W</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Astro 620/625 (37.25) • Astro 720 (38.25) • JA 585W (38.50)</span>
              </div>
            </div>
          ) : sheetCategory === 'inverter' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Growatt Hybrid (1P & 3P)</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-blue-600 dark:text-blue-400">Rs. 128k – 730k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">SPE 6kW (128k) • SPM 6kW (188k) • WIT 10–20kW (400k–650k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Inverex Veyron, Yukon & Nitrox</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 75k – 6.93M</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Veyron (75k–155k) • Yukon (95k) • Nitrox 6.6k (247k) • 3P (455k–905k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Solis Plus & 3P Hybrid LV</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 190k – 715k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">6–10kW Plus (190k–340k) • 15kW LV (580k) • 18kW LV (715k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">GoodWe IP66 & SAJ Hybrid</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 168k – 1.33M</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">GoodWe 1P (175k–375k) • 3P (455k–680k) • SAJ (168k–650k)</span>
              </div>
            </div>
          ) : sheetCategory === 'battery' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Zilo Energy (PK 🇵🇰)</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 65k – 580k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">12V Cube (65k) • 5kW Nexa (225k) • 16kW (580k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">GoodWe & Zetara Lithium</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 230k – 705k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Zetara 5kW (230k) • GoodWe 5k (255k) • 14.3k (590k) • 16k (705k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Narada & Pylontech</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 238,500 – 258k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Narada 100Ah (6000 Cycles) • Pylontech FIDUS (10-Yr)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Growatt Lithium Batteries</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 205k – 543k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Growatt 05kWh IP20 (205k) • Growatt 16kW IP21 (543k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Phoenix Tall Tubular</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 41,500 – 51,500</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">TX 2500 (230Ah 27-Plates) • TX 1800 (185Ah 21-Plates)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Daewoo Lithion (N-Tech I-11)</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 56k – 660k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">12V (56k) • 25V (117k) • 51.2V (213k) • 200Ah (400k) • 314Ah CATL (660k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Inverex Lithium (IP20 & IP65)</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 69k – 690k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">1.2k (69k) • 5.1k IP20 (240k) • 5.3k IP65 (315k) • 16kWh (690k)</span>
              </div>

              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-800/40 p-3.5">
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400 block font-medium">Dyness & 314Ah Lithium Stock</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">Rs. 213k – 585k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Dyness DL 5.0C/F (213k–214k) • Brick SC (574k) • IP65 (585k)</span>
              </div>
            </div>
          ) : sheetCategory === 'ess' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-4">
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-800/40 p-3.5">
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400 block font-medium">GoodWe x Soluna & Official Combo Deals</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">Rs. 395k – 1.155M</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Soluna 5kWh/16kWh (395k–1.155M) • Lynx 5kWh (425k–627k) • BAT 14.3kWh (860k–1.135M)</span>
              </div>

              <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/40 p-3.5">
                <span className="text-[11px] text-amber-700 dark:text-amber-400 block font-medium">Solis + Lithium Combo (N-Tech)</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-amber-700 dark:text-amber-300">Rs. 425k – 1.28M</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">6–10kW + 5kW IP66 (425k–585k) • + Pylontech 16kW (785k–1.28M)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Power Tank & Power Rover</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-violet-600 dark:text-violet-400">Rs. 66k – 124k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">500W/1kWh (66k) • Rover (68k) • Tank 1000 (124k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">3.6KW + 8KWh ESS Cabinet</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 325,000</span>
                  <span className="inline-flex items-center text-[10px] font-bold text-violet-700 dark:text-violet-300 bg-violet-500/10 px-1.5 py-0.5 rounded">
                    All-in-One
                  </span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Integrated Hybrid + 8kWh Storage • 5-Year Warranty</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Itel Hybrid IP-54 & IP-66</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-blue-600 dark:text-blue-400">Rs. 43k – 308k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">IP-54 1.6k–8kW Pro (43k–171k) • IP-66 6.6k–12kW S/P (168k–308k)</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Inverex BESS & Itel Lithium</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 54k – 13.65M</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">Itel IP-20 (54k–545k) • Inverex BESS 125kW+256kWh (13.655M)</span>
              </div>
            </div>
          ) : sheetCategory === 'complete_system' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">5kW Residential Hybrid</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">Rs. 825k – 875k</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">20-24 units/day • 585W N-Type + 6kW Inverter</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">10kW Net-Metering On-Grid</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 1,290,000</span>
                  <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    -40k Drop
                  </span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">40-48 units/day • DISCO Net Metering Complete</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">15kW Commercial Setup</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 1,780,000</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">60-70 units/day • Plaza / School 3-Phase Solution</span>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">20kW Industrial Setup</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 2,340,000</span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400">80-95 units/day • Heavy 3-Phase Factory Net-Metered</span>
              </div>
            </div>
          ) : sheetCategory === 'cables_wiring' ? (
            <div className="space-y-3 my-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 p-3.5">
                  <span className="text-[11px] text-amber-700 dark:text-amber-400 block font-medium">Fast, Newage & Pakistan Cables</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-amber-700 dark:text-amber-300">Rs. 270 – 370/m</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">Fast 4mm² Rs 270/m (Coil 24.3k) • Newage 6mm² Rs 370/m (Coil 33.3k)</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">MCI TIN XLPE/PVC</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 220/m • 19.8k–29.8k</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">4mm² 90m Coil Rs 19,800 • 6mm² 90m Coil Rs 29,800</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">NTECH DC & Jukai XLPO</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 19k – 26k Roll</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">NTECH 4mm² Rs 19k • 6mm² Rs 26k • Jukai Rs 255–360/m</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Newage AC Coils</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 19,500 – 29,500</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">4mm² AC Rs 19,500 • 6mm² AC Rs 29,500 (Market Rate)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/50 p-3 sm:p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => setRateSheetZoomType('ntech')}
                    aria-label="Enlarge 31 Dec 2026 N-TECH Cables and Accessories Rate Sheet"
                    className="group relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-300 dark:border-slate-600 bg-white shadow-2xs cursor-pointer"
                  >
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-12-31_at_11.46.14_AM_532765e1.jpeg"
                      alt="31 Dec 2026 N-TECH Solar Accessories & Cables Rate Sheet"
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                    />
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white">
                        Verified N-TECH Solar Cables &amp; Accessories Sheet (31 Dec 2026)
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        Fast • Newage • MCI • NTECH • Chint • Tomzen
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5">
                      Includes DC/AC Coils, Chint &amp; Tomzen Breakers, SPDs, MTS Changeovers, Earthing Rolls, Accufit PVC &amp; DB Boxes.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setRateSheetZoomType('ntech')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-gray-800 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5 text-amber-500" />
                    <span>View Original Sheet</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('calculator')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition-colors cursor-pointer"
                  >
                    <Calculator className="h-3.5 w-3.5" />
                    <span>Build Quote</span>
                  </button>
                </div>
              </div>
            </div>
          ) : sheetCategory === 'solar_accessories' ? (
            <div className="space-y-3 my-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200/80 dark:border-sky-800/40 p-3.5">
                  <span className="text-[11px] text-sky-700 dark:text-sky-400 block font-medium">Chint Switchgear & Earthing</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-sky-700 dark:text-sky-300">Rs. 550 – 17,000</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">AC 2P/4P (1.3k–2.6k) • SPD (12.5k) • Earthing 2.5/4mm (10.5k–17k)</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Tomzen Protection & MTS</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 900 – 5,500</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">AC 2P Rs 1,000 • SPD 4P Rs 3,200 • TOMZN 4P C/O Rs 2,500 • MTS 1.9k–2.4k</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">CNC, Accufit PVC & DB Boxes</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 260 – 5,000</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">DB 8–18 Way (1.2k–2.8k) • Accufit 1"/3/4" (350/260) • CNC SPD (5k)</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Earthing, MC4 & Fire Breaker</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 120 – 5,100</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">MC4 Rs 120 • Ties Rs 300–350 • Fire Brk Rs 700 • 4ft Copper Rs 5,100</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/50 p-3 sm:p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => setRateSheetZoomType('ntech')}
                    aria-label="Enlarge 31 Dec 2026 N-TECH Solar Accessories Rate Sheet"
                    className="group relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-300 dark:border-slate-600 bg-white shadow-2xs cursor-pointer"
                  >
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-12-31_at_11.46.14_AM_532765e1.jpeg"
                      alt="31 Dec 2026 N-TECH Solar Accessories Rate Sheet"
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                    />
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white">
                        Verified N-TECH Solar Accessories Rate Sheet (31 Dec 2026)
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        Chint • Tomzen • OPAS • DBs • Earthing
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5">
                      Includes Chint &amp; Tomzen AC/DC Breakers, SPDs, V/A Protectors, MTS Changeovers, 4ft Copper Rod (Rs 5,100), Lightning Arrester (Rs 4,200) &amp; DBs.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setRateSheetZoomType('ntech')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-gray-800 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5 text-amber-500" />
                    <span>View Original Sheet</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('calculator')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition-colors cursor-pointer"
                  >
                    <Calculator className="h-3.5 w-3.5" />
                    <span>Build Quote</span>
                  </button>
                </div>
              </div>
            </div>
          ) : sheetCategory === 'structure_accessories' ? (
            <div className="space-y-3 my-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">14-Gauge L2 / L3 Frames</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">Rs. 4,000 – 7,000</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">L2 Rs 4,000 • L2 700W Rs 5,500 • L3 Rs 7,000</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Mughal Girder & C-Channel</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 435/ft • 2.3k–3.8k</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">Girder Rs 435/ft • 14/16 SWG Channel & Iron Pipe</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Clamps, Bolts & Discs</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 23 – 600</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">End/Mid Clamps Rs 140–230 • Rawlbolts Rs 65–100</span>
                </div>

                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/80 p-3.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block font-medium">Lightning & 4ft Earthing</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-base font-extrabold text-gray-900 dark:text-white">Rs. 4,200 – 5,200</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400">Lightning Arrestor Rs 4,200 • 4ft Copper Rod Rs 5,200</span>
                </div>
              </div>

              {/* Verified Structure Rates Sheet Preview Strip */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/50 p-3 sm:p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => setRateSheetZoomType('structure')}
                    aria-label="Enlarge 31 Dec 2026 Structure Rates Sheet"
                    className="group relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-300 dark:border-slate-600 bg-white shadow-2xs cursor-pointer"
                  >
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-12-31_at_11.46.13_AM_85fa3b82.jpeg"
                      alt="31 Dec 2026 Structure & Girder Rate Sheet"
                      className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                    />
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white">
                        Verified Structure &amp; Girder Rate Sheet (31 Dec 2026)
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        39 Live Items
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5">
                      Includes 14G L2/L3 Frames, Mughal Girder, 14/16 SWG C-Channels, Square Pipes, Cutting Discs, Epoxy, Rawlbolts, 75mm Clamps &amp; Earthing.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setRateSheetZoomType('structure')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-gray-800 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5 text-amber-500" />
                    <span>View Original Sheet</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('calculator')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition-colors cursor-pointer"
                  >
                    <Calculator className="h-3.5 w-3.5" />
                    <span>Build Quote</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            // 'all' category overview
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 p-3.5">
                <span className="text-[11px] text-amber-700 dark:text-amber-400 block font-medium">Solar Plates Live</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-amber-600 dark:text-amber-400">Rs. 34.50 – 44.00/W</span>
                </div>
                <span className="text-[10px] text-gray-600 dark:text-gray-400">OSDA 585/615 (34.50) • Trox 590 (34.50) • Jinko 585/645 (40.00/40.75) • Canadian 615/625 (40.50) • Aiko 640 (41.75) • Longi 645 (42.65)</span>
              </div>

              <div className="rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/80 dark:border-blue-800/40 p-3.5">
                <span className="text-[11px] text-blue-700 dark:text-blue-400 block font-medium">Solar Inverters Live</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-blue-600 dark:text-blue-400">Rs. 43k – 6.93M</span>
                </div>
                <span className="text-[10px] text-gray-600 dark:text-gray-400">Growatt (128k+) • Solis (190k–715k) • SAJ (168k+) • GoodWe IP66 (175k+)</span>
              </div>

              <div className="rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-800/40 p-3.5">
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400 block font-medium">Batteries & Storage</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">Rs. 31.5k – 705k</span>
                </div>
                <span className="text-[10px] text-gray-600 dark:text-gray-400">Dyness (213k–585k) • Growatt (205k–543k) • Zetara (230k) • GoodWe (255k–705k)</span>
              </div>

              <div className="rounded-xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200/80 dark:border-indigo-800/40 p-3.5">
                <span className="text-[11px] text-indigo-700 dark:text-indigo-400 block font-medium">Turnkey & Hardware</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-base font-extrabold text-indigo-600 dark:text-indigo-400">5kW to 20kW Systems</span>
                </div>
                <span className="text-[10px] text-gray-600 dark:text-gray-400">From Rs. 510k complete with GI mountings & DC cables</span>
              </div>
            </div>
          )}
          </>
          )}

          {/* Collapsible Sheet Table */}
          {showDailySheetDetail && (
            <div>
              {/* Sheet Quick Search Bar (Full Spacious Width) & Filter Chips */}
              <div className="flex flex-col gap-2.5 mb-3.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div ref={sheetSearchContainerRef} className="relative w-full sm:flex-1 sm:max-w-lg z-30">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-500 dark:text-amber-400" />
                    <input
                      id="sheet-rate-search"
                      type="text"
                      value={sheetSearchQuery}
                      onChange={(e) => {
                        setSheetSearchQuery(e.target.value);
                        setSheetCurrentPage(1);
                        setSheetHintsOpen(true);
                        setSheetActiveHintIndex(-1);
                      }}
                      onFocus={() => setSheetHintsOpen(true)}
                      onKeyDown={handleSheetSearchKeyDown}
                      autoComplete="off"
                      aria-label="Search daily solar equipment rates"
                      aria-expanded={sheetHintsOpen}
                      placeholder={
                        sheetCategory === 'panel'
                          ? 'Search panels (e.g. Jinko X-20 645, Canadian, Longi, Astro...)'
                          : sheetCategory === 'inverter'
                          ? 'Search inverters (e.g. Nitrox, 6kW, Knox, Growatt, Solis...)'
                          : sheetCategory === 'battery'
                          ? 'Search batteries (e.g. Dyness, Narada, LiFePO4, Daewoo...)'
                          : sheetCategory === 'ess'
                          ? 'Search ESS & Storage (e.g. Power Tank, GoodWe, Solis, Itel...)'
                          : sheetCategory === 'cables_wiring'
                          ? 'Search cables (e.g. Fast, Pakistan, MCI, Newage, 4mm, 6mm...)'
                          : sheetCategory === 'solar_accessories'
                          ? 'Search accessories (e.g. Chint, CNC, Tomzen, SPD, DB Box...)'
                          : sheetCategory === 'complete_system'
                          ? 'Search systems (e.g. 5kW, 10kW Net Metering, Zapher...)'
                          : sheetCategory === 'structure_accessories'
                          ? 'Search structures (e.g. L2 14G, C-Channel, Girder, Clamp...)'
                          : 'Search brand, model, wattage or rate (e.g. Jinko 645, X-20, Dyness, 6kW)...'
                      }
                      className="w-full min-w-0 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800/90 pl-9 pr-20 py-2.5 text-xs sm:text-sm font-medium text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 shadow-2xs transition-all focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    />
                    {sheetSearchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSheetSearchQuery('');
                          setSelectedDirectRate(null);
                          setSheetCurrentPage(1);
                          setSheetActiveHintIndex(-1);
                        }}
                        aria-label="Clear sheet filter"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 px-2 py-1 text-[11px] font-bold text-gray-700 dark:text-gray-200 transition-colors cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                        <span>Clear</span>
                      </button>
                    )}

                    {/* Instant Sheet Search Suggestions Dropdown */}
                    {sheetHintsOpen && (
                      <div
                        role="listbox"
                        aria-label="Solar rate search suggestions"
                        className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl border border-gray-200 dark:border-amber-500/40 bg-white dark:bg-slate-900 shadow-2xl p-2 text-slate-900 dark:text-slate-100 max-h-[340px] overflow-y-auto ring-1 ring-black/5 dark:ring-white/10"
                      >
                        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-gray-50 dark:bg-slate-800/90 border border-gray-200/80 dark:border-slate-700 text-[11px] font-bold">
                          <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 truncate">
                            <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                            {sheetSearchQuery.trim()
                              ? `Suggestions for "${sheetSearchQuery.trim()}" (${sheetSearchHints.length})`
                              : 'Quick Rate Suggestions (Click to select)'}
                          </span>
                          <span className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold shrink-0 hidden sm:inline">
                            ↑↓ Navigate &bull; Enter
                          </span>
                        </div>

                        {sheetSearchHints.length === 0 ? (
                          <div className="p-4 text-center text-xs text-gray-600 dark:text-gray-300">
                            No rate found for "{sheetSearchQuery.trim()}". Try "Jinko X-20", "645W", "Longi", "Dyness", or "6kW".
                          </div>
                        ) : (
                          <div className="divide-y divide-gray-100 dark:divide-slate-800 mt-1">
                            {sheetSearchHints.map((item, idx) => (
                              <button
                                key={item.id || idx}
                                type="button"
                                role="option"
                                aria-selected={sheetActiveHintIndex === idx}
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  handleSelectSheetHint(item);
                                }}
                                className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl transition-all text-left cursor-pointer group ${
                                  sheetActiveHintIndex === idx
                                    ? 'bg-amber-50 dark:bg-amber-950/50 ring-1 ring-amber-400'
                                    : 'hover:bg-gray-50 dark:hover:bg-slate-800/80'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                  <span
                                    className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border ${
                                      item.category === 'panel'
                                        ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/30'
                                        : item.category === 'inverter'
                                        ? 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30'
                                        : item.category === 'battery'
                                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30'
                                        : item.category === 'cables_wiring'
                                        ? 'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-500/20 dark:text-orange-300 dark:border-orange-500/30'
                                        : 'bg-violet-100 text-violet-900 border-violet-300 dark:bg-violet-500/20 dark:text-violet-300 dark:border-violet-500/30'
                                    }`}
                                  >
                                    {item.categoryLabel}
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300 truncate">
                                      {item.fullName}
                                    </div>
                                    <div className="text-[11px] text-gray-500 dark:text-gray-400 truncate flex items-center gap-1.5">
                                      <span className="font-medium text-gray-700 dark:text-gray-300">{item.brand}</span>
                                      {item.badge && (
                                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                          &bull; {item.badge}
                                        </span>
                                      )}
                                      {item.unit && (
                                        <span className="hidden sm:inline">&bull; {item.unit}</span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="shrink-0 text-right pl-2">
                                  <div className="text-xs sm:text-sm font-extrabold text-amber-700 dark:text-amber-300 font-mono">
                                    {item.formattedRate}
                                  </div>
                                  {item.change !== undefined && item.change !== 0 ? (
                                    <div
                                      className={`text-[10px] font-bold ${
                                        item.change < 0
                                          ? 'text-emerald-600 dark:text-emerald-400'
                                          : 'text-rose-600 dark:text-rose-400'
                                      }`}
                                    >
                                      {item.change < 0
                                        ? `↓ -Rs ${Math.abs(item.change)}`
                                        : `↑ +Rs ${item.change}`}
                                    </div>
                                  ) : (
                                    <div className="text-[10px] font-semibold text-gray-400 dark:text-gray-500">
                                      Select &rarr;
                                    </div>
                                  )}
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Live Match Counter + Quick Reset */}
                  <div className="flex items-center justify-between sm:justify-end gap-2 text-[11px] font-semibold text-gray-600 dark:text-gray-300 shrink-0">
                    <span className="rounded-lg bg-gray-100 dark:bg-gray-800 px-2.5 py-1.5 border border-gray-200/80 dark:border-gray-700">
                      <span className="font-extrabold text-gray-900 dark:text-white">{displayedSheetRates.length}</span> matching rates
                    </span>
                    {(sheetSearchQuery.trim() || sheetFilterStatus !== 'all') && (
                      <button
                        type="button"
                        onClick={() => {
                          setSheetSearchQuery('');
                          setSheetFilterStatus('all');
                          setSelectedDirectRate(null);
                          setSheetCurrentPage(1);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                {/* Dynamic Filter Chips per Category */}
                <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] pb-1 scrollbar-hide w-full min-w-0">
                  {sheetCategory === 'panel' ? (
                    [
                      { id: 'all', label: 'All Panels' },
                      { id: 'changed', label: 'Rate Changed' },
                      { id: 'canadian', label: 'Canadian Solar' },
                      { id: 'jinko', label: 'Jinko Solar' },
                      { id: 'longi', label: 'LONGi' },
                      { id: 'inverex', label: 'Inverex' },
                      { id: 'ja', label: 'JA Solar' },
                      { id: 'astronergy', label: 'Astronergy' },
                      { id: 'korean', label: 'Korean' },
                      { id: 'aiko', label: 'Aiko' },
                      { id: 'osda', label: 'OSDA' },
                      { id: 'trina', label: 'Trina' },
                      { id: 'trox', label: 'Trox' },
                      { id: 'yingli', label: 'Yingli' },
                      { id: 'lefn', label: 'LEFN' },
                      { id: 'tcl', label: 'TCL' },
                      { id: 'jesko', label: 'JESKO' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  ) : sheetCategory === 'inverter' ? (
                    [
                      { id: 'all', label: 'All Inverters' },
                      { id: 'sofar', label: 'Sofar Hybrid' },
                      { id: 'pawa', label: 'PAWA' },
                      { id: 'daewoo', label: 'Daewoo IP65' },
                      { id: 'growatt', label: 'Growatt' },
                      { id: 'knox', label: 'Knox' },
                      { id: 'zapher', label: 'Zapher IP66' },
                      { id: 'krypton', label: 'Krypton IP20' },
                      { id: 'xenon', label: 'Xenon / Zynex' },
                      { id: 'ongrid', label: 'On-Grid' },
                      { id: 'asw', label: 'ASW' },
                      { id: 'xerox', label: 'XEROX G4' },
                      { id: 'saj', label: 'SAJ Hybrid' },
                      { id: 'changed', label: 'Rate Changed' },
                      { id: 'lcd', label: 'LCD Series' },
                      { id: 'solis', label: 'Solis Plus' },
                      { id: 'goodwe', label: 'GoodWe HV/LV' },
                      { id: 'itel', label: 'Itel Hybrid' },
                      { id: 'ip54', label: 'IP-54 Single Source' },
                      { id: 'ip66', label: 'IP-66 Outdoor' },
                      { id: 'inverex', label: 'Inverex' },
                      { id: 'hybrid', label: 'Hybrid' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  ) : sheetCategory === 'battery' ? (
                    [
                      { id: 'all', label: 'All Batteries' },
                      { id: 'jesko', label: 'JESKO Lithium' },
                      { id: 'dyness', label: 'Dyness Lithium' },
                      { id: 'growatt', label: 'Growatt Lithium' },
                      { id: 'zetara', label: 'Zetara IP65' },
                      { id: 'goodwe', label: 'GoodWe HV/LV' },
                      { id: 'itel', label: 'Itel Lithium' },
                      { id: 'inverex', label: 'Inverex Lithium' },
                      { id: 'daewoo', label: 'Daewoo Lithion' },
                      { id: 'knox', label: 'Knox LFP / HV' },
                      { id: 'hv_pack', label: 'HV Packs / PowerStack' },
                      { id: 'changed', label: 'Rate Changed' },
                      { id: 'zilo', label: 'Zilo Energy (PK 🇵🇰)' },
                      { id: 'ip20', label: 'IP-20 Indoor' },
                      { id: 'ip65', label: 'IP-65 Outdoor' },
                      { id: 'lithium', label: 'Lithium (IP20/IP65)' },
                      { id: 'narada', label: 'Narada' },
                      { id: 'tubular', label: 'Tall Tubular' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  ) : sheetCategory === 'cables_wiring' ? (
                    [
                      { id: 'all', label: 'All Cables' },
                      { id: 'changed', label: 'Rate Changed' },
                      { id: 'fast', label: 'Fast Cables' },
                      { id: 'newage', label: 'Newage DC & AC' },
                      { id: 'pakistan', label: 'Pakistan Cables' },
                      { id: 'mci', label: 'MCI Cables' },
                      { id: 'ntech', label: 'NTECH DC Cables' },
                      { id: 'jukai', label: 'JUKAI' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  ) : sheetCategory === 'solar_accessories' ? (
                    [
                      { id: 'all', label: 'All Accessories' },
                      { id: 'chint', label: 'Chint' },
                      { id: 'cnc', label: 'CNC' },
                      { id: 'tomzen', label: 'Tomzen' },
                      { id: 'breaker', label: 'Breakers & MCCB' },
                      { id: 'spd', label: 'SPDs' },
                      { id: 'db', label: 'DB & MCCB Boxes' },
                      { id: 'opas', label: 'OPAS, C/O & MTS' },
                      { id: 'fuse_safety', label: 'Fuses & Fire Safety' },
                      { id: 'earthing', label: 'Copper, MC4 & Ties' },
                      { id: 'knox', label: 'Knox HV Box' },
                      { id: 'smart_meter', label: 'Smart Meters' },
                      { id: 'eastron', label: 'Eastron' },
                      { id: 'xerox', label: 'XEROX' },
                      { id: 'changed', label: 'Rate Changed' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  ) : sheetCategory === 'ess' ? (
                    [
                      { id: 'all', label: 'All ESS' },
                      { id: 'goodwe', label: 'GoodWe Battery Combo' },
                      { id: 'solis', label: 'Solis Battery Combo' },
                      { id: 'inverex', label: 'Inverex BESS' },
                      { id: 'changed', label: 'Rate Changed' },
                      { id: 'powertank', label: 'Power Tank & Rover' },
                      { id: 'cabinet', label: 'All-in-One & BESS' },
                      { id: 'itel', label: 'Itel' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-violet-100 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  ) : sheetCategory === 'complete_system' ? (
                    [
                      { id: 'all', label: 'All Systems' },
                      { id: 'zapher', label: 'Zapher 1C HV' },
                      { id: 'changed', label: 'Rate Changed' },
                      { id: 'residential', label: 'Residential (5-10kW)' },
                      { id: 'commercial', label: 'Commercial (15-50kW)' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  ) : sheetCategory === 'structure_accessories' ? (
                    [
                      { id: 'all', label: 'All Structures' },
                      { id: 'frames', label: 'L2 / L3 14G Frames' },
                      { id: 'steel', label: 'Girder, C-Channel & Pipe' },
                      { id: 'hardware', label: 'Clamps, Bolts, Discs & Paint' },
                      { id: 'protection', label: 'Lightning & Earthing' },
                      { id: 'changed', label: 'Rate Changed' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  ) : (
                    // 'all' category chips
                    [
                      { id: 'all', label: 'All Equipment' },
                      { id: 'changed', label: 'Rate Changed' },
                      { id: 'panel', label: 'Panels' },
                      { id: 'inverter', label: 'Inverters' },
                      { id: 'battery', label: 'Batteries' },
                      { id: 'dyness', label: 'Dyness' },
                      { id: 'daewoo', label: 'Daewoo Lithion' },
                      { id: 'growatt', label: 'Growatt' },
                      { id: 'knox', label: 'Knox' },
                      { id: 'cables_wiring', label: 'Cables & Wiring' },
                      { id: 'solar_accessories', label: 'Accessories' },
                      { id: 'ess', label: 'ESS / Storage' },
                      { id: 'goodwe', label: 'GoodWe' },
                      { id: 'itel', label: 'Itel' },
                      { id: 'solis', label: 'Solis Combo' },
                      { id: 'system', label: 'Complete Systems' },
                      { id: 'structure_accessories', label: 'Structures & Mounts' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setSheetFilterStatus(f.id)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer ${
                          sheetFilterStatus === f.id
                            ? 'bg-primary-100 dark:bg-primary-950/60 text-primary-800 dark:text-primary-300 font-bold'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Mobile View Mode Switcher */}
              <div className="flex items-center justify-between mb-3 px-0.5 md:hidden">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300">
                    Mobile View:
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                    {sheetMobileView === 'cards' ? 'Cards View (Fitted)' : 'Full Spreadsheet'}
                  </span>
                </div>
                <div className="inline-flex rounded-lg bg-gray-100 dark:bg-gray-800 p-0.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setSheetMobileView('cards')}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                      sheetMobileView === 'cards'
                        ? 'bg-white dark:bg-gray-900 text-amber-600 dark:text-amber-400 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    📱 Cards
                  </button>
                  <button
                    type="button"
                    onClick={() => setSheetMobileView('table')}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                      sheetMobileView === 'table'
                        ? 'bg-white dark:bg-gray-900 text-amber-600 dark:text-amber-400 shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    📊 Table
                  </button>
                </div>
              </div>

              {/* Mobile Cards View (Fitted 100% Responsive, Zero Horizontal Scroll) */}
              {sheetMobileView === 'cards' && (
                <div className="md:hidden space-y-2.5 mb-3">
                  {displayedSheetRates.length === 0 ? (
                    <div className="p-6 text-center text-gray-500 dark:text-gray-400 rounded-xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 text-xs space-y-2.5">
                      <div>
                        No matching items found in daily {sheetCategory === 'all' ? 'solar' : sheetCategory.replace(/_/g, ' ')} rate sheet.
                      </div>
                      {(sheetSearchQuery.trim() || sheetFilterStatus !== 'all' || sheetCategory !== 'all') && (
                        <button
                          type="button"
                          onClick={() => {
                            setSheetSearchQuery('');
                            setSheetFilterStatus('all');
                            setSheetCategory('all');
                            setSelectedCategory('all');
                            setSelectedDirectRate(null);
                            setSheetCurrentPage(1);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Show All Solar Rates
                        </button>
                      )}
                    </div>
                  ) : (
                    paginatedSheetRates.map((item, idx) => {
                      const itemCat = item.itemCategory || sheetCategory;

                      // Panel Card
                      if (itemCat === 'panel') {
                        const wattMatch =
                          (item.capacity && item.capacity.match(/(\d{3,4})\s*W?/i)) ||
                          (item.model && item.model.match(/(\d{3,4})\s*W/i)) ||
                          (item.model && item.model.match(/\b(\d{3,4})\b/));
                        const wattsNum = wattMatch ? parseInt(wattMatch[1], 10) : 585;
                        const platePrice = Math.round(item.rate * wattsNum);

                        return (
                          <div
                            key={idx}
                            className="rounded-xl border border-gray-200/90 dark:border-gray-800 bg-white dark:bg-gray-900 p-3.5 shadow-2xs space-y-2.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-[10px] bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-1.5 py-0.5 rounded font-bold uppercase">
                                    Panel
                                  </span>
                                  <span className="font-bold text-sm text-gray-900 dark:text-white">
                                    {item.brand}
                                  </span>
                                  {item.badge && (
                                    <span
                                      className={`text-[10px] px-1.5 py-0.5 rounded font-semibold border ${
                                        item.status === 'down'
                                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                          : item.status === 'up'
                                          ? 'bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30'
                                          : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                      }`}
                                    >
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-gray-700 dark:text-gray-300 font-semibold mt-1">
                                  {item.model}
                                </div>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-base font-extrabold text-amber-600 dark:text-amber-400">
                                  {item.rate != null ? `Rs. ${item.rate.toFixed(2)}/W` : (item.priceDisplay || 'Rs. N/A')}
                                </div>
                                {item.prevRate != null && (
                                  <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                    Prev: Rs. {item.prevRate.toFixed(2)}/W
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 text-xs">
                              <div>
                                {item.change < 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md text-[11px]">
                                    <ArrowDownRight className="h-3 w-3" />
                                    Rs. {Math.abs(item.change).toFixed(2)}/W Drop
                                  </span>
                                ) : item.change > 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-md text-[11px]">
                                    <TrendingUp className="h-3 w-3" />
                                    +Rs. {item.change.toFixed(2)}/W
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded-md text-[11px]">
                                    <Equal className="h-3 w-3" /> Stable
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-gray-900 dark:text-white">
                                  Rs. {platePrice.toLocaleString()}{' '}
                                  <span className="text-[10px] text-gray-400 font-normal">/plate</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => openItemInCatalog('panel', item.brand, item.model)}
                                  className="text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                                >
                                  Stock <ChevronRight className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      // Inverter Card
                      if (itemCat === 'inverter') {
                        const invSpecs = item.specs || [item.capacity, item.type].filter(Boolean).join(' • ');
                        return (
                          <div
                            key={idx}
                            className="rounded-xl border border-gray-200/90 dark:border-gray-800 bg-white dark:bg-gray-900 p-3.5 shadow-2xs space-y-2.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-[10px] bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 px-1.5 py-0.5 rounded font-bold uppercase">
                                    Inverter
                                  </span>
                                  <span className="font-bold text-sm text-gray-900 dark:text-white">
                                    {item.brand}
                                  </span>
                                  {item.badge && (
                                    <span
                                      className={`text-[10px] px-1.5 py-0.5 rounded font-semibold border ${
                                        item.status === 'down'
                                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                          : item.status === 'up'
                                          ? 'bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30'
                                          : 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30'
                                      }`}
                                    >
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-gray-700 dark:text-gray-300 font-semibold mt-1">
                                  {item.model}
                                </div>
                                {invSpecs && (
                                  <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                                    {invSpecs}
                                  </div>
                                )}
                                {(item.warranty || item.note) && (
                                  <div className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-0.5 font-medium">
                                    {[item.warranty, item.note].filter(Boolean).join(' • ')}
                                  </div>
                                )}
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-base font-extrabold text-blue-600 dark:text-blue-400">
                                  {item.rate != null ? `Rs. ${Math.round(item.rate).toLocaleString()}` : (item.priceDisplay || 'Rs. N/A')}
                                </div>
                                {item.prevRate != null && (
                                  <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                    Prev: Rs. {Math.round(item.prevRate).toLocaleString()}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 text-xs">
                              <div>
                                {item.rate == null ? (
                                  <span className="inline-flex items-center gap-1 text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded-md text-[11px]">
                                    {item.priceDisplay || 'Rs. N/A'}
                                  </span>
                                ) : item.change < 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md text-[11px]">
                                    <ArrowDownRight className="h-3 w-3" />
                                    -Rs. {Math.abs(item.change).toLocaleString()} Drop
                                  </span>
                                ) : item.change > 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-md text-[11px]">
                                    <TrendingUp className="h-3 w-3" />
                                    +Rs. {item.change.toLocaleString()}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded-md text-[11px]">
                                    <Equal className="h-3 w-3" /> Stable
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => openItemInCatalog('inverter', item.brand, item.model)}
                                className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                              >
                                Stock <ChevronRight className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        );
                      }

                      // Battery Card
                      if (itemCat === 'battery') {
                        const batSpecs = item.specs || [item.capacity, item.type].filter(Boolean).join(' • ');
                        return (
                          <div
                            key={idx}
                            className="rounded-xl border border-gray-200/90 dark:border-gray-800 bg-white dark:bg-gray-900 p-3.5 shadow-2xs space-y-2.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-1.5 py-0.5 rounded font-bold uppercase">
                                    Battery
                                  </span>
                                  <span className="font-bold text-sm text-gray-900 dark:text-white">
                                    {item.brand}
                                  </span>
                                  {item.badge && (
                                    <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold border bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-gray-700 dark:text-gray-300 font-semibold mt-1">
                                  {item.model}
                                </div>
                                {batSpecs && (
                                  <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                                    {batSpecs}
                                  </div>
                                )}
                                {(item.warranty || item.note) && (
                                  <div className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-0.5 font-medium">
                                    {[item.warranty, item.note].filter(Boolean).join(' • ')}
                                  </div>
                                )}
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                                  {item.rate != null
                                    ? typeof item.rate === 'number'
                                      ? `Rs. ${Math.round(item.rate).toLocaleString()}`
                                      : item.rate
                                    : item.priceDisplay || 'Rs. N/A'}
                                </div>
                                {item.prevRate != null && (
                                  <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                    Prev: {typeof item.prevRate === 'number' ? `Rs. ${Math.round(item.prevRate).toLocaleString()}` : item.prevRate}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 text-xs">
                              <div>
                                {item.rate == null ? (
                                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md text-[11px] font-semibold">
                                    {item.priceDisplay || 'Rs. N/A'}
                                  </span>
                                ) : item.change < 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md text-[11px]">
                                    <ArrowDownRight className="h-3 w-3" />
                                    -Rs. {Math.abs(item.change).toLocaleString()} Drop
                                  </span>
                                ) : item.change > 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-md text-[11px]">
                                    <TrendingUp className="h-3 w-3" />
                                    +Rs. {item.change.toLocaleString()}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded-md text-[11px]">
                                    <Equal className="h-3 w-3" /> Stable
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => openItemInCatalog('battery', item.brand, item.model)}
                                className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                              >
                                Stock <ChevronRight className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        );
                      }

                      // ESS / Complete System / Structure / Cable / Accessories Card
                      const catTagLabel =
                        itemCat === 'ess'
                          ? 'ESS / Storage'
                          : itemCat === 'complete_system'
                          ? 'Solar System'
                          : itemCat === 'cables_wiring'
                          ? 'Solar Cable'
                          : itemCat === 'solar_accessories'
                          ? 'Protection & BOS'
                          : itemCat === 'structure_accessories'
                          ? 'GI Structure'
                          : itemCat.replace(/_/g, ' ');
                      const detailLine = item.specs || [item.capacity, item.type].filter(Boolean).join(' • ');
                      return (
                        <div
                          key={idx}
                          className="rounded-xl border border-gray-200/90 dark:border-gray-800 bg-white dark:bg-gray-900 p-3.5 shadow-2xs space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                                  itemCat === 'ess'
                                    ? 'bg-violet-100 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300'
                                    : itemCat === 'cables_wiring'
                                    ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                                    : itemCat === 'solar_accessories'
                                    ? 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300'
                                }`}>
                                  {catTagLabel}
                                </span>
                                <span className="font-bold text-sm text-gray-900 dark:text-white">
                                  {item.brand || item.systemType || 'Equipment'}
                                </span>
                                {item.badge && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-gray-800 dark:text-gray-200 font-semibold mt-1">
                                {item.model || item.capacity || item.systemType}
                              </div>
                              {detailLine && (
                                <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                                  {detailLine}
                                </div>
                              )}
                              {(item.warranty || item.note) && (
                                <div className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-0.5 font-medium">
                                  {[item.warranty, item.note].filter(Boolean).join(' • ')}
                                </div>
                              )}
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-base font-extrabold text-primary-600 dark:text-primary-400">
                                {item.rate != null
                                  ? `Rs. ${Math.round(item.rate).toLocaleString()}${
                                      item.unitLabel
                                        ? ` ${item.unitLabel}`
                                        : item.itemCategory === 'cables_wiring'
                                        ? ' / Meter'
                                        : item.unit
                                        ? ` ${item.unit}`
                                        : ''
                                    }`
                                  : item.priceDisplay || 'Rs. N/A'}
                              </div>
                              {item.prevRate != null && (
                                <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                  Prev: Rs. {Math.round(item.prevRate).toLocaleString()}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 text-xs">
                            <div>
                              {item.change < 0 ? (
                                <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md text-[11px]">
                                  <ArrowDownRight className="h-3 w-3" />
                                  -Rs. {Math.abs(item.change).toLocaleString()} Drop
                                </span>
                              ) : item.change > 0 ? (
                                <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/40 px-2 py-0.5 rounded-md text-[11px]">
                                  <TrendingUp className="h-3 w-3" />
                                  +Rs. {item.change.toLocaleString()}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-gray-400 bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded-md text-[11px]">
                                  <Equal className="h-3 w-3" /> Stable
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => openItemInCatalog(itemCat, item.brand, item.model)}
                              className="text-[11px] font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                            >
                              View Deals <ChevronRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {/* Desktop Table View & Mobile Table Toggle Container */}
              <div className={`${sheetMobileView === 'cards' ? 'hidden md:block' : 'block'}`}>
                {sheetMobileView === 'table' && (
                  <div className="md:hidden flex items-center justify-between px-3 py-1.5 mb-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-300">
                    <span>👉 Swipe table sideways to see rates, difference & total price</span>
                    <span className="font-bold">↔</span>
                  </div>
                )}
                <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 scrollbar-hide">
                  <table className="w-full text-left text-xs text-gray-700 dark:text-gray-300">
                  <thead className="bg-gray-50 dark:bg-gray-800/90 text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400 font-bold border-b border-gray-200 dark:border-gray-800">
                    {sheetCategory === 'panel' ? (
                      <tr>
                        <th className="px-3.5 py-2.5">Brand & Module</th>
                        <th className="px-3 py-2.5">Model & Specifications</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? `${yesterdayDateLabel} Ready Rate`
                            : `${todayDateLabel} Live Rate`}
                        </th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? 'Previous Rate'
                            : `${yesterdayDateLabel} Rate`}
                        </th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026' ? 'Stock Trend' : 'Difference'}
                        </th>
                        <th className="px-3 py-2.5">Total Price (Est.)</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    ) : sheetCategory === 'inverter' ? (
                      <tr>
                        <th className="px-3.5 py-2.5">Brand & Model</th>
                        <th className="px-3 py-2.5">Model & Specifications</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? `${yesterdayDateLabel} Ready Rate`
                            : `${todayDateLabel} Live Rate`}
                        </th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? 'Previous Rate'
                            : `${yesterdayDateLabel} Rate`}
                        </th>
                        <th className="px-3 py-2.5">Difference</th>
                        <th className="px-3 py-2.5">Total Price (Est.)</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    ) : sheetCategory === 'battery' ? (
                      <tr>
                        <th className="px-3.5 py-2.5">Brand & Model</th>
                        <th className="px-3 py-2.5">Model & Specifications</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? `${yesterdayDateLabel} Ready Rate`
                            : `${todayDateLabel} Live Rate`}
                        </th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? 'Previous Rate'
                            : `${yesterdayDateLabel} Rate`}
                        </th>
                        <th className="px-3 py-2.5">Difference</th>
                        <th className="px-3 py-2.5">Total Price (Est.)</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    ) : sheetCategory === 'ess' ? (
                      <tr>
                        <th className="px-3.5 py-2.5">Brand & ESS System</th>
                        <th className="px-3 py-2.5">Model & Specifications</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? `${yesterdayDateLabel} Ready Rate`
                            : `${todayDateLabel} Live Rate`}
                        </th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? 'Previous Rate'
                            : `${yesterdayDateLabel} Rate`}
                        </th>
                        <th className="px-3 py-2.5">Difference</th>
                        <th className="px-3 py-2.5">Total Price (Est.)</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    ) : sheetCategory === 'complete_system' ? (
                      <tr>
                        <th className="px-3.5 py-2.5">Turnkey Package</th>
                        <th className="px-3 py-2.5">Model & Specifications</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? `${yesterdayDateLabel} Package Rate`
                            : `${todayDateLabel} Package Rate`}
                        </th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? 'Previous Rate'
                            : `${yesterdayDateLabel} Rate`}
                        </th>
                        <th className="px-3 py-2.5">Difference</th>
                        <th className="px-3 py-2.5">Total Price (Est.)</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    ) : sheetCategory === 'cables_wiring' ? (
                      <tr>
                        <th className="px-3.5 py-2.5">Brand & Cable Spec</th>
                        <th className="px-3 py-2.5">Conductor & Size</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday'
                            ? `${yesterdayDateLabel} Rate (Per M)`
                            : `${todayDateLabel} Ready Rate (Per M)`}
                        </th>
                        <th className="px-3 py-2.5">Previous Rate</th>
                        <th className="px-3 py-2.5">Difference</th>
                        <th className="px-3 py-2.5">Coil / Meter Rate</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    ) : sheetCategory === 'solar_accessories' ? (
                      <tr>
                        <th className="px-3.5 py-2.5">Brand & Switchgear</th>
                        <th className="px-3 py-2.5">Model & Ratings</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday'
                            ? `${yesterdayDateLabel} Unit Rate`
                            : `${todayDateLabel} Wholesale Rate`}
                        </th>
                        <th className="px-3 py-2.5">Previous Rate</th>
                        <th className="px-3 py-2.5">Difference</th>
                        <th className="px-3 py-2.5">Warranty & Spec</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    ) : sheetCategory === 'structure_accessories' ? (
                      <tr>
                        <th className="px-3.5 py-2.5">Equipment / BOS Item</th>
                        <th className="px-3 py-2.5">Model & Specifications</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? `${yesterdayDateLabel} Ready Rate`
                            : `${todayDateLabel} Wholesale Rate`}
                        </th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? 'Previous Rate'
                            : `${yesterdayDateLabel} Rate`}
                        </th>
                        <th className="px-3 py-2.5">Difference</th>
                        <th className="px-3 py-2.5">Total Price (Est.)</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    ) : (
                      // 'all' category header
                      <tr>
                        <th className="px-3.5 py-2.5">Category & Brand</th>
                        <th className="px-3 py-2.5">Model & Specifications</th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? `${yesterdayDateLabel} Ready Rate`
                            : `${todayDateLabel} Live Rate`}
                        </th>
                        <th className="px-3 py-2.5">
                          {dailySheetDate === 'yesterday' || dailySheetDate === '13-Sep-2026'
                            ? 'Previous Rate'
                            : `${yesterdayDateLabel} Rate`}
                        </th>
                        <th className="px-3 py-2.5">Difference</th>
                        <th className="px-3 py-2.5">Total Price (Est.)</th>
                        <th className="px-3 py-2.5 text-right">Action</th>
                      </tr>
                    )}
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium">
                    {displayedSheetRates.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400 space-y-2.5">
                          <div>
                            No matching items found in daily {sheetCategory === 'all' ? 'solar' : sheetCategory.replace(/_/g, ' ')} rate sheet.
                          </div>
                          {(sheetSearchQuery.trim() || sheetFilterStatus !== 'all' || sheetCategory !== 'all') && (
                            <button
                              type="button"
                              onClick={() => {
                                setSheetSearchQuery('');
                                setSheetFilterStatus('all');
                                setSheetCategory('all');
                                setSelectedCategory('all');
                                setSelectedDirectRate(null);
                                setSheetCurrentPage(1);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors cursor-pointer"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              Show All Solar Rates
                            </button>
                          )}
                        </td>
                      </tr>
                    ) : (
                      paginatedSheetRates.map((item, idx) => {
                        const itemCat = item.itemCategory || sheetCategory;

                        // 1. Panel row
                        if (itemCat === 'panel') {
                          const wattMatch =
                            (item.capacity && item.capacity.match(/(\d{3,4})\s*W?/i)) ||
                            (item.model && item.model.match(/(\d{3,4})\s*W/i)) ||
                            (item.model && item.model.match(/\b(\d{3,4})\b/));
                          const wattsNum = wattMatch ? parseInt(wattMatch[1], 10) : 585;
                          const platePrice = Math.round(item.rate * wattsNum);

                          return (
                            <tr
                              key={idx}
                              className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                                item.change < 0
                                  ? 'bg-emerald-50/40 dark:bg-emerald-950/15'
                                  : item.change > 0
                                  ? 'bg-red-50/40 dark:bg-red-950/15'
                                  : item.badge
                                  ? 'bg-amber-50/20 dark:bg-amber-950/15'
                                  : ''
                              }`}
                            >
                              <td className="px-3.5 py-2.5 font-bold text-gray-900 dark:text-white flex flex-wrap items-center gap-1.5">
                                {sheetCategory === 'all' && (
                                  <span className="text-[10px] bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 px-1.5 py-0.5 rounded font-bold">
                                    Panel
                                  </span>
                                )}
                                <span>{item.brand}</span>
                                {item.badge && (
                                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold border ${
                                    item.status === 'down'
                                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                      : item.status === 'up'
                                      ? 'bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30'
                                      : item.status === 'new'
                                      ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30'
                                      : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                  }`}>
                                    {item.badge}
                                  </span>
                                )}
                                {item.deliveryDate && (
                                  <span className="text-[10px] bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded font-semibold">
                                    Deliv: {item.deliveryDate}
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5 text-gray-800 dark:text-gray-200 font-semibold">
                                {item.model}
                              </td>
                              <td className="px-3 py-2.5 font-bold text-amber-600 dark:text-amber-400">
                                Rs. {item.rate.toFixed(2)}/W
                              </td>
                              <td className="px-3 py-2.5 text-gray-600 dark:text-gray-300">
                                Rs. {item.prevRate.toFixed(2)}/W
                              </td>
                              <td className="px-3 py-2.5">
                                {item.change < 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold">
                                    <ArrowDownRight className="h-3.5 w-3.5" />
                                    Rs. {Math.abs(item.change).toFixed(2)}/W Drop
                                  </span>
                                ) : item.change > 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold">
                                    <TrendingUp className="h-3.5 w-3.5" />
                                    +Rs. {item.change.toFixed(2)}/W
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-gray-400">
                                    <Equal className="h-3 w-3" /> Stable
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <div className="font-bold text-gray-900 dark:text-white">
                                  Rs. {platePrice.toLocaleString()}
                                </div>
                                <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                  per plate ({wattsNum}W)
                                </div>
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <button
                                  onClick={() => openItemInCatalog('panel', item.brand, item.model)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300 transition-colors cursor-pointer"
                                >
                                  View Stock
                                  <ChevronRight className="h-3 w-3" />
                                </button>
                              </td>
                            </tr>
                          );
                        }

                        // 2. Inverter row
                        if (itemCat === 'inverter') {
                          return (
                            <tr
                              key={idx}
                              className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                                item.change < 0
                                  ? 'bg-emerald-50/40 dark:bg-emerald-950/15'
                                  : item.change > 0
                                  ? 'bg-red-50/40 dark:bg-red-950/15'
                                  : item.badge
                                  ? 'bg-blue-50/30 dark:bg-blue-950/15'
                                  : ''
                              }`}
                            >
                              <td className="px-3.5 py-2.5 font-bold text-gray-900 dark:text-white flex flex-wrap items-center gap-1.5">
                                {sheetCategory === 'all' && (
                                  <span className="text-[10px] bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 px-1.5 py-0.5 rounded font-bold">
                                    Inverter
                                  </span>
                                )}
                                <span>{item.brand}</span>
                                {item.badge && (
                                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold border ${
                                    item.status === 'down'
                                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                      : item.status === 'up'
                                      ? 'bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30'
                                      : 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30'
                                  }`}>
                                    {item.badge}
                                  </span>
                                )}
                                {item.note && (
                                  <span className="text-[10px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded font-semibold">
                                    {item.note}
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5 text-gray-800 dark:text-gray-200">
                                <div className="font-semibold text-xs text-gray-900 dark:text-white">{item.model}</div>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400">{item.capacity} • {item.type}</div>
                              </td>
                              <td className="px-3 py-2.5 font-bold text-blue-600 dark:text-blue-400">
                                {item.rate != null ? `Rs. ${item.rate.toLocaleString()}` : 'Rs. N/A'}
                              </td>
                              <td className="px-3 py-2.5 text-gray-600 dark:text-gray-300">
                                {item.prevRate != null ? `Rs. ${item.prevRate.toLocaleString()}` : 'Rs. N/A'}
                              </td>
                              <td className="px-3 py-2.5">
                                {item.rate == null ? (
                                  <span className="inline-flex items-center gap-1 text-gray-400">
                                    Call for Rate
                                  </span>
                                ) : item.change < 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold">
                                    <ArrowDownRight className="h-3.5 w-3.5" />
                                    -Rs. {Math.abs(item.change).toLocaleString()} Drop
                                  </span>
                                ) : item.change > 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold">
                                    <TrendingUp className="h-3.5 w-3.5" />
                                    +Rs. {item.change.toLocaleString()}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-gray-400">
                                    <Equal className="h-3 w-3" /> Stable
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <div className="font-bold text-gray-900 dark:text-white">
                                  {item.rate != null ? `Rs. ${item.rate.toLocaleString()}` : 'Call for Rate'}
                                </div>
                                <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                  {item.warranty || '5 Years Warranty'}
                                </div>
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <button
                                  onClick={() => openItemInCatalog('inverter', item.brand, item.model)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 px-2.5 py-1 text-[11px] font-semibold text-blue-700 dark:text-blue-300 transition-colors cursor-pointer"
                                >
                                  View Stock
                                  <ChevronRight className="h-3 w-3" />
                                </button>
                              </td>
                            </tr>
                          );
                        }

                        // 3. Battery row
                        if (itemCat === 'battery') {
                          return (
                            <tr
                              key={idx}
                              className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                                item.change < 0
                                  ? 'bg-emerald-50/40 dark:bg-emerald-950/15'
                                  : item.change > 0
                                  ? 'bg-red-50/40 dark:bg-red-950/15'
                                  : item.badge
                                  ? 'bg-emerald-50/30 dark:bg-emerald-950/15'
                                  : ''
                              }`}
                            >
                              <td className="px-3.5 py-2.5 font-bold text-gray-900 dark:text-white flex flex-wrap items-center gap-1.5">
                                {sheetCategory === 'all' && (
                                  <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 px-1.5 py-0.5 rounded font-bold">
                                    Battery
                                  </span>
                                )}
                                <span>{item.brand}</span>
                                {item.badge && (
                                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold border ${
                                    item.status === 'down'
                                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                      : item.status === 'up'
                                      ? 'bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30'
                                      : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                  }`}>
                                    {item.badge}
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5 text-gray-800 dark:text-gray-200">
                                <div className="font-semibold text-xs text-gray-900 dark:text-white">{item.model}</div>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400">{item.capacity} • {item.type}</div>
                              </td>
                              <td className="px-3 py-2.5 font-bold text-emerald-600 dark:text-emerald-400">
                                {item.rate != null ? (typeof item.rate === 'number' ? `Rs. ${item.rate.toLocaleString()}` : item.rate) : (item.priceDisplay || 'Coming Soon')}
                              </td>
                              <td className="px-3 py-2.5 text-gray-600 dark:text-gray-300">
                                {item.prevRate != null ? (typeof item.prevRate === 'number' ? `Rs. ${item.prevRate.toLocaleString()}` : item.prevRate) : '—'}
                              </td>
                              <td className="px-3 py-2.5">
                                {item.rate == null ? (
                                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium text-xs">
                                    {item.priceDisplay || 'Coming Soon'}
                                  </span>
                                ) : item.change < 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold">
                                    <ArrowDownRight className="h-3.5 w-3.5" />
                                    -Rs. {Math.abs(item.change).toLocaleString()} Drop
                                  </span>
                                ) : item.change > 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold">
                                    <TrendingUp className="h-3.5 w-3.5" />
                                    +Rs. {item.change.toLocaleString()}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-gray-400">
                                    <Equal className="h-3 w-3" /> Stable
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <div className="font-bold text-gray-900 dark:text-white">
                                  {item.rate != null ? (typeof item.rate === 'number' ? `Rs. ${item.rate.toLocaleString()}` : item.rate) : (item.priceDisplay || 'Coming Soon')}
                                </div>
                                <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                  {item.warranty || '10 Years (6000 Cycles)'}
                                </div>
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <button
                                  onClick={() => openItemInCatalog('battery', item.brand, item.model)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 transition-colors cursor-pointer"
                                >
                                  View Stock
                                  <ChevronRight className="h-3 w-3" />
                                </button>
                              </td>
                            </tr>
                          );
                        }

                        // 3.5. ESS / Energy Storage row
                        if (itemCat === 'ess') {
                          return (
                            <tr
                              key={idx}
                              className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                                item.change < 0
                                  ? 'bg-emerald-50/40 dark:bg-emerald-950/15'
                                  : item.change > 0
                                  ? 'bg-red-50/40 dark:bg-red-950/15'
                                  : item.badge
                                  ? 'bg-violet-50/30 dark:bg-violet-950/15'
                                  : ''
                              }`}
                            >
                              <td className="px-3.5 py-2.5 font-bold text-gray-900 dark:text-white flex flex-wrap items-center gap-1.5">
                                {sheetCategory === 'all' && (
                                  <span className="text-[10px] bg-violet-100 dark:bg-violet-900/50 text-violet-800 dark:text-violet-200 px-1.5 py-0.5 rounded font-bold">
                                    ESS
                                  </span>
                                )}
                                <span>{item.brand}</span>
                                {item.badge && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold border bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30">
                                    {item.badge}
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5 text-gray-800 dark:text-gray-200">
                                <div className="font-semibold text-xs text-gray-900 dark:text-white">{item.model}</div>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400">{item.capacity} • {item.type}</div>
                                {item.note && (
                                  <div className="text-[10px] text-violet-700 dark:text-violet-300 mt-0.5 font-medium">{item.note}</div>
                                )}
                              </td>
                              <td className="px-3 py-2.5 font-bold text-violet-600 dark:text-violet-400">
                                {item.rate != null ? `Rs. ${item.rate.toLocaleString()}` : 'Rs. N/A'}
                              </td>
                              <td className="px-3 py-2.5 text-gray-600 dark:text-gray-300">
                                {item.prevRate != null ? `Rs. ${item.prevRate.toLocaleString()}` : 'Rs. N/A'}
                              </td>
                              <td className="px-3 py-2.5">
                                {item.rate == null ? (
                                  <span className="inline-flex items-center gap-1 text-gray-400">
                                    Call for Rate
                                  </span>
                                ) : item.change < 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold">
                                    <ArrowDownRight className="h-3.5 w-3.5" />
                                    -Rs. {Math.abs(item.change).toLocaleString()} Drop
                                  </span>
                                ) : item.change > 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold">
                                    <TrendingUp className="h-3.5 w-3.5" />
                                    +Rs. {item.change.toLocaleString()}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-gray-400">
                                    <Equal className="h-3 w-3" /> Stable
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <div className="font-bold text-gray-900 dark:text-white">
                                  {item.rate != null ? `Rs. ${item.rate.toLocaleString()}` : 'Call for Rate'}
                                </div>
                                <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                  {item.warranty || '3 to 5 Years Warranty'}
                                </div>
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <button
                                  onClick={() => openItemInCatalog('ess', item.brand, item.model)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-violet-50 dark:bg-violet-950/50 hover:bg-violet-100 dark:hover:bg-violet-900/60 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 transition-colors cursor-pointer"
                                >
                                  View Stock
                                  <ChevronRight className="h-3 w-3" />
                                </button>
                              </td>
                            </tr>
                          );
                        }

                        // 4. Complete System row
                        if (itemCat === 'complete_system') {
                          return (
                            <tr
                              key={idx}
                              className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                                item.change < 0
                                  ? 'bg-emerald-50/40 dark:bg-emerald-950/15'
                                  : item.change > 0
                                  ? 'bg-red-50/40 dark:bg-red-950/15'
                                  : item.badge
                                  ? 'bg-indigo-50/30 dark:bg-indigo-950/15'
                                  : ''
                              }`}
                            >
                              <td className="px-3.5 py-2.5 font-bold text-gray-900 dark:text-white flex flex-wrap items-center gap-1.5">
                                {sheetCategory === 'all' && (
                                  <span className="text-[10px] bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200 px-1.5 py-0.5 rounded font-bold">
                                    System
                                  </span>
                                )}
                                <span>{item.brand}</span>
                                {item.badge && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold border bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30">
                                    {item.badge}
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5 text-gray-800 dark:text-gray-200">
                                <div className="font-semibold text-xs text-gray-900 dark:text-white">{item.model}</div>
                                <div className="text-[11px] text-gray-500 dark:text-gray-400">
                                  {item.capacity} • {item.type}
                                </div>
                              </td>
                              <td className="px-3 py-2.5 font-bold text-indigo-600 dark:text-indigo-400">
                                {item.rate != null ? `Rs. ${item.rate.toLocaleString()}` : (item.priceDisplay || 'Rs. N/A')}
                              </td>
                              <td className="px-3 py-2.5 text-gray-600 dark:text-gray-300">
                                {item.prevRate != null ? `Rs. ${item.prevRate.toLocaleString()}` : '—'}
                              </td>
                              <td className="px-3 py-2.5">
                                {item.change < 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold">
                                    <ArrowDownRight className="h-3.5 w-3.5" />
                                    -Rs. {Math.abs(item.change).toLocaleString()} Drop
                                  </span>
                                ) : item.change > 0 ? (
                                  <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold">
                                    <TrendingUp className="h-3.5 w-3.5" />
                                    +Rs. {item.change.toLocaleString()}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-gray-400">
                                    <Equal className="h-3 w-3" /> Stable
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <div className="font-bold text-gray-900 dark:text-white">
                                  {item.rate != null ? `Rs. ${item.rate.toLocaleString()}` : (item.priceDisplay || 'Call for Quote')}
                                </div>
                                <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                  {item.warranty || '25-Yr Panels, 5-Yr Inverter'}
                                </div>
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <button
                                  onClick={() => openItemInCatalog('complete_system', item.brand, item.model)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 transition-colors cursor-pointer"
                                >
                                  View Stock
                                  <ChevronRight className="h-3 w-3" />
                                </button>
                              </td>
                            </tr>
                          );
                        }

                        // 5. Structure & Accessories row
                        return (
                          <tr
                            key={idx}
                            className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                              item.change < 0
                                ? 'bg-emerald-50/40 dark:bg-emerald-950/15'
                                : item.change > 0
                                ? 'bg-red-50/40 dark:bg-red-950/15'
                                : item.badge
                                ? 'bg-slate-50/30 dark:bg-slate-900/20'
                                : ''
                            }`}
                          >
                            <td className="px-3.5 py-2.5 font-bold text-gray-900 dark:text-white flex flex-wrap items-center gap-1.5">
                              {sheetCategory === 'all' && (
                                <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                                  item.itemCategory === 'cables_wiring'
                                    ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200'
                                    : item.itemCategory === 'solar_accessories'
                                    ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200'
                                    : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                                }`}>
                                  {item.itemCategory === 'cables_wiring' ? 'Cable' : item.itemCategory === 'solar_accessories' ? 'Accessory' : 'Structure'}
                                </span>
                              )}
                              <span>{item.brand}</span>
                              {item.badge && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold border bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30">
                                  {item.badge}
                                </span>
                              )}
                            </td>
                            <td className="px-3 py-2.5 text-gray-800 dark:text-gray-200">
                              <div className="font-semibold text-xs text-gray-900 dark:text-white">{item.model}</div>
                              <div className="text-[11px] text-gray-500 dark:text-gray-400">{item.capacity} • {item.type}</div>
                            </td>
                            <td className="px-3 py-2.5 font-bold text-slate-800 dark:text-slate-200">
                              {item.rate != null ? `Rs. ${item.rate.toLocaleString()}` : (item.priceDisplay || 'Rs. N/A')} {item.rate != null ? (item.unitLabel || ((item.itemCategory === 'cables_wiring' || item.unit === 'per_meter') ? '/ Meter' : '')) : ''}
                            </td>
                            <td className="px-3 py-2.5 text-gray-600 dark:text-gray-300">
                              {item.prevRate != null ? `Rs. ${item.prevRate.toLocaleString()}` : '—'} {item.prevRate != null ? (item.unitLabel || ((item.itemCategory === 'cables_wiring' || item.unit === 'per_meter') ? '/ Meter' : '')) : ''}
                            </td>
                            <td className="px-3 py-2.5">
                              {item.change < 0 ? (
                                <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-bold">
                                  <ArrowDownRight className="h-3.5 w-3.5" />
                                  -Rs. {Math.abs(item.change).toLocaleString()} Drop
                                </span>
                              ) : item.change > 0 ? (
                                <span className="inline-flex items-center gap-0.5 text-red-600 dark:text-red-400 font-bold">
                                  <TrendingUp className="h-3.5 w-3.5" />
                                  +Rs. {item.change.toLocaleString()}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-gray-400">
                                  <Equal className="h-3 w-3" /> Stable
                                </span>
                              )}
                            </td>
                            <td className="px-3 py-2.5">
                              <div className="font-bold text-gray-900 dark:text-white">
                                {item.rate != null ? `Rs. ${item.rate.toLocaleString()}` : (item.priceDisplay || 'Rs. N/A')} {item.rate != null ? (item.unitLabel || ((item.itemCategory === 'cables_wiring' || item.unit === 'per_meter') ? '/ Meter' : '')) : ''}
                              </div>
                              <div className="text-[10px] text-gray-500 dark:text-gray-400">
                                {item.warranty || (item.itemCategory === 'cables_wiring' ? '25-Yr Outdoor Rating' : '2-Yr Replacement')}
                              </div>
                            </td>
                            <td className="px-3 py-2.5 text-right">
                              <button
                                onClick={() => openItemInCatalog(item.itemCategory || 'structure_accessories', item.brand, item.model)}
                                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                              >
                                View Stock
                                <ChevronRight className="h-3 w-3" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
              </div>

              {/* Pagination Controls for Daily Rate Sheet */}
              <PaginationControls
                currentPage={safeSheetPage}
                totalPages={totalSheetPages}
                totalItems={displayedSheetRates.length}
                pageSize={sheetPageSize}
                onPageChange={setSheetCurrentPage}
                onPageSizeChange={(nextSize) => {
                  setSheetPageSize(nextSize);
                  setSheetCurrentPage(1);
                }}
                pageSizeOptions={[10, 25, 50, 100, 'all']}
                targetScrollId="live-rate-sheet"
                itemLabel={`items in ${sheetCategory === 'all' ? 'All Rates' : sheetCategory}`}
              />
            </div>
          )}

          <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-800">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-gray-400" />
              Verified daily at 12:00 Midnight PKT from wholesale suppliers in Pakistan.
            </span>
            <button
              onClick={() => setShowDailySheetDetail(!showDailySheetDetail)}
              className="text-primary-600 dark:text-primary-400 hover:underline font-semibold cursor-pointer"
            >
              {showDailySheetDetail
                ? 'Collapse Sheet'
                : `Expand ${
                    sheetCategory === 'panel'
                      ? 'Solar Panels Sheet'
                      : sheetCategory === 'inverter'
                      ? 'Inverters Sheet'
                      : 'Batteries Sheet'
                  }`}
            </button>
          </div>
        </div>
        </>
        )}

        {/* Equipment Catalog Tab Content */}
        {pageTab === 'catalog' && (
        <>
        {/* Filter controls & Search */}
        <div id="catalog-results" className="rounded-2xl bg-white dark:bg-gray-900 p-4 sm:p-5 shadow-sm ring-1 ring-gray-200/70 dark:ring-gray-800 mb-8 scroll-mt-36 sm:scroll-mt-40 lg:scroll-mt-44">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input with Live Suggestions */}
            <div ref={catalogSearchContainerRef} className="relative flex-1 z-30">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCatalogCurrentPage(1);
                  setCatalogHintsOpen(true);
                  setCatalogActiveHintIndex(-1);
                }}
                onFocus={() => setCatalogHintsOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setCatalogHintsOpen(true);
                    if (catalogSearchHints.length > 0) {
                      setCatalogActiveHintIndex((prev) => (prev < catalogSearchHints.length - 1 ? prev + 1 : 0));
                    }
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (catalogSearchHints.length > 0) {
                      setCatalogActiveHintIndex((prev) => (prev > 0 ? prev - 1 : catalogSearchHints.length - 1));
                    }
                  } else if (e.key === 'Enter' && catalogHintsOpen && catalogActiveHintIndex >= 0 && catalogSearchHints[catalogActiveHintIndex]) {
                    e.preventDefault();
                    const picked = catalogSearchHints[catalogActiveHintIndex];
                    setSearchQuery(picked.model || `${picked.brand} ${picked.model}`);
                    setSelectedCategory('all');
                    setSelectedBrand('');
                    setCatalogCurrentPage(1);
                    setCatalogHintsOpen(false);
                    setCatalogActiveHintIndex(-1);
                  } else if (e.key === 'Escape') {
                    setCatalogHintsOpen(false);
                  }
                }}
                autoComplete="off"
                placeholder="Search brand, model (e.g. Jinko X-20 645W, Longi Hi-MO 7, 6kW Hybrid, Narada)..."
                className="w-full min-w-0 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 py-2.5 pl-10 pr-16 text-xs sm:text-sm font-medium text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-colors focus:border-primary-500 focus:bg-white dark:focus:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCatalogCurrentPage(1);
                    setCatalogActiveHintIndex(-1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                >
                  Clear
                </button>
              )}

              {catalogHintsOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 shadow-2xl p-2 max-h-[320px] overflow-y-auto">
                  <div className="px-2.5 py-1.5 rounded-lg bg-gray-50 dark:bg-slate-800 text-[11px] font-bold text-amber-700 dark:text-amber-300 flex items-center justify-between">
                    <span>{!searchQuery.trim() ? 'Popular Equipment Suggestions' : `Catalog Matches (${catalogSearchHints.length})`}</span>
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Click to filter</span>
                  </div>
                  {catalogSearchHints.length === 0 ? (
                    <div className="p-3 text-center text-xs text-gray-500 dark:text-gray-400">
                      No catalog items matching "{searchQuery.trim()}".
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100 dark:divide-slate-800 mt-1">
                      {catalogSearchHints.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setSearchQuery(item.model || `${item.brand} ${item.model}`);
                            setSelectedCategory('all');
                            setSelectedBrand('');
                            setCatalogCurrentPage(1);
                            setCatalogHintsOpen(false);
                            setCatalogActiveHintIndex(-1);
                          }}
                          className={`w-full flex items-center justify-between gap-2 p-2 rounded-xl text-left transition-colors cursor-pointer ${
                            catalogActiveHintIndex === idx
                              ? 'bg-amber-50 dark:bg-amber-950/50 ring-1 ring-amber-400'
                              : 'hover:bg-gray-50 dark:hover:bg-slate-800/80'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate">
                              {item.brand} {item.model}
                            </div>
                            <div className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                              {item.type || item.capacity}
                            </div>
                          </div>
                          <span className="text-xs font-extrabold text-amber-700 dark:text-amber-300 font-mono shrink-0">
                            {item.pricePerWatt ? `Rs ${item.pricePerWatt}/W` : item.unitPriceMin ? `Rs ${formatPrice(item.unitPriceMin)}` : 'Benchmark'}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sort & Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 focus:border-primary-500 focus:outline-none"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="name">Alphabetical</option>
                </select>
              </div>

              {/* View Toggle */}
              <div className="hidden sm:flex items-center rounded-xl bg-gray-100 dark:bg-gray-800 p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                >
                  Cards
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'table'
                      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                >
                  Compare Table
                </button>
              </div>
            </div>
          </div>

          {/* Brand Pills Filter */}
          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 shrink-0 uppercase tracking-wider flex items-center gap-1">
              <Filter className="h-3 w-3" /> Brands:
            </span>
            <button
              onClick={() => {
                setSelectedBrand('');
                setCatalogCurrentPage(1);
              }}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                selectedBrand === ''
                  ? 'bg-primary-500 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              All Brands ({availableBrands.length})
            </button>
            {availableBrands.map((b) => (
              <button
                key={b}
                onClick={() => {
                  setSelectedBrand(b === selectedBrand ? '' : b);
                  setCatalogCurrentPage(1);
                }}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedBrand === b
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter & Reset */}
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-semibold text-gray-600 dark:text-gray-300">
            Showing <span className="font-bold text-gray-900 dark:text-white">{filteredItems.length}</span>{' '}
            verified market products
            {selectedBrand && (
              <span>
                {' '}
                for <span className="text-primary-600 dark:text-primary-400 font-bold">{selectedBrand}</span>
              </span>
            )}
          </div>
          {(selectedBrand || searchQuery || selectedCategory !== 'all') && (
            <button
              onClick={() => {
                setSelectedBrand('');
                setSearchQuery('');
                setSelectedCategory('all');
                setCatalogCurrentPage(1);
              }}
              className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset all filters
            </button>
          )}
        </div>

        {/* ================= PRODUCTS VIEW ================= */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-gray-900 p-12 text-center ring-1 ring-gray-200 dark:ring-gray-800">
            <Search className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">No matching items found</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
              We couldn't find solar equipment matching "{searchQuery || selectedBrand}". Try
              clearing your filters.
            </p>
            <button
              onClick={() => {
                setSelectedBrand('');
                setSearchQuery('');
                setSelectedCategory('all');
                setCatalogCurrentPage(1);
              }}
              className="btn-primary text-xs mt-4"
            >
              Show All Rates
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {paginatedCatalogItems.map((item) => (
                <PriceCard
                  key={item.id}
                  item={item}
                  onExploreMarket={() => {
                    if (onSelectCategory) {
                      onSelectCategory(item.category);
                    } else {
                      onNavigate('home');
                    }
                  }}
                />
              ))}
            </div>
            {/* Pagination Controls for Catalog Grid */}
            <div className="mt-6 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-xs">
              <PaginationControls
                currentPage={safeCatalogPage}
                totalPages={totalCatalogPages}
                totalItems={filteredItems.length}
                pageSize={catalogPageSize}
                onPageChange={setCatalogCurrentPage}
                onPageSizeChange={(nextSize) => {
                  setCatalogPageSize(nextSize);
                  setCatalogCurrentPage(1);
                }}
                pageSizeOptions={[9, 24, 50, 100, 'all']}
                targetScrollId="catalog-results"
                itemLabel="solar products"
              />
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl bg-white dark:bg-gray-900 shadow-sm ring-1 ring-gray-200 dark:ring-gray-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
                <thead className="bg-gray-50 dark:bg-gray-800/80 text-xs font-bold uppercase text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-5 py-4">Brand & Model</th>
                    <th className="px-4 py-4">Category / Type</th>
                    <th className="px-4 py-4">Capacity / Specs</th>
                    <th className="px-4 py-4">
                      {selectedCategory === 'panel' ? 'Price / Watt' : 'Est. Market Rate'}
                    </th>
                    <th className="px-4 py-4">Unit Price (PKR)</th>
                    <th className="px-4 py-4">Trend</th>
                    <th className="px-4 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {paginatedCatalogItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/60 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-gray-900 dark:text-white">{item.model}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{item.badge}</div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-block rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-1 text-xs font-semibold text-gray-700 dark:text-gray-200">
                          {item.brand}
                        </span>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.type}</div>
                      </td>
                      <td className="px-4 py-4 font-medium text-gray-800 dark:text-gray-200">
                        {item.capacity}
                        {item.efficiency && (
                          <div className="text-xs text-secondary-600 dark:text-secondary-400">
                            Eff: {item.efficiency}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        {item.pricePerWattRange && item.pricePerWatt ? (
                          <span className="font-extrabold text-amber-600 dark:text-amber-400">
                            {item.pricePerWattRange}
                          </span>
                        ) : !item.unitPriceMin ? (
                          <span className="font-bold text-gray-500 dark:text-gray-400">
                            {item.trendPercent === 'Rs. N/A' ? 'Rs. N/A' : 'Call for Rate'}
                          </span>
                        ) : (
                          <span className="font-bold text-primary-600 dark:text-primary-400">
                            {formatPrice(item.unitPriceMin)}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-extrabold text-gray-900 dark:text-white">
                          {!item.unitPriceMin
                            ? (item.trendPercent === 'Rs. N/A' ? 'Rs. N/A' : 'Call for Rate')
                            : item.unitPriceMin === item.unitPriceMax
                            ? formatPrice(item.unitPriceMin)
                            : `${formatPrice(item.unitPriceMin)} – ${formatPrice(item.unitPriceMax)}`}
                        </div>
                        <div className="text-[11px] text-gray-500 dark:text-gray-400">{item.warranty}</div>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                            item.trend === 'drop'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                              : item.trend === 'hot'
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
                              : 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                          }`}
                        >
                          {item.trend === 'drop' && <TrendingDown className="h-3 w-3" />}
                          {item.trend === 'hot' && <Flame className="h-3 w-3" />}
                          {item.trendPercent}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          onClick={() => {
                            if (onSelectCategory) {
                              onSelectCategory(item.category);
                            } else {
                              onNavigate('home');
                            }
                          }}
                          className="rounded-lg bg-primary-50 dark:bg-primary-950/60 px-3 py-1.5 text-xs font-semibold text-primary-600 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/60 transition-colors cursor-pointer"
                        >
                          View Listings
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination Controls for Catalog Table */}
            <PaginationControls
              currentPage={safeCatalogPage}
              totalPages={totalCatalogPages}
              totalItems={filteredItems.length}
              pageSize={catalogPageSize}
              onPageChange={setCatalogCurrentPage}
              onPageSizeChange={(nextSize) => {
                setCatalogPageSize(nextSize);
                setCatalogCurrentPage(1);
              }}
              pageSizeOptions={[9, 24, 50, 100, 'all']}
              targetScrollId="catalog-results"
              itemLabel="solar products"
            />
          </div>
        )}
          </>
        )}

        {/* ===== COMPACT CALCULATOR CTA (replaces full widget) ===== */}
        <section className="mt-10 rounded-2xl bg-gradient-to-r from-primary-900 via-gray-900 to-gray-900 p-4 sm:px-6 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/20 border border-primary-400/30">
                <Calculator className="h-5 w-5 text-primary-400" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-primary-400">Solar Load Calculator</div>
                <div className="text-sm font-bold text-white">Calculate your exact system size, panel count &amp; turnkey budget</div>
              </div>
            </div>
            <button
              onClick={() => onNavigate && onNavigate('calculator')}
              className="inline-flex items-center gap-2 rounded-xl bg-primary-500 hover:bg-primary-400 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-primary-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] shrink-0"
            >
              <Calculator className="h-4 w-4" />
              Open Load Calculator
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* ================= CITY MARKET RATES BENCHMARK ================= */}
        <section id="regional-markets" className="mt-12 scroll-mt-24">
          <div className="mb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-0.5">
                Regional Hubs
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white">
                Major Solar Markets in Pakistan
              </h2>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 sm:mt-0">
              Prices vary by ±1-2% depending on freight and wholesaler stock
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {MARKET_SUMMARY.cities.map((city) => (
              <div
                key={city.name}
                onClick={() => {
                  if (onSelectCategory) {
                    onSelectCategory({ city: city.name });
                  } else if (onNavigate) {
                    onNavigate('home');
                  }
                }}
                className="group rounded-2xl bg-white dark:bg-gray-900 p-4 shadow-xs ring-1 ring-gray-200/80 dark:ring-gray-800 hover:shadow-md hover:ring-primary-400 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-white text-sm sm:text-base group-hover:text-primary-600 transition-colors">
                      <MapPin className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                      {city.name}
                    </div>
                    <span className="rounded-full bg-primary-50 dark:bg-primary-950/60 px-2 py-0.5 text-[10px] font-bold text-primary-700 dark:text-primary-300 border border-primary-200/50 dark:border-primary-800/50">
                      {city.rateStatus}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Main Hub: {city.market}</p>
                  <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-2 text-xs">
                    <span className="text-gray-500 dark:text-gray-400">Panel Rate Avg:</span>
                    <span className="font-extrabold text-gray-900 dark:text-white">Rs 34.5 – 37.5 / W</span>
                  </div>
                </div>
                <div className="mt-2.5 pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs font-semibold text-primary-600 dark:text-primary-400 group-hover:text-primary-700">
                  <span>Browse {city.name} Ads</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= BUYING GUIDE & TIPS ================= */}
        <section id="buying-guide" className="mt-12 rounded-3xl bg-white dark:bg-gray-900 p-5 sm:p-8 shadow-xs ring-1 ring-gray-200/80 dark:ring-gray-800 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-0.5">
                Buyer's Advice
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white">
                Tips for Buying Solar Equipment in Pakistan
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsExpandedGuide(!isExpandedGuide)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors self-start sm:self-auto cursor-pointer"
            >
              {isExpandedGuide ? (
                <>Collapse Tips <ChevronUp className="h-3.5 w-3.5" /></>
              ) : (
                <>Expand 3 Tips <ChevronDown className="h-3.5 w-3.5" /></>
              )}
            </button>
          </div>

          {isExpandedGuide && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-gray-50 dark:bg-gray-800/60 p-4 border border-gray-100 dark:border-gray-800">
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white">Verify QR Codes & Barcodes</h3>
                <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Genuine Longi, Jinko, and Canadian Solar panels have embossed barcodes embedded inside
                  the glass layer. Scan using official brand apps.
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 dark:bg-gray-800/60 p-4 border border-gray-100 dark:border-gray-800">
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400">
                  <Award className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white">N-Type TOPCon vs Mono PERC</h3>
                <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  N-Type TOPCon panels deliver 3-5% more energy during Pakistan's peak 45°C summer heat
                  compared to older P-type Mono PERC plates.
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 dark:bg-gray-800/60 p-4 border border-gray-100 dark:border-gray-800">
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white">Lithium vs Tubular Battery</h3>
                <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  While LiFePO4 lithium batteries cost more upfront, their 10+ year lifespan (6,000
                  cycles) makes them 40% cheaper over time than tubular batteries.
                </p>
              </div>
            </div>
          )}

          {/* Answer The Public & Semrush SEO Knowledge Hub FAQ Section */}
          <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-800">
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300 mb-2">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                Frequently Asked Questions (Solar FAQs Pakistan)
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                Solar Plates &amp; Rates in Pakistan — Top Searched Questions
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                Verified answers to the most common questions searched on Google regarding solar plate rates, inverters, and battery costs in Pakistan.
              </p>
            </div>

            <div className="space-y-3">
              <details className="group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 transition-all open:ring-1 open:ring-amber-500/40">
                <summary className="flex cursor-pointer items-center justify-between text-xs sm:text-sm font-bold text-gray-900 dark:text-white select-none">
                  <span>What is today's per-watt solar plate price in Pakistan?</span>
                  <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  Today's verified wholesale benchmark rates for Tier-1 A-grade mono PERC and TopCon bi-facial solar plates (Canadian Solar, LONGi, Jinko, JA Solar, Astronergy) range between <strong>Rs 34.00 and Rs 44.00 per watt</strong> in Pakistan. A standard 585W panel costs around <strong>Rs 19,890 to Rs 24,500</strong>.
                </div>
              </details>

              <details className="group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 transition-all open:ring-1 open:ring-amber-500/40">
                <summary className="flex cursor-pointer items-center justify-between text-xs sm:text-sm font-bold text-gray-900 dark:text-white select-none">
                  <span>Which solar panel brand is best in Pakistan?</span>
                  <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  The top Tier-1 solar panel manufacturers in Pakistan are <strong>Canadian Solar</strong> (N-Type TopBiHiKu6), <strong>LONGi Solar</strong> (Hi-MO X6 / Hi-MO 7), <strong>Jinko Solar</strong> (Tiger Neo TopCon), and <strong>JA Solar</strong> (DeepBlue 4.0). All four offer 25-to-30-year linear performance warranties and 80%+ efficiency retention in Pakistan's high-temperature climate.
                </div>
              </details>

              <details className="group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 transition-all open:ring-1 open:ring-amber-500/40">
                <summary className="flex cursor-pointer items-center justify-between text-xs sm:text-sm font-bold text-gray-900 dark:text-white select-none">
                  <span>How many solar plates are needed for a 1.5 ton inverter AC?</span>
                  <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  A 1.5-ton DC inverter AC consumes approximately 1,200W to 1,800W during initial cooling and 700W to 1,000W once stabilized. To run one 1.5-ton AC alongside household fans and lights comfortably during the day, a <strong>3kW or 5kW solar system with 6 to 8 Tier-1 585W solar plates</strong> and a hybrid inverter is recommended. Use our free <button type="button" onClick={() => onNavigate && onNavigate('calculator')} className="text-primary-600 font-bold underline">Solar Load Calculator</button> to calculate exact wattage.
                </div>
              </details>

              <details className="group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 transition-all open:ring-1 open:ring-amber-500/40">
                <summary className="flex cursor-pointer items-center justify-between text-xs sm:text-sm font-bold text-gray-900 dark:text-white select-none">
                  <span>What is the turnkey price of a 5kW and 10kW solar system in Pakistan?</span>
                  <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  In 2026, a standard 5kW hybrid solar system costs approximately <strong>Rs 650,000 to Rs 850,000</strong> (including Tier-1 plates, 6kW hybrid inverter, mounting structure, and battery storage). A 10kW on-grid three-phase system with green net-metering costs approximately <strong>Rs 1,150,000 to Rs 1,450,000</strong>.
                </div>
              </details>

              <details className="group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 transition-all open:ring-1 open:ring-amber-500/40">
                <summary className="flex cursor-pointer items-center justify-between text-xs sm:text-sm font-bold text-gray-900 dark:text-white select-none">
                  <span>What is the difference between On-Grid and Hybrid solar inverters?</span>
                  <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  On-grid inverters (Huawei, Solis, Sungrow) feed excess daytime energy to WAPDA/K-Electric via green net-metering meters, but turn off during load shedding for line safety. Hybrid inverters (Inverex Nitrox, Knox, Growatt, GoodWe) connect simultaneously to the grid and batteries (lithium or tubular), ensuring zero interruption during load shedding.
                </div>
              </details>

              <details className="group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 transition-all open:ring-1 open:ring-amber-500/40">
                <summary className="flex cursor-pointer items-center justify-between text-xs sm:text-sm font-bold text-gray-900 dark:text-white select-none">
                  <span>Lithium battery vs Tubular battery: which is better for solar in Pakistan?</span>
                  <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  Lithium LiFePO4 batteries (48V 100Ah) provide 6,000+ cycle life (10 to 12 years), 90%+ usable depth of discharge, and zero maintenance. While tubular batteries cost less initially (Rs 32,000–Rs 55,000 per battery), they only last 2 to 3 years. Over a 10-year period, lithium batteries are 40% more cost-effective.
                </div>
              </details>

              <details className="group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 transition-all open:ring-1 open:ring-amber-500/40">
                <summary className="flex cursor-pointer items-center justify-between text-xs sm:text-sm font-bold text-gray-900 dark:text-white select-none">
                  <span>How to check original Tier-1 solar plates and barcodes in Pakistan?</span>
                  <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  Genuine Tier-1 solar panels feature an indelible QR barcode embedded directly under the front glass sheet, not a sticker on the exterior. You can scan the barcode and verify the serial number against official manufacturer databases using <button type="button" onClick={() => onNavigate && onNavigate('verification')} className="text-primary-600 font-bold underline">SellSolar Tier-1 Verification Portal</button>.
                </div>
              </details>

              <details className="group rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 transition-all open:ring-1 open:ring-amber-500/40">
                <summary className="flex cursor-pointer items-center justify-between text-xs sm:text-sm font-bold text-gray-900 dark:text-white select-none">
                  <span>Where can I buy and sell used solar plates in Pakistan?</span>
                  <span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-3">
                  SellSolar.pk is Pakistan's #1 marketplace dedicated to used and new solar equipment. Verified sellers post second-hand solar plates (Rs 22–28/watt), used hybrid inverters, and batteries across Lahore, Karachi, Islamabad, Rawalpindi, and Faisalabad with direct buyer contact and zero broker commission.
                </div>
              </details>
            </div>
          </div>

          {/* Quick Actions & Navigation Bar */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-gray-500">
              Need assistance with your solar setup?
            </span>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => onNavigate && onNavigate('calculator')}
                className="btn-outline text-xs px-3.5 py-1.5 font-bold flex items-center gap-1.5"
              >
                <Calculator className="h-3.5 w-3.5" />
                Load Calculator
              </button>
              <button
                onClick={() => onNavigate && onNavigate('install')}
                className="btn-outline text-xs px-3.5 py-1.5 font-bold flex items-center gap-1.5"
              >
                <Wrench className="h-3.5 w-3.5" />
                Request Installation
              </button>
              <button
                onClick={() => onNavigate && onNavigate('dealers')}
                className="btn-outline text-xs px-3.5 py-1.5 font-bold flex items-center gap-1.5"
              >
                <Users className="h-3.5 w-3.5" />
                Verified Dealers
              </button>
              <button
                onClick={() => onNavigate && onNavigate('safety')}
                className="btn-ghost text-xs px-3 py-1.5 font-bold flex items-center gap-1 text-primary-600 hover:text-primary-700"
              >
                Safety Tips <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Verified Rate Sheet Lightbox Modal (Structure & N-TECH Solar Accessories) */}
      {rateSheetZoomType && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            rateSheetZoomType === 'ntech'
              ? '28 Dec 2026 N-TECH Solar Accessories Rate Sheet'
              : '28 Dec 2026 Structure & Girder Rate Sheet'
          }
          onClick={() => setRateSheetZoomType(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div>
                <h3 className="text-sm font-extrabold text-white">
                  {rateSheetZoomType === 'ntech'
                    ? 'N-TECH Solar Accessories & Cables Verified Rate Sheet (28 Dec 2026)'
                    : 'Structure & Girder Verified Rate Sheet (28 Dec 2026)'}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {rateSheetZoomType === 'ntech'
                    ? 'Fast/Newage/MCI/NTECH Cables, Chint & Tomzen Switchgear, DBs & Earthing synced to Daily Rates'
                    : 'All 36 Structure items + 14G L2/L3 Frames synced into the Daily Rate Sheet & Solar Quotation Builder'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRateSheetZoomType(null)}
                aria-label="Close rate sheet preview"
                className="rounded-lg bg-slate-800 hover:bg-slate-700 p-1.5 text-slate-200 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-white p-2 sm:p-4">
              <img
                src={
                  rateSheetZoomType === 'ntech'
                    ? '/assets/aistudio/WhatsApp_Image_2026-12-31_at_11.46.14_AM_532765e1.jpeg'
                    : '/assets/aistudio/WhatsApp_Image_2026-12-31_at_11.46.13_AM_85fa3b82.jpeg'
                }
                alt={
                  rateSheetZoomType === 'ntech'
                    ? '31 Dec 2026 N-TECH Solar Accessories Verified Rate Sheet'
                    : '31 Dec 2026 Structure & Girder Verified Rate Sheet'
                }
                className="mx-auto h-auto w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Subcomponent: Individual Product Card
function PriceCard({ item, onExploreMarket }) {
  const isPanel = item.category === 'panel';
  const isBattery = item.category === 'battery';
  const isSystem = item.category === 'complete_system';
  const isStructure = item.category === 'structure_accessories';
  const isHot = item.trend === 'hot';
  const isDrop = item.trend === 'drop';

  return (
    <div className="card group relative flex flex-col justify-between overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800">
      <div>
        {/* Top Header & Badge */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="rounded-lg bg-gray-100 dark:bg-gray-800 px-2.5 py-1 text-xs font-bold text-gray-800 dark:text-gray-200">
            {item.brand}
          </span>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {item.badge && (
              <span className="rounded-full bg-primary-50 dark:bg-primary-950/50 px-2.5 py-0.5 text-[11px] font-bold text-primary-700 dark:text-primary-300 border border-primary-200/50 dark:border-primary-800/50">
                {item.badge}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                isDrop
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : isHot
                  ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                  : 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
              }`}
            >
              {isDrop && <TrendingDown className="h-3 w-3" />}
              {isHot && <Flame className="h-3 w-3" />}
              {item.trendPercent}
            </span>
          </div>
        </div>

        {/* Model Title */}
        <h3 className="text-base font-extrabold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug">
          {item.model}
        </h3>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{item.type}</p>

        {/* Price Section */}
        <div className="mt-4 rounded-xl bg-gray-50 dark:bg-gray-800/70 p-3 border border-gray-100 dark:border-gray-700/70">
          {isPanel && item.pricePerWattRange ? (
            <div>
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                Price Per Watt (Live)
              </div>
              <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400">
                {item.pricePerWattRange}
              </div>
              <div className="mt-1 flex items-center justify-between text-xs text-gray-600 dark:text-gray-300 border-t border-gray-200/60 dark:border-gray-700 pt-1.5">
                <span>Single Plate Rate:</span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {item.unitPriceMin === item.unitPriceMax
                    ? formatPrice(item.unitPriceMin)
                    : `${formatPrice(item.unitPriceMin)} – ${formatPrice(item.unitPriceMax)}`}
                </span>
              </div>
            </div>
          ) : isSystem ? (
            <div>
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                Complete Turnkey Package Cost
              </div>
              <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {!item.unitPriceMin
                  ? (item.trendPercent === 'Rs. N/A' ? 'Rs. N/A' : 'Call for Quote')
                  : item.unitPriceMin === item.unitPriceMax
                  ? formatPrice(item.unitPriceMin)
                  : `${formatPrice(item.unitPriceMin)} – ${formatPrice(item.unitPriceMax)}`}
              </div>
              <div className="mt-1 text-[11px] text-gray-600 dark:text-gray-300 font-semibold">
                Daily Generation: <span className="text-emerald-600 dark:text-emerald-400">{item.capacity}</span>
              </div>
            </div>
          ) : isStructure ? (
            <div>
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                Mounting & BOS Trade Rate
              </div>
              <div className="text-xl font-extrabold text-slate-800 dark:text-slate-200">
                {!item.unitPriceMin
                  ? (item.trendPercent === 'Rs. N/A' ? 'Rs. N/A' : 'Call for Rate')
                  : item.unitPriceMin === item.unitPriceMax
                  ? formatPrice(item.unitPriceMin)
                  : `${formatPrice(item.unitPriceMin)} – ${formatPrice(item.unitPriceMax)}`}
              </div>
              <div className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                Rating / Size: <span className="font-semibold text-gray-800 dark:text-gray-200">{item.capacity}</span>
              </div>
            </div>
          ) : (
            <div>
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                Estimated Trade Price
              </div>
              <div className="text-xl font-extrabold text-primary-600 dark:text-primary-400">
                {!item.unitPriceMin
                  ? (item.trendPercent === 'Rs. N/A' ? 'Rs. N/A' : 'Call for Rate')
                  : item.unitPriceMin === item.unitPriceMax
                  ? formatPrice(item.unitPriceMin)
                  : `${formatPrice(item.unitPriceMin)} – ${formatPrice(item.unitPriceMax)}`}
              </div>
              <div className="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                Capacity / Rating: <span className="font-semibold text-gray-800 dark:text-gray-200">{item.capacity}</span>
              </div>
            </div>
          )}
        </div>

        {/* Specs List */}
        <div className="mt-3.5 space-y-1.5 text-xs text-gray-600 dark:text-gray-300">
          {item.efficiency && (
            <div className="flex items-center justify-between">
              <span className="text-gray-400 dark:text-gray-500">
                {isBattery ? 'Life Cycle / DoD:' : isSystem ? 'Efficiency:' : isStructure ? 'Specification:' : 'Efficiency:'}
              </span>
              <span className="font-semibold text-gray-800 dark:text-gray-200">{item.efficiency}</span>
            </div>
          )}
          {item.warranty && (
            <div className="flex items-center justify-between">
              <span className="text-gray-400 dark:text-gray-500">Warranty:</span>
              <span className="font-semibold text-secondary-600 dark:text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" />
                {item.warranty}
              </span>
            </div>
          )}
        </div>

        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-5 border-t border-gray-100 dark:border-gray-800 pt-3 flex items-center justify-between gap-2">
        <button
          onClick={onExploreMarket}
          className="flex-1 rounded-xl bg-gray-900 dark:bg-primary-600 py-2 text-xs font-bold text-white hover:bg-primary-600 dark:hover:bg-primary-500 transition-colors text-center cursor-pointer"
        >
          Browse Deals in Market
        </button>
      </div>
    </div>
  );
}
