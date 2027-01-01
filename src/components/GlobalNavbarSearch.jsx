import { useState, useEffect, useRef, useMemo, useDeferredValue } from 'react';
import {
  Search,
  X,
  Sun,
  Zap,
  BatteryCharging,
  Boxes,
  MapPin,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  TrendingUp,
  ChevronRight,
  Wrench,
  Cable,
  ShieldCheck,
} from 'lucide-react';
import { CATEGORIES, formatPrice } from '../lib/constants';
import {
  getLocalOrSeedListings,
  isListingPublicVisible,
  matchesSearchQuery,
  scoreSearchMatch,
  buildSupabaseSearchClauses,
  tokenizeSearchQuery,
} from '../data/seedListings';
import { getEquipmentFallbackImage } from '../utils/solarImages';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { getDeletedAds } from '../context/AuthContext';
import {
  getActiveDailyRates,
  SOLAR_PRICES_DATA,
  getCategorySearchKeywords,
  prepareRateSearchQuery,
  compileRateSearchIndex,
  matchesCompiledRateSearch,
  scoreRateSearchMatch,
} from '../data/todayPricesData';
import { getPakistanDateDetails } from '../lib/dateUtils';
import { recordSearchQuery } from '../services/analyticsService';

const RATE_ONLY_CATEGORIES = new Set([
  'ess',
  'cables_wiring',
  'solar_accessories',
  'structure_accessories',
]);

const RATE_ENABLED_CATEGORIES = new Set([
  'panel',
  'inverter',
  'battery',
  'ess',
  'complete_system',
  'cables_wiring',
  'solar_accessories',
  'structure_accessories',
  'electric_equipment',
  'earthing',
]);

function buildDailyRateSearchPool(todayLabel) {
  const sheet = getActiveDailyRates(todayLabel || 'today');
  const pool = [];
  const seen = new Set();

  const pushItem = (item, category, categoryLabel, formattedRate, defaultUnit, defaultBadge) => {
    const key = `${category}-${item.brand}-${item.model}`.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    const brand = item.brand || 'Solar';
    const model = item.model || '';
    const fullName = `${item.brand || ''} ${model}`.trim();
    const unit = item.capacity || item.type || defaultUnit;
    const badge = item.badge || defaultBadge;
    const type = item.type || '';
    const searchKeywords = `${getCategorySearchKeywords(category)} ${item.capacity || ''} ${item.note || ''}`;
    pool.push({
      id: `rate-${pool.length}-${key.replace(/[^a-z0-9]+/g, '-')}`,
      brand,
      model,
      fullName,
      category,
      categoryLabel,
      type,
      rate: item.rate,
      formattedRate,
      unit,
      badge,
      change: item.change,
      warranty: item.warranty || '',
      note: item.note || '',
      source: 'sheet',
      searchKeywords,
      _exactIdx: compileRateSearchIndex([fullName, brand, model]),
      _searchIdx: compileRateSearchIndex([fullName, brand, model, category, categoryLabel, type, unit, badge, searchKeywords]),
    });
  };

  (sheet?.rates || []).forEach((i) =>
    pushItem(i, 'panel', 'Solar Panel', typeof i.rate === 'number' ? `Rs ${i.rate}/W` : 'Rs N/A', 'Per Watt Wholesale', 'Ready Stock')
  );
  (sheet?.inverterRates || []).forEach((i) =>
    pushItem(i, 'inverter', 'Inverter', typeof i.rate === 'number' ? `Rs ${i.rate.toLocaleString('en-PK')}` : (i.priceDisplay || 'Rs N/A'), i.capacity || i.type || 'Inverter', 'Ready Stock')
  );
  (sheet?.batteryRates || []).forEach((i) =>
    pushItem(i, 'battery', 'Battery', typeof i.rate === 'number' ? `Rs ${i.rate.toLocaleString('en-PK')}` : (i.priceDisplay || 'Rs N/A'), i.capacity || i.type || 'Battery', 'Ready Stock')
  );
  (sheet?.essRates || []).forEach((i) =>
    pushItem(i, 'ess', 'ESS / Energy Storage', typeof i.rate === 'number' ? `Rs ${i.rate.toLocaleString('en-PK')}` : (i.priceDisplay || 'Rs N/A'), i.capacity || i.type || 'Energy Storage', 'ESS')
  );
  (sheet?.cableRates || []).forEach((i) =>
    pushItem(i, 'cables_wiring', 'Solar Cable', typeof i.rate === 'number' ? `Rs ${i.rate}/M` : (i.priceDisplay || 'Rs N/A'), i.capacity || i.type || 'Solar Cable', 'Pure Copper')
  );
  (sheet?.accessoriesRates || []).forEach((i) =>
    pushItem(i, 'solar_accessories', 'Protection & BOS', typeof i.rate === 'number' ? `Rs ${i.rate.toLocaleString('en-PK')}` : (i.priceDisplay || 'Rs N/A'), i.capacity || i.type || 'Protection & BOS', 'DC Protection')
  );
  (sheet?.systemRates || []).forEach((i) =>
    pushItem(i, 'complete_system', 'Solar System', typeof i.rate === 'number' ? `Rs ${i.rate.toLocaleString('en-PK')}` : (i.priceDisplay || 'Rs N/A'), i.capacity || 'Turnkey System', 'Complete Setup')
  );
  (sheet?.structureRates || []).forEach((i) =>
    pushItem(i, 'structure_accessories', 'GI Structure', typeof i.rate === 'number' ? `Rs ${i.rate.toLocaleString('en-PK')}` : (i.priceDisplay || 'Rs N/A'), i.capacity || i.type || 'Mounting Frame', 'Galvanized')
  );

  (SOLAR_PRICES_DATA || []).forEach((catItem) => {
    const key = `${catItem.category}-${catItem.brand}-${catItem.model}`.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    const fRate = catItem.pricePerWatt
      ? `Rs ${catItem.pricePerWatt}/W`
      : catItem.unitPriceMin
      ? `Rs ${formatPrice(catItem.unitPriceMin)}`
      : 'Market Rate';
    const catLabel =
      catItem.category === 'panel' ? 'Solar Panel'
      : catItem.category === 'inverter' ? 'Inverter'
      : catItem.category === 'battery' ? 'Battery'
      : catItem.category === 'ess' ? 'ESS / Energy Storage'
      : catItem.category === 'complete_system' ? 'Solar System'
      : catItem.category === 'structure_accessories' ? 'GI Structure'
      : catItem.category === 'cables_wiring' ? 'Solar Cable'
      : catItem.category === 'solar_accessories' ? 'Protection & BOS'
      : 'Equipment';
    const fullName = `${catItem.brand} ${catItem.model}`;
    const unit = catItem.capacity || catItem.type || 'Verified Spec';
    const badge = catItem.badge || 'Benchmark';
    const type = catItem.type || '';
    const searchKeywords = `${getCategorySearchKeywords(catItem.category)} ${catItem.description || ''}`;
    pool.push({
      id: `rate-cat-${catItem.id}`,
      brand: catItem.brand,
      model: catItem.model,
      fullName,
      category: catItem.category,
      categoryLabel: catLabel,
      type,
      rate: catItem.pricePerWatt || catItem.unitPriceMin,
      formattedRate: fRate,
      unit,
      badge,
      warranty: catItem.warranty || '',
      note: catItem.description || '',
      source: 'catalog',
      searchKeywords,
      _exactIdx: compileRateSearchIndex([fullName, catItem.brand, catItem.model]),
      _searchIdx: compileRateSearchIndex([fullName, catItem.brand, catItem.model, catItem.category, catLabel, type, unit, badge, searchKeywords]),
    });
  });

  return pool;
}

