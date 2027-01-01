// Google Analytics 4 (GA4) & Google Search Console Integration
import { getPublicEnv } from './env';

const SITE_SETTINGS_STORAGE_KEY = 'sellsolar_site_settings';

function readStoredAnalyticsSettings() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(SITE_SETTINGS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function resolveGaMeasurementId(overrideId = '') {
  const stored = readStoredAnalyticsSettings();
  const candidates = [
    overrideId,
    stored?.gaMeasurementId,
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    process.env.VITE_GA_MEASUREMENT_ID,
    getPublicEnv('GA_MEASUREMENT_ID'),
    typeof window !== 'undefined' ? window.ENV_GA_ID : '',
  ];
  for (const cand of candidates) {
    const clean = String(cand || '').trim().toUpperCase();
    if (/^(G|GT)-[A-Z0-9]{6,}$/i.test(clean) && clean !== 'G-SELLSOLAR01') {
      return clean;
    }
  }
  return 'G-SELLSOLAR01';
}

export function resolveGscVerificationToken(overrideToken = '') {
  const stored = readStoredAnalyticsSettings();
  const raw =
    String(overrideToken || '').trim() ||
    String(stored?.gscVerificationToken || '').trim() ||
    String(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '').trim();
  if (!raw || raw === 'SellSolar_Google_Search_Console_Verify') return '';
  // Allow admin to paste either the raw token OR the full <meta name="google-site-verification" content="..." /> tag
  const metaMatch = raw.match(/content=["']([^"']+)["']/i);
  return metaMatch ? metaMatch[1].trim() : raw;
}

export const GA_MEASUREMENT_ID = resolveGaMeasurementId();

/**
 * Dynamically injects/updates Google Analytics 4 gtag script when configured in Admin Panel
 */
export function syncGoogleAnalyticsConfig(customMeasurementId = '') {
  if (typeof window === 'undefined' || typeof document === 'undefined') return '';
  const activeId = resolveGaMeasurementId(customMeasurementId);
  if (!activeId || activeId === 'G-SELLSOLAR01') return activeId;

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
  }

  const scriptId = 'sellsolar-dynamic-ga4-script';
  if (!document.getElementById(scriptId)) {
    const s = document.createElement('script');
    s.id = scriptId;
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(activeId)}`;
    document.head.appendChild(s);
  }

  if (window.__sellsolarConfiguredGaId !== activeId) {
    window.gtag('config', activeId, {
      send_page_view: false,
      cookie_domain: 'auto',
      cookie_flags: 'SameSite=None;Secure',
    });
    window.__sellsolarConfiguredGaId = activeId;
  }

  return activeId;
}

/**
 * Dynamically injects or updates the Google Search Console meta verification tag in <head>
 */
export function syncGoogleVerificationTag(customToken = '') {
  if (typeof document === 'undefined') return '';
  const cleanToken = resolveGscVerificationToken(customToken);
  if (!cleanToken) return '';

  let meta = document.querySelector('meta[name="google-site-verification"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'google-site-verification');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', cleanToken);
  return cleanToken;
}

export function getGoogleIntegrationsStatus(settings = {}) {
  const measurementId = resolveGaMeasurementId(settings?.gaMeasurementId);
  const isGaConfigured = Boolean(measurementId && measurementId !== 'G-SELLSOLAR01');
  const verificationToken = resolveGscVerificationToken(settings?.gscVerificationToken);
  const isGscConfigured = Boolean(verificationToken);
  const gtagReady = typeof window !== 'undefined' && typeof window.gtag === 'function';
  return {
    measurementId: isGaConfigured ? measurementId : '',
    isGaConfigured,
    gtagReady,
    verificationToken,
    isGscConfigured,
    propertyUrl: String(settings?.gscPropertyUrl || 'https://sellsolar.pk').trim() || 'https://sellsolar.pk',
  };
}

/**
 * Ensures gtag is safely available on window
 */
export function initAnalytics() {
  if (typeof window === 'undefined') return;

  const activeId = syncGoogleAnalyticsConfig() || GA_MEASUREMENT_ID;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', activeId, {
      send_page_view: false, // Managed manually for Single Page Application
      cookie_domain: 'auto',
      cookie_flags: 'SameSite=None;Secure',
    });
  }
}

/**
 * Track SPA Pageviews for SEO diagnostics and traffic attribution
 * @param {string} path - current path e.g. /prices, /calculator
 * @param {string} title - page title
 */
export function trackPageView(path = '/', title = document.title) {
  if (typeof window === 'undefined') return;

  try {
    initAnalytics();
    const activeId = resolveGaMeasurementId();
    if (typeof window.gtag === 'function') {
      const pageLocation = `${window.location.origin}${path.startsWith('/') ? path : `/${path}`}`;
      window.gtag('event', 'page_view', {
        page_title: title,
        page_location: pageLocation,
        page_path: path,
        send_to: activeId,
      });
    }
  } catch (err) {
    // Non-blocking: analytics should never disrupt application UX
    console.debug('Analytics pageview log error:', err);
  }
}

/**
 * Track custom SEO & engagement events (e.g. search, quote request, load calculation)
 * @param {string} eventName
 * @param {object} params
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  try {
    initAnalytics();
    const activeId = resolveGaMeasurementId();
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        ...params,
        send_to: activeId,
      });
    }
  } catch (err) {
    console.debug('Analytics event log error:', err);
  }
}
