import { SOLAR_PANEL_IMAGE, INVERTER_IMAGE, BATTERY_IMAGE, COMPLETE_SYSTEM_IMAGE } from '../utils/solarImages';
import { isSupabaseConfigured } from '../lib/supabase';
import { CATEGORIES as CATEGORY_LABELS } from '../lib/constants';

/** Demo/sample listings only when there is no live cloud database (local dev). */
export function useDemoSeedListings() {
  return typeof window !== 'undefined' ? !isSupabaseConfigured() : false;
}

export const SEED_LISTINGS = [
  {
    id: 'seed-panel-1',
    user_id: 'dealer-seed-1',
    title: 'Longi Hi-MO X6 Explorer 585W Mono Bifacial Solar Panel (A-Grade with Barcode)',
    category: 'panel',
    brand: 'Longi',
    condition: 'new',
    price: 21645,
    city: 'Lahore',
    capacity_kw: 0.585,
    warranty_years: 12,
    image_url: SOLAR_PANEL_IMAGE,
    description: 'Original Longi Hi-MO X6 585W N-Type TopCon Double Glass Bifacial solar panels. 100% original box packed with company verifiable QR code and original flash test report. 12-year product warranty and 25-year performance warranty. Available in bulk quantity at wholesale rates in Hall Road, Lahore.',
    featured: true,
    seller_name: 'Al-Madina Solar Solutions',
    seller_phone: '03008456789',
    views: 482,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    id: 'seed-inverter-1',
    user_id: 'dealer-seed-2',
    title: 'Inverex Nitrox 6kW Hybrid IP65 Dual MPPT On-Grid/Off-Grid Inverter',
    category: 'inverter',
    brand: 'Inverex',
    condition: 'new',
    price: 285000,
    city: 'Karachi',
    capacity_kw: 6.0,
    warranty_years: 5,
    image_url: INVERTER_IMAGE,
    description: 'Brand new Inverex Nitrox 6kW Hybrid IP65 Solar Inverter with built-in Wi-Fi and official company card warranty. Dual MPPT tracker, supports net metering with DISCOs, compatible with Lead-acid and Lithium batteries. Free home delivery in Karachi.',
    featured: true,
    seller_name: 'Karachi Solar Hub',
    seller_phone: '03219234567',
    views: 615,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
  },
  {
    id: 'seed-system-1',
    user_id: 'dealer-seed-3',
    title: '10kW Complete Turnkey On-Grid Solar System with Net Metering Green Meter',
    category: 'complete_system',
    brand: 'Canadian Solar',
    condition: 'new',
    price: 980000,
    city: 'Islamabad',
    capacity_kw: 10.0,
    warranty_years: 10,
    image_url: COMPLETE_SYSTEM_IMAGE,
    description: 'Complete 10kW On-Grid solar solution including 18x Canadian Solar 585W TopCon Panels, Huawei/Growatt 10kW On-Grid 3-Phase Inverter, customized heavy gauge elevated aluminum/galvanized frame structure, DC/AC breakers, lightning surge protection, and full Disco Net-Metering file processing.',
    featured: true,
    seller_name: 'Pak Green Power Islamabad',
    seller_phone: '03335123456',
    views: 890,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: 'seed-service-1',
    user_id: 'dealer-seed-services',
    title: 'Professional Solar System Installation & Inverter Repairing Services (PEC & Net-Metering Approved)',
    category: 'services',
    brand: 'Solar Services',
    condition: 'new',
    price: 35000,
    city: 'Lahore',
    capacity_kw: 10.0,
    warranty_years: 2,
    image_url: null,
    description: 'Certified PEC electrical engineers team for solar structure fabrication, civil works, DC/AC earthing, inverter diagnostics/repair, and complete net-metering file approval with LESCO, FESCO, GEPCO, IESCO. Available across Punjab.',
    featured: true,
    seller_name: 'Punjab Solar Technical Services',
    seller_phone: '03001234567',
    views: 412,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
  },
  {
    id: 'seed-panel-2',
    user_id: 'dealer-seed-4',
    title: 'Canadian Solar TOPBiHiKu6 610W N-Type Bifacial Tier-1 Panels',
    category: 'panel',
    brand: 'Canadian Solar',
    condition: 'new',
    price: 23180,
    city: 'Faisalabad',
    capacity_kw: 0.61,
    warranty_years: 12,
    image_url: SOLAR_PANEL_IMAGE,
    description: 'Tier-1 Canadian Solar 610W TOPBiHiKu6 High Efficiency Bifacial dual-glass panels. Grade-A with genuine manufacturer serial number. Best for high-temperature climates with superior low-light yield.',
    featured: false,
    seller_name: 'Faisalabad Solar Center',
    seller_phone: '03457890123',
    views: 310,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
  },
  {
    id: 'seed-inverter-2',
    user_id: 'dealer-seed-5',
    title: 'Growatt MIN 5000TL-X 5kW Grid-Tie Inverter with Shinewifi Dongle',
    category: 'inverter',
    brand: 'Homage',
    condition: 'new',
    price: 165000,
    city: 'Rawalpindi',
    capacity_kw: 5.0,
    warranty_years: 5,
    image_url: INVERTER_IMAGE,
    description: 'Official Growatt 5kW single phase On-Grid Inverter. 98.4% peak efficiency, ultra-compact design, Touch key and OLED display. Free mobile app monitoring included.',
    featured: false,
    seller_name: 'Capital Solar Engineering',
    seller_phone: '03015678901',
    views: 245,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  },
  {
    id: 'seed-battery-1',
    user_id: 'dealer-seed-6',
    title: 'Narada 48V 100Ah 4.8kWh LiFePO4 Lithium Battery Wall-Mount',
    category: 'battery',
    brand: 'Tesla',
    condition: 'new',
    price: 345000,
    city: 'Lahore',
    capacity_kw: 4.8,
    warranty_years: 5,
    image_url: BATTERY_IMAGE,
    description: 'Original Narada 48V 100Ah Lithium Iron Phosphate (LiFePO4) battery module. 6000+ deep cycles at 80% DOD, built-in smart BMS, compatible with Inverex Nitrox, Fronus, Deye, and Knox inverters.',
    featured: true,
    seller_name: 'Battery Hub Lahore',
    seller_phone: '03004321987',
    views: 520,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
  },
  {
    id: 'seed-panel-3',
    user_id: 'dealer-seed-7',
    title: 'Jinko Tiger Neo 585W N-Type Monofacial Panels (Pallet Pack)',
    category: 'panel',
    brand: 'Jinko',
    condition: 'new',
    price: 21060,
    city: 'Multan',
    capacity_kw: 0.585,
    warranty_years: 12,
    image_url: SOLAR_PANEL_IMAGE,
    description: 'Jinko 585W N-Type panels. Outstanding PID resistance and lower temperature coefficient. Special discounted rate available on whole pallet purchase (36 panels).',
    featured: false,
    seller_name: 'South Punjab Solar Tech',
    seller_phone: '03126789012',
    views: 188,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
  },
  {
    id: 'seed-battery-2',
    user_id: 'dealer-seed-8',
    title: 'Phoenix TX-1800 215Ah Deep Cycle Tubular Battery for Solar (Pair of 2)',
    category: 'battery',
    brand: 'Phoenix',
    condition: 'new',
    price: 118000,
    city: 'Gujranwala',
    capacity_kw: null,
    warranty_years: 1,
    image_url: BATTERY_IMAGE,
    description: 'Brand new Phoenix TX-1800 Tubular Tall batteries specially engineered for heavy solar backup and UPS systems. 1-year replacement card warranty included.',
    featured: false,
    seller_name: 'Gujranwala Traders',
    seller_phone: '03224567890',
    views: 290,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 42).toISOString(),
  },
  {
    id: 'seed-system-2',
    user_id: 'dealer-seed-9',
    title: '5kW Hybrid Solar Package (Longi 585W + Inverex Inverter + Tubular Bank)',
    category: 'complete_system',
    brand: 'Inverex',
    condition: 'new',
    price: 580000,
    city: 'Lahore',
    capacity_kw: 5.0,
    warranty_years: 5,
    image_url: COMPLETE_SYSTEM_IMAGE,
    description: 'Complete 5kW Hybrid solar setup for home. Includes 8x Longi 585W panels, Inverex Yukon/Aerox 5.2kW Inverter, 2x Phoenix TX-1800 tubular batteries, L2 customized structure, DC cabling, and professional installation in Lahore.',
    featured: true,
    seller_name: 'Lahore Green Energy',
    seller_phone: '03001239876',
    views: 740,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    id: 'seed-panel-4',
    user_id: 'user-seed-10',
    title: 'Used Canadian Solar 540W Mono PERC Panels (Clean Condition, 1 Year Used)',
    category: 'panel',
    brand: 'Canadian Solar',
    condition: 'used',
    price: 14500,
    city: 'Peshawar',
    capacity_kw: 0.54,
    warranty_years: null,
    image_url: SOLAR_PANEL_IMAGE,
    description: 'Selling 10 pieces of Canadian Solar 540W Mono PERC panels used for 1 year on residential roof. Upgrading to 15kW system. Panels are in 100% spotless working order. Test on spot before buying in Hayatabad Peshawar.',
    featured: false,
    seller_name: 'Engr. Tariq Khan',
    seller_phone: '03469876543',
    views: 410,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 54).toISOString(),
  },
  {
    id: 'seed-battery-3',
    user_id: 'dealer-seed-11',
    title: 'Osaka Platinum Heavy Duty Solar Tubular Battery TR-2000',
    category: 'battery',
    brand: 'Osaka',
    condition: 'new',
    price: 64000,
    city: 'Rawalpindi',
    capacity_kw: null,
    warranty_years: 1,
    image_url: BATTERY_IMAGE,
    description: 'Original Osaka TR-2000 Tall Tubular battery. High acid volume for longer backup, deep discharge recovery, and 12-month manufacturer warranty.',
    featured: false,
    seller_name: 'Potohar Solar Emporium',
    seller_phone: '03345671234',
    views: 195,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(),
  },
  {
    id: 'seed-panel-5',
    user_id: 'dealer-seed-12',
    title: 'Trina Vertex S+ 505W Dual-Glass N-Type Solar Panels',
    category: 'panel',
    brand: 'Trina',
    condition: 'new',
    price: 18685,
    city: 'Karachi',
    capacity_kw: 0.505,
    warranty_years: 15,
    image_url: SOLAR_PANEL_IMAGE,
    description: 'Trina Solar Vertex S+ N-type dual-glass modules with 25-year product and 30-year performance guarantee. Excellent fire resistance and micro-crack prevention.',
    featured: false,
    seller_name: 'Sindh Solar Wholesale',
    seller_phone: '03212345678',
    views: 260,
    status: 'approved',
    is_sold: false,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 70).toISOString(),
  }
];