const SEARCH_COLUMNS =
  'id, title, brand, category, condition, price, city, capacity_kw, warranty_years, image_url, featured, featured_until, views, created_at, status, is_deleted';
const CACHE_TTL_MS = 5 * 60 * 1000;
const REMOTE_DEBOUNCE_MS = 220;
const MAX_RESULTS = 8;

// Shared by every search box instance (navbar + admin): one request, reused for 5 minutes.
const rowsCache = { rows: null, at: 0, promise: null };

function loadSearchRows() {
  if (!isSupabaseConfigured()) return Promise.resolve(null);
  const fresh = rowsCache.rows && Date.now() - rowsCache.at < CACHE_TTL_MS;
  if (fresh) return Promise.resolve(rowsCache.rows);
  if (rowsCache.promise) return rowsCache.promise;
  rowsCache.promise = supabase
    .from('solar_listings')
    .select(SEARCH_COLUMNS)
    .eq('is_deleted', false)
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(150)
    .then(({ data, error }) => {
      if (!error && Array.isArray(data)) {
        rowsCache.rows = data.filter(isListingPublicVisible);
        rowsCache.at = Date.now();
      }
      return rowsCache.rows;
    })
    .catch(() => rowsCache.rows)
    .finally(() => {
      rowsCache.promise = null;
    });
  return rowsCache.promise;
}

function withoutDeleted(list) {
  let deleted = {};
  try {
    deleted = getDeletedAds() || {};
  } catch {}
  return (list || []).filter((item) => item && !deleted[String(item.id)] && isListingPublicVisible(item));
}

const POPULAR_SEARCHES = [
  { label: 'ESS / Energy Storage (Power Tank & Combos)', brand: 'Energy Storage', category: 'ess', isRateSearch: true },
  { label: 'Longi Hi-MO 6 585W / 645W', brand: 'Longi', category: 'panel' },
  { label: 'Inverex Nitrox 6kW / 10kW', brand: 'Inverex', category: 'inverter' },
  { label: 'Itel Hybrid IP54/IP66 & Lithium Batteries', brand: 'Itel', category: 'inverter', isRateSearch: true },
  { label: 'Narada / Dyness Lithium Batteries', brand: 'Dyness', category: 'battery', isRateSearch: true },
  { label: 'DC Cables (Fast, MCI, Jukai 4mm/6mm)', brand: '4mm', category: 'cables_wiring', isRateSearch: true },
  { label: 'Breakers, SPDs & DB Box (Chint / Tomzen / CNC)', brand: 'Chint', category: 'solar_accessories', isRateSearch: true },
  { label: 'Solar Structures (14G L2/L3, Girder, C-Channel)', brand: 'Girder', category: 'structure_accessories', isRateSearch: true },
  { label: '10kW On-Grid / Complete Systems', brand: '', category: 'complete_system' },
];

