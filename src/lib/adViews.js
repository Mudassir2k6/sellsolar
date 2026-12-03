// Hybrid ad views engine for SellSolar listings:
// - Keeps the existing deterministic hourly views: launchBase (20–50) + 1/hour since created_at
// - Adds real-time visitor opens persisted in Supabase `solar_listings.real_views`
// - Counts at most once per browser session per ad so page refreshes never inflate views

import { supabase, isSupabaseConfigured } from './supabase';
import { isValidUuid } from './auth';

const LEGACY_STORAGE_KEYS = [
  'sellsolar_ad_views_cache',
  'sellsolar_ad_views_clicks',
  'sellsolar_ad_views_first_seen',
];

const SESSION_VIEW_PREFIX = 'sellsolar_ad_viewed_';
const HOUR_MS = 60 * 60 * 1000;
const LISTINGS_WITHOUT_DATE_ANCHOR = Date.UTC(2026, 9, 1);

let legacyCleared = false;
const liveRealViewsById = new Map();
const viewedInSession = new Set();
const pendingSyncIds = new Set();

function clearLegacyViewCaches() {
  if (legacyCleared || typeof window === 'undefined') return;
  legacyCleared = true;
  try {
    LEGACY_STORAGE_KEYS.forEach((k) => localStorage.removeItem(k));
  } catch {}
}

function hash32(str) {
  let h = 0x811c9dc5;
  const s = String(str || 'sellsolar_default_seed');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

function getListingCreatedAt(listing, id) {
  const ts = listing.created_at ? new Date(listing.created_at).getTime() : NaN;
  if (Number.isFinite(ts) && ts > 0) return ts;
  // Seed/legacy listings without a date get a stable pseudo-date (0–10 days after anchor)
  return LISTINGS_WITHOUT_DATE_ANCHOR + (hash32(`${id}_seed_age`) % (10 * 24)) * HOUR_MS;
}

function getRealViewsCount(listing, id) {
  const raw = Number(listing?.real_views);
  const fromListing = Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
  const fromMemory = liveRealViewsById.get(id) || 0;
  return Math.max(fromListing, fromMemory);
}

function hasViewedInSession(id) {
  if (viewedInSession.has(id)) return true;
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(`${SESSION_VIEW_PREFIX}${id}`) === '1';
  } catch {
    return false;
  }
}

function markViewedInSession(id) {
  viewedInSession.add(id);
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(`${SESSION_VIEW_PREFIX}${id}`, '1');
  } catch {}
}

/**
 * Total Views = deterministic hourly formula (20–50 + 1/hr) + real DB visitor views.
 * Existing ads have real_views = 0 initially, so their current counts remain unchanged.
 * @param {object} listing - { id, created_at, real_views, ... }
 * @returns {number}
 */
export function getRealisticAdViews(listing) {
  if (!listing || !listing.id) return 0;
  clearLegacyViewCaches();

  const id = String(listing.id);
  const launchBase = 20 + (hash32(`${id}_launch_base`) % 31);
  const createdAt = getListingCreatedAt(listing, id);
  const hoursElapsed = Math.max(0, Math.floor((Date.now() - createdAt) / HOUR_MS));

  return launchBase + hoursElapsed + getRealViewsCount(listing, id);
}

/**
 * Returns current views immediately and increments `solar_listings.real_views` in
 * Supabase once per browser session for real UUID listings.
 * @param {object|string} listingOrId
 * @param {(updatedViews: number) => void} [onSynced]
 * @returns {number}
 */
export function recordAndIncrementAdView(listingOrId, onSynced) {
  if (!listingOrId) return 0;
  const listing = typeof listingOrId === 'object' ? listingOrId : { id: listingOrId };
  const id = String(listing.id || '');
  if (!id) return 0;

  const currentTotal = getRealisticAdViews(listing);

  if (
    typeof window !== 'undefined' &&
    isValidUuid(id) &&
    isSupabaseConfigured() &&
    supabase &&
    !hasViewedInSession(id) &&
    !pendingSyncIds.has(id)
  ) {
    pendingSyncIds.add(id);
    supabase
      .rpc('increment_listing_view', { listing_id: id })
      .then(({ data, error }) => {
        if (error) return;
        markViewedInSession(id);
        const parsed = Number(data);
        if (!Number.isFinite(parsed) || parsed < 0) return;
        const nextReal = Math.floor(parsed);
        const bestReal = Math.max(liveRealViewsById.get(id) || 0, nextReal);
        liveRealViewsById.set(id, bestReal);
        if (typeof listingOrId === 'object' && listingOrId !== null) {
          listingOrId.real_views = bestReal;
        }
        const updatedTotal = getRealisticAdViews({ ...listing, real_views: bestReal });
        if (typeof onSynced === 'function') {
          onSynced(updatedTotal);
        }
        window.dispatchEvent(
          new CustomEvent('sellsolar_ad_views_updated', {
            detail: { id, real_views: bestReal, views: updatedTotal },
          })
        );
      })
      .catch(() => {})
      .finally(() => {
        pendingSyncIds.delete(id);
      });
  }

  return currentTotal;
}

export async function syncViewsToDatabase() {}