/** Deleted, disabled, or inactive listings must not appear to buyers (admin panel may still show them to owner/admin). */
export function isListingHiddenFromBuyers(item) {
  if (!item) return true;
  if (item.is_deleted === true || item.status === 'deleted') return true;
  if (item.is_ad_disabled === true || item.status === 'disabled' || item.status === 'inactive') return true;
  return false;
}

export function isListingPublicVisible(item) {
  return !isListingHiddenFromBuyers(item);
}

export function getLocalOrSeedListings(filters = {}) {
  let userCustomListings = [];
  let deletedAdsMap = {};
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem('sellsolar_custom_listings');
      if (raw) {
        userCustomListings = JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Could not read user custom listings:', e);
    }
    try {
      const deletedRaw = localStorage.getItem('sellsolar_deleted_ads');
      if (deletedRaw) {
        deletedAdsMap = JSON.parse(deletedRaw);
      }
    } catch {}
  }

  const all = useDemoSeedListings()
    ? [...userCustomListings, ...SEED_LISTINGS]
    : [...userCustomListings];

  return all.filter((item) => {
    // Hide permanently deleted ads (admin-deleted blacklist)
    if (deletedAdsMap[String(item.id)]) return false;
    if (isListingHiddenFromBuyers(item)) return false;
    return matchesListingFilters(item, filters);
  });
}