const CATEGORY_TABS = [
  { id: 'all', label: 'All Items', icon: Sparkles },
  { id: 'panel', label: 'Solar Panels', icon: Sun },
  { id: 'inverter', label: 'Inverters', icon: Zap },
  { id: 'battery', label: 'Batteries', icon: BatteryCharging },
  { id: 'ess', label: 'ESS / Energy Storage', icon: BatteryCharging },
  { id: 'cables_wiring', label: 'Cables & Wiring', icon: Cable },
  { id: 'solar_accessories', label: 'Protection & BOS', icon: ShieldCheck },
  { id: 'structure_accessories', label: 'Structures & Mounts', icon: Wrench },
  { id: 'complete_system', label: 'Systems', icon: Boxes },
  { id: 'services', label: 'Services', icon: Wrench },
  { id: 'electric_equipment', label: 'Electric Equipment', icon: Zap },
  { id: 'earthing', label: 'Earthing', icon: ShieldCheck },
  { id: 'others', label: 'Others', icon: Boxes },
];

export default function GlobalNavbarSearch({
  onSelectListing,
  onSearchSubmit,
  onNavigateToRates,
  className = '',
  mobileOpen = false,
  onCloseMobile,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [allListings, setAllListings] = useState(() =>
    withoutDeleted(rowsCache.rows || getLocalOrSeedListings({}))
  );
  const [remoteResults, setRemoteResults] = useState([]);
  const [isSearchingRemote, setIsSearchingRemote] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [ratesVersion, setRatesVersion] = useState(0);
  // Keep typing instant: heavy list work runs on a deferred copy of the text.
  const deferredQuery = useDeferredValue(query);
  const remoteSeq = useRef(0);

  useEffect(() => {
    const onRatesUpdate = () => setRatesVersion((v) => v + 1);
    window.addEventListener('sellsolar_daily_rates_updated', onRatesUpdate);
    return () => window.removeEventListener('sellsolar_daily_rates_updated', onRatesUpdate);
  }, []);

  const dailyRatePool = useMemo(() => {
    const todayLabel = getPakistanDateDetails()?.shortDate || 'today';
    return buildDailyRateSearchPool(todayLabel);
  }, [ratesVersion]);

  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const resultsContainerRef = useRef(null);

  // Focus mobile input & manage body scroll when mobile search opens
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => {
        mobileInputRef.current?.focus();
      }, 100);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  // Preload the search index only when it is needed (first open/focus) or when the browser is idle,
  // so it never competes with the first paint. Cached for 5 minutes and shared across instances.
  const wantsIndex = isOpen || mobileOpen;
  useEffect(() => {
    let cancelled = false;
    const run = () => {
      loadSearchRows().then((rows) => {
        if (!cancelled && rows && rows.length > 0) setAllListings(withoutDeleted(rows));
      });
    };
    if (wantsIndex) {
      run();
      return () => {
        cancelled = true;
      };
    }
    const idle =
      typeof window !== 'undefined' && 'requestIdleCallback' in window
        ? window.requestIdleCallback(run, { timeout: 6000 })
        : window.setTimeout(run, 4000);
    return () => {
      cancelled = true;
      if (typeof window !== 'undefined' && 'cancelIdleCallback' in window) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [wantsIndex]);

  // Search the whole database (not just the cached newest 150) once the user stops typing.
  useEffect(() => {
    const tokens = tokenizeSearchQuery(deferredQuery);
    if (!isSupabaseConfigured() || tokens.length === 0 || deferredQuery.trim().length < 2) {
      setRemoteResults([]);
      setIsSearchingRemote(false);
      return undefined;
    }
    const seq = ++remoteSeq.current;
    setIsSearchingRemote(true);
    const timer = setTimeout(async () => {
      try {
        let q = supabase
          .from('solar_listings')
          .select(SEARCH_COLUMNS)
          .eq('is_deleted', false)
          .order('featured', { ascending: false })
          .order('created_at', { ascending: false })
          .limit(24);
        if (activeCategory !== 'all') q = q.eq('category', activeCategory);
        buildSupabaseSearchClauses(deferredQuery).forEach((clause) => {
          q = q.or(clause);
        });
        const { data, error } = await q;
        if (seq !== remoteSeq.current) return; // a newer keystroke superseded this request
        setRemoteResults(!error && Array.isArray(data) ? withoutDeleted(data) : []);
      } catch {
        if (seq === remoteSeq.current) setRemoteResults([]);
      } finally {
        if (seq === remoteSeq.current) setIsSearchingRemote(false);
      }
    }, REMOTE_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [deferredQuery, activeCategory]);

  // Global keyboard shortcut ('/' or 'Ctrl+K' / 'Cmd+K' to focus search)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')
      ) {
        e.preventDefault();
        setIsOpen(true);
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Single-pass marketplace matching + tallying across all categories (avoids scanning twice per keystroke).
  const listingsSearchIndex = useMemo(() => {
    const hasQuery = tokenizeSearchQuery(deferredQuery).length > 0;
    const seen = new Set();
    const matchedAll = [];
    const counts = {
      all: 0,
      panel: 0,
      inverter: 0,
      battery: 0,
      ess: 0,
      cables_wiring: 0,
      solar_accessories: 0,
      structure_accessories: 0,
      complete_system: 0,
      services: 0,
      electric_equipment: 0,
      earthing: 0,
      others: 0,
    };

    const consider = (item) => {
      if (!item || seen.has(String(item.id))) return;
      if (hasQuery && !matchesSearchQuery(item, deferredQuery)) return;
      seen.add(String(item.id));
      matchedAll.push(item);
      counts.all += 1;
      if (counts[item.category] !== undefined) counts[item.category] += 1;
    };
    allListings.forEach(consider);
    remoteResults.forEach(consider);

    return { matchedAll, counts, hasQuery };
  }, [allListings, remoteResults, deferredQuery]);

  // Cached listings that match every typed word, best matches first; cloud results fill the gaps.
  const filteredResults = useMemo(() => {
    const cat = activeCategory === 'all' ? '' : activeCategory;
    const subset = cat
      ? listingsSearchIndex.matchedAll.filter((item) => item.category === cat)
      : listingsSearchIndex.matchedAll;

    if (listingsSearchIndex.hasQuery) {
      // Decorate-sort-undecorate: score each match once instead of inside the comparator.
      return subset
        .map((item) => ({ item, score: scoreSearchMatch(item, deferredQuery) }))
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.item);
    }
    return subset;
  }, [listingsSearchIndex, deferredQuery, activeCategory]);

  const displayedResults = useMemo(() => filteredResults.slice(0, MAX_RESULTS), [filteredResults]);

  // Single-pass pre-indexed rate benchmark search + per-category count tallying
  const ratesSearchAnalysis = useMemo(() => {
    const prepared = prepareRateSearchQuery(deferredQuery);
    const rateCounts = {
      panel: 0,
      inverter: 0,
      battery: 0,
      ess: 0,
      cables_wiring: 0,
      solar_accessories: 0,
      structure_accessories: 0,
      complete_system: 0,
      electric_equipment: 0,
      earthing: 0,
    };
    const allMatched = [];

    const isEarthingRateItem = (it) => {
      const txt = `${it.brand || ''} ${it.model || ''} ${it.type || ''}`.toLowerCase();
      return txt.includes('earthing') || txt.includes('copper rod') || txt.includes('lightning') || txt.includes('lightening');
    };

    for (let i = 0; i < dailyRatePool.length; i += 1) {
      const item = dailyRatePool[i];
      if (!prepared.empty && !matchesCompiledRateSearch(item._searchIdx, prepared)) {
        continue;
      }
      if (rateCounts[item.category] !== undefined) rateCounts[item.category] += 1;
      if (item.category === 'cables_wiring' || item.category === 'solar_accessories') {
        rateCounts.electric_equipment += 1;
      }
      if (isEarthingRateItem(item)) {
        rateCounts.earthing += 1;
      }
      allMatched.push(item);
    }

    return { prepared, rateCounts, allMatched };
  }, [dailyRatePool, deferredQuery]);

  // Matching Today's Live Rate Benchmarks ranked by relevance (Panels, Inverters, Batteries, ESS, Cables, BOS, Structures)
  const matchingRateItems = useMemo(() => {
    const { prepared, allMatched } = ratesSearchAnalysis;
    if (prepared.empty && !RATE_ENABLED_CATEGORIES.has(activeCategory)) return [];

    const catFiltered =
      activeCategory === 'all'
        ? allMatched
        : activeCategory === 'electric_equipment'
        ? allMatched.filter((item) => item.category === 'cables_wiring' || item.category === 'solar_accessories')
        : activeCategory === 'earthing'
        ? allMatched.filter((item) => {
            const txt = `${item.brand || ''} ${item.model || ''} ${item.type || ''}`.toLowerCase();
            return txt.includes('earthing') || txt.includes('copper rod') || txt.includes('lightning') || txt.includes('lightening');
          })
        : allMatched.filter((item) => item.category === activeCategory);

    if (prepared.empty) return catFiltered;

    return catFiltered
      .map((item) => ({
        item,
        score: scoreRateSearchMatch(item._exactIdx, item._searchIdx, prepared, item.source === 'sheet'),
      }))
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);
  }, [ratesSearchAnalysis, activeCategory]);

  const displayedRateItems = useMemo(
    () => matchingRateItems.slice(0, displayedResults.length > 0 ? 4 : 8),
    [matchingRateItems, displayedResults.length]
  );

  const handleSelectRateItem = (rateItem) => {
    const loggedTerm = rateItem?.model || rateItem?.fullName || query.trim();
    if (loggedTerm && loggedTerm.length >= 2) {
      recordSearchQuery(loggedTerm, {
        source: 'Navbar Rate Hint',
        category: rateItem?.category || 'rates',
        matchedItem: rateItem?.fullName || rateItem?.model || '',
        path: '/prices',
      });
    }
    setIsOpen(false);
    if (onCloseMobile) onCloseMobile();
    if (onNavigateToRates) {
      onNavigateToRates({
        category: rateItem?.category || 'all',
        search: rateItem?.model || rateItem?.fullName || query.trim(),
        directRate: rateItem || null,
      });
    }
  };

  const handleOpenRatesSearch = (searchStr = query, categoryId = activeCategory) => {
    const trimmedStr = (searchStr || '').trim();
    if (trimmedStr.length >= 2) {
      recordSearchQuery(trimmedStr, {
        source: 'Navbar Rate Search',
        category: categoryId || 'rates',
        path: '/prices',
      });
    }
    setIsOpen(false);
    if (onCloseMobile) onCloseMobile();
    if (onNavigateToRates) {
      const mappedCat =
        categoryId === 'electric_equipment'
          ? 'solar_accessories'
          : categoryId === 'earthing'
          ? 'solar_accessories'
          : categoryId === 'services' || categoryId === 'others' || !categoryId
          ? 'all'
          : categoryId;
      onNavigateToRates({
        category: mappedCat,
        search: (searchStr || (categoryId === 'earthing' ? 'Earthing' : '')).trim(),
        directRate: null,
      });
    }
  };

  const handleSelect = (listingId) => {
    const trimmedQ = (query || '').trim();
    if (trimmedQ.length >= 2) {
      const matched = displayedResults.find((it) => it.id === listingId);
      recordSearchQuery(trimmedQ, {
        source: 'Navbar Listing Select',
        category: activeCategory || 'all',
        matchedItem: matched?.title || String(listingId),
        path: `/listing/${listingId}`,
      });
    }
    setIsOpen(false);
    if (onCloseMobile) onCloseMobile();
    if (onSelectListing) {
      onSelectListing(listingId);
    }
  };

  const handleSubmitSearch = (searchQuery = query, categoryId = activeCategory, brandName = '') => {
    // If user is browsing a rate-only category or query matches Today's Rates with no classified ads, open Today's Rates
    const trimmed = (searchQuery || '').trim();
    if (
      onNavigateToRates &&
      (RATE_ONLY_CATEGORIES.has(categoryId) ||
        (trimmed && filteredResults.length === 0 && matchingRateItems.length > 0))
    ) {
      handleOpenRatesSearch(trimmed, categoryId);
      return;
    }
    if (trimmed.length >= 2) {
      recordSearchQuery(trimmed, {
        source: 'Global Navbar Search',
        category: categoryId || 'all',
        path: '/',
      });
    }
    setIsOpen(false);
    if (onCloseMobile) onCloseMobile();
    if (onSearchSubmit) {
      onSearchSubmit({
        query: searchQuery,
        category: categoryId === 'all' ? '' : categoryId,
        brand: brandName || ''
      });
    }
  };

  const totalNavigableCount = displayedRateItems.length + displayedResults.length;

  const handleKeyDownInInput = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < totalNavigableCount - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < displayedRateItems.length) {
        handleSelectRateItem(displayedRateItems[selectedIndex]);
      } else if (selectedIndex >= displayedRateItems.length && displayedResults[selectedIndex - displayedRateItems.length]) {
        handleSelect(displayedResults[selectedIndex - displayedRateItems.length].id);
      } else {
        handleSubmitSearch();
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  // Quick category badges with count (reuses single-pass counts from listingsSearchIndex + ratesSearchAnalysis)
  const categoryCounts = useMemo(() => {
    const counts = { ...listingsSearchIndex.counts };
    const { rateCounts } = ratesSearchAnalysis;

    Object.keys(rateCounts).forEach((cat) => {
      if (RATE_ONLY_CATEGORIES.has(cat)) {
        counts[cat] = rateCounts[cat];
      } else if (counts[cat] === 0 && rateCounts[cat] > 0) {
        counts[cat] = rateCounts[cat];
      }
    });

    return counts;
  }, [listingsSearchIndex, ratesSearchAnalysis]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Clickable Search Input for Desktop (hidden on mobile, opens modal on mobile) */}
      <div
        id="navbar-search-bar-container"
        role="search"
        onClick={() => {
          inputRef.current?.focus();
          setIsOpen(true);
        }}
        className={`hidden md:flex items-center w-full transition-all duration-200 rounded-xl border cursor-text bg-gray-50/90 dark:bg-gray-800/90 ${
          isOpen
            ? 'border-primary-500 ring-2 ring-primary-500/20 shadow-md bg-white dark:bg-gray-800'
            : 'border-gray-200/90 dark:border-gray-700 hover:border-primary-400 dark:hover:border-primary-500/60 shadow-2xs'
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (query.trim()) {
              handleSubmitSearch();
            } else {
              inputRef.current?.focus();
              setIsOpen(true);
            }
          }}
          className="pl-2.5 sm:pl-3 pr-1.5 py-2 flex items-center text-gray-400 dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer shrink-0"
          title="Search"
          aria-label="Submit search"
        >
          <Search className="h-4 w-4 shrink-0 text-primary-500" />
        </button>

        <input
          id="navbar-search-input"
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(-1);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDownInInput}
          placeholder="Search solar panels, inverters..."
          className="w-full min-w-0 bg-transparent py-2 text-xs sm:text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none cursor-text truncate"
        />

        {query ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuery('');
              inputRef.current?.focus();
            }}
            className="p-1.5 mr-1.5 sm:mr-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-md transition-colors cursor-pointer shrink-0"
            title="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <div className="mr-2 sm:mr-2.5 flex items-center pointer-events-none shrink-0">
            <kbd className="hidden md:inline-flex items-center rounded border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/80 px-1.5 py-0.5 text-[10px] font-semibold text-gray-400 dark:text-gray-500 shadow-2xs">
              ⌘K
            </kbd>
          </div>
        )}
      </div>

      {/* Responsive Dropdown Panel (Mobile, Tablet, Desktop) */}
      {isOpen && (
        <div
          ref={resultsContainerRef}
          className="fixed inset-x-2 top-16 sm:absolute sm:inset-x-auto sm:top-full sm:left-0 sm:mt-2 w-auto sm:w-[460px] md:w-[500px] lg:w-[540px] max-w-[calc(100vw-1rem)] sm:max-w-[92vw] rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150"
        >
          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto p-2 sm:p-2.5 bg-gray-50 dark:bg-gray-900/90 border-b border-gray-100 dark:border-gray-800 no-scrollbar">
            {CATEGORY_TABS.map((tab) => {
              const TabIcon = tab.icon;
              const count = categoryCounts[tab.id] ?? 0;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab.id);
                    setSelectedIndex(-1);
                    inputRef.current?.focus();
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-primary-500 text-white shadow-xs'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200/80 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-750'
                  }`}
                >
                  <TabIcon className="h-3 w-3 shrink-0" />
                  <span>{tab.label}</span>
                  {count > 0 && (
                    <span
                      className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Results List or Popular/Trending */}
          <div className="max-h-[50vh] sm:max-h-[380px] overflow-y-auto p-2 divide-y divide-gray-100 dark:divide-gray-800/60">
            {displayedRateItems.length > 0 || displayedResults.length > 0 ? (
              <div className="space-y-2.5">
                {displayedRateItems.length > 0 && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between px-2 py-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        Today's Wholesale Rates ({matchingRateItems.length})
                      </span>
                      {onNavigateToRates && (
                        <button
                          type="button"
                          onClick={() => handleOpenRatesSearch()}
                          className="text-[10px] font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                        >
                          Open Rate Sheet &rarr;
                        </button>
                      )}
                    </div>
                    {displayedRateItems.map((rateItem, rIdx) => {
                      const isSelected = selectedIndex === rIdx;
                      return (
                        <div
                          key={rateItem.id}
                          onClick={() => handleSelectRateItem(rateItem)}
                          onMouseEnter={() => setSelectedIndex(rIdx)}
                          className={`group flex items-center justify-between gap-2.5 p-2 rounded-xl cursor-pointer transition-all border ${
                            isSelected
                              ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700'
                              : 'bg-amber-50/40 dark:bg-amber-950/15 border-amber-200/50 dark:border-amber-800/30 hover:bg-amber-50 dark:hover:bg-amber-950/35'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span className="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">
                                {rateItem.categoryLabel}
                              </span>
                              <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 truncate">
                                {rateItem.brand}
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate group-hover:text-amber-600 dark:group-hover:text-amber-300">
                              {rateItem.fullName}
                            </h4>
                            <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">
                              {rateItem.unit}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            <div className="text-xs font-extrabold text-amber-700 dark:text-amber-300 font-mono">
                              {rateItem.formattedRate}
                            </div>
                            <div className="text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                              Live Rate &rarr;
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {displayedResults.length > 0 && (
                  <div className="space-y-1">
                    {displayedRateItems.length > 0 && (
                      <div className="px-2 pt-1 text-[10px] font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Marketplace Ads ({filteredResults.length})
                      </div>
                    )}
                    {displayedResults.map((item, idx) => {
                      const isSelected = selectedIndex === displayedRateItems.length + idx;
                      const itemImg = item.image_url || getEquipmentFallbackImage(item.category, item.title);
                      return (
                        <div
                          key={item.id}
                          onClick={() => handleSelect(item.id)}
                          onMouseEnter={() => setSelectedIndex(displayedRateItems.length + idx)}
                          className={`group flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-primary-50 dark:bg-primary-950/40 ring-1 ring-primary-300 dark:ring-primary-800'
                              : 'hover:bg-gray-50 dark:hover:bg-gray-800/60'
                          }`}
                        >
                      <div className="relative h-12 w-12 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700">
                        <img
                          src={itemImg}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = getEquipmentFallbackImage(item.category, item.title);
                          }}
                        />
                        <span className={`absolute bottom-0 inset-x-0 text-[8px] text-center font-bold text-white py-0.2 ${
                          item.condition === 'used' ? 'bg-amber-600' : 'bg-emerald-600'
                        }`}>
                          {item.condition === 'used' ? 'USED' : 'NEW'}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/60 px-1.5 py-0.5 rounded">
                            {item.brand || 'Solar'}
                          </span>
                          <span className="text-[11px] font-medium text-gray-400 dark:text-gray-500">
                            {CATEGORIES[item.category] || item.category}
                          </span>
                          {item.capacity_kw && (
                            <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300">
                              • {item.capacity_kw >= 1 ? `${item.capacity_kw} kW` : `${Math.round(item.capacity_kw * 1000)}W`}
                            </span>
                          )}
                        </div>

                        <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {item.title}
                        </h4>

                        <div className="flex items-center justify-between mt-1 text-xs">
                          <div className="flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400">
                            <MapPin className="h-3 w-3 text-primary-500 shrink-0" />
                            <span>{item.city}</span>
                          </div>
                          <span className="font-extrabold text-primary-900 dark:text-primary-300">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                      </div>

                      <div className="pl-1">
                        <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-primary-500 transition-colors" />
                      </div>
                    </div>
                  );
                })}
                  </div>
                )}
              </div>
            ) : query.trim() && isSearchingRemote ? (
              <div className="py-8 text-center text-xs font-semibold text-gray-400">Searching all listings…</div>
            ) : query.trim() ? (
              <div className="py-8 text-center">
                <Search className="h-8 w-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  No exact match for "{query}"
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 max-w-xs mx-auto">
                  Try searching by brand (Longi, Inverex, Crown) or capacity (585W, 6kW).
                </p>
                <button
                  type="button"
                  onClick={() => handleSubmitSearch()}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800 px-3 py-1.5 text-xs font-bold hover:bg-primary-100 transition-colors cursor-pointer"
                >
                  <Search className="h-3 w-3" />
                  Search all listings with "{query}"
                </button>
              </div>
            ) : (
              <div className="py-2 space-y-4">
                {/* Popular Brand Tags */}
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-2 mb-2">
                    <TrendingUp className="h-3.5 w-3.5 text-primary-500" />
                    <span>Popular Solar Searches</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-1">
                    {POPULAR_SEARCHES.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          setQuery(item.brand || item.label);
                          if (item.isRateSearch && onNavigateToRates) {
                            handleOpenRatesSearch(
                              item.category === 'ess' ? 'ess' : (item.brand || item.label),
                              item.category
                            );
                          } else {
                            handleSubmitSearch(item.brand || item.label, item.category);
                          }
                        }}
                        className="flex items-center justify-between p-2 rounded-lg text-left hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors group cursor-pointer"
                      >
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-200 group-hover:text-primary-600 dark:group-hover:text-primary-400">
                          {item.label}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                          {item.category === 'ess'
                            ? 'ESS / Energy Storage'
                            : item.category === 'cables_wiring'
                            ? 'Cables & Wiring'
                            : item.category === 'solar_accessories'
                            ? 'Protection & BOS'
                            : item.category === 'structure_accessories'
                            ? 'Structures & Mounts'
                            : (CATEGORIES[item.category] || 'Solar')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Popular Brands quick links */}
                <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-2 mb-2">
                    Browse Top Brands
                  </div>
                  <div className="flex flex-wrap gap-1.5 px-2">
                    {['Longi', 'Inverex', 'Canadian Solar', 'Itel', 'Dyness', 'GoodWe', 'Solis', 'Crown', 'Narada'].map(
                      (brand) => (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => {
                            setQuery(brand);
                            handleSubmitSearch(brand);
                          }}
                          className="rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-primary-50 dark:hover:bg-primary-950/60 hover:text-primary-600 dark:hover:text-primary-400 px-2.5 py-1 text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors cursor-pointer"
                        >
                          {brand}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Footer Actions */}
          <div className="flex items-center justify-between p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 text-xs">
            <span className="text-gray-400 dark:text-gray-500 font-medium text-[11px] sm:text-xs">
              {isSearchingRemote && filteredResults.length === 0 && matchingRateItems.length === 0
                ? 'Searching…'
                : `${matchingRateItems.length > 0 ? `${matchingRateItems.length} live rates • ` : ''}${filteredResults.length}${isSearchingRemote ? '+' : ''} ads`}
            </span>
            <div className="flex items-center gap-3">
              {onNavigateToRates && (query.trim() || RATE_ENABLED_CATEGORIES.has(activeCategory)) && (
                <button
                  type="button"
                  onClick={() => handleOpenRatesSearch()}
                  className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400 hover:underline transition-colors cursor-pointer"
                >
                  <span>Today's Rates</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => handleSubmitSearch()}
                className="flex items-center gap-1 font-bold text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors cursor-pointer"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated Mobile Fullscreen Search Overlay */}
      {mobileOpen && (
        <div
          id="mobile-search-fullscreen-overlay"
          className="fixed inset-0 z-[100] bg-white dark:bg-gray-950 flex flex-col md:hidden animate-in fade-in duration-150"
        >
          {/* Mobile Top Bar */}
          <div className="flex items-center gap-2 p-3 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
            <button
              type="button"
              id="mobile-search-back-btn"
              onClick={onCloseMobile}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 active:scale-95 transition-all cursor-pointer shrink-0"
              aria-label="Close search"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div className="flex-1 flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2">
              <Search className="h-4 w-4 text-primary-500 mr-2 shrink-0" />
              <input
                ref={mobileInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(-1);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSubmitSearch();
                  } else if (e.key === 'Escape') {
                    if (onCloseMobile) onCloseMobile();
                  }
                }}
                placeholder="Search solar panels, inverters..."
                className="w-full bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    mobileInputRef.current?.focus();
                  }}
                  className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Chips on Mobile */}
          <div className="flex items-center gap-1.5 overflow-x-auto p-2.5 bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 no-scrollbar">
            {CATEGORY_TABS.map((tab) => {
              const TabIcon = tab.icon;
              const count = categoryCounts[tab.id] ?? 0;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={`mobile-tab-${tab.id}`}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-primary-500 text-white shadow-xs'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200/80 dark:border-gray-700'
                  }`}
                >
                  <TabIcon className="h-3 w-3 shrink-0" />
                  <span>{tab.label}</span>
                  {count > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Results / Suggestions Container */}
          <div className="flex-1 overflow-y-auto p-3 divide-y divide-gray-100 dark:divide-gray-800/60">
            {displayedRateItems.length > 0 || displayedResults.length > 0 ? (
              <div className="space-y-3">
                {displayedRateItems.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <TrendingUp className="h-3.5 w-3.5" />
                        Today's Wholesale Rates ({matchingRateItems.length})
                      </span>
                      {onNavigateToRates && (
                        <button
                          type="button"
                          onClick={() => handleOpenRatesSearch()}
                          className="text-[11px] font-bold text-amber-600 dark:text-amber-400"
                        >
                          Open Sheet &rarr;
                        </button>
                      )}
                    </div>
                    {displayedRateItems.map((rateItem) => (
                      <div
                        key={`mob-${rateItem.id}`}
                        onClick={() => handleSelectRateItem(rateItem)}
                        className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 active:scale-[0.99] transition-all cursor-pointer"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-bold text-amber-700 dark:text-amber-300 uppercase">
                            {rateItem.categoryLabel} &bull; {rateItem.brand}
                          </div>
                          <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate">
                            {rateItem.fullName}
                          </h4>
                          <div className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                            {rateItem.unit}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-black text-amber-700 dark:text-amber-300 font-mono block">
                            {rateItem.formattedRate}
                          </span>
                          <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            Live Rate &rarr;
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {displayedResults.length > 0 && (
                  <div className="space-y-1.5">
                    {displayedRateItems.length > 0 && (
                      <div className="px-1 pt-1 text-[11px] font-extrabold uppercase tracking-wider text-gray-500">
                        Marketplace Ads ({filteredResults.length})
                      </div>
                    )}
                    {displayedResults.map((item) => {
                      const itemImg = item.image_url || getEquipmentFallbackImage(item.category, item.title);
                      return (
                        <div
                          key={`mob-item-${item.id}`}
                          onClick={() => handleSelect(item.id)}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/60 cursor-pointer active:scale-[0.99] transition-all"
                        >
                          <div className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700">
                            <img
                              src={itemImg}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = getEquipmentFallbackImage(item.category, item.title);
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate">
                                {item.title}
                              </h4>
                              <span className="text-xs font-black text-primary-600 dark:text-primary-400 shrink-0">
                                {formatPrice(item.price)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400">
                              {item.brand && <span className="font-semibold">{item.brand}</span>}
                              {item.city && (
                                <span className="flex items-center gap-0.5">
                                  <MapPin className="h-3 w-3" />
                                  {item.city}
                                </span>
                              )}
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400 shrink-0" />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : query.trim() && isSearchingRemote ? (
              <div className="py-12 text-center text-xs font-semibold text-gray-400">Searching all listings…</div>
            ) : query.trim() ? (
              <div className="py-12 text-center">
                <Search className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  No listings found for "{query}"
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Try searching by brand like Longi, Inverex, Crown or Narada
                </p>
              </div>
            ) : (
              <div className="space-y-4 py-2">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    <TrendingUp className="h-3.5 w-3.5 text-amber-500" />
                    <span>Popular Searches</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_SEARCHES.map((item) => (
                      <button
                        key={`mob-pop-${item.label}`}
                        type="button"
                        onClick={() => {
                          setQuery(item.brand || item.label);
                          if (item.isRateSearch && onNavigateToRates) {
                            handleOpenRatesSearch(
                              item.category === 'ess' ? 'ess' : (item.brand || item.label),
                              item.category
                            );
                          } else {
                            handleSubmitSearch(item.brand || item.label, item.category, item.brand);
                          }
                        }}
                        className="rounded-lg bg-gray-100 dark:bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Top Solar Brands
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Longi', 'Inverex', 'Canadian Solar', 'Itel', 'Dyness', 'GoodWe', 'Solis', 'Crown', 'Narada'].map(
                      (brand) => (
                        <button
                          key={`mob-brand-${brand}`}
                          type="button"
                          onClick={() => {
                            setQuery(brand);
                            handleSubmitSearch(brand);
                          }}
                          className="rounded-lg bg-gray-100 dark:bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300"
                        >
                          {brand}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Footer */}
          <div className="p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <span className="text-xs text-gray-500 font-medium">
              {matchingRateItems.length > 0 ? `${matchingRateItems.length} rates • ` : ''}{filteredResults.length} ads
            </span>
            <button
              type="button"
              onClick={() => handleSubmitSearch()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold transition-colors"
            >
              <span>View Results</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
