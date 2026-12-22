'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Megaphone, ArrowRight, ShieldCheck, X, ZoomIn, ExternalLink } from 'lucide-react';
import {
  PARTNER_AD_EVENT,
  getApprovedPartnerAdsForMarquee,
  syncApprovedPartnerAds,
} from '../lib/partnerAdSubmissions';
import { useAutoScrollLoop } from '../lib/useAutoScrollLoop';
import { optimizeAdThumbUrl, optimizeAdFullUrl } from '../lib/advertisementDefaults';
import AdvertiseHereForm from './AdvertiseHereForm';

const cardBase =
  'rounded-2xl border bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-lg p-2.5 text-left overflow-hidden';

/** One sponsored banner (approved partner ad) */
function BannerItem({ ad, onPreview }) {
  const isExternal = ad.linkUrl && /^https?:\/\//i.test(ad.linkUrl);
  const className =
    'group block w-full rounded-xl border border-amber-200/80 dark:border-amber-900/50 p-1.5 hover:border-amber-400 transition-colors text-left';

  return (
    <div className={className}>
      {ad.imageUrl ? (
        <button
          type="button"
          onClick={() => onPreview?.(ad)}
          title="Click to view full banner"
          className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-lg bg-white dark:bg-gray-950 p-0.5 cursor-zoom-in"
        >
          <img
            src={optimizeAdThumbUrl(ad.imageUrl)}
            alt={ad.title}
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
          <span className="pointer-events-none absolute right-1.5 bottom-1.5 inline-flex items-center gap-0.5 rounded-full bg-black/65 px-1.5 py-0.5 text-[9px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-2.5 w-2.5" /> Zoom
          </span>
        </button>
      ) : (
        <div className="flex h-20 w-full items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-950/50">
          <Megaphone className="h-6 w-6 text-amber-600" />
        </div>
      )}
      {ad.linkUrl ? (
        <a
          href={ad.linkUrl}
          target={isExternal ? '_blank' : undefined}
          rel="noopener noreferrer"
          className="mt-1.5 block hover:text-amber-600 dark:hover:text-amber-400"
        >
          <p className="truncate text-xs font-extrabold text-gray-900 dark:text-white">{ad.title}</p>
          <p className="truncate text-[10px] text-gray-500 dark:text-gray-400">{ad.subtitle}</p>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => ad.imageUrl && onPreview?.(ad)}
          className="mt-1.5 block w-full text-left cursor-pointer"
        >
          <p className="truncate text-xs font-extrabold text-gray-900 dark:text-white">{ad.title}</p>
          <p className="truncate text-[10px] text-gray-500 dark:text-gray-400">{ad.subtitle}</p>
        </button>
      )}
    </div>
  );
}

/** "Your brand here" call-to-action slot */
function AdvertiseItem({ onAdvertise }) {
  return (
    <button
      type="button"
      onClick={onAdvertise}
      className="block w-full rounded-xl border border-dashed border-amber-300 dark:border-amber-700/70 p-1.5 text-left hover:border-amber-500 transition-colors cursor-pointer"
    >
      <div className="flex h-16 w-full items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/40">
        <Megaphone className="h-5 w-5 text-amber-500" />
      </div>
      <p className="mt-1.5 text-xs font-extrabold text-gray-900 dark:text-white">Your brand here</p>
      <p className="truncate text-[10px] text-gray-500 dark:text-gray-400">Reach buyers across Pakistan</p>
      <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
        Submit your banner <ArrowRight className="h-3 w-3" />
      </span>
    </button>
  );
}

/**
 * Desktop-only (xl+) right column of the home hero:
 *  - "Sponsored" box that auto-scrolls through every approved partner banner
 *  - Fixed "Advertise here" CTA button
 *  - "Verify plates before buy" shortcut
 */