/**
 * A listing counts as Featured only while its paid window is open: the featured flag must be on
 * and featured_until (set to +14 days by the database) must not have passed.
 */
export function isFeaturedActive(item) {
  if (!item || !(item.featured === true || item.is_featured === true)) return false;
  if (!item.featured_until) return true;
  const until = new Date(item.featured_until).getTime();
  return !Number.isFinite(until) || until > Date.now();
}

/* ------------------------------------------------------------------ */
/* Fast multi-word search (shared by navbar search + marketplace filter) */
/* ------------------------------------------------------------------ */

// Common spellings / local words -> words that appear in listings.
const SEARCH_SYNONYMS = {
  plate: ['plate', 'panel'],
  plates: ['plate', 'panel'],
  panels: ['panel'],
  solar: ['solar'],
  invertor: ['inverter'],
  invertors: ['inverter'],
  inverters: ['inverter'],
  battries: ['battery'],
  battry: ['battery'],
  batteries: ['battery'],
  bateri: ['battery'],
  systems: ['system'],
  lifepo4: ['lithium', 'lfp'],
  lfp: ['lithium', 'lifepo4'],
  ongrid: ['on-grid', 'grid'],
  bf: ['bifacial'],
  bifacial: ['bf'],
  ess: ['storage', 'bess'],
  wire: ['cable'],
  taar: ['cable', 'wire'],
  guage: ['gauge'],
};

const tokenQueryCache = new Map();

