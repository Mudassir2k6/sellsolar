'use client';

/** Lightweight first paint (with SSR-visible H1 & links for SEO) while the main SellSolarApp chunk downloads */
export default function SellSolarBootShell({
  heading = 'Solar Plates, Inverters & Batteries in Pakistan — Buy & Sell New or Used',
  description = "Pakistan's #1 solar marketplace. Buy and sell new or used solar plates, Tier-1 solar panels, hybrid inverters, and lithium batteries across Lahore, Karachi, Islamabad & nationwide.",
} = {}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm">
        <div className="container-page flex h-14 items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-2 font-black text-lg tracking-tight text-slate-900 dark:text-white">
            <span className="h-8 w-8 rounded-lg bg-amber-400 flex items-center justify-center text-white text-sm">☀</span>
            <span>Sell<span className="text-amber-500">Solar</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <a href="/solar-plates" className="px-2.5 py-1.5 rounded-lg hover:text-amber-600">Solar Plates</a>
            <a href="/prices" className="px-2.5 py-1.5 rounded-lg hover:text-amber-600">Today&apos;s Rates</a>
            <a href="/blog" className="px-2.5 py-1.5 rounded-lg hover:text-amber-600">Blog</a>
            <a href="/calculator" className="px-2.5 py-1.5 rounded-lg hover:text-amber-600">Load Calculator</a>
            <a href="/dealers" className="px-2.5 py-1.5 rounded-lg hover:text-amber-600">Verified Dealers</a>
            <a href="/verification" className="px-2.5 py-1.5 rounded-lg hover:text-amber-600">Verify Plates</a>
            <a href="/install" className="px-2.5 py-1.5 rounded-lg hover:text-amber-600">Installation</a>
          </nav>
        </div>
      </header>

      <main className="container-page pt-12 sm:pt-16 pb-8">
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <p className="inline-flex items-center rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800/60 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
            Pakistan&apos;s #1 Solar Marketplace — New &amp; Used Solar
          </p>
          <h1 className="text-balance text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug">
            {heading}
          </h1>
          <p className="mx-auto max-w-xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {description}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
            <a href="/prices" className="rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-3 py-1.5 text-amber-800 dark:text-amber-300">
              Today&apos;s Solar Plate Rates
            </a>
            <a href="/solar-plates" className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-slate-800 dark:text-slate-200">
              Browse Solar Plates
            </a>
            <a href="/calculator" className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-slate-800 dark:text-slate-200">
              Solar Load Calculator
            </a>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          <SkeletonBlock className="h-14 w-full rounded-2xl" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <SkeletonBlock className="h-44 w-full rounded-2xl" />
            <SkeletonBlock className="h-44 w-full rounded-2xl" />
            <SkeletonBlock className="h-44 w-full rounded-2xl hidden md:block" />
            <SkeletonBlock className="h-44 w-full rounded-2xl hidden md:block" />
          </div>
        </div>
      </main>
    </div>
  );
}

function SkeletonBlock({ className = '' }) {
  return (
    <div
      className={`rounded-md bg-slate-200/80 dark:bg-slate-800/80 animate-pulse ${className}`}
      aria-hidden
    />
  );
}