export default function HeroSideAdCard({ onVerifyPlates }) {
  const [isDesktopXl, setIsDesktopXl] = useState(false);
  const [ads, setAds] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [previewAd, setPreviewAd] = useState(null);
  const onAdvertise = () => setFormOpen(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1280px)');
    const sync = () => setIsDesktopXl(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const refresh = () => {
      try {
        setAds(getApprovedPartnerAdsForMarquee());
      } catch {
        setAds([]);
      }
    };
    refresh();
    syncApprovedPartnerAds();
    window.addEventListener(PARTNER_AD_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(PARTNER_AD_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  useEffect(() => {
    if (!previewAd) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewAd(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewAd]);

  // Approved banners first, then one "Advertise here" slot so there is always a call-to-action.
  const items = useMemo(
    () => [...ads.map((ad) => ({ key: `ad-${ad.id}`, ad })), { key: 'advertise-here', ad: null }],
    [ads]
  );
  // Always scroll on xl desktop (like the rates card).
  const loops = isDesktopXl;
  const MIN_PER_LOOP = 3;
  const repeats = Math.max(1, Math.ceil(MIN_PER_LOOP / items.length));

  const scrollRef = useRef(null);
  const { pause, resume } = useAutoScrollLoop(scrollRef, {
    enabled: loops && !previewAd,
    resetKey: `${items.length}-${repeats}`,
    pxPerSecond: 20,
  });

  if (!isDesktopXl) return null;

  const renderItems = (prefix) =>
    Array.from({ length: repeats }).flatMap((_, rep) =>
      items.map((item) => (
        <div key={`${prefix}-${rep}-${item.key}`} className="pb-2" aria-hidden={rep > 0 || prefix !== 'a' ? 'true' : undefined}>
          {item.ad ? (
            <BannerItem ad={item.ad} onPreview={setPreviewAd} />
          ) : (
            <AdvertiseItem onAdvertise={onAdvertise} />
          )}
        </div>
      ))
    );

  return (
    <>
      <aside
        aria-label="Sponsored"
        className="hidden xl:flex absolute right-0 inset-y-0 w-52 2xl:w-56 flex-col gap-2 overflow-hidden"
      >
        <div className={`${cardBase} flex min-h-0 flex-1 flex-col border-amber-200/80 dark:border-amber-900/50`}>
          <div className="flex shrink-0 items-center justify-between gap-1">
            <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
              Sponsored{ads.length > 0 ? ` · ${ads.length} banner${ads.length > 1 ? 's' : ''}` : ''}
            </p>
            <button
              type="button"
              onClick={onAdvertise}
              className="text-[10px] font-bold text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
            >
              + Advertise
            </button>
          </div>
          <div
            ref={scrollRef}
            onMouseEnter={pause}
            onMouseLeave={resume}
            onTouchStart={pause}
            onTouchEnd={resume}
            aria-label="Sponsored banners (scroll automatically, hover to pause)"
            className="mt-1 min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div>{renderItems('a')}</div>
            {/* Duplicate copy makes the loop seamless; hidden from screen readers */}
            {loops ? <div aria-hidden="true">{renderItems('b')}</div> : null}
          </div>
          <button
            type="button"
            onClick={onAdvertise}
            className="mt-1.5 flex w-full shrink-0 items-center justify-center gap-1 rounded-xl bg-amber-500 hover:bg-amber-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white shadow-xs transition-colors cursor-pointer"
          >
            <Megaphone className="h-3 w-3" />
            Advertise here
          </button>
        </div>

        {onVerifyPlates ? (
          <button
            type="button"
            onClick={onVerifyPlates}
            className={`${cardBase} block w-full shrink-0 border-emerald-200/80 dark:border-emerald-900/50 hover:border-emerald-400 transition-colors cursor-pointer`}
          >
            <p className="flex items-center gap-1 text-[11px] font-extrabold text-gray-900 dark:text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Verify plates before buy
            </p>
            <p className="mt-0.5 text-[10px] text-gray-500 dark:text-gray-400">Check used plates for Tier-1 quality.</p>
          </button>
        ) : null}
        {formOpen ? <AdvertiseHereForm isOpen={formOpen} onClose={() => setFormOpen(false)} /> : null}
      </aside>

      {previewAd ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewAd.title || 'Sponsored banner preview'}
          onClick={() => setPreviewAd(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col items-center rounded-2xl bg-white dark:bg-gray-900 p-3 sm:p-4 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPreviewAd(null)}
              aria-label="Close banner preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gray-900/80 text-white hover:bg-gray-900 shadow-md transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={optimizeAdFullUrl(previewAd.imageUrl)}
              alt={previewAd.title || 'Sponsored banner'}
              decoding="async"
              className="max-h-[75vh] max-w-full w-auto h-auto rounded-xl object-contain bg-gray-50 dark:bg-gray-950"
            />
            <div className="mt-3 flex w-full flex-wrap items-center justify-between gap-2 px-1">
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-gray-900 dark:text-white">{previewAd.title}</p>
                {previewAd.subtitle ? (
                  <p className="truncate text-xs text-gray-500 dark:text-gray-400">{previewAd.subtitle}</p>
                ) : null}
              </div>
              {previewAd.linkUrl ? (
                <a
                  href={previewAd.linkUrl}
                  target={/^https?:\/\//i.test(previewAd.linkUrl) ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3.5 py-2 text-xs font-bold text-white transition-colors"
                >
                  Visit Link <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