/** Lowercase tokens (max 6), punctuation stripped. "Longi 585W" -> ["longi", "585w"]. */
export function tokenizeSearchQuery(query) {
  const key = String(query || '').trim().toLowerCase();
  if (!key) return [];
  const cached = tokenQueryCache.get(key);
  if (cached) return cached;

  const tokens = key
    .replace(/[^a-z0-9.+\-\u0600-\u06FF\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 6);

  if (tokenQueryCache.size > 64) {
    tokenQueryCache.delete(tokenQueryCache.keys().next().value);
  }
  tokenQueryCache.set(key, tokens);
  return tokens;
}

export function expandSearchToken(token) {
  const alts = SEARCH_SYNONYMS[token];
  return alts && alts.length ? [token, ...alts.filter((a) => a !== token)] : [token];
}

const haystackCache = new WeakMap();
const titleBrandCache = new WeakMap();

function capacityWords(capacityKw) {
  const kw = Number(capacityKw);
  if (!Number.isFinite(kw) || kw <= 0) return '';
  const watts = Math.round(kw * 1000);
  return kw >= 1 ? ` ${kw}kw ${watts}w` : ` ${watts}w`;
}

/** One lowercase string per listing, built once (WeakMap) so each keystroke is a plain includes(). */
export function getSearchHaystack(item) {
  if (!item || typeof item !== 'object') return '';
  const cached = haystackCache.get(item);
  if (cached !== undefined) return cached;
  const categoryLabel = CATEGORY_LABELS[item.category] || item.category || '';
  const text = [
    item.title,
    item.brand,
    item.city,
    item.description,
    item.model,
    categoryLabel,
    item.condition,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .concat(capacityWords(item.capacity_kw));
  haystackCache.set(item, text);
  return text;
}

function getTitleBrandLower(item) {
  if (!item || typeof item !== 'object') return { title: '', brand: '' };
  let cached = titleBrandCache.get(item);
  if (!cached) {
    cached = {
      title: String(item.title || '').toLowerCase(),
      brand: String(item.brand || '').toLowerCase(),
    };
    titleBrandCache.set(item, cached);
  }
  return cached;
}

/** Every typed word must appear somewhere (title, brand, city, category, capacity...). */
export function matchesSearchQuery(item, query) {
  const tokens = tokenizeSearchQuery(query);
  if (tokens.length === 0) return true;
  const hay = getSearchHaystack(item);
  for (let i = 0; i < tokens.length; i += 1) {
    const alts = expandSearchToken(tokens[i]);
    let hit = false;
    for (let j = 0; j < alts.length; j += 1) {
      if (hay.includes(alts[j])) {
        hit = true;
        break;
      }
    }
    if (!hit) return false;
  }
  return true;
}

/** Higher = better. Brand/title hits and featured ads first, then newest. */
export function scoreSearchMatch(item, query) {
  const tokens = tokenizeSearchQuery(query);
  if (tokens.length === 0) return isFeaturedActive(item) ? 1 : 0;
  const { title, brand } = getTitleBrandLower(item);
  const phrase = tokens.join(' ');
  let score = 0;
  if (title.startsWith(phrase)) score += 6;
  else if (title.includes(phrase)) score += 4;
  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i];
    if (brand === t) score += 4;
    else if (brand.includes(t)) score += 2;
    if (title.includes(t)) score += 2;
  }
  if (isFeaturedActive(item)) score += 2;
  return score;
}

/**
 * PostgREST `.or()` clauses (one per word, so the calls AND together) for server-side search.
 * Tokens are already stripped of commas/parentheses/percent signs.
 */
export function buildSupabaseSearchClauses(query) {
  return tokenizeSearchQuery(query).map((t) => {
    const fields = ['title', 'brand', 'description', 'city'];
    const alts = expandSearchToken(t);
    return fields.flatMap((f) => alts.map((a) => `${f}.ilike.%${a}%`)).join(',');
  });
}

/**
 * Single source of truth for the marketplace filters (category, brand, condition,
 * city, price range, search text). Used for seed/local listings and for any local
 * listing merged into a Supabase result, so every filter behaves the same everywhere.
 */
export function matchesListingFilters(item, filters = {}) {
  if (!item) return false;
  if (filters.category && item.category !== filters.category) return false;
  if (filters.brand && item.brand !== filters.brand) return false;
  if (filters.condition && item.condition !== filters.condition) return false;
  if (filters.city && item.city !== filters.city) return false;
  if (filters.minPrice && Number(item.price) < Number(filters.minPrice)) return false;
  if (filters.maxPrice && Number(item.price) > Number(filters.maxPrice)) return false;
  if (filters.query && !matchesSearchQuery(item, filters.query)) return false;
  return true;
}

export function getLocalOrSeedListingById(id) {
  let userCustomListings = [];
  let deletedAdsMap = {};
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem('sellsolar_custom_listings');
      if (raw) {
        userCustomListings = JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Could not read user custom listings:', e);
    }
    try {
      const deletedRaw = localStorage.getItem('sellsolar_deleted_ads');
      if (deletedRaw) {
        deletedAdsMap = JSON.parse(deletedRaw);
      }
    } catch {}
  }

  if (deletedAdsMap[String(id)]) return null;
  const all = useDemoSeedListings()
    ? [...userCustomListings, ...SEED_LISTINGS]
    : [...userCustomListings];
  const found = all.find((item) => String(item.id) === String(id)) || null;
  if (found && isListingHiddenFromBuyers(found)) return null;
  return found;
}
