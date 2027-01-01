'use client';

import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import AuthPage from './views/AuthPage';
import PasswordPage from './views/PasswordPage';
// Heavy pages are code-split so the home page bundle stays small & fast.
const TodayPricesPage = lazy(() => import('./views/TodayPricesPage'));
const Tier1VerificationPage = lazy(() => import('./views/Tier1VerificationPage'));
const LoadCalculatorPage = lazy(() => import('./views/LoadCalculatorPage'));
import SolarLoadCalculator from './components/SolarLoadCalculator';
import FloatingPostAdButton from './components/FloatingPostAdButton';
import HomeAdvertisementBoard from './components/HomeAdvertisementBoard';
import { HomeStaticSpotlight } from './components/HomeSpotlightAndPackages';
import HeroSideRatesCard from './components/HeroSideRatesCard';
import HeroSideAdCard from './components/HeroSideAdCard';
const CompanyMarketplacePage = lazy(() => import('./views/CompanyMarketplacePage'));
import CustomPageView from './views/CustomPageView';
import KeywordLandingPage, { KEYWORD_LANDING_KEYS } from './views/KeywordLandingPage';
import SocialInsightsPublicPage from './views/SocialInsightsPublicPage';
import DailySolarNews from './components/DailySolarNews';
import EmailContactModal from './components/EmailContactModal';
import { applyPageSeo, parseLocation, pageToPath } from './lib/seo';
import {
  trackPageView,
  syncGoogleAnalyticsConfig,
  syncGoogleVerificationTag,
} from './lib/analytics';
import {
  countUnreadInboxMessages,
  fetchSharedInboxMessages,
  getInboxMessages,
} from './services/inboxService';
import { getStoredInstallationRequests } from './lib/installation';
import {
  fetchAdminQuotationDownloads,
  isQuotationUnread,
  QUOTATION_DOWNLOAD_EVENT,
  QUOTATION_DOWNLOADS_KEY,
  QUOTATION_SEEN_MAP_KEY,
} from './lib/quotationTracking';
import { MARKET_SUMMARY, getActiveDailyRates } from './data/todayPricesData';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Award,
  BadgeCheck,
  BatteryCharging,
  Bell,
  BookOpen,
  Boxes,
  Calculator,
  Calendar,
  ChartColumn,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleCheckBig,
  CirclePlus,
  CircleX,
  Clock,
  Copy,
  CreditCard,
  DollarSign,
  Download,
  Eye,
  Facebook,
  FilePen,
  FileText,
  Flame,
  Grid,
  Heart,
  Image,
  Instagram,
  Layers,
  LayoutDashboard,
  Linkedin,
  LoaderCircle,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  MessageSquare,
  Package,
  PackageOpen,
  Pause,
  Phone,
  Play,
  RefreshCw,
  ScrollText,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Store,
  Sun,
  Tag,
  Trash2,
  TrendingUp,
  Twitter,
  Upload,
  User,
  Users,
  Wrench,
  X,
  Youtube,
  Zap,
  CalendarDays,
  Flag,
  Maximize2,
} from 'lucide-react';
import ListingLightbox from './components/ListingLightbox';
import ReportAdModal from './components/ReportAdModal';
import { dedupeSellerAds } from './lib/listingsOwnership';import {
  formatListingDate,
  formatListingDateRelative,
  filterListingsByDateRange,
  LISTING_DATE_RANGES,
} from './lib/dateUtils';
import { useAuth, DEFAULT_ADMIN_ID, DEFAULT_ADMIN_EMAIL, getStoredUsers, saveStoredUsers, getUserPhonesMap, saveUserPhonesMap, getDeletedAds, markAdAsDeleted, isAdDeleted } from './context/AuthContext';
import { useToast } from './context/ToastContext';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { BRANDS, CATEGORIES, POSTABLE_CATEGORIES, CITIES, formatPrice } from './lib/constants';
import { digitsOnlyPhone, isValidPhone, normalizePhone, isValidUuid } from './lib/auth';
import { getLocalOrSeedListings, getLocalOrSeedListingById, matchesListingFilters, isFeaturedActive, isListingPublicVisible, isListingHiddenFromBuyers, useDemoSeedListings, buildSupabaseSearchClauses } from './data/seedListings';
import { getEquipmentFallbackImage, SELL_SOLAR_PROMO_IMAGE, TURNKEY_INSTALL_PROMO_IMAGE } from './utils/solarImages';
import ThemeRadioToggle from './components/ThemeRadioToggle';
import WarrantySelector, { formatWarrantyShort, formatWarrantyLong } from './components/WarrantySelector';
import InstallationRequestPage from './views/InstallationRequestPage';
import DealersPage from './views/DealersPage';
import ListingPhotoUploader from './components/ListingPhotoUploader';
import { listingImages, optimizeListingImageUrl, uploadListingPhotos } from './lib/images';
import GlobalNavbarSearch from './components/GlobalNavbarSearch';
import { useSiteSettings } from './context/SiteSettingsContext';
import { DEFAULT_SUPPORT_PHONE, buildWhatsAppUrl } from './lib/whatsapp';
import FloatingWhatsAppWidget from './components/FloatingWhatsAppWidget';
import RequirePhoneModal from './components/RequirePhoneModal';
import MobileBottomNav from './components/MobileBottomNav';
const AdminSuperDashboard = lazy(() => import('./components/AdminSuperDashboard'));
import {
  recordPageView,
  recordProductView,
  recordProductInquiry,
  recordSearchQuery,
  recordUserActivity,
} from './services/analyticsService';
import { getRealisticAdViews, recordAndIncrementAdView } from './lib/adViews';

function buildLiveTickerItems(sheet) {
  const rates = sheet?.rates || [];
  const inverters = sheet?.inverterRates || [];
  const batteries = sheet?.batteryRates || [];
  const ess = sheet?.essRates || [];

  const formatPanelRate = (r) =>
    typeof r?.rate === 'number' ? `Rs ${r.rate.toFixed(2).replace(/\.00$/, '')}/W` : 'Rs N/A';

  const brandOrder = [
    { match: 'longi', label: 'LONGi', icon: '🟢' },
    { match: 'canadian', label: 'Canadian', icon: '🟢' },
    { match: 'jinko', label: 'Jinko', icon: '🟢' },
    { match: 'ja', label: 'JA Solar', icon: '🟢' },
    { match: 'astronergy', label: 'Astronergy', icon: '⭐' },
    { match: 'inverex', label: 'Inverex', icon: '🟢' },
    { match: 'korean', label: 'Korean', icon: '🟢' },
    { match: 'tcl', label: 'TCL', icon: '🟢' },
    { match: 'osda', label: 'OSDA', icon: '🟢' },
    { match: 'trox', label: 'Trox', icon: '🟢' },
    { match: 'yingli', label: 'Yingli', icon: '🟢' },
  ];

  const items = [];
  brandOrder.forEach(({ match, label, icon }) => {
    const matches = rates.filter((r) => (r.brand || '').toLowerCase().includes(match));
    if (matches.length) {
      const summaryText = matches
        .map((r) => {
          const cleanModel = (r.model || '')
            .replace(new RegExp(`^${match}\\s*`, 'i'), '')
            .replace(/^astro\s*/i, '')
            .replace(/^canadian\s*/i, '')
            .replace(/^jinko\s*/i, '')
            .replace(/^ja\s*/i, '')
            .replace(/^osda\s*/i, '')
            .replace(/^korean\s*/i, '')
            .replace(/^tcl\s*/i, '')
            .replace(/^trox\s*/i, '')
            .replace(/^yingli\s*/i, '')
            .replace(/^inverex\s*/i, '')
            .trim();
          const noteSuffix = r.note ? ` (${r.note})` : '';
          return `${cleanModel}: ${formatPanelRate(r)}${noteSuffix}`;
        })
        .join(' • ');
      items.push({
        text: `${label} — ${summaryText}`,
        color: 'text-emerald-400',
        icon,
      });
    }
  });

  const inverexInvs = inverters.filter((i) => i.brand === 'Inverex' && typeof i.rate === 'number');
  const inverexBats = batteries.filter((b) => b.brand === 'Inverex' && typeof b.rate === 'number');
  if (inverexInvs.length) {
    const vMin = Math.min(...inverexInvs.filter((i) => i.model.includes('Veyron') || i.model.includes('Yukon')).map((i) => i.rate));
    const n66 = inverexInvs.find((i) => i.model.includes('6.6kW'));
    const bMin = inverexBats.length ? Math.min(...inverexBats.map((b) => b.rate)) : null;
    items.push({
      text: `INVEREX: Veyron/Yukon Rs ${Math.round(vMin / 1000)}k+ • Nitrox 6.6k Rs ${Math.round((n66?.rate || 247000) / 1000)}k • Lithium Rs ${Math.round((bMin || 69000) / 1000)}k+`,
      color: 'text-amber-300',
      icon: '⚡',
    });
  }

  const itelInvs = inverters.filter((i) => i.brand === 'Itel' && typeof i.rate === 'number');
  if (itelInvs.length) {
    const minItel = Math.min(...itelInvs.map((i) => i.rate));
    const maxItel = Math.max(...itelInvs.map((i) => i.rate));
    items.push({
      text: `Itel Hybrid IP-54/IP-66: Rs ${Math.round(minItel / 1000)}k–${Math.round(maxItel / 1000)}k`,
      color: 'text-sky-400',
      icon: '⚡',
    });
  }

  const daewooBats = batteries.filter((b) => b.brand === 'Daewoo' && typeof b.rate === 'number');
  const daewooInv = inverters.find((i) => i.brand === 'Daewoo' && typeof i.rate === 'number');
  if (daewooBats.length || daewooInv) {
    const b12 = daewooBats.find((b) => b.model.includes('12V'));
    const b25 = daewooBats.find((b) => b.model.includes('25'));
    const b51 = daewooBats.find((b) => (b.model.includes('51.2V') || b.model.includes('51V')) && b.model.includes('100Ah'));
    const b200 = daewooBats.find((b) => b.model.includes('200Ah'));
    const b314 = daewooBats.find((b) => b.model.includes('314Ah'));
    const parts = [
      b12 ? `12V 100Ah Rs ${Math.round(b12.rate / 1000)}k` : null,
      b25 ? `25V 100Ah Rs ${Math.round(b25.rate / 1000)}k` : null,
      b51 ? `51.2V 100Ah Rs ${Math.round(b51.rate / 1000)}k` : null,
      b200 ? `51V 200Ah Rs ${Math.round(b200.rate / 1000)}k` : null,
      b314 ? `51V 314Ah CATL Rs ${Math.round(b314.rate / 1000)}k` : null,
      daewooInv ? `10kW SP IP65 Rs ${Math.round(daewooInv.rate / 1000)}k` : null,
    ].filter(Boolean);
    if (parts.length) {
      items.push({
        text: `DAEWOO (1C • 5+10 Yrs): ${parts.join(' • ')}`,
        color: 'text-emerald-400',
        icon: '🔋',
      });
    }
  }

  const itelBats = batteries.filter((b) => b.brand === 'Itel' && typeof b.rate === 'number');
  if (itelBats.length) {
    const minB = Math.min(...itelBats.map((b) => b.rate));
    const maxB = Math.max(...itelBats.map((b) => b.rate));
    items.push({
      text: `Itel IP-20 Lithium: Rs ${Math.round(minB / 1000)}k–${Math.round(maxB / 1000)}k • ESS Rs ${Math.round((ess[0]?.rate || 66000) / 1000)}k+`,
      color: 'text-amber-400',
      icon: '🔋',
    });
  }

  return items.length
    ? items.slice(0, 8)
    : [{ text: `Live Solar Benchmarks: ${MARKET_SUMMARY?.panelsPerWattAvg || 'Rs 34.25 – 42.50 / W'}`, color: 'text-emerald-400', icon: '🟢' }];
}

function TickerEntry({ item }) {
  return jsxs('span', {
    className: 'inline-flex items-center gap-3 shrink-0',
    children: [
      jsx('span', { className: item.color, children: `${item.icon} ${item.text}` }),
      jsx('span', { className: 'text-gray-700 select-none', children: '|' })
    ]
  });
}

function Xy({
  onNavigate:t,currentPage:e,onSelectListing:selList,onSearchSubmit:searchSub
}){
  var w;
  const [r, n] = useState(!1),
    [s, a] = useState(!1),
    [l, o] = useState(!1),
    [isMobileSearchOpen, setIsMobileSearchOpen] = useState(!1),
    [isTickerPaused, setIsTickerPaused] = useState(!1),
    [tickerItems, setTickerItems] = useState(() => buildLiveTickerItems(getActiveDailyRates('today'))),
    {
      user: c,
      profile: u,
      signOut: d,
      isSuperAdmin: isSuperAdm,
      isAdmin: isAdmRole,
    } = useAuth();
  const isUserAdmin = Boolean(
    c &&
      (isSuperAdm ||
        isAdmRole ||
        u?.is_admin ||
        u?.is_super_admin ||
        u?.role === 'super_admin' ||
        u?.role === 'admin' ||
        c?.email?.toLowerCase() === 'mudassir2k6@gmail.com' || c?.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase())
  );
  const { settings } = useSiteSettings();
  const mobileMenuRef = useRef(null);
  const mobileToggleBtnRef = useRef(null);
  const userDropdownRef = useRef(null);

  useEffect(() => {
    const j = () => n(window.scrollY > 20);
    const syncTicker = () => setTickerItems(buildLiveTickerItems(getActiveDailyRates('today')));
    window.addEventListener('scroll', j);
    window.addEventListener('sellsolar_daily_rates_updated', syncTicker);
    return () => {
      window.removeEventListener('scroll', j);
      window.removeEventListener('sellsolar_daily_rates_updated', syncTicker);
    };
  }, []);

  useEffect(() => {
    if (!s) return;
    const handleOutsideClick = (event) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        mobileToggleBtnRef.current &&
        !mobileToggleBtnRef.current.contains(event.target)
      ) {
        a(!1);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') a(!1);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [s]);

  useEffect(() => {
    if (!l) return;
    const handleUserOutside = (event) => {
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target)
      ) {
        o(!1);
      }
    };
    document.addEventListener('mousedown', handleUserOutside);
    document.addEventListener('touchstart', handleUserOutside);
    return () => {
      document.removeEventListener('mousedown', handleUserOutside);
      document.removeEventListener('touchstart', handleUserOutside);
    };
  }, [l]);

  const [unreadInboxCount, setUnreadInboxCount] = useState(0);
  useEffect(() => {
    const updateCount = () => {
      try {
        setUnreadInboxCount(countUnreadInboxMessages(getInboxMessages()));
      } catch {}
    };
    updateCount();
    fetchSharedInboxMessages().then(updateCount).catch(() => {});
    window.addEventListener('sellsolar_inbox_updated', updateCount);
    return () =>
      window.removeEventListener('sellsolar_inbox_updated', updateCount);
  }, []);

  const [pendingLeadsCount, setPendingLeadsCount] = useState(0);
  useEffect(() => {
    const updateLeads = () => {
      try {
        const reqs = getStoredInstallationRequests();
        setPendingLeadsCount(reqs.filter((r) => r.status === 'pending').length);
      } catch {}
    };
    updateLeads();
    window.addEventListener('sellsolar_installation_updated', updateLeads);
    return () =>
      window.removeEventListener('sellsolar_installation_updated', updateLeads);
  }, []);

  const [unreadQuotationsCount, setUnreadQuotationsCount] = useState(0);
  useEffect(() => {
    if (!isUserAdmin) {
      setUnreadQuotationsCount(0);
      return;
    }
    const updateQuotes = () => {
      fetchAdminQuotationDownloads()
        .then((res) => {
          const items = Array.isArray(res?.items) ? res.items : [];
          setUnreadQuotationsCount(items.filter((q) => isQuotationUnread(q)).length);
        })
        .catch(() => {});
    };
    const handleStorage = (ev) => {
      if (!ev.key || ev.key === QUOTATION_DOWNLOADS_KEY || ev.key === QUOTATION_SEEN_MAP_KEY) {
        updateQuotes();
      }
    };
    updateQuotes();
    window.addEventListener(QUOTATION_DOWNLOAD_EVENT, updateQuotes);
    window.addEventListener('sellsolar_inbox_updated', updateQuotes);
    window.addEventListener('storage', handleStorage);
    const pollId = setInterval(updateQuotes, 25000);
    return () => {
      window.removeEventListener(QUOTATION_DOWNLOAD_EVENT, updateQuotes);
      window.removeEventListener('sellsolar_inbox_updated', updateQuotes);
      window.removeEventListener('storage', handleStorage);
      clearInterval(pollId);
    };
  }, [isUserAdmin]);

  const h = (j) => {
    t(j);
    a(!1);
    o(!1);
    setIsMobileSearchOpen(!1);
  };
  const p = async () => {
    await d();
    t('home');
    o(!1);
    a(!1);
    setIsMobileSearchOpen(!1);
  };
  const y = [
    {
      label: "Today's Rates",
      page: 'prices',
      highlight: true,
    },
    {
      label: 'Load Calculator',
      page: 'calculator',
      isCalc: true,
    },
    {
      label: 'Verified Dealers',
      page: 'dealers',
    },
    {
      label: 'Verify Solar Plates',
      page: 'verification',
      isVerify: true,
    },
    {
      label: 'Request Complete Installation',
      page: 'install',
      isInstall: true,
    },
  ];

  const displayUserName = ((u?.full_name && !String(u.full_name).toLowerCase().includes('mudassir'))
    ? u.full_name
    : (isUserAdmin ? 'Admin' : (c?.email || 'User')));
  // Navbar chip shows first name only so the right cluster never overflows the viewport.
  const shortUserName = String(displayUserName).trim().split(/\s+/)[0] || 'User';
  const userInitial = shortUserName.charAt(0).toUpperCase();

  return jsxs('header', {
    className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      r
        ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md border-b border-gray-200/80 dark:border-gray-800'
        : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-800/50'
    }`,
    children: [
      settings?.topBannerEnabled !== false
        ? jsx('div', {
            className:
              'hidden lg:block bg-gray-950 text-gray-300 text-xs py-1.5 border-b border-gray-800',
            children: jsxs('div', {
              className: 'w-full max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6 flex items-center gap-3 overflow-hidden',
              children: [
                jsxs('div', {
                  className: 'flex items-center overflow-hidden whitespace-nowrap text-xs flex-1 min-w-0 group select-none',
                  children: [
                    jsx('style', {
                      dangerouslySetInnerHTML: { __html: `
                        @keyframes tickerSeamlessSlow {
                          0% { transform: translate3d(0, 0, 0); }
                          100% { transform: translate3d(-50%, 0, 0); }
                        }
                        .ticker-track-slow {
                          display: inline-flex;
                          align-items: center;
                          width: max-content;
                          animation: tickerSeamlessSlow 280s linear infinite;
                          will-change: transform;
                        }
                        .ticker-track-slow:hover,
                        .ticker-paused-state .ticker-track-slow {
                          animation-play-state: paused !important;
                        }
                      ` }
                    }),
                    jsxs('div', {
                      className: 'flex items-center gap-1.5 shrink-0 pr-3 border-r border-gray-800 bg-gray-950 z-10',
                      children: [
                        jsx(TrendingUp, { className: 'h-3.5 w-3.5 text-primary-400' }),
                        jsx('span', { className: 'font-bold text-gray-200 tracking-wider text-[11px]', children: 'LIVE RATES:' }),
                        jsx('button', {
                          type: 'button',
                          onClick: (e) => {
                            e.stopPropagation();
                            setIsTickerPaused(!isTickerPaused);
                          },
                          className: 'ml-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white border border-gray-700/80 inline-flex items-center gap-1 cursor-pointer transition-colors',
                          title: isTickerPaused ? 'Play scroll' : 'Pause scroll',
                          children: isTickerPaused
                            ? jsxs('span', {
                                className: 'inline-flex items-center gap-1',
                                children: [
                                  jsx(Play, { className: 'h-2.5 w-2.5 text-emerald-400 fill-emerald-400' }, 'ticker-play-icon'),
                                  jsx('span', { children: 'Play' }, 'ticker-play-text')
                                ]
                              })
                            : jsxs('span', {
                                className: 'inline-flex items-center gap-1',
                                children: [
                                  jsx(Pause, { className: 'h-2.5 w-2.5 text-amber-400' }, 'ticker-pause-icon'),
                                  jsx('span', { children: 'Pause' }, 'ticker-pause-text')
                                ]
                              })
                        })
                      ]
                    }),
                    jsx('div', {
                      className: `overflow-hidden flex-1 relative cursor-pointer pl-3 ${isTickerPaused ? 'ticker-paused-state' : ''}`,
                      onClick: () => h('prices'),
                      title: 'Hover to pause | Click to open Today’s Rates page',
                      children: jsx('div', {
                        className: 'ticker-track-slow font-semibold text-gray-300 flex items-center gap-3',
                        children: [...tickerItems, ...tickerItems].map((item, idx) =>
                          jsx(TickerEntry, { item }, `tk-${idx}`)
                        )
                      })
                    })
                  ]
                }),
                jsxs('div', {
                  className: 'flex items-center gap-2 xl:gap-3 2xl:gap-4 text-gray-400 font-medium shrink-0 whitespace-nowrap',
                  children: [
                    jsx('button', {
                      onClick: () => h('prices'),
                      className:
                        'hover:text-amber-400 transition-colors font-semibold cursor-pointer',
                      children: "Today's Rates",
                    }),
                    jsx('button', {
                      onClick: () => h('calculator'),
                      className: 'hover:text-white transition-colors cursor-pointer hidden lg:inline',
                      children: 'Load Calculator',
                    }),
                    jsx('button', {
                      onClick: () => h('install'),
                      className: 'hover:text-white transition-colors cursor-pointer hidden 2xl:inline',
                      children: 'Turnkey Installation',
                    }),
                    jsx('button', {
                      onClick: () => h('dealers'),
                      className: 'hover:text-white transition-colors cursor-pointer',
                      children: jsxs(Fragment, {
                        children: [
                          jsx('span', { className: 'hidden 2xl:inline', children: 'Verified Dealers' }),
                          jsx('span', { className: '2xl:hidden', children: 'Dealers' }),
                        ],
                      }),
                    }),
                    jsx('button', {
                      onClick: () => h('verification'),
                      className: 'hover:text-emerald-400 text-emerald-400/90 font-semibold transition-colors cursor-pointer flex items-center gap-1',
                      children: jsxs(Fragment, {
                        children: [
                          jsx('span', { className: 'hidden 2xl:inline', children: 'Verify Solar Plates' }),
                          jsx('span', { className: '2xl:hidden', children: 'Verify Plates' }),
                        ],
                      }),
                    }),
                    jsx('button', {
                      onClick: () => h('blog'),
                      className: 'hover:text-amber-400 text-amber-400/90 font-semibold transition-colors cursor-pointer flex items-center gap-1',
                      children: 'Solar Blog',
                    }),
                  ],
                }),
              ],
            }),
          })
        : null,

      jsx('div', {
        className: 'w-full max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6 overflow-x-clip',
        children: jsxs('div', {
          className:
            'flex h-16 min-w-0 items-center gap-1 sm:gap-2 lg:gap-2.5',
          children: [
            // Brand Logo
            jsxs('button', {
              onClick: () => h('home'),
              className: 'flex items-center gap-2 sm:gap-2.5 shrink-0 select-none cursor-pointer group text-left',
              title: "SellSolar - Pakistan's #1 Used Solar Marketplace",
              children: [
                jsx('div', {
                  className:
                    'flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-2xl bg-amber-400 text-white shadow-md shadow-amber-500/25 shrink-0 group-hover:scale-105 transition-transform',
                  children: settings?.logoUrl
                    ? jsx('img', {
                        src: settings.logoUrl,
                        alt: settings.siteTitle || 'SellSolar',
                        width: 24,
                        height: 24,
                        decoding: 'async',
                        className: 'h-6 w-6 object-contain',
                      })
                    : jsx(Sun, {
                        className: 'h-5 w-5 sm:h-5.5 sm:w-5.5 text-white',
                        strokeWidth: 2.6,
                      }),
                }),
                jsxs('div', {
                  className: 'flex flex-col justify-center leading-tight min-w-0',
                  children: [
                    jsxs('span', {
                      className:
                        'text-xl sm:text-2xl font-black tracking-tight text-gray-900 dark:text-white leading-none flex items-center',
                      children: [
                        'Sell',
                        jsx('span', {
                          className: 'text-amber-500',
                          children: 'Solar',
                        }),
                      ],
                    }),
                    jsx('span', {
                      className:
                        'hidden xl:block text-[10px] sm:text-[11px] font-semibold text-slate-500 dark:text-slate-400 tracking-tight leading-none mt-1 whitespace-nowrap',
                      children: settings?.headerTagline || "Pakistan's #1 Used Solar Marketplace",
                    }),
                  ],
                }),
              ],
            }),

            // Search Component (desktop navbar bar + mobile full overlay)
            jsx(GlobalNavbarSearch, {
              onSelectListing: (id) => {
                setIsMobileSearchOpen(!1);
                selList && selList(id);
              },
              onSearchSubmit: (filterObj) => {
                setIsMobileSearchOpen(!1);
                searchSub && searchSub(filterObj);
              },
              onNavigateToRates: ({ category = 'all', search = '', directRate = null } = {}) => {
                setIsMobileSearchOpen(!1);
                try {
                  window.sessionStorage.setItem('sellsolar_rates_focus', category || 'all');
                  if (search) window.sessionStorage.setItem('sellsolar_rates_search', search);
                  else window.sessionStorage.removeItem('sellsolar_rates_search');
                  if (directRate) window.sessionStorage.setItem('sellsolar_rates_direct', JSON.stringify(directRate));
                  else window.sessionStorage.removeItem('sellsolar_rates_direct');
                } catch {}
                h('prices');
                try {
                  window.dispatchEvent(
                    new CustomEvent('sellsolar:rates-focus', {
                      detail: { category: category || 'all', search, directRate },
                    })
                  );
                } catch {}
              },
              mobileOpen: isMobileSearchOpen,
              onCloseMobile: () => setIsMobileSearchOpen(!1),
              className:
                'hidden md:block flex-1 min-w-0 max-w-[120px] lg:max-w-[160px] xl:max-w-[200px] 2xl:max-w-[240px] mx-1 sm:mx-1.5 lg:mx-2',
            }),

            // Mid nav links — hide extras at smaller breakpoints; never clip labels
            jsxs('div', {
              className: 'hidden md:flex min-w-0 flex-1 items-center justify-end gap-1 lg:gap-1.5',
              children: [
                jsxs('button', {
                  onClick: () => h('prices'),
                  id: 'header-today-rates-btn',
                  className: `relative isolate overflow-visible flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 xl:px-3 py-1.5 text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer shrink-0 ${
                    e === 'prices'
                      ? 'bg-amber-500 text-white shadow-amber-500/25'
                      : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-900/60'
                  }`,
                  children: [
                    // WhatsApp-style pulse rings around the whole button
                    jsx('span', {
                      'aria-hidden': true,
                      className: 'pointer-events-none absolute inset-0 -z-10 rounded-lg bg-amber-400/50 animate-ping opacity-40',
                    }),
                    jsx('span', {
                      'aria-hidden': true,
                      className: 'pointer-events-none absolute -inset-1 -z-10 rounded-xl bg-amber-400/25 animate-pulse',
                    }),
                    jsxs('span', {
                      className: 'relative flex h-2 w-2 shrink-0',
                      children: [
                        jsx('span', {
                          className:
                            'absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75',
                        }),
                        jsx('span', {
                          className:
                            'relative inline-flex h-2 w-2 rounded-full bg-amber-500',
                        }),
                      ],
                    }),
                    jsx('span', {
                      className: 'relative z-10 whitespace-nowrap',
                      children: "Today's Rates",
                    }),
                    jsx('span', {
                      className: `relative z-10 hidden xl:inline rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                        e === 'prices'
                          ? 'bg-white/20 text-white'
                          : 'bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200'
                      }`,
                      children: 'LIVE',
                    }),
                  ],
                }),
                jsx('button', {
                  onClick: () => h('blog'),
                  id: 'header-blog-btn',
                  title: 'Blog',
                  className: `hidden lg:flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 xl:px-3 py-1.5 text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer shrink-0 ${
                    e === 'blog'
                      ? 'bg-amber-500 text-white shadow-amber-500/25'
                      : 'bg-amber-50/80 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-900/60'
                  }`,
                  children: jsxs(Fragment, {
                    children: [
                      jsx(BookOpen, {
                        className: `h-4 w-4 shrink-0 ${
                          e === 'blog'
                            ? 'text-white'
                            : 'text-amber-600 dark:text-amber-400'
                        }`,
                      }),
                      jsx('span', {
                        className: 'whitespace-nowrap hidden min-[1700px]:inline',
                        children: 'Blog',
                      }),
                    ],
                  }),
                }),
                jsx('button', {
                  onClick: () => h('calculator'),
                  title: 'Load Calculator',
                  className: `hidden lg:flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 xl:px-3 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
                    e === 'calculator'
                      ? 'bg-primary-500 text-white shadow-xs shadow-primary-500/20'
                      : 'bg-primary-50 dark:bg-primary-950/40 text-primary-800 dark:text-primary-300 border border-primary-200/70 dark:border-primary-800/60 hover:bg-primary-100 dark:hover:bg-primary-900/60'
                  }`,
                  children: jsxs(Fragment, {
                    children: [
                      jsx(Calculator, {
                        className: `h-4 w-4 shrink-0 ${
                          e === 'calculator'
                            ? 'text-white'
                            : 'text-primary-600 dark:text-primary-400'
                        }`,
                      }),
                      jsx('span', {
                        className: 'whitespace-nowrap hidden min-[1700px]:inline',
                        children: 'Load Calculator',
                      }),
                    ],
                  }),
                }),
                jsx('button', {
                  onClick: () => h('dealers'),
                  title: 'Dealers',
                  className: `hidden lg:flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 xl:px-3 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
                    e === 'dealers'
                      ? 'bg-sky-600 text-white shadow-xs shadow-sky-600/20'
                      : 'bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/60 hover:bg-sky-100 dark:hover:bg-sky-900/60'
                  }`,
                  children: jsxs(Fragment, {
                    children: [
                      jsx(Store, {
                        className: `h-4 w-4 shrink-0 ${
                          e === 'dealers'
                            ? 'text-white'
                            : 'text-sky-600 dark:text-sky-400'
                        }`,
                      }),
                      jsx('span', {
                        className: 'whitespace-nowrap hidden min-[1700px]:inline',
                        children: 'Dealers',
                      }),
                    ],
                  }),
                }),
                jsx('button', {
                  onClick: () => h('verification'),
                  title: 'Verify Plates',
                  className: `hidden lg:flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 xl:px-3 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
                    e === 'verification' || e === 'tier-1-verification' || e === 'panel-verification'
                      ? 'bg-emerald-600 text-white shadow-xs shadow-emerald-600/20'
                      : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                  }`,
                  children: jsxs(Fragment, {
                    children: [
                      jsx(ShieldCheck, {
                        className: `h-4 w-4 shrink-0 ${
                          e === 'verification' || e === 'tier-1-verification' || e === 'panel-verification'
                            ? 'text-white'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`,
                      }),
                      jsx('span', {
                        className: 'whitespace-nowrap hidden min-[1700px]:inline',
                        children: 'Verify Plates',
                      }),
                    ],
                  }),
                }),
                jsx('button', {
                  onClick: () => h('install'),
                  title: 'Installation',
                  className: `hidden lg:flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 xl:px-3 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
                    e === 'install'
                      ? 'bg-secondary-600 text-white shadow-xs shadow-secondary-600/20'
                      : 'bg-secondary-50 dark:bg-secondary-950/40 text-secondary-800 dark:text-secondary-300 border border-secondary-200/70 dark:border-secondary-800/60 hover:bg-secondary-100 dark:hover:bg-secondary-900/60'
                  }`,
                  children: jsxs(Fragment, {
                    children: [
                      jsx(Wrench, {
                        className: `h-4 w-4 shrink-0 ${
                          e === 'install'
                            ? 'text-white'
                            : 'text-secondary-600 dark:text-secondary-400'
                        }`,
                      }),
                      jsx('span', {
                        className: 'whitespace-nowrap hidden min-[1700px]:inline',
                        children: 'Installation',
                      }),
                    ],
                  }),
                }),
              ],
            }),

            // Right account cluster — always fully visible, never pushed off-screen by mid-nav
            jsxs('div', {
              className: 'hidden md:flex items-center gap-1.5 lg:gap-2 shrink-0 ml-auto',
              children: [
                jsx(ThemeRadioToggle, {
                  className: 'shrink-0',
                }),
                c
                  ? jsxs(Fragment, {
                      children: [
                        jsxs('button', {
                          onClick: () => h('post-ad'),
                          className:
                            'btn-primary inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold shadow-xs shrink-0 cursor-pointer whitespace-nowrap',
                          children: [
                            jsx(CirclePlus, {
                              className: 'h-4 w-4 shrink-0 hidden lg:flex',
                            }),
                            'Post Ad',
                          ],
                        }),
                        jsxs('div', {
                          className: 'relative shrink-0',
                          children: [
                            jsxs('button', {
                              onClick: () => o(!l),
                              className:
                                'flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 px-2 sm:px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer shrink-0',
                              children: [
                                jsx('div', {
                                  className:
                                    'flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-xs font-bold text-white shrink-0',
                                  children: userInitial,
                                }),
                                jsx('span', {
                                  className: 'hidden sm:inline whitespace-nowrap text-xs sm:text-sm font-semibold',
                                  title: displayUserName,
                                  children: shortUserName,
                                }),
                                isUserAdmin &&
                                  (unreadQuotationsCount > 0 || pendingLeadsCount > 0) &&
                                  jsx('span', {
                                    className:
                                      'px-1.5 py-0.2 rounded-full text-[10px] font-black bg-red-600 text-white animate-pulse',
                                    title: 'Unseen Admin Alerts',
                                    children: unreadQuotationsCount + pendingLeadsCount,
                                  }),
                                jsx(ChevronDown, {
                                  className: 'h-4 w-4 text-gray-400 shrink-0',
                                }),
                              ],
                            }),
                            l &&
                              jsxs('div', {
                                ref: userDropdownRef,
                                className:
                                  'absolute right-0 mt-2 w-56 animate-slide-down rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 py-2 shadow-xl z-50',
                                children: [
                                  jsxs('div', {
                                    className:
                                      'border-b border-gray-100 dark:border-gray-800 px-4 py-2',
                                    children: [
                                      jsx('p', {
                                        className:
                                          'text-sm font-bold text-gray-900 dark:text-white',
                                        children:
                                          ((u == null ? void 0 : u.full_name) && !String(u.full_name).toLowerCase().includes('mudassir')
                                            ? u.full_name
                                            : (isUserAdmin ? 'SellSolar Administrator' : 'User')),
                                      }),
                                      jsx('p', {
                                        className:
                                          'truncate text-xs text-gray-500 dark:text-gray-400',
                                        children:
                                          (c?.email ? (c.email.endsWith('@sellsolar.local') ? c.email.replace('@sellsolar.local', '') : c.email) : (u?.username || '')),
                                      }),
                                      (u == null ? void 0 : u.account_type) ===
                                        'dealer' &&
                                        jsx('span', {
                                          className:
                                            'mt-1 inline-block rounded-full bg-primary-100 dark:bg-primary-950/60 px-2 py-0.5 text-xs font-semibold text-primary-700 dark:text-primary-300',
                                          children: u.is_verified_dealer
                                            ? 'Verified Dealer'
                                            : 'Dealer',
                                        }),
                                    ],
                                  }),
                                  jsxs('button', {
                                    onClick: () => h('dashboard'),
                                    className:
                                      'flex w-full items-center justify-between px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer',
                                    children: [
                                      jsxs('div', {
                                        className: 'flex items-center gap-2',
                                        children: [
                                          jsx(LayoutDashboard, {
                                            className: 'h-4 w-4 text-amber-500',
                                          }),
                                          c?.email?.toLowerCase() === 'mudassir2k6@gmail.com' || u?.is_super_admin || u?.role === 'super_admin' || c?.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase()
                                            ? '👑 Super Admin Dashboard'
                                            : u?.is_admin || u?.role === 'admin'
                                            ? '🛡️ Admin Dashboard'
                                            : u?.role === 'dealer' || u?.is_dealer
                                            ? '🏪 Dealer Dashboard'
                                            : '📊 My Dashboard',
                                        ],
                                      }),
                                      isUserAdmin &&
                                        jsxs('div', {
                                          className: 'flex items-center gap-1',
                                          children: [
                                            unreadQuotationsCount > 0 &&
                                              jsx('span', {
                                                className:
                                                  'px-1.5 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white animate-pulse',
                                                children: `${unreadQuotationsCount} Quotes`,
                                              }),
                                            pendingLeadsCount > 0 &&
                                              jsx('span', {
                                                className:
                                                  'flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-black bg-indigo-600 text-white animate-pulse',
                                                children: `${pendingLeadsCount} Leads`,
                                              }),
                                          ],
                                        }),
                                    ],
                                  }),
                                  isUserAdmin &&
                                    jsxs('button', {
                                      onClick: () => h('inbox'),
                                      className:
                                        'flex w-full items-center justify-between px-4 py-2.5 text-sm font-medium text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/40 cursor-pointer',
                                      children: [
                                        jsxs('div', {
                                          className:
                                            'flex items-center gap-2',
                                          children: [
                                            jsx(MessageSquare, {
                                              className:
                                                'h-4 w-4 text-purple-500',
                                            }),
                                            'Admin Inquiries & Inbox',
                                          ],
                                        }),
                                        unreadInboxCount > 0 &&
                                          jsx('span', {
                                            className:
                                              'px-1.5 py-0.5 rounded-full text-[10px] font-black bg-rose-500 text-white',
                                            children: unreadInboxCount,
                                          }),
                                      ],
                                    }),
                                  jsxs('button', {
                                    onClick: () => h('password'),
                                    className:
                                      'flex w-full items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer',
                                    children: [
                                      jsx(Lock, {
                                        className: 'h-4 w-4 text-gray-400',
                                      }),
                                      'Change Password',
                                    ],
                                  }),
                                  jsxs('button', {
                                    onClick: () => h('post-ad'),
                                    className:
                                      'flex w-full items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer',
                                    children: [
                                      jsx(CirclePlus, {
                                        className: 'h-4 w-4 text-gray-400',
                                      }),
                                      'Post Ad',
                                    ],
                                  }),
                                  jsxs('button', {
                                    onClick: () => h('dealers'),
                                    className:
                                      'flex w-full items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer',
                                    children: [
                                      jsx(Store, {
                                        className: 'h-4 w-4 text-gray-400',
                                      }),
                                      'View Dealers',
                                    ],
                                  }),
                                  jsxs('button', {
                                    onClick: () => h('blog'),
                                    className:
                                      'flex w-full items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer',
                                    children: [
                                      jsx(BookOpen, {
                                        className: 'h-4 w-4 text-gray-400',
                                      }),
                                      'Solar Blog & Guides',
                                    ],
                                  }),
                                  jsxs('button', {
                                    onClick: p,
                                    className:
                                      'flex w-full items-center gap-2 border-t border-gray-100 dark:border-gray-800 px-4 py-2.5 text-sm font-medium text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-950/40 cursor-pointer',
                                    children: [
                                      jsx(LogOut, {
                                        className: 'h-4 w-4',
                                      }),
                                      'Sign Out',
                                    ],
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    })
                  : jsxs(Fragment, {
                      children: [
                        jsxs('button', {
                          onClick: () => h('login'),
                          id: 'header-signin-btn',
                          className:
                            'inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/90 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-750 hover:border-gray-300 dark:hover:border-gray-600 hover:text-primary-600 dark:hover:text-primary-400 transition-all shadow-2xs cursor-pointer shrink-0 active:scale-95 whitespace-nowrap',
                          children: [
                            jsx(User, {
                              className:
                                'h-4 w-4 text-gray-500 dark:text-gray-400 shrink-0',
                            }),
                            jsx('span', { children: 'Sign In' }),
                          ],
                        }),
                        jsxs('button', {
                          onClick: () => h('login'),
                          id: 'header-post-ad-btn',
                          className:
                            'btn-primary inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold shadow-xs shrink-0 cursor-pointer whitespace-nowrap',
                          children: [
                            jsx(CirclePlus, {
                              className: 'h-4 w-4 shrink-0',
                            }),
                            'Post Ad',
                          ],
                        }),
                      ],
                    }),
              ],
            }),

            // Mobile Top Bar Controls (md:hidden)
            // Perfectly spaced 4 action buttons on mobile: Search, Theme, User/Sign In, Hamburger
            jsxs('div', {
              className: 'flex md:hidden items-center gap-1 sm:gap-1.5 shrink-0',
              children: [
                // 1. Mobile Search Trigger (opens full search overlay)
                jsx('button', {
                  type: 'button',
                  onClick: () => setIsMobileSearchOpen(!0),
                  id: 'mobile-header-search-trigger',
                  className:
                    'flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100/90 dark:bg-gray-800/90 text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 active:scale-95 transition-all cursor-pointer',
                  'aria-label': 'Search solar equipment',
                  children: jsx(Search, { className: 'h-4 w-4' }),
                }),

                // 2. Mobile Theme Switcher
                jsx(ThemeRadioToggle, {
                  className: 'shrink-0',
                }),

                // 3. User Avatar or Sign In Icon Button
                c
                  ? jsx('button', {
                      type: 'button',
                      onClick: () => h('dashboard'),
                      id: 'mobile-header-profile-btn',
                      className:
                        'flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white font-bold text-xs shadow-xs active:scale-95 transition-all cursor-pointer',
                      'aria-label': 'Open Dashboard',
                      children: userInitial,
                    })
                  : jsx('button', {
                      type: 'button',
                      onClick: () => h('login'),
                      id: 'mobile-header-signin-btn',
                      className:
                        'flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:text-primary-600 active:scale-95 transition-all shadow-2xs cursor-pointer',
                      'aria-label': 'Sign In',
                      children: jsx(User, {
                        className: 'h-4 w-4 text-gray-600 dark:text-gray-300',
                      }),
                    }),

                // 4. Hamburger Menu Toggle Button
                jsx('button', {
                  ref: mobileToggleBtnRef,
                  type: 'button',
                  onClick: () => a(!s),
                  id: 'mobile-header-menu-toggle',
                  className:
                    'flex h-9 w-9 items-center justify-center rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 active:scale-95 transition-all cursor-pointer',
                  'aria-label': s
                    ? 'Close navigation menu'
                    : 'Open navigation menu',
                  children: s
                    ? jsx(X, { className: 'h-5 w-5' })
                    : jsx(Menu, { className: 'h-5 w-5' }),
                }),
              ],
            }),
          ],
        }),
      }),

      // Professional Mobile Drawer Menu (div:nth-of-type(3) & div:nth-of-type(4))
      s &&
        jsxs(Fragment, {
          children: [
            // Backdrop (div:nth-of-type(3))
            jsx('div', {
              id: 'mobile-navigation-backdrop',
              className:
                'fixed inset-0 top-16 bg-black/60 backdrop-blur-xs md:hidden z-40 transition-opacity animate-in fade-in duration-200',
              onClick: () => a(false),
              'aria-hidden': 'true',
            }),
            // Drawer Container (div:nth-of-type(4))
            jsx('div', {
              id: 'mobile-navigation-drawer',
              ref: mobileMenuRef,
              className:
                'fixed top-16 right-0 bottom-0 w-full sm:w-[380px] max-w-full bg-white dark:bg-gray-900 border-t sm:border-l border-gray-200/90 dark:border-gray-800 shadow-2xl md:hidden z-50 h-[calc(100dvh-4rem)] max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain flex flex-col animate-in slide-in-from-top-1 sm:slide-in-from-right duration-200',
              children: jsxs('div', {
                className: 'flex flex-col min-h-full pb-8',
                children: [
                  // 1. Drawer Header / Quick Dismiss Bar
                  jsxs('div', {
                    className:
                      'sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800/80',
                    children: [
                      jsxs('div', {
                        className: 'flex items-center gap-2.5',
                        children: [
                          jsx('div', {
                            className:
                              'flex h-7 w-7 items-center justify-center rounded-xl bg-amber-400 text-white shadow-xs shrink-0',
                            children: jsx(Sun, { className: 'h-4 w-4 text-white', strokeWidth: 2.6 }),
                          }),
                          jsxs('span', {
                            className:
                              'text-xs font-black tracking-tight text-gray-900 dark:text-white',
                            children: [
                              'Sell',
                              jsx('span', {
                                className: 'text-amber-500',
                                children: 'Solar',
                              }),
                              jsx('span', {
                                className: 'ml-1 text-[10px] font-semibold text-gray-400 dark:text-gray-500',
                                children: '• Menu',
                              }),
                            ],
                          }),
                        ],
                      }),
                      jsx('button', {
                        type: 'button',
                        onClick: () => a(false),
                        className:
                          'flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 active:scale-95 transition-all cursor-pointer',
                        'aria-label': 'Close menu',
                        children: jsx(X, { className: 'h-4 w-4' }),
                      }),
                    ],
                  }),

                  // 2. User Profile Section / Welcome Card
                  c
                    ? jsxs('div', {
                        className:
                          'p-4 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent dark:from-amber-500/10 dark:via-gray-900 dark:to-gray-900 border-b border-gray-200/70 dark:border-gray-800 flex items-center justify-between',
                        children: [
                          jsxs('div', {
                            className: 'flex items-center gap-3 min-w-0',
                            children: [
                              jsx('div', {
                                className:
                                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-amber-600 text-white font-black text-sm shadow-sm',
                                children: userInitial,
                              }),
                              jsxs('div', {
                                className: 'min-w-0 flex-1',
                                children: [
                                  jsx('h3', {
                                    className:
                                      'text-sm font-extrabold text-gray-900 dark:text-white break-words leading-snug',
                                    title: displayUserName,
                                    children: displayUserName === 'Admin' ? 'SellSolar Administrator' : displayUserName,
                                  }),
                                  jsx('p', {
                                    className:
                                      'text-xs text-gray-500 dark:text-gray-400 truncate',
                                    children:
                                      (c?.email ? (c.email.endsWith('@sellsolar.local') ? c.email.replace('@sellsolar.local', '') : c.email) : ''),
                                  }),
                                  jsx('span', {
                                    className:
                                      'inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300',
                                    children: isUserAdmin
                                      ? '🛡️ Admin Account'
                                      : u?.account_type === 'dealer' ||
                                        u?.is_dealer
                                      ? '🏪 Verified Dealer'
                                      : '👤 Member',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          jsx('button', {
                            onClick: () => h('dashboard'),
                            className:
                              'shrink-0 px-3 py-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 bg-white dark:bg-gray-800 rounded-lg border border-amber-200 dark:border-amber-800/80 shadow-2xs active:scale-95 transition-all cursor-pointer',
                            children: 'Dashboard →',
                          }),
                        ],
                      })
                    : jsxs('div', {
                        className:
                          'p-4 bg-gray-50 dark:bg-gray-900/90 border-b border-gray-200/70 dark:border-gray-800 flex items-center justify-between',
                        children: [
                          jsxs('div', {
                            children: [
                              jsx('h3', {
                                className:
                                  'text-sm font-extrabold text-gray-900 dark:text-white',
                                children: 'Welcome to SellSolar',
                              }),
                              jsx('p', {
                                className:
                                  'text-xs text-gray-500 dark:text-gray-400 mt-0.5',
                                children: settings?.headerTagline || "Pakistan's #1 Used Solar Marketplace",
                              }),
                            ],
                          }),
                          jsx('button', {
                            onClick: () => h('login'),
                            className:
                              'btn-primary text-xs px-3.5 py-1.5 font-bold shadow-2xs active:scale-95 cursor-pointer',
                            children: 'Sign In / Join',
                          }),
                        ],
                      }),

                  // 3. Post Free Ad CTA Banner
                  jsx('div', {
                    className:
                      'p-3.5 border-b border-gray-100 dark:border-gray-800',
                    children: jsxs('button', {
                      type: 'button',
                      onClick: () => h('post-ad'),
                      className:
                        'w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-extrabold text-sm shadow-md shadow-amber-500/20 active:scale-[0.99] transition-all cursor-pointer',
                      children: [
                        jsx(CirclePlus, {
                          className: 'h-5 w-5 shrink-0',
                        }),
                        jsx('span', {
                          children: 'Post Free Solar Ad (اشتہار لگائیں)',
                        }),
                      ],
                    }),
                  }),

                  // 4. Navigation Links Sections
                  jsxs('div', {
                    className: 'p-3 space-y-4',
                    children: [
                      // Section 1: Marketplace & Rates
                      jsxs('div', {
                        children: [
                          jsx('p', {
                            className:
                              'px-2 mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500',
                            children: 'Marketplace & Rates',
                          }),
                          jsxs('div', {
                            className: 'space-y-1',
                            children: [
                              // Today's Rates
                              jsxs('button', {
                                onClick: () => h('prices'),
                                className: `w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                                  e === 'prices'
                                    ? 'bg-amber-500 text-white shadow-xs'
                                    : 'bg-amber-50/80 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200/70 dark:border-amber-800/60'
                                }`,
                                children: [
                                  jsxs('div', {
                                    className: 'flex items-center gap-2.5',
                                    children: [
                                      jsxs('span', {
                                        className:
                                          'relative flex h-2.5 w-2.5 shrink-0',
                                        children: [
                                          jsx('span', {
                                            className:
                                              'absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75',
                                          }),
                                          jsx('span', {
                                            className:
                                              'relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500',
                                          }),
                                        ],
                                      }),
                                      jsx('span', {
                                        children: "Today's Solar Rates",
                                      }),
                                    ],
                                  }),
                                  jsx('span', {
                                    className:
                                      'rounded bg-amber-200 dark:bg-amber-900 px-1.5 py-0.5 text-[10px] font-black text-amber-900 dark:text-amber-100',
                                    children: 'LIVE',
                                  }),
                                ],
                              }),
                              // Browse All Listings
                              jsxs('button', {
                                onClick: () => h('home'),
                                className:
                                  'w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer',
                                children: [
                                  jsxs('div', {
                                    className: 'flex items-center gap-2.5',
                                    children: [
                                      jsx(Sun, {
                                        className:
                                          'h-4.5 w-4.5 text-amber-500',
                                      }),
                                      jsx('span', {
                                        children: 'Browse Solar Equipment',
                                      }),
                                    ],
                                  }),
                                  jsx(ChevronRight, {
                                    className: 'h-4 w-4 text-gray-400',
                                  }),
                                ],
                              }),
                              // Verified Dealers
                              jsxs('button', {
                                onClick: () => h('dealers'),
                                className:
                                  'w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer',
                                children: [
                                  jsxs('div', {
                                    className: 'flex items-center gap-2.5',
                                    children: [
                                      jsx(Store, {
                                        className:
                                          'h-4.5 w-4.5 text-amber-500',
                                      }),
                                      jsx('span', {
                                        children: 'Verified Solar Dealers',
                                      }),
                                    ],
                                  }),
                                  jsx(ChevronRight, {
                                    className: 'h-4 w-4 text-gray-400',
                                  }),
                                ],
                              }),
                              // Solar Blog & Guides
                              jsxs('button', {
                                onClick: () => {
                                  a(false);
                                  h('blog');
                                },
                                className: `w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                                  e === 'blog'
                                    ? 'bg-amber-500 text-white font-bold'
                                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`,
                                children: [
                                  jsxs('div', {
                                    className: 'flex items-center gap-2.5',
                                    children: [
                                      jsx(BookOpen, {
                                        className: `h-4.5 w-4.5 ${
                                          e === 'blog'
                                            ? 'text-white'
                                            : 'text-amber-500'
                                        }`,
                                      }),
                                      jsx('span', {
                                        children: 'Solar Blog & Guides',
                                      }),
                                    ],
                                  }),
                                  jsx(ChevronRight, {
                                    className: `h-4 w-4 ${
                                      e === 'blog'
                                        ? 'text-white/80'
                                        : 'text-gray-400'
                                    }`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),

                      // Section 2: Smart Tools & Services
                      jsxs('div', {
                        children: [
                          jsx('p', {
                            className:
                              'px-2 mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500',
                            children: 'Calculators & Services',
                          }),
                          jsxs('div', {
                            className: 'space-y-1',
                            children: [
                              // Solar Calculator
                              jsxs('button', {
                                onClick: () => h('calculator'),
                                className: `w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                                  e === 'calculator'
                                    ? 'bg-amber-500 text-white shadow-xs'
                                    : 'bg-primary-50/80 dark:bg-primary-950/40 text-primary-900 dark:text-primary-200 border border-primary-200/70 dark:border-primary-800/60'
                                }`,
                                children: [
                                  jsxs('div', {
                                    className: 'flex items-center gap-2.5',
                                    children: [
                                      jsx(Calculator, {
                                        className:
                                          'h-4.5 w-4.5 text-primary-600 dark:text-primary-400',
                                      }),
                                      jsx('span', {
                                        children:
                                          'Solar Load & System Calculator',
                                      }),
                                    ],
                                  }),
                                  jsx(ChevronRight, {
                                    className: 'h-4 w-4 text-gray-400',
                                  }),
                                ],
                              }),
                              // Tier-1 Panels Verification
                              jsxs('button', {
                                onClick: () => h('verification'),
                                className: `w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                                  e === 'verification' || e === 'tier-1-verification' || e === 'panel-verification'
                                    ? 'bg-emerald-600 text-white font-bold'
                                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`,
                                children: [
                                  jsxs('div', {
                                    className: 'flex items-center gap-2.5',
                                    children: [
                                      jsx(ShieldCheck, {
                                        className:
                                          'h-4.5 w-4.5 text-emerald-500',
                                      }),
                                      jsx('span', {
                                        children:
                                          'Verify Solar Plates',
                                      }),
                                    ],
                                  }),
                                  jsx(ChevronRight, {
                                    className: 'h-4 w-4 text-gray-400',
                                  }),
                                ],
                              }),
                              // Turnkey Installation
                              jsxs('button', {
                                onClick: () => h('install'),
                                className:
                                  'w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer',
                                children: [
                                  jsxs('div', {
                                    className: 'flex items-center gap-2.5',
                                    children: [
                                      jsx(Wrench, {
                                        className:
                                          'h-4.5 w-4.5 text-secondary-600 dark:text-secondary-400',
                                      }),
                                      jsx('span', {
                                        children:
                                          'Complete Turnkey Installation',
                                      }),
                                    ],
                                  }),
                                  jsx(ChevronRight, {
                                    className: 'h-4 w-4 text-gray-400',
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),

                      // Section 3: Theme Toggle Row in Drawer
                      jsxs('div', {
                        className: 'pt-2 border-t border-gray-100 dark:border-gray-800',
                        children: [
                          jsx('p', {
                            className:
                              'px-2 mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500',
                            children: 'Display Preferences',
                          }),
                          jsxs('div', {
                            className: 'flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200/60 dark:border-gray-800',
                            children: [
                              jsx('span', {
                                className: 'text-sm font-medium text-gray-700 dark:text-gray-300',
                                children: 'Appearance',
                              }),
                              jsx(ThemeRadioToggle, {
                                className: 'shrink-0',
                              }),
                            ],
                          }),
                        ],
                      }),

                      // Section 4: Account & Security
                      jsxs('div', {
                        className:
                          'pt-2 border-t border-gray-100 dark:border-gray-800',
                        children: [
                          jsx('p', {
                            className:
                              'px-2 mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-500',
                            children: 'Account & Security',
                          }),
                          c
                            ? jsxs('div', {
                                className: 'space-y-1',
                                children: [
                                  // Dashboard
                                  jsxs('button', {
                                    onClick: () => h('dashboard'),
                                    className:
                                      'w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer',
                                    children: [
                                      jsxs('div', {
                                        className:
                                          'flex items-center gap-2.5',
                                        children: [
                                          jsx(LayoutDashboard, {
                                            className:
                                              'h-4.5 w-4.5 text-amber-500',
                                          }),
                                          jsx('span', {
                                            children:
                                              c?.email?.toLowerCase() === 'mudassir2k6@gmail.com' || u?.is_super_admin || u?.role === 'super_admin' || c?.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase()
                                                ? '👑 Super Admin Dashboard'
                                                : u?.is_admin ||
                                                  u?.role === 'admin'
                                                ? '🛡️ Admin Dashboard'
                                                : u?.role === 'dealer' ||
                                                  u?.is_dealer
                                                ? '🏪 Dealer Dashboard'
                                                : '📊 My Dashboard',
                                          }),
                                        ],
                                      }),
                                      jsxs('div', {
                                        className: 'flex items-center gap-1.5',
                                        children: [
                                          isUserAdmin &&
                                            unreadQuotationsCount > 0 &&
                                            jsx('span', {
                                              className:
                                                'px-1.5 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white animate-pulse',
                                              children: `${unreadQuotationsCount} Quotes`,
                                            }),
                                          jsx(ChevronRight, {
                                            className: 'h-4 w-4 text-gray-400',
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  // Admin Inbox (if admin)
                                  isUserAdmin &&
                                    jsxs('button', {
                                      onClick: () => h('inbox'),
                                      className:
                                        'w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-all cursor-pointer',
                                      children: [
                                        jsxs('div', {
                                          className:
                                            'flex items-center gap-2.5',
                                          children: [
                                            jsx(MessageSquare, {
                                              className:
                                                'h-4.5 w-4.5 text-purple-500',
                                            }),
                                            jsx('span', {
                                              children:
                                                'Admin Inbox & Inquiries',
                                            }),
                                          ],
                                        }),
                                        unreadInboxCount > 0 &&
                                          jsx('span', {
                                            className:
                                              'px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-500 text-white',
                                            children: unreadInboxCount,
                                          }),
                                      ],
                                    }),
                                  // Change Password
                                  jsxs('button', {
                                    onClick: () => h('password'),
                                    className:
                                      'w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer',
                                    children: [
                                      jsxs('div', {
                                        className:
                                          'flex items-center gap-2.5',
                                        children: [
                                          jsx(Lock, {
                                            className:
                                              'h-4.5 w-4.5 text-gray-400',
                                          }),
                                          jsx('span', {
                                            children: 'Change Password',
                                          }),
                                        ],
                                      }),
                                      jsx(ChevronRight, {
                                        className: 'h-4 w-4 text-gray-400',
                                      }),
                                    ],
                                  }),
                                  // Sign Out
                                  jsxs('button', {
                                    onClick: p,
                                    className:
                                      'w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all cursor-pointer mt-2',
                                    children: [
                                      jsx(LogOut, {
                                        className: 'h-4.5 w-4.5',
                                      }),
                                      jsx('span', {
                                        children: 'Sign Out',
                                      }),
                                    ],
                                  }),
                                ],
                              })
                            : jsxs('div', {
                                className: 'space-y-1.5',
                                children: [
                                  jsxs('button', {
                                    onClick: () => h('login'),
                                    className:
                                      'w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 transition-all cursor-pointer',
                                    children: [
                                      jsxs('div', {
                                        className:
                                          'flex items-center gap-2.5',
                                        children: [
                                          jsx(User, {
                                            className:
                                              'h-4.5 w-4.5 text-primary-600',
                                          }),
                                          jsx('span', {
                                            children:
                                              'Sign In to Your Account',
                                          }),
                                        ],
                                      }),
                                      jsx(ChevronRight, {
                                        className:
                                          'h-4 w-4 text-primary-500',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                        ],
                      }),
                    ],
                  }),

                  // 5. Professional Trust & Customer Support Notice (No exposed raw phone/WhatsApp)
                  jsxs('div', {
                    className:
                      'mt-auto p-4 bg-gray-50/90 dark:bg-gray-900 border-t border-gray-200/60 dark:border-gray-800 text-center space-y-1',
                    children: [
                      jsxs('div', {
                        className: 'flex items-center justify-center gap-1.5 text-xs font-bold text-gray-700 dark:text-gray-300',
                        children: [
                          jsx(BadgeCheck, { className: 'h-4 w-4 text-amber-500 shrink-0' }),
                          jsx('span', { children: settings?.headerTagline || "Pakistan's #1 Used Solar Marketplace" }),
                        ],
                      }),
                      jsx('p', {
                        className: 'text-[10px] text-gray-500 dark:text-gray-400 font-medium',
                        children: 'Buy and Sell Solar Panels, Inverters, Batteries and Systems',
                      }),
                      jsx('p', {
                        className:
                          'text-[11px] text-gray-500 dark:text-gray-400',
                        children:
                          'Support & Inquiries: Available Mon–Sat 9am–6pm • Online Helpdesk',
                      }),
                      jsx('p', {
                        className:
                          'text-[10px] text-gray-400 dark:text-gray-500 pt-0.5',
                        children: '© 2026 SellSolar.pk • All Rights Reserved',
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
    ],
  });
}const Zy=[{
  value:"",label:"All",icon:Search
},{
  value:"panel",label:"Panels",icon:Sun
},{
  value:"inverter",label:"Inverters",icon:Zap
},{
  value:"battery",label:"Batteries",icon:BatteryCharging
},{
  value:"complete_system",label:"Systems",icon:Boxes
},{
  value:"services",label:"Services",icon:Wrench
},{
  value:"electric_equipment",label:"Electric Equipment",icon:Zap
},{
  value:"earthing",label:"Earthing",icon:ShieldCheck
},{
  value:"others",label:"Others",icon:Package
}],ex=["","Lahore","Karachi","Islamabad","Rawalpindi","Faisalabad","Multan","Gujranwala","Peshawar","Sialkot","Quetta"],tx=["",...Array.from(new Set(["Longi","Canadian Solar","Jinko","Trina","Inverex","Tesla","Homage","Phoenix","Osaka","AGS","Crown",...BRANDS]))],rx=[{
  value:"",label:"Any Condition"
},{
  value:"new",label:"New"
},{
  value:"used",label:"Used"
}];
function nx({
  filters:t,onFilterChange:e,onSearch:r,onReset:n,onNavigatePrices:np,onNavigateCalculator:nc,onNavigateDealers:nd,onNavigateInstallation:ni,onNavigatePricing:npr,onNavigateVerification:nvf
}){
  const { settings } = useSiteSettings();
  const heroCms = settings?.homePageCms?.hero;
  const [moreFiltersOpen, setMoreFiltersOpen] = useState(() => Boolean(t.brand || t.condition || t.minPrice || t.maxPrice));
  const activeExtraFiltersCount = [t.brand, t.condition, t.minPrice, t.maxPrice].filter(Boolean).length;

  const popularSearches = [
    "Used Solar Plates",
    "Used Solar Inverters",
    "Solar Plates Price",
    "Sell Used Solar",
    "Calculate Solar Load",
    "Solar Authorised Dealers",
    "550W Solar Plates",
    "Inverex 6kW",
    "Used Batteries"
  ];

  const categoryScrollRef = useRef(null);
  const searchTabsScrollRef = useRef(null);

  const scrollCategoryTrack = (direction) => {
    if (categoryScrollRef.current) {
      const scrollAmount = direction === "left" ? -220 : 220;
      categoryScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const scrollSearchTabs = (direction) => {
    if (searchTabsScrollRef.current) {
      const scrollAmount = direction === "left" ? -180 : 180;
      searchTabsScrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const handlePopularClick = (term) => {
    e("query", term);
    setTimeout(() => {
      r();
      const el = document.getElementById("listings");
      el && el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return jsxs("section",{
    className:"relative overflow-x-clip pt-24 sm:pt-28 lg:pt-32 pb-4 sm:pb-5 border-b border-gray-200/60 dark:border-gray-800 transition-colors",children:[
      jsxs("div",{
        className:"absolute inset-0 -z-10",children:[
          heroCms?.heroImageUrl ? jsx("div", {
            className: "absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-15 transition-opacity",
            style: { backgroundImage: `url(${heroCms.heroImageUrl})` }
          }) : null,
          jsx("div",{
            className:"absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors"
          }),
          jsx("div",{
            className:"absolute inset-0 bg-grid opacity-30 dark:opacity-15"
          }),
          jsx("div",{
            className:"absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-300/20 dark:bg-primary-500/10 blur-3xl"
          }),
          jsx("div",{
            className:"absolute -left-32 top-64 h-96 w-96 rounded-full bg-secondary-300/15 dark:bg-secondary-500/10 blur-3xl"
          })
        ]
      }),
      jsxs("div",{
        className:"container-page",children:[
          jsxs("div",{
            className:"relative",children:[
          jsxs("div",{
            className:"mx-auto max-w-3xl text-center px-1 sm:px-0",children:[
              jsxs("div",{
                className:"mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary-50 dark:bg-primary-950/60 border border-primary-200/80 dark:border-primary-800/60 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold text-primary-700 dark:text-primary-300 shadow-2xs",children:[
                  jsx(TrendingUp,{ className:"h-3 w-3 text-primary-600 dark:text-primary-400" }),
                  heroCms?.badgeText || "Pakistan's #1 Solar Marketplace — New & Used Solar"
                ]
              }),
              jsx("h1",{
                className:"text-balance text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-snug",
                children: heroCms?.heading || "Solar Plates, Inverters & Batteries in Pakistan — Buy & Sell New or Used"
              }),
              jsx("p",{
                className:"mx-auto mt-1 sm:mt-1.5 max-w-xl text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed",
                children: heroCms?.subheading || "Compare today's solar plate prices in Pakistan, buy or sell new and used solar panels, hybrid inverters, and lithium batteries. Post free ads across Lahore, Karachi, Islamabad & nationwide."
              }),
              npr?jsxs("button",{
                type:"button",
                onClick:npr,
                className:"mt-2 inline-flex items-center gap-1.5 rounded-full border border-violet-200 dark:border-violet-800 bg-violet-50/80 dark:bg-violet-950/40 px-3 py-1 text-[10px] sm:text-[11px] font-bold text-violet-800 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/50 transition-colors",
                children:[jsx(Megaphone,{ className:"h-3 w-3"}),"Advertise here — view packages"]
              }):null,
              (nc||np||nd)&&jsxs("div",{
                className:"mt-2.5 flex flex-wrap items-center justify-center gap-2",children:[
                  np?jsxs("button",{
                    onClick:np,className:"inline-flex items-center gap-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-all shadow-2xs cursor-pointer",children:[
                      jsx(Zap,{ className:"h-3 w-3 fill-amber-500 text-amber-500" }),
                      "Today's Rates (" + (MARKET_SUMMARY?.panelsPerWattAvg || "Rs 33.50 – 43.50 / W") + ")",
                      jsx(ArrowRight,{ className:"h-2.5 w-2.5" })
                    ]
                  }):null,
                  nc?jsxs("button",{
                    onClick:nc,className:"inline-flex items-center gap-1 rounded-lg bg-primary-50 dark:bg-primary-950/40 border border-primary-200/80 dark:border-primary-800/60 px-2.5 py-1 text-[11px] font-bold text-primary-800 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/60 transition-all shadow-2xs cursor-pointer",children:[
                      jsx(Calculator,{ className:"h-3 w-3 text-primary-600 dark:text-primary-400" }),
                      "Load Calculator",
                      jsx(ArrowRight,{ className:"h-2.5 w-2.5" })
                    ]
                  }):null,
                  nc?jsxs("button",{
                    type:"button",
                    onClick:()=>{
                      try{ sessionStorage.setItem("sellsolar_quote_focus","pdf"); }catch{}
                      nc();
                    },
                    className:"inline-flex items-center gap-1 rounded-lg bg-amber-500 hover:bg-amber-600 px-2.5 py-1 text-[11px] font-extrabold text-white transition-all shadow-xs cursor-pointer",children:[
                      jsx(Download,{ className:"h-3 w-3" }),
                      "Get Quotation (PDF)",
                      jsx(ArrowRight,{ className:"h-2.5 w-2.5" })
                    ]
                  }):null,
                  nd?jsxs("button",{
                    onClick:nd,className:"inline-flex items-center gap-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all shadow-2xs cursor-pointer",children:[
                      jsx(Store,{ className:"h-3 w-3 text-emerald-600 dark:text-emerald-400" }),
                      "Verified Dealers (80+)",
                      jsx(ArrowRight,{ className:"h-2.5 w-2.5" })
                    ]
                  }):null
                ]
              })
            ]
          }),
          jsx(HeroSideRatesCard,{ onOpenRates:np }),
          jsx(HeroSideAdCard,{ onAdvertise:npr, onVerifyPlates:nvf })
            ]
          }),
          jsx("div",{
            className:"mx-auto mt-3.5 sm:mt-4 max-w-5xl lg:max-w-6xl w-full",children:jsxs("div",{
              className:"card overflow-hidden border border-gray-200/90 dark:border-gray-800 shadow-xl dark:bg-gray-900",children:[
                jsxs("div",{
                  className:"relative flex items-center border-b border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/90 px-1",children:[
                    jsx("button",{
                      type:"button",
                      onClick:()=>scrollSearchTabs("left"),
                      "aria-label":"Scroll categories left",
                      title:"Scroll left (بائیں اسکرول کریں)",
                      className:"flex items-center justify-center h-8 w-8 sm:h-7 sm:w-7 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-gray-700 active:scale-90 transition-all shadow-md border border-gray-300 dark:border-gray-700 shrink-0 z-10 cursor-pointer",
                      children:jsx(ChevronLeft,{ className:"h-4 w-4 text-primary-600 dark:text-primary-400" })
                    }),
                    jsx("div",{
                      ref:searchTabsScrollRef,
                      className:"flex-1 flex gap-1 overflow-x-auto p-1.5 sm:p-2 scrollbar-none scroll-smooth",children:Zy.map(s=>{
                        const a=s.icon,l=t.category===s.value;
                        return jsxs("button",{
                          onClick:()=>{
                            e("category",s.value);
                            // Show the results straight away (same behaviour as the category cards below).
                            setTimeout(()=>{ const el=document.getElementById("listings"); el&&el.scrollIntoView({ behavior:"smooth", block:"start" }); },60);
                          },className:`flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                            l?"bg-primary-500 text-white shadow-xs":"text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800 border border-transparent"
                          }`,children:[
                            jsx(a,{ className:"h-4 w-4" }),
                            s.label
                          ]
                        },s.value||"all")
                      })
                    }),
                    jsx("button",{
                      type:"button",
                      onClick:()=>scrollSearchTabs("right"),
                      "aria-label":"Scroll categories right",
                      title:"Scroll right (دائیں اسکرول کریں)",
                      className:"flex items-center justify-center h-8 w-8 sm:h-7 sm:w-7 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-gray-700 active:scale-90 transition-all shadow-md border border-gray-300 dark:border-gray-700 shrink-0 z-10 cursor-pointer",
                      children:jsx(ChevronRight,{ className:"h-4 w-4 text-primary-600 dark:text-primary-400" })
                    })
                  ]
                }),
                jsxs("div",{
                  className:"p-3 sm:p-4",children:[
                    jsxs("div",{
                      className:"flex flex-col sm:flex-row gap-2 items-stretch",children:[
                        jsxs("div",{
                          className:"relative flex-1",children:[
                            jsx(Search,{ className:"absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" }),
                            jsx("input",{
                              type:"text",
                              placeholder:"Search solar panels, inverters, batteries (e.g. Longi 585W, Inverex 6kW)...",
                              value:t.query,
                              onChange:s=>e("query",s.target.value),
                              onKeyDown:s=>s.key==="Enter"&&r(),
                              className:"w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 py-2.5 pl-10 pr-4 text-xs sm:text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-950"
                            })
                          ]
                        }),
                        jsxs("div",{
                          className:"relative sm:w-44 shrink-0",children:[
                            jsx(MapPin,{ className:"absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400 pointer-events-none" }),
                            jsx("select",{
                              value:t.city,
                              onChange:s=>e("city",s.target.value),
                              className:"w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 py-2.5 pl-8 pr-7 text-xs sm:text-sm text-gray-900 dark:text-gray-100 transition-all focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-950 font-medium",
                              children:ex.map(s=>jsx("option",{
                                value:s,children:s||"All Pakistan"
                              },s||"all-cities"))
                            })
                          ]
                        }),
                        jsxs("button",{
                          onClick:r,
                          className:"btn-primary px-5 py-2.5 text-xs sm:text-sm font-bold shrink-0 shadow-xs flex items-center justify-center gap-1.5",children:[
                            jsx(Search,{ className:"h-4 w-4" }),
                            "Search"
                          ]
                        })
                      ]
                    }),
                    jsxs("div",{
                      className:"mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-gray-100 dark:border-gray-800 text-xs",children:[
                        jsxs("button",{
                          type:"button",
                          onClick:()=>setMoreFiltersOpen(prev=>!prev),
                          className:`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors font-medium ${
                            moreFiltersOpen || activeExtraFiltersCount > 0
                              ? "bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 border border-primary-200/80 dark:border-primary-800/60"
                              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                          }`,
                          children:[
                            jsx(SlidersHorizontal,{ className:"h-3.5 w-3.5" }),
                            "Filters (Brand, Condition, Price)",
                            activeExtraFiltersCount > 0 && jsx("span",{
                              className:"ml-1 rounded-full bg-primary-500 text-white px-1.5 py-0.2 text-[10px] font-bold",
                              children:activeExtraFiltersCount
                            }),
                            jsx(ChevronDown,{ className:`h-3 w-3 transition-transform ${moreFiltersOpen?"rotate-180":""}` })
                          ]
                        }),
                        (activeExtraFiltersCount > 0 || t.city || t.query || t.category) && jsx("button",{
                          type:"button",
                          onClick:n,
                          className:"text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 font-medium transition-colors text-[11px]",
                          children:"Clear Filters"
                        })
                      ]
                    }),
                    moreFiltersOpen && jsxs("div",{
                      className:"mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 grid grid-cols-2 sm:grid-cols-4 gap-2.5 animate-fadeIn",children:[
                        jsxs("div",{
                          children:[
                            jsx("label",{ className:"mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400", children:"Brand" }),
                            jsx("select",{
                              value:t.brand,onChange:s=>e("brand",s.target.value),className:"select-field text-xs py-2",children:tx.map(s=>jsx("option",{
                                value:s,children:s||"All Brands"
                              },s||"all-brands"))
                            })
                          ]
                        }),
                        jsxs("div",{
                          children:[
                            jsx("label",{ className:"mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400", children:"Condition" }),
                            jsx("select",{
                              value:t.condition,onChange:s=>e("condition",s.target.value),className:"select-field text-xs py-2",children:rx.map(s=>jsx("option",{
                                value:s.value,children:s.label
                              },s.value||"any-cond"))
                            })
                          ]
                        }),
                        jsxs("div",{
                          className:"col-span-2 sm:col-span-2",children:[
                            jsx("label",{ className:"mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400", children:"Price Range (PKR)" }),
                            jsxs("div",{
                              className:"flex items-center gap-1.5",children:[
                                jsx("input",{
                                  type:"number",placeholder:"Min PKR",value:t.minPrice,onChange:s=>e("minPrice",s.target.value),className:"input-field text-xs py-2"
                                }),
                                jsx("span",{ className:"text-gray-400 text-xs", children:"-" }),
                                jsx("input",{
                                  type:"number",placeholder:"Max PKR",value:t.maxPrice,onChange:s=>e("maxPrice",s.target.value),className:"input-field text-xs py-2"
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                jsxs("div",{
                  className:"border-t border-gray-200/70 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/90 px-3.5 py-2 text-xs flex flex-wrap items-center gap-1.5",children:[
                    jsx("span",{ className:"font-bold text-gray-500 dark:text-gray-400 text-[11px] mr-1", children:"Popular:" }),
                    popularSearches.map(term=>jsx("button",{
                      type:"button",onClick:()=>handlePopularClick(term),className:"rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-2 py-0.5 text-[11px] font-medium text-gray-700 dark:text-gray-300 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors shadow-2xs",children:term
                    },term))
                  ]
                })
              ]
            })
          }),

        ]
      })
    ]
  });
}function PakWheelsSellCards({ onPostAd, onInstall, onNavigate }) {
  const openQuotationPdfFlow = () => {
    try {
      sessionStorage.setItem("sellsolar_quote_focus", "pdf");
    } catch {}
    onNavigate && onNavigate("calculator");
  };

  const items = [
    {
      id: 'sell',
      title: 'Sell Used Solar (Post Free Ad)',
      desc: 'Sell used solar plates, inverters & batteries fast',
      cta: 'Sell Used Solar',
      icon: CirclePlus,
      color: 'from-amber-500 to-amber-600',
      action: () => onPostAd && onPostAd()
    },
    {
      id: 'quote',
      title: 'Get Solar Quotation (PDF)',
      desc: 'Calculate load & download itemized A4 PDF quote',
      cta: 'Get PDF Quote',
      icon: Download,
      color: 'from-blue-500 to-indigo-600',
      action: openQuotationPdfFlow
    },
    {
      id: 'calc',
      title: 'Solar Load Calculator',
      desc: 'Instant kW sizing, panel count & battery backup',
      cta: 'Calculate kW',
      icon: Calculator,
      color: 'from-primary-500 to-primary-600',
      action: () => onNavigate && onNavigate('calculator')
    },
    {
      id: 'install',
      title: 'Request Installation',
      desc: 'Net-Metering & PEC certified solar installers',
      cta: 'Hire Installer',
      icon: Wrench,
      color: 'from-emerald-500 to-emerald-600',
      action: () => (onInstall ? onInstall() : (onNavigate && onNavigate('install')))
    }
  ];

  return jsx("section", {
    className: "bg-gray-50/70 dark:bg-gray-900/50 border-b border-gray-200/60 dark:border-gray-800 transition-colors",
    children: jsxs("div", {
      className: "container-page py-3 space-y-2.5",
      children: [
        jsx("div", {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
          children: items.map((item) => (
            jsxs("button", {
              type: "button",
              onClick: item.action,
              className: "group flex items-center gap-2.5 p-2.5 sm:p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-primary-400 dark:hover:border-primary-600 hover:shadow-xs transition-all text-left w-full cursor-pointer",
              children: [
                jsx("div", {
                  className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-xs`,
                  children: jsx(item.icon, { className: "h-4 w-4" })
                }),
                jsxs("div", {
                  className: "flex-1 min-w-0",
                  children: [
                    jsx("div", { className: "text-xs font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-tight truncate", children: item.title }),
                    jsx("div", { className: "text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 leading-tight truncate", children: item.desc })
                  ]
                }),
                jsxs("span", {
                  className: "shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/60 px-2 py-0.5 rounded-lg border border-primary-200/60 dark:border-primary-800/60",
                  children: [item.cta, jsx(ArrowRight, { className: "h-2.5 w-2.5" })]
                })
              ]
            }, item.id)
          ))
        }),
        jsxs("div", {
          className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-3 rounded-2xl border border-amber-200/90 dark:border-amber-900/60 bg-gradient-to-r from-amber-50/90 via-white to-blue-50/70 dark:from-amber-950/30 dark:via-gray-900 dark:to-blue-950/20 px-4 py-3 shadow-2xs",
          children: [
            jsxs("div", {
              className: "flex items-start sm:items-center gap-3",
              children: [
                jsx("div", {
                  className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs",
                  children: jsx(FileText, { className: "h-4.5 w-4.5" })
                }),
                jsxs("div", {
                  children: [
                    jsxs("div", {
                      className: "flex flex-wrap items-center gap-2",
                      children: [
                        jsx("span", {
                          className: "text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white",
                          children: "Need a Solar System Quotation (PDF)?"
                        }),
                        jsx("span", {
                          className: "rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300",
                          children: "Free Instant Download"
                        })
                      ]
                    }),
                    jsxs("div", {
                      className: "mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-600 dark:text-gray-300",
                      children: [
                        jsx("span", { children: "1. Enter monthly bill or home appliances" }),
                        jsx("span", { className: "text-gray-300 dark:text-gray-600", children: "→" }),
                        jsx("span", { children: "2. Review kW size & live daily rates" }),
                        jsx("span", { className: "text-gray-300 dark:text-gray-600", children: "→" }),
                        jsxs("span", {
                          children: [
                            "3. Click ",
                            jsx("strong", { className: "text-gray-900 dark:text-white", children: "\"Download Quotation PDF\"" })
                          ]
                        })
                      ]
                    })
                  ]
                })
              ]
            }),
            jsxs("button", {
              type: "button",
              onClick: openQuotationPdfFlow,
              className: "shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs transition-all cursor-pointer w-full md:w-auto justify-center",
              children: [
                jsx(Download, { className: "h-3.5 w-3.5" }),
                "Get Quotation PDF",
                jsx(ArrowRight, { className: "h-3.5 w-3.5" })
              ]
            })
          ]
        })
      ]
    })
  });
}

const sx=[{
  value:"panel",icon:Sun,desc:"Solar plates & TopCon panels",gradient:"from-primary-500 to-primary-600",count:"240+ Ads"
},{
  value:"inverter",icon:Zap,desc:"Hybrid, off-grid & on-grid inverters",gradient:"from-accent-500 to-accent-600",count:"150+ Ads"
},{
  value:"battery",icon:BatteryCharging,desc:"Lithium LiFePO4 & tubular batteries",gradient:"from-secondary-500 to-secondary-600",count:"95+ Ads"
},{
  value:"complete_system",icon:Boxes,desc:"Full solar packages with net-metering",gradient:"from-amber-500 to-amber-600",count:"60+ Ads"
},{
  value:"services",icon:Wrench,desc:"Solar installation, cleaning, repair & net-metering services",gradient:"from-emerald-500 to-emerald-600",count:"Services"
},{
  value:"electric_equipment",icon:Zap,desc:"Breakers, cables, UPS & other electric gear",gradient:"from-sky-500 to-sky-600",count:"New"
},{
  value:"earthing",icon:ShieldCheck,desc:"Copper earthing rods, grounding kits & lightning arrestors",gradient:"from-teal-500 to-teal-600",count:"New"
},{
  value:"others",icon:Package,desc:"Anything else related to solar",gradient:"from-gray-500 to-gray-600",count:"New"
}];

function ix({
  onSelectCategory:t,
  onSelectCity:onCity,
  onSelectBrand:onBrand,
  filters:activeFilters = {}
}){
  const [activeBrowseTab, setActiveBrowseTab] = useState("category");
  const chipBase = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold shrink-0 transition-all shadow-2xs cursor-pointer";
  const chipIdle = "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400";
  const chipOn = "border-primary-600 bg-primary-500 text-white shadow-xs";

  const browseCities = [
    "Lahore","Karachi","Islamabad","Rawalpindi","Faisalabad","Multan","Peshawar","Gujranwala","Sialkot","Quetta"
  ];
  const browseBrands = [
    "Longi","Canadian Solar","Jinko","Trina","Inverex","Crown","Huawei","Growatt","Narada","Phoenix"
  ];

  return jsx("section",{
    id:"categories",className:"bg-gray-50/60 dark:bg-gray-900/50 border-b border-gray-200/60 dark:border-gray-800 transition-colors",
    children:jsxs("div",{
      className:"container-page py-2.5 sm:py-3",
      children:[
        /* Tab Switcher */
        jsxs("div",{
          className:"flex items-center gap-2 mb-2",
          children:[
            jsx("span",{ className:"text-[11px] font-bold text-gray-400 dark:text-gray-500 shrink-0 hidden sm:block", children:"Browse by:" }),
            ["category","city","brand"].map(tab =>
              jsx("button",{
                type:"button",
                onClick:()=>setActiveBrowseTab(tab),
                className:`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  activeBrowseTab===tab
                    ?"bg-primary-500 text-white shadow-xs"
                    :"bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-400 hover:text-primary-600"
                }`,
                children: tab.charAt(0).toUpperCase() + tab.slice(1)
              }, tab)
            )
          ]
        }),
        /* Scrollable Chips Row */
        jsx("div",{
          className:"flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8",
          children: activeBrowseTab==="category"
            ? sx.map(cat => {
                const Icon = cat.icon;
                const on = activeFilters.category === cat.value;
                return jsxs("button",{
                  type:"button",
                  "aria-pressed":on,
                  title:on?"Click again to remove this filter":undefined,
                  onClick:()=>t(on?"":cat.value),
                  className:`${chipBase} ${on?chipOn:chipIdle}`,
                  children:[
                    jsx("div",{ className:`flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br ${cat.gradient} text-white shrink-0`, children:jsx(Icon,{className:"h-3 w-3",strokeWidth:2}) }),
                    CATEGORIES[cat.value]
                  ]
                },cat.value);
              })
            : activeBrowseTab==="city"
            ? browseCities.map(city => {
                const on = activeFilters.city === city;
                return jsxs("button",{
                  type:"button",
                  "aria-pressed":on,
                  title:on?"Click again to remove this filter":undefined,
                  onClick:()=>onCity&&onCity(on?"":city),
                  className:`${chipBase} ${on?chipOn:chipIdle}`,
                  children:[jsx(MapPin,{className:`h-3 w-3 shrink-0 ${on?"text-white":"text-primary-500"}`}),city]
                },city);
              })
            : browseBrands.map(brand => {
                const on = activeFilters.brand === brand;
                return jsxs("button",{
                  type:"button",
                  "aria-pressed":on,
                  title:on?"Click again to remove this filter":undefined,
                  onClick:()=>onBrand&&onBrand(on?"":brand),
                  className:`${chipBase} ${on?"border-amber-600 bg-amber-500 text-white shadow-xs":"border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:border-amber-400 hover:text-amber-700"}`,
                  children:[jsx(Award,{className:`h-3 w-3 shrink-0 ${on?"text-white":"text-amber-500"}`}),brand]
                },brand);
              })
        })
      ]
    })
  })
}

function ax({
  listing:t,onClick:e,onNavigate:nav
}){
  const { user } = useAuth();
  const toastCtx = useToast();
  const r=t.condition==="used";
  const allImages = listingImages(t);
  const imgUrl = optimizeListingImageUrl(
    allImages[0] || t.image_url || getEquipmentFallbackImage(t.category, t.title),
    480
  );

  const { settings: cardSettings } = useSiteSettings();
  const handleWhatsApp = (ev) => {
    ev.stopPropagation();
    const phone = t.seller_phone || t.phone || "";
    const msg = `Salam! I am interested in your solar listing on SellSolar: "${t.title}" (${formatPrice(t.price)}). Is it still available?`;
    let waUrl;
    if (phone) {
      let clean = phone.replace(/[^0-9]/g, '');
      if (clean.startsWith('0')) {
        clean = '92' + clean.slice(1);
      } else if (!clean.startsWith('92')) {
        clean = '92' + clean;
      }
      waUrl = `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`;
    } else {
      // Seller has no phone on file: route to SellSolar support desk (never a random number)
      waUrl = buildWhatsAppUrl(cardSettings, `${msg}\nListing: ${(typeof window !== 'undefined' && window.location.origin) || 'https://sellsolar.pk'}/listing/${encodeURIComponent(t.id)}`);
    }
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const listingHref = `/listing/${encodeURIComponent(t.id)}`;
  const handleCardLinkClick = (ev) => {
    // Let the browser handle ctrl/cmd/shift/middle clicks (open in new tab/window, copy link).
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) {
      ev.stopPropagation();
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    if (typeof e === 'function') e();
  };

  return jsxs("div",{
    id: `listing-card-${t.id}`,
    onClick: e,
    className: "group cursor-pointer rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/90 dark:border-gray-800/90 shadow-xs hover:shadow-xl hover:border-amber-500/50 dark:hover:border-amber-500/40 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden relative",
    children: [
      // Real link covering the card: right-click → copy link / open in new tab gives the direct ad URL
      jsx("a", {
        href: listingHref,
        onClick: handleCardLinkClick,
        "aria-label": t.title,
        title: t.title,
        className: "absolute inset-0 z-[5] rounded-2xl",
        draggable: false
      }),
      jsxs("div", {
        children: [
          jsxs("div", {
            className: "relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center",
            children: [
              jsx("img", {
                src: imgUrl,
                alt: t.title,
                width: 400,
                height: 300,
                loading: "lazy",
                decoding: "async",
                referrerPolicy: "no-referrer",
                className: "h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105",
                onError: s => {
                  s.currentTarget.onerror = null;
                  s.currentTarget.src = getEquipmentFallbackImage(t.category, t.title);
                }
              }),
              jsx("div", {
                className: "absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30 pointer-events-none opacity-60 group-hover:opacity-75 transition-opacity"
              }),
              jsxs("div", {
                className: "absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1.5 z-10",
                children: [
                  jsx("span", {
                    className: `rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-sm ${
                      r ? "bg-amber-500 text-white" : "bg-emerald-600 text-white"
                    }`,
                    children: r ? "Used" : "New"
                  }),
                  isFeaturedActive(t) && jsxs("span", {
                    className: "flex items-center gap-1 rounded-md bg-amber-400 text-slate-950 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-sm",
                    children: [
                      jsx(Star, { className: "h-2.5 w-2.5 fill-current" }),
                      "Featured"
                    ]
                  }),
                  t.is_hot_sell && jsxs("span", {
                    className: "flex items-center gap-1 rounded-md bg-rose-600 text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-sm",
                    children: [
                      jsx(Flame, { className: "h-2.5 w-2.5 fill-current" }),
                      "Hot"
                    ]
                  })
                ]
              }),
              jsxs("div", {
                className: "absolute right-2.5 top-2.5 flex items-center gap-1 z-10",
                children: [
                  (t.seller_verified || t.is_verified_dealer) && jsxs("span", {
                    className: "flex items-center gap-1 rounded-md bg-emerald-600/90 text-white px-2 py-0.5 text-[10px] font-bold backdrop-blur-xs shadow-sm",
                    children: [
                      jsx(ShieldCheck, { className: "h-3 w-3" }),
                      "Verified"
                    ]
                  }),
                  allImages.length > 1 && jsxs("span", {
                    className: "flex items-center gap-1 rounded-md bg-black/60 text-white px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur-xs shadow-sm",
                    children: [
                      jsx(Image, { className: "h-2.5 w-2.5" }),
                      allImages.length
                    ]
                  }),
                  jsxs("span", {
                    className: "flex items-center gap-1 rounded-md bg-black/60 text-white px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur-xs shadow-sm",
                    title: `${getRealisticAdViews(t).toLocaleString()} views`,
                    children: [
                      jsx(Eye, { className: "h-2.5 w-2.5 text-amber-400" }),
                      getRealisticAdViews(t).toLocaleString()
                    ]
                  })
                ]
              })
            ]
          }),
          jsxs("div", {
            className: "p-3 sm:p-3.5",
            children: [
              jsxs("div", {
                className: "mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider",
                children: [
                  jsx("span", {
                    className: "text-amber-600 dark:text-amber-400 truncate",
                    children: CATEGORIES[t.category] || t.category
                  }),
                  t.capacity_kw ? jsx("span", {
                    className: "px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-[10px] font-bold shrink-0 ml-1.5",
                    children: `${t.capacity_kw}kW`
                  }) : null
                ]
              }),
              jsx("h3", {
                className: "line-clamp-2 text-xs sm:text-sm font-bold leading-snug text-gray-900 dark:text-gray-100 transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400",
                children: t.title
              }),
              jsxs("div", {
                className: "mt-2 flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400",
                children: [
                  jsx(MapPin, {
                    className: "h-3.5 w-3.5 shrink-0 text-amber-500"
                  }),
                  jsx("span", {
                    className: "truncate font-medium",
                    children: t.city || "Pakistan"
                  }),
                  jsx("span", {
                    className: "text-gray-300 dark:text-gray-700",
                    children: "•"
                  }),
                  jsx("span", {
                    className: "truncate font-semibold text-gray-700 dark:text-gray-300",
                    children: t.brand || "Solar"
                  })
                ]
              }),
              t.created_at ? jsxs("div", {
                className: "mt-1 flex items-center gap-1.5 text-[10px] text-gray-500 dark:text-gray-400",
                title: `Posted on ${formatListingDate(t.created_at)}`,
                children: [
                  jsx(CalendarDays, { className: "h-3 w-3 shrink-0 text-gray-400" }),
                  jsx("span", {
                    className: "truncate",
                    children: `Posted ${formatListingDateRelative(t.created_at)}`
                  })
                ]
              }) : null
            ]
          })
        ]
      }),
      jsx("div", {
        className: "px-3 pb-3 sm:px-3.5 sm:pb-3.5 pt-2.5 border-t border-gray-100 dark:border-gray-800/80 mt-auto",
        children: jsxs("div", {
          className: "flex items-center justify-between gap-2",
          children: [
            jsxs("div", {
              className: "min-w-0 flex-1",
              children: [
                jsx("div", {
                  className: "text-sm sm:text-base font-black tracking-tight text-gray-950 dark:text-white truncate",
                  children: formatPrice(t.price)
                }),
                t.warranty_years ? jsxs("div", {
                  className: "flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400 mt-0.5",
                  children: [
                    jsx(ShieldCheck, { className: "h-3 w-3 shrink-0" }),
                    formatWarrantyShort(t.warranty_years)
                  ]
                }) : jsx("div", {
                  className: "text-[10px] text-gray-400 dark:text-gray-500 mt-0.5",
                  children: "Verified Equipment"
                })
              ]
            }),
            jsx("button", {
              type: "button",
              onClick: handleWhatsApp,
              id: `listing-card-chat-btn-${t.id}`,
              title: "Chat with seller on WhatsApp",
              className: "relative z-10 inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/80 border border-emerald-200 dark:border-emerald-800/80 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 text-xs font-bold transition-all shadow-2xs hover:scale-105 active:scale-95 shrink-0 cursor-pointer",
              children: jsxs(Fragment, {
                children: [
                  jsx(MessageCircle, {
                    className: "h-3.5 w-3.5 fill-emerald-600 dark:fill-emerald-400 text-transparent"
                  }),
                  jsx("span", {
                    className: "hidden xs:inline",
                    children: "Chat"
                  })
                ]
              })
            })
          ]
        })
      })
    ]
  });
}

function lx({
  listings:allListings,loading:e,error:r,totalCount:totalN,onSelectListing:s,onResetFilters:rf,onNavigate:nav,currentCondition,onConditionChange,currentCategory,onCategoryChange,isCarousel,filters:activeFilters,onRemoveFilter
}){
  const [visibleCount, setVisibleCount] = useState(8);
  const [dateRange, setDateRange] = useState("all");
  const [dateOrder, setDateOrder] = useState("desc"); // desc = newest first (default), asc = oldest first
  const t = useMemo(() => {
    const filtered = filterListingsByDateRange(allListings || [], dateRange);
    // Paid "Featured Ad" listings are pinned above everything else, whatever the date order.
    const isFeatured = isFeaturedActive;
    const stamp = (l) => {
      const v = l && l.created_at ? new Date(l.created_at).getTime() : NaN;
      return Number.isFinite(v) ? v : null;
    };
    const dir = dateOrder === "asc" ? 1 : -1;
    // Array.prototype.sort is stable, so listings with the same date keep their current order.
    return [...filtered].sort((a, b) => {
      const fa = isFeatured(a), fb = isFeatured(b);
      if (fa !== fb) return fa ? -1 : 1;
      const ta = stamp(a), tb = stamp(b);
      if (ta === null && tb === null) return 0;
      if (ta === null) return 1; // undated listings always go last
      if (tb === null) return -1;
      return (ta - tb) * dir;
    });
  }, [allListings, dateRange, dateOrder]);
  const n = dateRange === "all" ? totalN : t.length;

  useEffect(() => {
    setVisibleCount(8);
  }, [t.length, currentCondition, currentCategory, dateRange, dateOrder]);

  // One place that puts the whole listings section back to its default state.
  const hasActiveFilters = Boolean(
    dateRange !== "all" || dateOrder !== "desc" ||
    (activeFilters && Object.values(activeFilters).some(v => v !== "" && v != null))
  );
  const resetAllFilters = () => {
    setDateRange("all");
    setDateOrder("desc");
    setVisibleCount(8);
    if (rf) rf();
  };

  return jsx("section",{
    id:"listings",className:"bg-white dark:bg-gray-950 py-5 sm:py-6 border-b border-gray-200/60 dark:border-gray-800 transition-colors",children:jsxs("div",{
      className:"container-page",children:[
        jsxs("div",{
          className:"flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-gray-200 dark:border-gray-800 pb-2.5 mb-3.5",children:[
            jsxs("div",{
              children:[
                jsx("h2",{
                  className:"text-lg sm:text-xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Used & New Solar Products for Sale"
                }),
                jsx("p",{
                  className:"mt-0.5 text-xs text-gray-500 dark:text-gray-400",children:e?"Loading equipment...":`${n} ${n===1?"listing":"listings"} — filter Used or New across Pakistan`
                })
              ]
            }),
            jsxs("div",{
              className:"flex flex-wrap items-center gap-2 sm:gap-3",children:[
                jsxs("div",{
                  className:"inline-flex items-center p-1 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-bold shadow-2xs",
                  children:[
                    jsx("span",{
                      className:"px-2 py-0.5 text-[11px] font-semibold text-gray-500 dark:text-gray-400 hidden xs:inline",
                      children:"Condition:"
                    }),
                    jsx("button",{
                      type:"button",
                      onClick:()=>onConditionChange&&onConditionChange(""),
                      className:`px-2.5 sm:px-3 py-1 rounded-md transition-all ${
                        !currentCondition || currentCondition===""
                          ?"bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-300 font-bold shadow-xs"
                          :"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                      }`,
                      children:"Both (All)"
                    }),
                    jsxs("button",{
                      type:"button",
                      onClick:()=>onConditionChange&&onConditionChange("new"),
                      className:`px-2.5 sm:px-3 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                        currentCondition==="new"
                          ?"bg-white dark:bg-gray-700 text-emerald-600 dark:text-emerald-400 font-bold shadow-xs"
                          :"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                      }`,
                      children:[
                        jsx("span",{ className:"h-2 w-2 rounded-full bg-emerald-500 shrink-0" }),
                        "Brand New"
                      ]
                    }),
                    jsxs("button",{
                      type:"button",
                      onClick:()=>onConditionChange&&onConditionChange("used"),
                      className:`px-2.5 sm:px-3 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                        currentCondition==="used"
                          ?"bg-white dark:bg-gray-700 text-amber-600 dark:text-amber-400 font-bold shadow-xs"
                          :"text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                      }`,
                      children:[
                        jsx("span",{ className:"h-2 w-2 rounded-full bg-amber-500 shrink-0" }),
                        "Used"
                      ]
                    })
                  ]
                }),
                jsxs("label",{
                  className:"inline-flex items-center gap-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-2 py-1 text-xs font-bold text-gray-700 dark:text-gray-300 shadow-2xs",
                  children:[
                    jsx(CalendarDays,{ className:"h-3.5 w-3.5 text-primary-500" }),
                    jsx("span",{ className:"sr-only", children:"Filter by post date" }),
                    jsx("select",{
                      value:dateRange,
                      onChange:(ev)=>setDateRange(ev.target.value),
                      className:"bg-transparent outline-none cursor-pointer text-xs font-bold",
                      children:LISTING_DATE_RANGES.map(opt=>jsx("option",{ value:opt.id, children:opt.label }, opt.id))
                    })
                  ]
                }),
                jsxs("button",{
                  type:"button",
                  onClick:()=>setDateOrder(o=>o==="desc"?"asc":"desc"),
                  title:dateOrder==="desc"?"Newest first - click for oldest first":"Oldest first - click for newest first",
                  "aria-label":dateOrder==="desc"?"Sorted newest first. Switch to oldest first":"Sorted oldest first. Switch to newest first",
                  className:"inline-flex items-center gap-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-2.5 py-1 text-xs font-bold text-gray-700 dark:text-gray-300 shadow-2xs hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer",
                  children:[
                    dateOrder==="desc"
                      ?jsx(ArrowDown,{ className:"h-3.5 w-3.5 text-primary-500" })
                      :jsx(ArrowUp,{ className:"h-3.5 w-3.5 text-primary-500" }),
                    dateOrder==="desc"?"Newest first":"Oldest first"
                  ]
                }),
                rf&&jsxs("button",{
                  type:"button",
                  id:"reset-filters-btn",
                  onClick:resetAllFilters,
                  disabled:!hasActiveFilters,
                  title:hasActiveFilters?"Reset all filters":"No filters applied",
                  "aria-label":"Reset all filters",
                  className:`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                    hasActiveFilters
                      ?"border-red-300 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300 cursor-pointer"
                      :"border-gray-200 bg-gray-100 text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-500 cursor-not-allowed opacity-70"
                  }`,
                  children:[
                    jsx(RefreshCw,{ className:"h-3.5 w-3.5" }),
                    "Reset Filters"
                  ]
                }),
                jsx("span",{
                  className:"rounded-md bg-gray-100 dark:bg-gray-800 px-2.5 py-1 text-xs font-bold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 shrink-0",
                  children:`${n} Listed`
                })
              ]
            })
          ]
        }),
        jsx("div",{
          className:"flex items-center gap-1.5 overflow-x-auto pb-2 mb-3.5 scrollbar-none",children:[
            { id:"", label:"All Equipment" },
            { id:"panel", label:"Solar Panels", icon:Sun },
            { id:"inverter", label:"Inverters", icon:Zap },
            { id:"battery", label:"Batteries", icon:BatteryCharging },
            { id:"complete_system", label:"Complete Systems", icon:Boxes },
            { id:"electric_equipment", label:"Electric Equipment", icon:Zap },
            { id:"earthing", label:"Earthing", icon:ShieldCheck },
            { id:"others", label:"Others", icon:Package }
          ].map(cat => {
            const isSelected = (!currentCategory && cat.id === "") || currentCategory === cat.id;
            return jsxs("button", {
              type: "button",
              onClick: () => onCategoryChange && onCategoryChange(cat.id),
              className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-primary-600 text-white shadow-xs"
                  : "bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
              }`,
              children: [
                cat.icon && jsx(cat.icon, { className: "h-3.5 w-3.5" }),
                cat.label
              ]
            }, cat.id || "all");
          })
        }),
        (()=>{
          // Shows every filter that is currently narrowing the list (from any control on the page),
          // so it is always clear why a list is short or empty - and each one can be removed with a click.
          const f = activeFilters || {};
          const chips = [];
          if (f.category) chips.push({ key:"category", label:`Category: ${CATEGORIES[f.category] || f.category}` });
          if (f.city) chips.push({ key:"city", label:`City: ${f.city}` });
          if (f.brand) chips.push({ key:"brand", label:`Brand: ${f.brand}` });
          if (f.condition) chips.push({ key:"condition", label:`Condition: ${f.condition === "new" ? "Brand New" : "Used"}` });
          if (f.query) chips.push({ key:"query", label:`Search: "${f.query}"` });
          if (f.minPrice) chips.push({ key:"minPrice", label:`Min: ${formatPrice(f.minPrice)}` });
          if (f.maxPrice) chips.push({ key:"maxPrice", label:`Max: ${formatPrice(f.maxPrice)}` });
          if (dateRange !== "all") chips.push({ key:"__date", label:`Posted: ${(LISTING_DATE_RANGES.find(o=>o.id===dateRange)||{}).label || dateRange}` });
          if (chips.length === 0) return null;
          return jsxs("div",{
            id:"active-filters-bar",
            className:"flex flex-wrap items-center gap-1.5 mb-3.5 text-[11px]",
            children:[
              jsx("span",{ className:"font-bold text-gray-500 dark:text-gray-400 mr-0.5", children:"Active filters:" }),
              ...chips.map(c=>jsxs("button",{
                type:"button",
                title:"Remove this filter",
                onClick:()=>{ if (c.key==="__date") setDateRange("all"); else onRemoveFilter && onRemoveFilter(c.key); },
                className:"inline-flex items-center gap-1 rounded-full border border-primary-300 dark:border-primary-700 bg-primary-50 dark:bg-primary-950/50 px-2.5 py-1 font-bold text-primary-800 dark:text-primary-200 hover:bg-primary-100 dark:hover:bg-primary-900/60 transition-colors cursor-pointer",
                children:[c.label, jsx(X,{ className:"h-3 w-3" })]
              },c.key)),
              jsx("button",{
                type:"button",
                onClick:resetAllFilters,
                className:"font-bold text-red-500 hover:text-red-600 dark:text-red-400 underline-offset-2 hover:underline cursor-pointer ml-1",
                children:"Reset all filters"
              })
            ]
          });
        })(),
        e?jsx("div",{
          id:"listings-skeleton-grid",
          className:"grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4",children:[1,2,3,4,5,6,7,8].map(sk=>jsxs("div",{
            className:"rounded-2xl overflow-hidden animate-pulse bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 shadow-xs",children:[jsx("div",{
              className:"aspect-[4/3] bg-gray-200 dark:bg-gray-800"
            }),jsxs("div",{
              className:"p-3.5 space-y-2.5",children:[jsx("div",{
                className:"h-3 bg-gray-200 dark:bg-gray-800 rounded-md w-1/3"
              }),jsx("div",{
                className:"h-4 bg-gray-200 dark:bg-gray-800 rounded-md w-4/5"
              }),jsx("div",{
                className:"h-3 bg-gray-200 dark:bg-gray-800 rounded-md w-1/2"
              }),jsx("div",{
                className:"h-5 bg-gray-200 dark:bg-gray-800 rounded-md w-2/5 pt-2"
              })]
            })]
          },sk))
        }):r?jsxs("div",{
          className:"card p-8 text-center text-error-600 dark:text-error-400 dark:bg-gray-900 border border-error-200 dark:border-error-900",children:[jsx(CircleAlert,{
            className:"mx-auto h-7 w-7 mb-2"
          }),jsx("p",{
            className:"font-semibold text-xs sm:text-sm",children:r
          })]
        }):t.length===0?jsxs("div",{
          className:"card p-10 text-center dark:bg-gray-900 border border-gray-200 dark:border-gray-800",children:[jsx(PackageOpen,{
            className:"mx-auto h-10 w-10 text-gray-400 mb-2.5"
          }),jsx("h3",{
            className:"text-base font-bold text-gray-900 dark:text-white",children:"No solar listings found"
          }),jsx("p",{
            className:"mt-1 max-w-md mx-auto text-xs text-gray-500 dark:text-gray-400",children:"We couldn't find any equipment matching your active filters. Try broadening your criteria or search keywords."
          }),rf&&jsxs("button",{
            onClick:resetAllFilters,className:"btn-primary mt-4 text-xs inline-flex items-center gap-1.5 px-4 py-2",children:[jsx(RefreshCw,{
              className:"h-3.5 w-3.5"
            }),"Clear All Filters"]
          })]
        }):jsxs("div",{
          children:[
            jsx("div",{
              id:"listings-grid",
              className: isCarousel ? "flex overflow-x-auto snap-x snap-mandatory gap-3 sm:gap-4 pb-4 scrollbar-hide -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8" : "grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 pb-2",
              children:t.slice(0, visibleCount).map(a=>jsx("div", { className: isCarousel ? "shrink-0 w-[240px] sm:w-[280px] snap-start" : "w-full", children: jsx(ax,{
                listing:a,onClick:()=>s(a.id),onNavigate:nav
              },a.id)}, a.id))
            }),
            t.length > 8 && jsxs("div",{
              className:"mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800",
              children:[
                visibleCount < t.length ? jsxs("button",{
                  type:"button",
                  onClick:()=>setVisibleCount(prev=>Math.min(prev+8, t.length)),
                  className:"btn bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-700 px-5 py-2.5 text-xs sm:text-sm font-bold shadow-xs hover:border-primary-500 transition-all flex items-center gap-2",
                  children:[
                    `Load Next 8 Equipment (${t.length - visibleCount} more)`,
                    jsx(ChevronDown,{ className:"h-4 w-4 text-primary-500" })
                  ]
                }) : null,
                visibleCount < t.length ? jsxs("button",{
                  type:"button",
                  onClick:()=>setVisibleCount(t.length),
                  className:"btn-primary px-6 py-2.5 text-xs sm:text-sm font-bold shadow-xs flex items-center gap-2",
                  children:[
                    `Explore All ${n || t.length} Ads`,
                    jsx(ArrowRight,{ className:"h-4 w-4" })
                  ]
                }) : jsxs("button",{
                  type:"button",
                  onClick:()=>{
                    setVisibleCount(8);
                    const el = document.getElementById("listings");
                    el && el.scrollIntoView({ behavior: "smooth", block: "start" });
                  },
                  className:"btn-ghost text-xs px-5 py-2 flex items-center gap-1.5",
                  children:[
                    "Show Less (First 8)",
                    jsx(ChevronDown,{ className:"h-3.5 w-3.5 rotate-180" })
                  ]
                })
              ]
            })
          ]
        })
      ]
    })
  })
}

const FOOTER_PAGES_KEYS = [
  "about", "careers", "press", "blog",
  "buy-solar", "sell-solar", "how-it-works", "pricing",
  "help", "contact", "safety", "report-issue",
  "terms", "privacy", "cookies", "disclaimer"
];

const ux={
  "Solar Marketplace":[
    { label: "Today's Solar Rates", page: "prices" },
    { label: "Solar Plates Price", page: "prices" },
    { label: "Verify Solar Plates", page: "verification" },
    { label: "Solar Plates & Panels", page: "solar-panels" },
    { label: "Solar Inverters", page: "solar-inverter" },
    { label: "Solar Batteries", page: "solar-batteries" },
    { label: "Used Solar Deals", page: "used-solar" },
    { label: "Verified Dealers", page: "dealers" }
  ],
  "Tools & Services":[
    { label: "Verify Solar Plates", page: "verification" },
    { label: "Solar Load Calculator", page: "calculator" },
    { label: "Turnkey Installation", page: "install" },
    { label: "How It Works", page: "how-it-works" },
    { label: "Pricing & Plans", page: "pricing" },
    { label: "Safety Tips", page: "safety" }
  ],
  "Company & Support":[
    { label: "About SellSolar", page: "about" },
    { label: "Contact Us", page: "contact" },
    { label: "Help Center", page: "help" },
    { label: "Careers", page: "careers" },
    { label: "Blog & Guides", page: "blog" },
    { label: "Social Insights", page: "social-insights" },
    { label: "Report an Issue", page: "report-issue" }
  ],
  "Legal & Privacy":[
    { label: "Terms of Service", page: "terms" },
    { label: "Privacy Policy", page: "privacy" },
    { label: "Cookie Policy", page: "cookies" },
    { label: "Disclaimer", page: "disclaimer" }
  ]
};

const PAKISTAN_SOLAR_CITIES = [
  "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad",
  "Multan", "Gujranwala", "Peshawar", "Quetta", "Sialkot", "Sargodha", "Bahawalpur"
];

function hx({
  onPostAd: t,
  onNavigate: navigate
}){
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const { settings } = useSiteSettings();

  const supportEmail = settings?.supportEmail || "info@sellsolar.pk";
  const supportPhone = settings?.supportPhone || DEFAULT_SUPPORT_PHONE;
  const supportPhoneStr = String(supportPhone);
  const officeAddress = settings?.headOfficeAddress || "Sector G-7, Blue Area, Islamabad, Pakistan";
  const copyrightText = settings?.copyrightText || "© 2026 SellSolar Pakistan. All rights reserved.";
  const aboutText = settings?.footerAboutText || "Pakistan's #1 Used Solar Marketplace. Buy and sell used and new solar plates, on-grid & hybrid inverters, and lithium batteries with total confidence.";

  const waUrl = buildWhatsAppUrl(
    settings,
    settings?.whatsAppDefaultMessage || "Assalam-o-Alaikum, I am inquiring about solar equipment on SellSolar.pk"
  );

  const socialLinksList = [
    { label: "WhatsApp Support", href: waUrl, Icon: MessageCircle, isExternal: true },
    {
      label: "Facebook",
      href: (settings?.socialLinks?.facebook && !settings.socialLinks.facebook.includes('sellsolar.pk'))
        ? settings.socialLinks.facebook
        : 'https://www.facebook.com/profile.php?id=61595656010103',
      Icon: Facebook,
      isExternal: true
    },
    settings?.socialLinks?.instagram ? { label: "Instagram", href: settings.socialLinks.instagram, Icon: Instagram, isExternal: true } : null,
    settings?.socialLinks?.linkedin ? { label: "LinkedIn", href: settings.socialLinks.linkedin, Icon: Linkedin, isExternal: true } : null,
    settings?.socialLinks?.youtube ? { label: "YouTube", href: settings.socialLinks.youtube, Icon: Youtube, isExternal: true } : null,
    settings?.socialLinks?.twitter ? { label: "Twitter / X", href: settings.socialLinks.twitter, Icon: Twitter, isExternal: true } : null,
    { label: "Email Support", href: "#contact-support", Icon: Mail, isEmail: true },
  ].filter(Boolean);

  const handleNav = (page) => {
    if (navigate) {
      navigate(page);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return jsxs("footer", {
    id: "contact",
    className: "bg-gray-950 text-gray-400 border-t border-gray-800/80 pb-28 sm:pb-24 md:pb-8 transition-colors",
    children: [
      jsx(EmailContactModal, {
        isOpen: emailModalOpen,
        onClose: () => setEmailModalOpen(false),
        recipientEmail: supportEmail,
        defaultSubject: "Inquiry via SellSolar.pk",
        onNavigateToContactForm: () => {
          if (navigate) {
            navigate("contact");
            if (typeof window !== "undefined") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }
        }
      }),



      /* Main Footer Navigation Columns */
      jsxs("div", {
        className: "container-page py-6 sm:py-8",
        children: [
          jsxs("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 sm:gap-10",
            children: [
              /* Col 1 & 2: Brand & Contact Info */
              jsxs("div", {
                className: "sm:col-span-2",
                children: [
                  /* Brand Logo */
                  jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      jsx("div", {
                        className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400 shadow-md shadow-amber-500/20 shrink-0",
                        children: jsx(Sun, { className: "h-6 w-6 text-white", strokeWidth: 2.6 })
                      }),
                      jsxs("span", {
                        className: "text-2xl font-black text-white tracking-tight",
                        children: [
                          "Sell",
                          jsx("span", { className: "text-amber-400", children: "Solar" }),
                          jsx("span", { className: "text-xs text-amber-400/80 font-bold ml-1", children: ".pk" })
                        ]
                      })
                    ]
                  }),

                  /* Primary Slogan & Tagline */
                  jsx("h3", {
                    className: "mt-4 text-base sm:text-lg font-black text-white tracking-tight leading-snug",
                    children: settings?.headerTagline || "Pakistan's #1 Used Solar Marketplace"
                  }),
                  jsx("p", {
                    className: "mt-1.5 text-xs sm:text-sm text-gray-300 font-medium leading-relaxed",
                    children: "Buy and Sell Solar Panels, Inverters, Batteries and Systems"
                  }),

                  jsx("p", {
                    className: "mt-3 max-w-sm text-xs text-gray-400 leading-relaxed",
                    children: aboutText
                  }),

                  /* Direct Contact Details */
                  jsxs("div", {
                    className: "mt-6 space-y-2.5 text-xs sm:text-sm",
                    children: [
                      /* Email Modal Trigger */
                      jsxs("button", {
                        type: "button",
                        onClick: () => setEmailModalOpen(true),
                        className: "flex items-center gap-2.5 text-gray-300 hover:text-primary-400 transition-colors cursor-pointer text-left group",
                        children: [
                          jsx(Mail, { className: "h-4 w-4 text-primary-400 group-hover:scale-110 transition-transform shrink-0" }),
                          jsx("span", {
                            className: "group-hover:underline",
                            children: ["info", "sellsolar.pk"].join("@")
                          })
                        ]
                      }),
                      /* Office Location */
                      jsxs("p", {
                        className: "flex items-start gap-2.5 text-gray-400",
                        children: [
                          jsx(MapPin, { className: "h-4 w-4 text-gray-500 shrink-0 mt-0.5" }),
                          jsx("span", { children: officeAddress })
                        ]
                      })
                    ]
                  })
                ]
              }, "brand-contact-info"),

              /* Navigation Link Columns */
              ...Object.entries(ux).map(([sectionTitle, links]) =>
                jsxs("div", {
                  children: [
                    jsx("h4", {
                      className: "mb-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white",
                      children: sectionTitle
                    }),
                    jsx("ul", {
                      className: "space-y-2 text-xs sm:text-sm",
                      children: links.map((item, idx) =>
                        jsx("li", {
                          children: jsx("a", {
                            href: `/${item.page}`,
                            onClick: (ev) => {
                              ev.preventDefault();
                              handleNav(item.page);
                            },
                            className: "text-gray-400 hover:text-white transition-colors cursor-pointer inline-block py-0.5",
                            children: item.label
                          })
                        }, `footer-link-${sectionTitle}-${item.page || item.label}-${idx}`)
                      )
                    })
                  ]
                }, `footer-col-${sectionTitle}`)
              )
            ]
          }),

          /* Popular Keywords & Solar Equipment Strip */
          jsxs("div", {
            className: "mt-10 pt-6 border-t border-gray-800/60",
            children: [
              jsxs("div", {
                className: "text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5",
                children: [
                  jsx(Sun, { className: "h-3.5 w-3.5 text-amber-400" }),
                  "Popular Solar Searches & Categories in Pakistan:"
                ]
              }),
              jsx("div", {
                className: "flex flex-wrap gap-1.5",
                children: [
                  { label: "Solar Plates Price in Pakistan", page: "prices" },
                  { label: "Solar Authorised Dealers", page: "dealers" },
                  { label: "Calculate Solar Load", page: "calculator" },
                  { label: "Tier-1 Solar Plates", page: "solar-panels" },
                  { label: "Hybrid Solar Inverter", page: "solar-inverter" },
                  { label: "Lithium Solar Battery", page: "solar-batteries" },
                  { label: "Used Solar Plates", page: "used-solar" },
                  { label: "Tier 1 Verification", page: "verification" }
                ].map((item, kIdx) =>
                  jsx("a", {
                    href: `/${item.page}`,
                    onClick: (ev) => {
                      ev.preventDefault();
                      handleNav(item.page);
                    },
                    className: "px-2.5 py-1 rounded-lg text-xs bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-amber-400 border border-gray-800/80 transition-all cursor-pointer",
                    children: item.label
                  }, `popular-kw-${kIdx}`)
                )
              })
            ]
          }),

          /* Bottom Bar: Copyright, Social Icons, Back to Top */
          jsxs("div", {
            className: "mt-8 pt-6 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400",
            children: [
              jsxs("div", {
                className: "flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-3 text-center sm:text-left",
                children: [
                  jsx("p", { children: copyrightText }),
                  jsx("span", { className: "hidden sm:inline text-gray-700", children: "•" }),
                  jsx("p", {
                    className: "text-[11px] text-gray-400",
                    children: "Made with pride in Pakistan 🇵🇰"
                  })
                ]
              }),

              /* Social Media Buttons */
              jsx("div", {
                className: "flex items-center gap-2",
                children: socialLinksList.map(({ label, href, Icon, isEmail }, sIdx) =>
                  jsx("a", {
                    href,
                    onClick: (ev) => {
                      if (isEmail) {
                        ev.preventDefault();
                        setEmailModalOpen(true);
                      }
                    },
                    target: isEmail ? undefined : "_blank",
                    rel: isEmail ? undefined : "noopener noreferrer",
                    "aria-label": label,
                    title: label,
                    className: "flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:bg-primary-600 transition-all cursor-pointer active:scale-95",
                    children: Icon ? jsx(Icon, { className: "h-4 w-4" }) : null
                  }, `social-btn-${label}-${sIdx}`)
                )
              }),

              /* Back to top button */
              jsxs("button", {
                type: "button",
                id: "footer-back-to-top-btn",
                onClick: () => {
                  if (typeof window !== "undefined") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                },
                className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white border border-gray-800 transition-all cursor-pointer text-xs font-semibold active:scale-95",
                title: "Scroll back to the top of the page",
                children: [
                  jsx(ArrowUp, { className: "h-3.5 w-3.5 text-primary-400" }),
                  "Back to Top"
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}function Wu(t){
  const e=t instanceof Error?t.message.toLowerCase():"";
  return e.includes("invalid login")||e.includes("invalid credentials")?"Incorrect email or password. Please try again.":e.includes("user already registered")||e.includes("already been registered")?"An account with this email already exists. Try logging in instead.":e.includes("email_rate_limit")||e.includes("rate limit")?"Too many attempts. Please wait a moment and try again.":e.includes("email not confirmed")?"Please check your email and confirm your account before logging in.":e.includes("unable to validate email")||e.includes("invalid email")||e.includes("email address")&&e.includes("invalid")?"Please enter a valid email address.":t instanceof Error&&t.message?t.message:"Something went wrong. Please try again."
}function isValidEmail(t){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(t||"").trim())
}function Bn(props){
  return jsx(AuthPage,props)
}function mx({
  onBack:t
}){
  const[e,r]=useState([]),[n,s]=useState(!0),[a,l]=useState(""),[o,c]=useState(""),[u,d]=useState(!1);
  return useEffect(()=>{
    (async()=>{
      s(!0);
      let p=supabase.from("public_profiles").select("*").eq("account_type","dealer").order("is_verified_dealer",{
        ascending:!1
      }).order("created_at",{
        ascending:!1
      });
      o&&(p=p.eq("city",o)),u&&(p=p.eq("is_verified_dealer",!0)),a&&(p=p.or(`full_name.ilike.%${a}%,business_name.ilike.%${a}%`));
      const{
        data:y,error:w
      }=await p.limit(50);
      w?console.error("Error fetching dealers:",w.message):r(y||[]),s(!1)
    })()
  },[a,o,u]),jsxs("div",{
    className:"min-h-screen bg-gray-50",children:[jsx("div",{
      className:"sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur-md",children:jsxs("div",{
        className:"container-page flex h-16 items-center justify-between",children:[jsxs("button",{
          onClick:t,className:"flex items-center gap-2",children:[jsx("div",{
            className:"flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-500/30",children:jsx(Sun,{
              className:"h-5 w-5 text-white",strokeWidth:2.5
            })
          }),jsxs("span",{
            className:"text-xl font-extrabold tracking-tight text-gray-900",children:["Sell",jsx("span",{
              className:"text-primary-500",children:"Solar"
            })]
          })]
        }),jsx("button",{
          onClick:t,className:"text-sm font-semibold text-gray-600 hover:text-gray-900",children:"Back to Home"
        })]
      })
    }),jsxs("div",{
      className:"container-page py-8 lg:py-12",children:[jsxs("div",{
        className:"mb-8",children:[jsxs("div",{
          className:"mb-2 flex items-center gap-2 text-sm font-semibold text-primary-600",children:[jsx(Users,{
            className:"h-4 w-4"
          }),"Dealer Directory"]
        }),jsx("h1",{
          className:"text-3xl font-extrabold tracking-tight text-gray-900 lg:text-4xl",children:"Verified Solar Dealers"
        }),jsx("p",{
          className:"mt-2 text-gray-500",children:"Browse trusted solar equipment dealers across Pakistan. Verified dealers have confirmed business details and CNIC."
        })]
      }),jsx("div",{
        className:"card mb-8 p-4",children:jsxs("div",{
          className:"grid grid-cols-1 gap-3 sm:grid-cols-3",children:[jsxs("div",{
            className:"relative",children:[jsx(Search,{
              className:"absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
            }),jsx("input",{
              type:"text",placeholder:"Search by name or business...",value:a,onChange:h=>l(h.target.value),className:"input-field pl-11"
            })]
          }),jsx("div",{
            children:jsxs("select",{
              value:o,onChange:h=>c(h.target.value),className:"select-field",children:[jsx("option",{
                value:"",children:"All Cities"
              }),CITIES.map(h=>jsx("option",{
                value:h,children:h
              },h))]
            })
          }),jsxs("button",{
            onClick:()=>d(!u),className:`btn justify-center ${u?"bg-secondary-500 text-white hover:bg-secondary-600":"bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50"}`,children:[jsx(BadgeCheck,{
              className:"h-5 w-5"
            }),u?"Verified Only":"All Dealers"]
          })]
        })
      }),n?jsxs("div",{
        className:"flex flex-col items-center justify-center py-24",children:[jsx(LoaderCircle,{
          className:"h-10 w-10 animate-spin text-primary-500"
        }),jsx("p",{
          className:"mt-4 text-sm text-gray-500",children:"Loading dealers..."
        })]
      }):e.length===0?jsxs("div",{
        className:"flex flex-col items-center justify-center rounded-2xl bg-white py-20 text-center ring-1 ring-gray-200",children:[jsx(Users,{
          className:"h-16 w-16 text-gray-300"
        }),jsx("p",{
          className:"mt-4 text-lg font-semibold text-gray-700",children:"No dealers found"
        }),jsx("p",{
          className:"mt-1 text-sm text-gray-500",children:"Try adjusting your search or filters."
        })]
      }):jsx("div",{
        className:"grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3",children:e.map(h=>jsxs("div",{
          className:"card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",children:[jsxs("div",{
            className:"flex items-start justify-between",children:[jsx("div",{
              className:"flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-500/20",children:jsx(Store,{
                className:"h-7 w-7 text-white"
              })
            }),h.is_verified_dealer&&jsxs("span",{
              className:"flex items-center gap-1 rounded-full bg-secondary-100 px-3 py-1 text-xs font-bold text-secondary-700",children:[jsx(BadgeCheck,{
                className:"h-3.5 w-3.5"
              }),"Verified"]
            })]
          }),jsx("h3",{
            className:"mt-4 text-lg font-bold text-gray-900",children:h.business_name||h.full_name
          }),jsx("p",{
            className:"text-sm text-gray-500",children:h.full_name
          }),jsxs("div",{
            className:"mt-3 space-y-1.5 text-sm text-gray-600",children:[h.city&&jsxs("div",{
              className:"flex items-center gap-2",children:[jsx(MapPin,{
                className:"h-4 w-4 text-gray-400"
              }),h.city]
            }),h.business_address&&jsxs("div",{
              className:"flex items-start gap-2",children:[jsx(Store,{
                className:"h-4 w-4 mt-0.5 text-gray-400 shrink-0"
              }),jsx("span",{
                className:"line-clamp-2",children:h.business_address
              })]
            })]
          }),h.cnic&&jsxs("div",{
            className:"mt-3 border-t border-gray-100 pt-3 text-xs text-gray-400",children:["CNIC: ",h.cnic.slice(0,5),"••••••",h.cnic.slice(-1)]
          }),h.phone&&jsxs("div",{
            className:"mt-4 pt-3 border-t border-gray-100 flex items-center gap-2",
            children:[
              jsx("a",{
                href:`tel:${h.phone}`,
                className:"btn-outline flex-1 text-xs py-2 font-bold justify-center flex items-center gap-1.5",
                children:[jsx(Phone,{ className:"h-3.5 w-3.5" }),"Call"]
              }),
              jsx("a",{
                href:`https://wa.me/${(h.phone.replace(/[^0-9]/g, '').startsWith('0') ? '92' + h.phone.replace(/[^0-9]/g, '').slice(1) : (h.phone.replace(/[^0-9]/g, '').startsWith('92') ? h.phone.replace(/[^0-9]/g, '') : '92' + h.phone.replace(/[^0-9]/g, '')))}?text=${encodeURIComponent(`Salam! I found your dealership "${h.business_name || h.full_name}" on SellSolar.pk.`)}`,
                target:"_blank",
                rel:"noopener noreferrer",
                className:"btn flex-1 text-xs py-2 font-bold justify-center flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white shadow-xs",
                children:[jsx(MessageCircle,{ className:"h-3.5 w-3.5 fill-white" }),"WhatsApp"]
              })
            ]
          })]
        },h.id))
      })]
    })]
  })
}const px=POSTABLE_CATEGORIES,gx=["new","used"];
function yx({
  onBack:t,onPosted:e,hasOuterNavbar=false,onNavigate
}){
  const{
    profile:r,user:seller,updateProfile,signOut
  }=useAuth(),{showToast}=useToast(),[n,s]=useState(!1),[a,l]=useState(null),[sessionExpiredError,setSessionExpiredError]=useState(!1),[o,c]=useState(!1),[u,d]=useState(""),[h,p]=useState(""),[y,w]=useState("panel"),[j,C]=useState("used"),[g,f]=useState(""),[m,v]=useState((r==null?void 0:r.city)||""),[k,x]=useState(""),[S,L]=useState(""),[z,I]=useState(""),[Y,ke]=useState(""),[ye,Be]=useState((r==null?void 0:r.full_name)||""),[le,We]=useState((r==null?void 0:r.phone)||""),[uploadedFiles,setUploadedFiles]=useState([]),[uploadNotice,setUploadNotice]=useState("");

  const isSignedIn = Boolean(seller || r);

  const resolvedName = useMemo(() => {
    const raw = (r?.full_name || seller?.user_metadata?.full_name || seller?.user_metadata?.name || (seller?.email ? seller.email.split('@')[0] : '') || '').trim();
    return raw || (isSignedIn ? 'Verified Seller' : '');
  }, [r, seller, isSignedIn]);

  const resolvedEmail = useMemo(() => {
    const raw = (seller?.email || r?.email || '').trim().toLowerCase();
    return raw.endsWith('@sellsolar.local') ? '' : raw;
  }, [seller, r]);

  const [sellerEmail, setSellerEmail] = useState(resolvedEmail);

  useEffect(() => {
    if (resolvedEmail && !sellerEmail) {
      setSellerEmail(resolvedEmail);
    }
  }, [resolvedEmail]);

  const resolvedPhone = useMemo(() => {
    const email = (seller?.email || r?.email || '').toLowerCase();
    if (email === 'mudassir2k6@gmail.com') return '0334-5453761';

    // 1. Profile phone from useAuth (disallow stale 03345453762)
    const profPhone = (r?.phone || '').trim();
    if (profPhone && profPhone.replace(/\D/g, '') !== '03345453762') {
      return profPhone;
    }

    if (seller?.user_metadata?.phone && seller.user_metadata.phone.replace(/\D/g, '') !== '03345453762') {
      return seller.user_metadata.phone;
    }

    try {
      const id = (seller?.id || r?.id || '').toLowerCase();
      const pMap = typeof getUserPhonesMap === 'function' ? getUserPhonesMap() : {};
      if (email && pMap[email] && pMap[email].replace(/\D/g, '') !== '03345453762') return pMap[email];
      if (id && pMap[id] && pMap[id].replace(/\D/g, '') !== '03345453762') return pMap[id];

      const stored = typeof getStoredUsers === 'function' ? getStoredUsers() : {};
      if (email && stored[email]?.profile?.phone && stored[email].profile.phone.replace(/\D/g, '') !== '03345453762') return stored[email].profile.phone;
      if (email && stored[email]?.user?.user_metadata?.phone && stored[email].user.user_metadata.phone.replace(/\D/g, '') !== '03345453762') return stored[email].user.user_metadata.phone;
    } catch {}

    return (profPhone && profPhone.replace(/\D/g, '') !== '03345453762') ? profPhone : '';
  }, [r, seller]);

  useEffect(() => {
    if (isSignedIn) {
      if (resolvedName) Be(resolvedName);
      if (resolvedPhone) We(resolvedPhone);
      if (resolvedEmail) setSellerEmail(resolvedEmail);
      if (r?.city && !m) v(r.city);
    } else {
      if (resolvedName && !ye) Be(resolvedName);
      if (resolvedPhone && !le) We(resolvedPhone);
      if (resolvedEmail && !sellerEmail) setSellerEmail(resolvedEmail);
    }
  }, [isSignedIn, resolvedName, resolvedPhone, resolvedEmail, r?.city]);

  // When signed in, Name & Email are linked to account. Hide Name & valid Mobile inputs from view.
  const isNameLocked = Boolean(isSignedIn);
  const isEmailLocked = Boolean(resolvedEmail);
  const isPhoneLocked = false;
  const normalizedResolvedPhone = String(resolvedPhone || "").replace(/\D/g, "").replace(/^92(3\d{9})$/, "0$1");
  const hideSellerNameField = Boolean(isSignedIn && resolvedName);
  const hideSellerPhoneField = Boolean(isSignedIn && /^03[0-9]{9}$/.test(normalizedResolvedPhone));

  const [fieldErrors, setFieldErrors] = useState({});
  const titleInputRef = useRef(null);
  const brandSelectRef = useRef(null);
  const priceInputRef = useRef(null);
  const citySelectRef = useRef(null);
  const sellerNameRef = useRef(null);
  const sellerPhoneRef = useRef(null);
  const sellerEmailRef = useRef(null);
  const photosRef = useRef(null);
  const descriptionRef = useRef(null);
  const errorBannerRef = useRef(null);

  // Auto-focus Ad Title input on mount so the cursor immediately blinks in Ad Title
  useEffect(() => {
    const timer = setTimeout(() => {
      if (titleInputRef.current) {
        titleInputRef.current.focus();
      }
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  const Xe=async()=>{
    l(null);
    setSessionExpiredError(!1);
    const newErrors = {};

    if(!u.trim()){
      newErrors.title = "Ad Title is required. Please enter a descriptive title for your solar equipment.";
    } else if(u.trim().length < 5){
      newErrors.title = "Ad Title must be at least 5 characters long.";
    }

    if(!h.trim() || h === "Select brand"){
      newErrors.brand = "Brand is required. Please select a brand (or choose 'Other').";
    }

    if(!g.trim()){
      newErrors.price = "Price is required. Please enter the price in PKR.";
    } else {
      const pNum = parseFloat(g);
      if(isNaN(pNum) || pNum <= 0){
        newErrors.price = "Please enter a valid positive price in PKR.";
      }
    }

    if(!m.trim() || m === "Select city"){
      newErrors.city = "City is required. Please select your city.";
    }

    if(!ye.trim()){
      newErrors.sellerName = "Seller Name is required.";
    }

    let cleanPhoneDigits = (le || '').replace(/\D/g, '');
    if (/^923[0-9]{9}$/.test(cleanPhoneDigits)) {
      cleanPhoneDigits = '0' + cleanPhoneDigits.slice(2);
    }
    if(!le.trim()){
      newErrors.sellerPhone = "Mobile / WhatsApp Phone Number is required. No ad can be saved without a contact phone number.";
    } else if(!/^03[0-9]{9}$/.test(cleanPhoneDigits)){
      newErrors.sellerPhone = "Phone number must be 11 digits starting with 03 (e.g. 03001234567).";
    }

    const effectiveEmail = (sellerEmail || resolvedEmail || '').trim().toLowerCase();
    if(!effectiveEmail){
      newErrors.sellerEmail = "Contact Email Address is required. No ad can be saved without an email address.";
    } else if(!effectiveEmail.includes('@') || !effectiveEmail.includes('.') || effectiveEmail.length < 5){
      newErrors.sellerEmail = "Please enter a valid email address (e.g. name@domain.com).";
    }

    if(uploadedFiles.length === 0 && !z.trim()){
      newErrors.photos = "Equipment photo is required. Please upload at least one photo or provide an image link.";
    }

    if(!Y.trim()){
      newErrors.description = "Description is required. Please provide details about your solar product.";
    } else if(Y.trim().length < 10){
      newErrors.description = "Description must be at least 10 characters long.";
    }

    if(k && (isNaN(parseFloat(k)) || parseFloat(k) < 0)){
      newErrors.capacity = "Capacity must be a positive number in kW";
    }

    if(Object.keys(newErrors).length > 0){
      setFieldErrors(newErrors);
      const firstMsg = Object.values(newErrors)[0];
      l(firstMsg);

      // Focus the first invalid field
      if(newErrors.title && titleInputRef.current){
        titleInputRef.current.focus();
        titleInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if(newErrors.brand && brandSelectRef.current){
        brandSelectRef.current.focus();
        brandSelectRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if(newErrors.price && priceInputRef.current){
        priceInputRef.current.focus();
        priceInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if(newErrors.city && citySelectRef.current){
        citySelectRef.current.focus();
        citySelectRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if(newErrors.sellerName && sellerNameRef.current){
        sellerNameRef.current.focus();
        sellerNameRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if(newErrors.sellerPhone && sellerPhoneRef.current){
        sellerPhoneRef.current.focus();
        sellerPhoneRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if(newErrors.sellerEmail && sellerEmailRef.current){
        sellerEmailRef.current.focus();
        sellerEmailRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if(newErrors.photos && photosRef.current){
        photosRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if(newErrors.description && descriptionRef.current){
        descriptionRef.current.focus();
        descriptionRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setFieldErrors({});
    const _=parseFloat(g);
    s(!0);
    setUploadNotice("");
    try{
      const cloudEnabled = typeof isSupabaseConfigured === 'function' && isSupabaseConfigured();
      let activeSessionUser = null;
      if (cloudEnabled) {
        let { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
        let activeSess = sessionData?.session || null;
        if (activeSess && activeSess.expires_at && activeSess.expires_at * 1000 < Date.now() + 60000) {
          const { data: refreshed } = await supabase.auth.refreshSession().catch(() => ({ data: { session: null } }));
          if (refreshed?.session) activeSess = refreshed.session;
        }
        activeSessionUser = activeSess?.user || null;
        if (!sessionErr && activeSessionUser) {
          const { data: userCheck, error: userCheckErr } = await supabase.auth.getUser().catch(() => ({ data: { user: null }, error: new Error('Session verify failed') }));
          if (userCheckErr || !userCheck?.user?.id) {
            activeSessionUser = null;
          } else {
            activeSessionUser = userCheck.user;
          }
        }
        if (sessionErr || !activeSessionUser?.id || !isValidUuid(activeSessionUser.id)) {
          setSessionExpiredError(!0);
          throw new Error("Your login session has expired on the server. Please click 'Sign In Again' below so your ad can be published live for Admin and all buyers.");
        }
      }

      const safeUserId = activeSessionUser?.id || ((seller?.id && isValidUuid(seller.id)) ? seller.id : ((seller?.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase()) ? DEFAULT_ADMIN_ID : null));
      const enteredPhone = cleanPhoneDigits;
      const enteredCity = m.trim();
      const targetEmail = (effectiveEmail || activeSessionUser?.email || seller?.email || r?.email || '').trim().toLowerCase();
      const resolvedSellerName = (isSignedIn ? (resolvedName || ye.trim()) : ye.trim()) || (r == null ? void 0 : r.full_name) || "Solar Seller";
      const parsedWarrantyInt = S !== null && S !== "" && !isNaN(Number(S)) && Number(S) > 0
        ? Math.max(1, Math.round(Number(S)))
        : null;

      let finalCover = z.trim() || null;
      let finalImageUrls = [];
      if (uploadedFiles.length > 0) {
        setUploadNotice("Compressing & preparing photos...");
        try {
          const urls = await uploadListingPhotos(supabase, safeUserId || seller?.id, uploadedFiles);
          if (urls.length > 0) {
            finalCover = urls[0];
            finalImageUrls = urls;
          }
        } catch (photoErr) {
          console.warn("Photo upload notice:", photoErr);
        }
      }

      if (cloudEnabled && safeUserId && isValidUuid(safeUserId)) {
        try {
          const { data: existingProfile } = await supabase
            .from('profiles')
            .select('id')
            .eq('id', safeUserId)
            .maybeSingle();
          if (!existingProfile) {
            await supabase.from('profiles').insert({
              id: safeUserId,
              email: activeSessionUser?.email || targetEmail || null,
              full_name: resolvedSellerName,
              city: enteredCity || null,
              account_type: r?.account_type || 'individual',
            });
          }
        } catch (profEnsureErr) {
          console.warn("Profile ensure notice:", profEnsureErr);
        }
      }

      const dbPayload = {
        user_id: safeUserId,
        title: u.trim(),
        brand: h.trim(),
        category: y,
        condition: j,
        price: _,
        city: enteredCity,
        capacity_kw: k ? parseFloat(k) : null,
        warranty_years: parsedWarrantyInt,
        image_url: finalCover,
        image_urls: finalImageUrls.length > 0 ? finalImageUrls : (finalCover ? [finalCover] : []),
        description: Y.trim() || null,
        featured: false,
        seller_name: resolvedSellerName,
        seller_phone: enteredPhone,
        seller_email: targetEmail || (r == null ? void 0 : r.email) || null,
        views: 0,
        status: "approved",
        is_sold: false,
      };

      let savedListing = {
        ...dbPayload,
        id: 'cust-' + Date.now(),
        created_at: new Date().toISOString(),
      };

      if (cloudEnabled) {
        setUploadNotice("Publishing ad live...");
        const { data: insertedRow, error: insertError } = await supabase
          .from("solar_listings")
          .insert(dbPayload)
          .select()
          .single();
        if (insertError) {
          throw new Error(insertError.message || "Could not publish your ad to the server. Please check your details and try again.");
        }
        if (insertedRow) {
          savedListing = insertedRow;
        }
      }

      try {
        const raw = localStorage.getItem("sellsolar_custom_listings");
        const list = raw ? JSON.parse(raw) : [];
        const deduped = Array.isArray(list) ? list.filter((it) => String(it?.id) !== String(savedListing.id)) : [];
        deduped.unshift(savedListing);
        localStorage.setItem("sellsolar_custom_listings", JSON.stringify(deduped));
      } catch (err) {}

      // CRITICAL: Persist both City AND Phone for Google/OAuth/registered users and update profile everywhere
      try {
        if (enteredPhone) {
          const pMap = typeof getUserPhonesMap === 'function' ? getUserPhonesMap() : {};
          if (targetEmail) pMap[targetEmail] = enteredPhone;
          if (safeUserId) pMap[safeUserId] = enteredPhone;
          if (typeof saveUserPhonesMap === 'function') saveUserPhonesMap(pMap);
        }

        if (enteredCity) {
          const cMap = typeof getUserCitiesMap === 'function' ? getUserCitiesMap() : {};
          if (targetEmail) cMap[targetEmail] = enteredCity;
          if (safeUserId) cMap[safeUserId] = enteredCity;
          if (typeof saveUserCitiesMap === 'function') saveUserCitiesMap(cMap);
        }

        // Persist to Supabase profiles table
        if (cloudEnabled) {
          const profileUpdatePayload = {};
          if (enteredPhone) {
            profileUpdatePayload.phone = enteredPhone;
          }
          if (enteredCity) {
            profileUpdatePayload.city = enteredCity;
          }

          if (Object.keys(profileUpdatePayload).length > 0 && safeUserId && isValidUuid(safeUserId)) {
            await supabase.from('profiles').update(profileUpdatePayload).eq('id', safeUserId).then(() => {}, () => {});
          }
        }

        // Update local stored users
        try {
          const rawUsers = typeof getStoredUsers === 'function' ? getStoredUsers() : {};
          const keysToMatch = [targetEmail, safeUserId].filter(Boolean).map((k) => k.toLowerCase());
          for (const [k, v] of Object.entries(rawUsers)) {
            const uEmail = (v.user?.email || v.profile?.email || '').toLowerCase();
            const uId = (v.user?.id || v.profile?.id || '').toLowerCase();
            if (keysToMatch.includes(k.toLowerCase()) || (uEmail && keysToMatch.includes(uEmail)) || (uId && keysToMatch.includes(uId))) {
              if (v.profile) {
                if (enteredPhone) v.profile.phone = enteredPhone;
                if (enteredCity) v.profile.city = enteredCity;
              }
              if (v.user?.user_metadata) {
                if (enteredPhone) v.user.user_metadata.phone = enteredPhone;
                if (enteredCity) v.user.user_metadata.city = enteredCity;
              }
            }
          }
          if (typeof saveStoredUsers === 'function') saveStoredUsers(rawUsers);
        } catch (e) {}

        // Update in-memory auth profile if available
        if (typeof updateProfile === 'function') {
          try {
            await updateProfile({
              fullName: resolvedName || ye.trim() || r?.full_name || (targetEmail ? targetEmail.split('@')[0] : 'User'),
              phone: enteredPhone || r?.phone || '',
              email: targetEmail,
              city: enteredCity || r?.city || '',
            });
          } catch (pErr) {
            console.warn('Post-ad profile update warning:', pErr);
          }
        }

        if (r) {
          if (enteredPhone) r.phone = enteredPhone;
          if (enteredCity) r.city = enteredCity;
        }
        if (seller?.user_metadata) {
          if (enteredPhone) seller.user_metadata.phone = enteredPhone;
          if (enteredCity) seller.user_metadata.city = enteredCity;
        }

        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('sellsolar_users_updated'));
          window.dispatchEvent(new Event('sellsolar_auth_updated'));
        }
      } catch (persistErr) {
        console.warn('Profile contact & location auto-save notice:', persistErr);
      }

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('sellsolar_listings_updated'));
      }
      if (typeof showToast === 'function') {
        showToast({ title: 'Ad Published Live!', message: 'Your ad is now live for buyers and Admin.', type: 'success' });
      }
      c(!0),setTimeout(()=>{
        e()
      },2e3)
    }catch(A){
      const errMsg = A instanceof Error ? A.message : "Failed to post ad. Please try again.";
      l(errMsg);
      if (typeof showToast === 'function') {
        showToast({ title: 'Could Not Publish Ad', message: errMsg, type: 'error' });
      }
      setTimeout(() => {
        errorBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }finally{
      s(!1)
    }
  };
  return o?jsx("div",{
    className:"min-h-screen bg-gray-50",children:jsx("div",{
      className:"container-page flex flex-col items-center justify-center py-24",children:jsxs("div",{
        className:"card max-w-md p-8 text-center",children:[jsx("div",{
          className:"mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary-100",children:jsx(CircleCheck,{
            className:"h-8 w-8 text-secondary-600"
          })
        }),jsx("h2",{
          className:"mt-4 text-2xl font-extrabold text-gray-900",children:"Ad Posted Successfully!"
        }),jsx("p",{
          className:"mt-2 text-sm text-gray-500",children:"Your listing is now live on SellSolar. Buyers can find it in the listings section."
        }),jsx("p",{
          className:"mt-4 text-xs text-gray-400",children:"Redirecting to home..."
        })]
      })
    })
  }):jsxs("div",{
    className:`min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors ${hasOuterNavbar ? "pt-20 sm:pt-24 lg:pt-28" : ""}`,children:[
      !hasOuterNavbar ? jsx("div",{
        className:"sticky top-0 z-40 border-b border-gray-100 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md",children:jsxs("div",{
          className:"container-page flex h-16 items-center justify-between",children:[jsxs("button",{
            onClick:t,className:"flex items-center gap-2",children:[jsx("div",{
              className:"flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-500/30",children:jsx(Sun,{
                className:"h-5 w-5 text-white",strokeWidth:2.5
              })
            }),jsxs("span",{
              className:"text-xl font-extrabold tracking-tight text-gray-900 dark:text-white",children:["Sell",jsx("span",{
                className:"text-primary-500",children:"Solar"
              })]
            })]
          }),jsxs("button",{
            onClick:t,className:"flex items-center gap-1 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white",children:[jsx(ArrowLeft,{
              className:"h-4 w-4"
            }),"Back to Home"]
          })]
        })
      }) : null,
      jsx("div",{
        className:"container-page py-8 lg:py-12",children:jsxs("div",{
          className:"mx-auto max-w-2xl",children:[jsx("h1",{
            className:"text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white",children:"Post a New Ad"
          }),jsx("p",{
            className:"mt-1 text-sm text-gray-500 dark:text-gray-400",children:"Fill in the details below to list your solar equipment for sale."
          }),jsx("div",{
            className:"card mt-6 p-6 sm:p-8",children:jsxs("div",{
            className:"space-y-5",children:[
              jsxs("div",{
                className:"p-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/30 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3",
                children:[
                  jsx(ShieldCheck,{className:"h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"}),
                  jsxs("div",{
                    className:"text-xs space-y-1",
                    children:[
                      jsx("div",{className:"font-bold text-gray-900 dark:text-white text-xs sm:text-sm",children:"Required Fields & Account Integrity"}),
                      jsxs("p",{
                        className:"text-gray-600 dark:text-gray-300 leading-relaxed",
                        children:[
                          "All fields marked with ",
                          jsx("span",{className:"text-red-600 dark:text-red-400 font-bold",children:"*"}),
                          " are required to publish your equipment listing.",
                          isSignedIn ? (hideSellerNameField && hideSellerPhoneField ? " Your Seller Name and Mobile Number are linked automatically from your signed-in account." : " Your signed-in account details are linked automatically.") : ""
                        ]
                      })
                    ]
                  })
                ]
              }),
              jsxs("div",{
                children:[jsxs("div",{
                  className:"flex items-center justify-between mb-1.5",
                  children:[
                    jsxs("label",{
                      className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                      children:[
                        "Ad Title",
                        jsx("span",{className:"text-red-500 font-black",children:"*"})
                      ]
                    })
                  ]
                }),jsx("input",{
                  ref:titleInputRef,
                  type:"text",
                  required:true,
                  value:u,
                  onChange:_=>{
                    d(_.target.value);
                    if(fieldErrors.title) setFieldErrors(prev=>({...prev, title:false}));
                  },
                  placeholder: y === "services" ? "e.g. Solar System Installation, Cleaning & Inverter Repair Services" : y === "earthing" ? "e.g. 10ft Pure Copper Earthing Rod + Bentonite Chemical Kit" : "e.g. Longi 550W Monocrystalline Solar Panel",
                  className:`input-field font-medium ${fieldErrors.title ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500 focus:border-red-500 focus:ring-red-400" : ""}`
                }),
                fieldErrors.title && jsx("p",{className:"mt-1 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.title})
                ]
              }),jsxs("div",{
                className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[jsxs("div",{
                  children:[jsxs("div",{
                    className:"flex items-center justify-between mb-1.5",
                    children:[
                      jsxs("label",{
                        className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                        children:[
                          "Category",
                          jsx("span",{className:"text-red-500 font-black",children:"*"})
                        ]
                      })
                    ]
                  }),jsxs("div",{
                    className:"relative",children:[jsx(Tag,{
                      className:"absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 z-10"
                    }),jsx("select",{
                      required:true,
                      value:y,
                      onChange:_=>{
                        const nextCat = _.target.value;
                        w(nextCat);
                        if(nextCat === "services" && (!h || h === "Select brand")){
                          p("Solar Services");
                        }
                      },
                      className:"select-field pl-11 font-semibold",children:px.map(_=>jsx("option",{
                        value:_,children:CATEGORIES[_]
                      },_))
                    })]
                  })]
                }),jsxs("div",{
                  children:[jsxs("div",{
                    className:"flex items-center justify-between mb-1.5",
                    children:[
                      jsxs("label",{
                        className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                        children:[
                          "Condition",
                          jsx("span",{className:"text-red-500 font-black",children:"*"})
                        ]
                      })
                    ]
                  }),jsx("div",{
                    className:"flex gap-2",children:gx.map(_=>jsx("button",{
                      type:"button",
                      onClick:()=>C(_),className:`flex-1 rounded-xl border-2 py-3 text-sm font-bold capitalize transition-all ${j===_?"border-primary-500 bg-primary-50 dark:bg-primary-950/50 text-primary-700 dark:text-primary-300 shadow-xs":"border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600"}`,children:_
                    },_))
                  })]
                })]
              }),jsxs("div",{
                className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[jsxs("div",{
                  children:[jsxs("div",{
                    className:"flex items-center justify-between mb-1.5",
                    children:[
                      jsxs("label",{
                        className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                        children:[
                          y === "services" ? "Provider / Brand" : "Brand",
                          jsx("span",{className:"text-red-500 font-black",children:"*"})
                        ]
                      })
                    ]
                  }),jsxs("select",{
                    ref:brandSelectRef,
                    required:true,
                    value:h,
                    onChange:_=>{
                      p(_.target.value);
                      if(fieldErrors.brand) setFieldErrors(prev=>({...prev, brand:false}));
                    },
                    className:`select-field font-medium ${fieldErrors.brand ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500 focus:border-red-500 focus:ring-red-400" : ""}`,
                    children:[
                      jsx("option",{
                        value:"",children: y === "services" ? "Select provider / service type" : "Select brand"
                      }),
                      ...(y === "services"
                        ? [
                            jsx("option",{value:"Solar Services",children:"Solar Services (General)"},"serv-1"),
                            jsx("option",{value:"Solar Installation",children:"Solar Installation & Setup"},"serv-2"),
                            jsx("option",{value:"Solar Cleaning",children:"Solar Panel Deep Cleaning"},"serv-3"),
                            jsx("option",{value:"Inverter Repairing",children:"Inverter Repairing & Diagnostics"},"serv-4"),
                            jsx("option",{value:"Net Metering Services",children:"Net Metering Consultancy & Licensing"},"serv-5"),
                            jsx("option",{value:"Other",children:"Other Service Provider"},"serv-6"),
                          ]
                        : [
                            ...BRANDS.map(_=>jsx("option",{
                              value:_,children:_
                            },_)),
                            jsx("option",{
                              value:"Other",children:"Other"
                            })
                          ])
                    ]
                  }),
                  fieldErrors.brand && jsx("p",{className:"mt-1 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.brand})
                  ]
                }),jsxs("div",{
                  children:[jsxs("div",{
                    className:"flex items-center justify-between mb-1.5",
                    children:[
                      jsxs("label",{
                        className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                        children:[
                          y === "services" ? "Charges / Price (PKR)" : "Price (PKR)",
                          jsx("span",{className:"text-red-500 font-black",children:"*"})
                        ]
                      })
                    ]
                  }),jsxs("div",{
                    className:"relative",children:[jsx("span",{
                      className:"absolute left-3 top-1/2 -translate-y-1/2 rounded-md bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-xs font-black text-gray-700 dark:text-gray-200 select-none",children:"PKR"
                    }),jsx("input",{
                      ref:priceInputRef,
                      type:"number",
                      required:true,
                      min:"0",
                      step:"any",
                      onKeyDown:T=>{if(T.key==='-'||T.key==='e'||T.key==='+')T.preventDefault()},
                      value:g,
                      onChange:_=>{
                        const v=_.target.value;
                        if(v===""||(!isNaN(v)&&Number(v)>=0)){
                          f(v);
                          if(fieldErrors.price) setFieldErrors(prev=>({...prev, price:false}));
                        }
                      },
                      placeholder:"e.g. 18500",
                      className:`input-field pl-16 font-bold ${fieldErrors.price ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500 focus:border-red-500 focus:ring-red-400" : ""}`
                    })]
                  }),
                  fieldErrors.price && jsx("p",{className:"mt-1 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.price})
                  ]
                })]
              }),jsxs("div",{
                className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[jsxs("div",{
                  children:[jsxs("div",{
                    className:"flex items-center justify-between mb-1.5",
                    children:[
                      jsxs("label",{
                        className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                        children:[
                          "City",
                          jsx("span",{className:"text-red-500 font-black",children:"*"})
                        ]
                      })
                    ]
                  }),jsxs("div",{
                    className:"relative",children:[jsx(MapPin,{
                      className:"absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 z-10"
                    }),jsxs("select",{
                      ref:citySelectRef,
                      required:true,
                      value:m,
                      onChange:_=>{
                        v(_.target.value);
                        if(fieldErrors.city) setFieldErrors(prev=>({...prev, city:false}));
                      },
                      className:`select-field pl-11 font-medium ${fieldErrors.city ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500 focus:border-red-500 focus:ring-red-400" : ""}`,
                      children:[jsx("option",{
                        value:"",children:"Select city"
                      }),CITIES.map(_=>jsx("option",{
                        value:_,children:_
                      },_))]
                    })]
                  }),
                  fieldErrors.city && jsx("p",{className:"mt-1 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.city})
                  ]
                }),jsxs("div",{
                children:[jsxs("div",{
                  className:"flex items-center justify-between mb-1.5",
                  children:[
                    jsx("label",{
                      className:"block text-sm font-bold text-gray-800 dark:text-gray-200",children: y === "services" ? "System Size (kW)" : "Capacity (kW)"
                    }),
                    jsx("span",{
                      className:"text-[11px] font-semibold text-gray-400 dark:text-gray-500",children:"Optional"
                    })
                  ]
                }),jsxs("div",{
                  className:"relative",children:[jsx(Zap,{
                    className:"absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-amber-500"
                  }),jsx("input",{
                    type:"number",min:"0",step:"any",onKeyDown:T=>{if(T.key==='-'||T.key==='e'||T.key==='+')T.preventDefault()},value:k,onChange:_=>{
                      const v=_.target.value;
                      if(v===""||(!isNaN(v)&&Number(v)>=0))x(v);
                    },placeholder:"e.g. 0.55",className:"input-field pl-11 font-semibold"
                  })]
                })]
              })]
            }),jsxs("div",{
              className:`grid grid-cols-1 gap-4 ${hideSellerNameField && hideSellerPhoneField ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`,children:[!hideSellerNameField && jsxs("div",{
                children:[jsx("div",{
                  className:"flex items-center justify-between mb-1.5",
                  children:jsxs("label",{
                    className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                    children:[
                      "Seller Name",
                      jsx("span",{className:"text-red-500 font-black",children:"*"})
                    ]
                  })
                }),jsxs("div",{
                  className:"relative",children:[
                    jsx(User,{
                      className:`absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 ${isNameLocked ? "text-emerald-600 dark:text-emerald-400" : "text-gray-400"}`
                    }),
                    jsx("input",{
                      ref:sellerNameRef,
                      type:"text",
                      required:true,
                      readOnly:isNameLocked,
                      tabIndex:isNameLocked ? -1 : 0,
                      value:ye,
                      onChange:_=>{
                        if(isNameLocked) return;
                        Be(_.target.value);
                        if(fieldErrors.sellerName) setFieldErrors(prev=>({...prev, sellerName:false}));
                      },
                      onKeyDown:e=>{
                        if(isNameLocked) e.preventDefault();
                      },
                      placeholder:"e.g. Muhammad Ali",
                      className:isNameLocked
                        ? "input-field pl-11 pr-10 font-bold bg-gray-100 dark:bg-gray-800/80 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-700 cursor-not-allowed select-none shadow-none focus:ring-0 focus:border-gray-300 dark:focus:border-gray-700 pointer-events-none"
                        : `input-field pl-11 font-medium ${fieldErrors.sellerName ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500 focus:border-red-500 focus:ring-red-400" : ""}`
                    }),
                    isNameLocked && jsx(Lock,{
                      className:"absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500",
                      title:"Locked to your account"
                    })
                  ]
                }),
                fieldErrors.sellerName && jsx("p",{className:"mt-1 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.sellerName}),
                isNameLocked && jsxs("p",{
                  className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1",
                  children:[
                    jsx(ShieldCheck,{className:"h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"}),
                    "Account Name is locked after sign-in for security & buyer trust."
                  ]
                })]
              }),!hideSellerPhoneField && jsxs("div",{
                children:[jsx("div",{
                  className:"flex items-center justify-between mb-1.5",
                  children:jsxs("label",{
                    className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                    children:[
                      "Mobile / WhatsApp",
                      jsx("span",{className:"text-red-500 font-black",children:"*"})
                    ]
                  })
                }),jsxs("div",{
                  className:"relative",children:[
                    jsx(Phone,{
                      className:`absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 ${isPhoneLocked ? "text-emerald-600 dark:text-emerald-400" : "text-primary-500"}`
                    }),
                    jsx("input",{
                      ref:sellerPhoneRef,
                      type:"tel",
                      required:true,
                      readOnly:isPhoneLocked,
                      tabIndex:isPhoneLocked ? -1 : 0,
                      value:le,
                      onChange:_=>{
                        if(isPhoneLocked) return;
                        We(_.target.value);
                        if(fieldErrors.sellerPhone) setFieldErrors(prev=>({...prev, sellerPhone:false}));
                      },
                      onKeyDown:e=>{
                        if(isPhoneLocked) e.preventDefault();
                      },
                      placeholder:"03001234567",
                      className:`input-field pl-11 pr-10 font-mono font-bold bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 ${fieldErrors.sellerPhone ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500 focus:border-red-500 focus:ring-red-400" : ""}`
                    }),
                    jsx(FilePen,{
                      className:"absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-600 dark:text-emerald-400 pointer-events-none",
                      title:"Editable mobile number"
                    })
                  ]
                }),
                fieldErrors.sellerPhone && jsx("p",{className:"mt-1 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.sellerPhone}),
                jsxs("p",{
                  className:"mt-1 text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-medium",
                  children:[
                    jsx(ShieldCheck,{className:"h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"}),
                    "Editable: Enter your WhatsApp/calling mobile number (e.g. 03001234567). Auto-saves to your profile upon posting."
                  ]
                })]
              }),jsxs("div",{
                className:hideSellerNameField && hideSellerPhoneField ? "" : "sm:col-span-2 lg:col-span-1",
                children:[jsx("div",{
                  className:"flex items-center justify-between mb-1.5",
                  children:jsxs("label",{
                    className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                    children:[
                      "Contact Email",
                      jsx("span",{className:"text-red-500 font-black",children:"*"})
                    ]
                  })
                }),jsxs("div",{
                  className:"relative",children:[
                    jsx(Mail,{
                      className:`absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 ${isEmailLocked ? "text-emerald-600 dark:text-emerald-400" : "text-gray-400"}`
                    }),
                    jsx("input",{
                      ref:sellerEmailRef,
                      type:"email",
                      required:true,
                      readOnly:isEmailLocked,
                      tabIndex:isEmailLocked ? -1 : 0,
                      value:sellerEmail,
                      onChange:_=>{
                        if(isEmailLocked) return;
                        setSellerEmail(_.target.value);
                        if(fieldErrors.sellerEmail) setFieldErrors(prev=>({...prev, sellerEmail:false}));
                      },
                      onKeyDown:e=>{
                        if(isEmailLocked) e.preventDefault();
                      },
                      placeholder:"e.g. name@domain.com",
                      className:isEmailLocked
                        ? "input-field pl-11 pr-10 font-bold bg-gray-100 dark:bg-gray-800/80 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-700 cursor-not-allowed select-none shadow-none focus:ring-0 focus:border-gray-300 dark:focus:border-gray-700 pointer-events-none"
                        : `input-field pl-11 font-medium ${fieldErrors.sellerEmail ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500 focus:border-red-500 focus:ring-red-400" : ""}`
                    }),
                    isEmailLocked && jsx(Lock,{
                      className:"absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500",
                      title:"Locked to your account"
                    })
                  ]
                }),
                fieldErrors.sellerEmail && jsx("p",{className:"mt-1 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.sellerEmail}),
                isEmailLocked ? jsxs("p",{
                  className:"mt-1 text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1",
                  children:[
                    jsx(ShieldCheck,{className:"h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"}),
                    "Account Email is verified & tied to your listing."
                  ]
                }) : jsxs("p",{
                  className:"mt-1 text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-medium",
                  children:[
                    jsx(ShieldCheck,{className:"h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"}),
                    "Enter your email address to receive buyer inquiries."
                  ]
                })]
              })]
            }),jsx("div",{
              className:"rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 p-4",children:jsx(WarrantySelector,{
                value:S,onChange:val=>L(val)
              })
            }),jsxs("div",{
              children:[
                jsxs("div",{
                  className:"flex items-center justify-between mb-1.5",
                  children:[
                    jsxs("label",{
                      className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                      children:[
                        "Equipment Photos",
                        jsx("span",{className:"text-red-500 font-black",children:"*"})
                      ]
                    })
                  ]
                }),
                jsx("div",{
                  ref:photosRef,
                  className:`rounded-2xl ${fieldErrors.photos ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500" : "border border-gray-100 dark:border-gray-800"} bg-gray-50/50 dark:bg-gray-800/30 p-4 transition-all`,
                  children:jsx(ListingPhotoUploader,{
                    files:uploadedFiles,
                    onChange:f=>{
                      setUploadedFiles(f);
                      if(fieldErrors.photos) setFieldErrors(prev=>({...prev, photos:false}));
                    },
                    disabled:n
                  })
                }),
                fieldErrors.photos && jsx("p",{className:"mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.photos})
              ]
            }),jsxs("details",{
              className:"group text-xs text-gray-500",children:[jsx("summary",{
                className:"cursor-pointer font-semibold hover:text-gray-700 dark:hover:text-gray-300 select-none",children:"Or enter image link manually / quick upload"
              }),jsxs("div",{
                className:"mt-2 flex items-center gap-2",children:[jsxs("div",{
                  className:"relative flex-1",children:[jsx(Image,{
                    className:"absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                  }),jsx("input",{
                    type:"text",value:z,onChange:_=>I(_.target.value),placeholder:"https://... or upload file directly",className:"input-field pl-10 text-xs"
                  })]
                }),jsxs("label",{
                  className:"px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors shadow-2xs",title:"Upload single image",children:[jsx(Upload,{
                    className:"h-3.5 w-3.5 text-primary-600 dark:text-primary-400"
                  }),jsx("span",{children:"Upload"}),jsx("input",{
                    type:"file",accept:"image/jpeg,image/png,image/webp,image/jpg",className:"hidden",onChange:e=>{
                      const f=e.target.files?.[0];
                      if(!f)return;
                      const r=new FileReader();
                      r.onload=ev=>{if(ev.target?.result)I(ev.target.result)};
                      r.readAsDataURL(f);
                      e.target.value='';
                    }
                  })]
                })]
              })]
            }),jsxs("div",{
              children:[jsxs("div",{
                className:"flex items-center justify-between mb-1.5",
                children:[
                  jsxs("label",{
                    className:"block text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1",
                    children:[
                      "Description",
                      jsx("span",{className:"text-red-500 font-black",children:"*"})
                    ]
                  })
                ]
              }),jsx("textarea",{
                ref:descriptionRef,
                required:true,
                value:Y,
                onChange:_=>{
                  ke(_.target.value);
                  if(fieldErrors.description) setFieldErrors(prev=>({...prev, description:false}));
                },
                rows:4,
                placeholder:"Describe your product condition, capacity, efficiency, warranty, and package contents (minimum 10 characters)...",
                className:`input-field resize-none font-medium ${fieldErrors.description ? "border-2 border-red-500 ring-2 ring-red-200 dark:ring-red-950/60 dark:border-red-500 focus:border-red-500 focus:ring-red-400" : ""}`
              }),
              fieldErrors.description && jsx("p",{className:"mt-1 text-xs font-semibold text-red-600 dark:text-red-400",children:fieldErrors.description})
              ]
            }),a&&jsxs("div",{
              ref:errorBannerRef,
              className:"flex flex-col gap-2.5 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/60 p-3.5 text-sm text-red-700 dark:text-red-200",children:[jsxs("div",{
                className:"flex items-start gap-2",children:[jsx(CircleAlert,{
                  className:"h-4 w-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400"
                }),jsx("span",{
                  className:"font-semibold",
                  children:a
                })]
              }),sessionExpiredError&&jsx("button",{
                type:"button",
                onClick:async()=>{
                  try{ await signOut?.(); }catch{}
                  if(typeof onNavigate === "function"){ onNavigate("login"); }
                },
                className:"self-start rounded-lg bg-red-600 hover:bg-red-700 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors cursor-pointer",
                children:"Sign In Again to Publish"
              })]
            }),jsx("button",{
              onClick:Xe,disabled:n,className:"btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed",children:n?jsxs(Fragment,{
                children:[jsx(LoaderCircle,{
                  className:"h-5 w-5 animate-spin"
                }),uploadNotice||"Posting Ad..."]
              }):"Post Ad"
            })]
          })
        })]
      })
    })]
  })
}function xx({
  onBack:t
}){
  const{
    profile:e
  }=useAuth(),[r,n]=useState("users"),[s,a]=useState([]),[l,o]=useState([]),[c,u]=useState(!0),[d,h]=useState(null),[p,y]=useState(null),w=(e==null?void 0:e.is_admin)===!0,j=useCallback(async()=>{
    const{
      data:x,error:S
    }=await supabase.from("profiles").select("*").order("created_at",{
      ascending:!1
    });
    S?h(S.message):a(x||[])
  },[]),C=useCallback(async()=>{
    const{
      data:x,error:S
    }=await supabase.from("solar_listings").select("*").order("created_at",{
      ascending:!1
    });
    S?h(S.message):o(x||[])
  },[]);
  useEffect(()=>{
    if(!w){
      u(!1);
      return
    }u(!0),h(null),Promise.all([j(),C()]).finally(()=>u(!1))
  },[w,j,C]);
  const g=async x=>{
    y(x);
    const{
      error:S
    }=await supabase.rpc("admin_verify_dealer",{
      target_user_id:x
    });
    S?h(S.message):a(L=>L.map(z=>z.id===x?{
      ...z,is_verified_dealer:!0
    }:z)),y(null)
  },f=async x=>{
    if(!confirm("Are you sure you want to delete this listing?"))return;
    y(x);
    const{
      error:S
    }=await supabase.rpc("admin_delete_listing",{
      listing_id:x
    });
    S?h(S.message):o(L=>L.filter(z=>z.id!==x)),y(null)
  },m=async x=>{
    if(!confirm("Are you sure you want to delete this user profile? This cannot be undone."))return;
    y(x);
    const{
      error:S
    }=await supabase.rpc("admin_delete_profile",{
      target_user_id:x
    });
    S?h(S.message):a(L=>L.filter(z=>z.id!==x)),y(null)
  };
  if(!w)return jsx("div",{
    className:"min-h-screen bg-gray-50",children:jsx("div",{
      className:"container-page flex flex-col items-center justify-center py-24",children:jsxs("div",{
        className:"card max-w-md p-8 text-center",children:[jsx("div",{
          className:"mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-error-100",children:jsx(ShieldCheck,{
            className:"h-8 w-8 text-error-600"
          })
        }),jsx("h2",{
          className:"mt-4 text-2xl font-extrabold text-gray-900",children:"Access Denied"
        }),jsx("p",{
          className:"mt-2 text-sm text-gray-500",children:"You need admin privileges to access this page."
        }),jsxs("button",{
          onClick:t,className:"btn-ghost mt-6",children:[jsx(ArrowLeft,{
            className:"h-4 w-4"
          }),"Back to Home"]
        })]
      })
    })
  });
  const v=s.filter(x=>x.account_type==="dealer");
  s.filter(x=>x.account_type==="individual");
  const k=[{
    id:"users",label:"All Users",icon:Users,count:s.length
  },{
    id:"dealers",label:"Dealers",icon:Store,count:v.length
  },{
    id:"listings",label:"Listings",icon:Tag,count:l.length
  }];
  return jsxs("div",{
    className:"min-h-screen bg-gray-50",children:[jsx("div",{
      className:"sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur-md",children:jsxs("div",{
        className:"container-page flex h-16 items-center justify-between",children:[jsxs("button",{
          onClick:t,className:"flex items-center gap-2",children:[jsx("div",{
            className:"flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-500/30",children:jsx(Sun,{
              className:"h-5 w-5 text-white",strokeWidth:2.5
            })
          }),jsxs("span",{
            className:"text-xl font-extrabold tracking-tight text-gray-900",children:["Sell",jsx("span",{
              className:"text-primary-500",children:"Solar"
            })]
          }),jsx("span",{
            className:"ml-2 rounded-full bg-error-100 px-2.5 py-0.5 text-xs font-bold text-error-700",children:"Admin"
          })]
        }),jsxs("button",{
          onClick:t,className:"flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-900",children:[jsx(ArrowLeft,{
            className:"h-4 w-4"
          }),"Back to Home"]
        })]
      })
    }),jsxs("div",{
      className:"container-page py-8 lg:py-12",children:[jsxs("div",{
        className:"mb-8",children:[jsxs("div",{
          className:"mb-2 flex items-center gap-2 text-sm font-semibold text-error-600",children:[jsx(ShieldCheck,{
            className:"h-4 w-4"
          }),"Admin Dashboard"]
        }),jsx("h1",{
          className:"text-3xl font-extrabold tracking-tight text-gray-900",children:"Manage Users & Listings"
        }),jsx("p",{
          className:"mt-1 text-sm text-gray-500",children:"Verify dealers, manage user accounts, and moderate listings."
        })]
      }),jsx("div",{
        className:"mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4",children:[{
          label:"Total Users",value:s.length,icon:Users,color:"text-accent-500 bg-accent-50"
        },{
          label:"Dealers",value:v.length,icon:Store,color:"text-primary-500 bg-primary-50"
        },{
          label:"Verified",value:v.filter(x=>x.is_verified_dealer).length,icon:BadgeCheck,color:"text-secondary-500 bg-secondary-50"
        },{
          label:"Listings",value:l.length,icon:Tag,color:"text-warning-500 bg-warning-50"
        }].map(x=>{
          const S=x.icon;
          return jsxs("div",{
            className:"card p-4",children:[jsx("div",{
              className:`mb-2 flex h-10 w-10 items-center justify-center rounded-xl ${x.color}`,children:jsx(S,{
                className:"h-5 w-5"
              })
            }),jsx("div",{
              className:"text-2xl font-extrabold text-gray-900",children:x.value
            }),jsx("div",{
              className:"text-xs font-medium text-gray-500",children:x.label
            })]
          },x.label)
        })
      }),d&&jsxs("div",{
        className:"mb-6 flex items-start gap-2 rounded-lg bg-error-50 p-3 text-sm text-error-700",children:[jsx(CircleAlert,{
          className:"h-4 w-4 shrink-0 mt-0.5"
        }),jsx("span",{
          children:d
        }),jsx("button",{
          onClick:()=>h(null),className:"ml-auto text-error-400 hover:text-error-600",children:"×"
        })]
      }),jsx("div",{
        className:"mb-6 flex gap-1 overflow-x-auto rounded-xl bg-gray-100 p-1 scrollbar-hide",children:k.map(x=>{
          const S=x.icon;
          return jsxs("button",{
            onClick:()=>n(x.id),className:`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${r===x.id?"bg-white text-gray-900 shadow-sm":"text-gray-500 hover:text-gray-700"}`,children:[jsx(S,{
              className:"h-4 w-4"
            }),x.label,jsx("span",{
              className:"rounded-full bg-gray-200 px-2 py-0.5 text-xs",children:x.count
            })]
          },x.id)
        })
      }),c?jsxs("div",{
        className:"flex flex-col items-center justify-center py-24",children:[jsx(LoaderCircle,{
          className:"h-10 w-10 animate-spin text-primary-500"
        }),jsx("p",{
          className:"mt-4 text-sm text-gray-500",children:"Loading data..."
        })]
      }):r==="listings"?jsx("div",{
        className:"space-y-3",children:l.length===0?jsx("div",{
          className:"card py-16 text-center text-gray-500",children:"No listings found."
        }):l.map(x=>jsxs("div",{
          className:"card flex items-center gap-4 p-4",children:[jsx("div",{
            className:"h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100",children:x.image_url?jsx("img",{
              src:x.image_url,alt:x.title,className:"h-full w-full object-cover"
            }):jsx("div",{
              className:"flex h-full items-center justify-center",children:jsx(Tag,{
                className:"h-6 w-6 text-gray-300"
              })
            })
          }),jsxs("div",{
            className:"min-w-0 flex-1",children:[jsx("h3",{
              className:"truncate text-sm font-bold text-gray-900",children:x.title
            }),jsxs("div",{
              className:"mt-0.5 flex flex-wrap items-center gap-2 text-xs text-gray-500",children:[jsx("span",{
                className:"font-semibold text-primary-600",children:CATEGORIES[x.category]
              }),jsx("span",{
                children:"•"
              }),jsx("span",{
                children:x.brand
              }),jsx("span",{
                children:"•"
              }),jsx("span",{
                children:x.city
              }),jsx("span",{
                children:"•"
              }),jsx("span",{
                className:"font-bold text-gray-700",children:formatPrice(x.price)
              }),isFeaturedActive(x)&&jsxs(Fragment,{
                children:[jsx("span",{
                  children:"•"
                }),jsx("span",{
                  className:"rounded-full bg-primary-100 px-2 py-0.5 font-semibold text-primary-700",children:"Featured"
                })]
              })]
            })]
          }),jsx("button",{
            onClick:()=>f(x.id),disabled:p===x.id,className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-error-500 transition-colors hover:bg-error-50 disabled:opacity-50",children:p===x.id?jsx(LoaderCircle,{
              className:"h-4 w-4 animate-spin"
            }):jsx(Trash2,{
              className:"h-4 w-4"
            })
          })]
        },x.id))
      }):jsx("div",{
        className:"space-y-3",children:(r==="dealers"?v:s).length===0?jsx("div",{
          className:"card py-16 text-center text-gray-500",children:r==="dealers"?"No dealers found.":"No users found."
        }):(r==="dealers"?v:s).map(x=>jsx("div",{
          className:"card p-4",children:jsxs("div",{
            className:"flex items-start gap-4",children:[jsx("div",{
              className:"flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600",children:x.account_type==="dealer"?jsx(Store,{
                className:"h-6 w-6 text-white"
              }):jsx("span",{
                className:"text-lg font-bold text-white",children:x.full_name.charAt(0).toUpperCase()
              })
            }),jsxs("div",{
              className:"min-w-0 flex-1",children:[jsxs("div",{
                className:"flex flex-wrap items-center gap-2",children:[jsx("h3",{
                  className:"text-sm font-bold text-gray-900",children:x.business_name||x.full_name
                }),x.account_type==="dealer"&&jsx("span",{
                  className:"rounded-full bg-primary-100 px-2 py-0.5 text-xs font-semibold text-primary-700",children:"Dealer"
                }),x.is_verified_dealer&&jsxs("span",{
                  className:"flex items-center gap-1 rounded-full bg-secondary-100 px-2 py-0.5 text-xs font-semibold text-secondary-700",children:[jsx(BadgeCheck,{
                    className:"h-3 w-3"
                  }),"Verified"]
                }),x.is_admin&&jsxs("span",{
                  className:"flex items-center gap-1 rounded-full bg-error-100 px-2 py-0.5 text-xs font-semibold text-error-700",children:[jsx(ShieldCheck,{
                    className:"h-3 w-3"
                  }),"Admin"]
                })]
              }),jsxs("div",{
                className:"mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500",children:[x.city&&jsxs("span",{
                  className:"flex items-center gap-1",children:[jsx(MapPin,{
                    className:"h-3 w-3"
                  }),x.city]
                }),x.cnic&&jsxs("span",{
                  className:"flex items-center gap-1",children:[jsx(CreditCard,{
                    className:"h-3 w-3"
                  }),x.cnic]
                }),x.business_address&&jsxs("span",{
                  className:"flex items-center gap-1",children:[jsx(Store,{
                    className:"h-3 w-3"
                  }),x.business_address]
                })]
              }),x.visiting_card_url&&jsxs("a",{
                href:x.visiting_card_url,target:"_blank",rel:"noopener noreferrer",className:"mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent-600 hover:text-accent-700",children:[jsx(Eye,{
                  className:"h-3 w-3"
                }),"View Visiting Card"]
              })]
            }),jsxs("div",{
              className:"flex shrink-0 items-center gap-2",children:[x.account_type==="dealer"&&!x.is_verified_dealer&&jsxs("button",{
                onClick:()=>g(x.id),disabled:p===x.id,className:"flex items-center gap-1.5 rounded-lg bg-secondary-500 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-secondary-600 disabled:opacity-50",children:[p===x.id?jsx(LoaderCircle,{
                  className:"h-3.5 w-3.5 animate-spin"
                }):jsx(BadgeCheck,{
                  className:"h-3.5 w-3.5"
                }),"Verify"]
              }),!x.is_admin&&jsx("button",{
                onClick:()=>m(x.id),disabled:p===x.id,className:"flex h-9 w-9 items-center justify-center rounded-lg text-error-500 transition-colors hover:bg-error-50 disabled:opacity-50",children:p===x.id?jsx(LoaderCircle,{
                  className:"h-4 w-4 animate-spin"
                }):jsx(Trash2,{
                  className:"h-4 w-4"
                })
              })]
            })]
          })
        },x.id))
      })]
    })]
  })
}function Df({
  navItems:t,activeTab:e,onTabChange:r,onBack:n,badgeColor:s="bg-error-100 text-error-700",headerLabel:a,headerIcon:l,children:o
}){
  var j;
  const[c,u]=useState(!1),
       [userMenuOpen,setUserMenuOpen]=useState(!1),{
    user:d,profile:h,signOut:p
  }=useAuth();
  const userDropdownRef = useRef(null);
  const userButtonRef = useRef(null);

  useEffect(() => {
    if (!userMenuOpen) return;
    const handleDropdownOutside = (event) => {
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target) &&
        userButtonRef.current &&
        !userButtonRef.current.contains(event.target)
      ) {
        setUserMenuOpen(!1);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setUserMenuOpen(!1);
    };
    document.addEventListener("mousedown", handleDropdownOutside);
    document.addEventListener("touchstart", handleDropdownOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleDropdownOutside);
      document.removeEventListener("touchstart", handleDropdownOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [userMenuOpen]);

  const y=C=>{
    r(C),u(!1),setUserMenuOpen(!1);
  },w=async()=>{
    await p(),n()
  };
  return jsxs("div",{
    className:"min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200",children:[jsx("div",{
      className:"sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md",children:jsxs("div",{
        className:"flex h-16 items-center justify-between px-4 lg:px-6",children:[jsxs("div",{
          className:"flex items-center gap-3",children:[jsx("button",{
            onClick:()=>u(!c),className:"rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden",children:c?jsx(X,{
              className:"h-5 w-5"
            }):jsx(Menu,{
              className:"h-5 w-5"
            })
          }),jsxs("button",{
            onClick:n,className:"flex items-center gap-2",children:[jsx("div",{
              className:"flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-500/30",children:jsx(Sun,{
                className:"h-5 w-5 text-white",strokeWidth:2.5
              })
            }),jsxs("span",{
              className:"text-xl font-extrabold tracking-tight text-gray-900 dark:text-white",children:["Sell",jsx("span",{
                className:"text-primary-500",children:"Solar"
              })]
            }),jsx("span",{
              className:`ml-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${s}`,children:a
            })]
          })]
        }),jsxs("div",{
          className:"flex items-center gap-2 sm:gap-3",children:[
          jsx(ThemeRadioToggle,{ className:"shrink-0" }),
          jsxs("button",{
            type:"button",
            onClick:()=>{
              if(t&&t.some(item=>item.id==="notifications")){
                y("notifications");
              }
            },
            title:"Notifications",
            className:"relative rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors",children:[jsx(Bell,{
              className:"h-5 w-5"
            }),jsx("span",{
              className:"absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-error-500"
            })]
          }),jsxs("div",{
            className:"relative",children:[jsxs("button",{
              ref:userButtonRef,
              type:"button",
              onClick:()=>setUserMenuOpen(prev=>!prev),
              "aria-expanded":userMenuOpen,
              "aria-haspopup":"true",
              className:`flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 px-3 py-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all cursor-pointer ${
                userMenuOpen ? "ring-2 ring-primary-500/30 bg-gray-50 dark:bg-gray-800 border-primary-300 dark:border-primary-600" : ""
              }`,children:[jsx("div",{
                className:"flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-xs font-bold text-white shadow-xs",children:((h==null?void 0:h.full_name)||(d==null?void 0:d.email)||"U").charAt(0).toUpperCase()
              }),jsx("span",{
                className:"hidden sm:inline font-semibold",children:((j=h==null?void 0:h.full_name)==null?void 0:j.split(" ")[0])||"User"
              }),jsx(ChevronDown,{
                className:`h-4 w-4 text-gray-400 transition-transform duration-200 ${userMenuOpen ? "rotate-180 text-primary-500" : ""}`
              })]
            }),
            userMenuOpen&&jsxs("div",{
              ref:userDropdownRef,
              className:"absolute right-0 mt-2 w-64 animate-slide-down rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 py-2 shadow-2xl z-50",
              children:[
                jsxs("div",{
                  onClick:()=>{ y("profile"); },
                  role:"button",
                  tabIndex:0,
                  title:"View Profile",
                  className:"border-b border-gray-100 dark:border-gray-800 px-4 py-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors group",
                  children:[
                    jsxs("div",{
                      className:"flex items-center justify-between",
                      children:[
                        jsx("p",{
                          className:"text-sm font-bold text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors",
                          children:(h==null?void 0:h.full_name)||"User"
                        }),
                        jsx(ChevronRight,{
                          className:"h-4 w-4 text-gray-400 group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all"
                        })
                      ]
                    }),
                    jsx("p",{
                      className:"truncate text-xs text-gray-500 dark:text-gray-400",
                      children:(h?.username||(d?.email?.endsWith('@sellsolar.local')?d.email.replace('@sellsolar.local',''):d?.email))||""
                    }),
                    jsxs("div",{
                      className:"mt-1.5 flex items-center gap-1.5",
                      children:[
                        jsxs("span",{
                          className:`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${s}`,
                          children:[
                            l&&jsx(l,{ className:"h-3 w-3" }),
                            a||"Member"
                          ]
                        }),
                        (h==null?void 0:h.is_verified_dealer)&&jsxs("span",{
                          className:"inline-flex items-center gap-0.5 rounded-full bg-secondary-100 dark:bg-secondary-950/60 px-2 py-0.5 text-[11px] font-bold text-secondary-700 dark:text-secondary-300",
                          children:[
                            jsx(BadgeCheck,{ className:"h-3 w-3" }),
                            "Verified"
                          ]
                        })
                      ]
                    })
                  ]
                }),
                jsx("div",{
                  className:"py-1 max-h-60 overflow-y-auto",
                  children:t.map(item=>{
                    const IconComp=item.icon;
                    const isActive=e===item.id;
                    return jsxs("button",{
                      type:"button",
                      onClick:()=>{
                        y(item.id);
                      },
                      className:`flex w-full items-center gap-2.5 px-4 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ?"bg-primary-50 dark:bg-primary-950/50 text-primary-700 dark:text-primary-300 font-semibold"
                          :"text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`,
                      children:[
                        IconComp&&jsx(IconComp,{
                          className:`h-4 w-4 ${isActive?"text-primary-600 dark:text-primary-400":"text-gray-400"}`
                        }),
                        jsx("span",{ className:"flex-1 text-left", children:item.label }),
                        item.badge!==void 0&&item.badge>0&&jsx("span",{
                          className:"rounded-full bg-error-100 dark:bg-error-950/60 px-2 py-0.5 text-xs font-bold text-error-700 dark:text-error-300",
                          children:item.badge
                        })
                      ]
                    }, item.id);
                  })
                }),
                jsx("div",{ className:"border-t border-gray-100 dark:border-gray-800 my-1" }),
                jsxs("button",{
                  type:"button",
                  onClick:()=>{
                    setUserMenuOpen(!1);
                    n();
                  },
                  className:"flex w-full items-center gap-2.5 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors",
                  children:[
                    jsx(ArrowLeft,{ className:"h-4 w-4 text-gray-400" }),
                    jsx("span",{ children:"Back to Marketplace" })
                  ]
                }),
                jsxs("button",{
                  type:"button",
                  onClick:()=>{
                    setUserMenuOpen(!1);
                    w();
                  },
                  className:"flex w-full items-center gap-2.5 px-4 py-2 text-sm font-medium text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-950/40 transition-colors",
                  children:[
                    jsx(LogOut,{ className:"h-4 w-4" }),
                    jsx("span",{ children:"Sign Out" })
                  ]
                })
              ]
            })]
          }),jsxs("button",{
            onClick:w,className:"flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-error-600 hover:bg-error-50",children:[jsx(LogOut,{
              className:"h-4 w-4"
            }),jsx("span",{
              className:"hidden sm:inline",children:"Sign Out"
            })]
          })]
        })]
      })
    }),jsxs("div",{
      className:"flex",children:[jsxs("aside",{
        className:`fixed left-0 top-16 z-30 h-[calc(100vh-4rem)] w-64 overflow-y-auto border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-transform duration-300 lg:sticky lg:translate-x-0 ${c?"translate-x-0":"-translate-x-full"}`,children:[jsxs("nav",{
          className:"flex flex-col gap-0.5 p-3",children:[jsxs("button",{
            type:"button",
            onClick:()=>y("profile"),
            title:"Edit Profile",
            className:"w-full text-left mb-3 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-3 border border-gray-200 dark:border-gray-700/60 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-sm transition-all cursor-pointer group",
            children:[jsxs("div",{
              className:"flex items-center gap-3",children:[jsx("div",{
                className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-md group-hover:scale-105 transition-transform",children:jsx("span",{
                  className:"text-lg font-bold text-white",children:((h==null?void 0:h.full_name)||(d==null?void 0:d.email)||"U").charAt(0).toUpperCase()
                })
              }),jsxs("div",{
                className:"min-w-0 flex-1",children:[jsxs("div",{
                  className:"flex items-center justify-between",
                  children:[
                    jsx("p",{
                      className:"truncate text-sm font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors",children:(h==null?void 0:h.full_name)||"User"
                    }),
                    jsx(ChevronRight,{
                      className:"h-3.5 w-3.5 text-gray-400 group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all shrink-0"
                    })
                  ]
                }),jsx("p",{
                  className:"truncate text-xs text-gray-500 dark:text-gray-400",children:(h?.username||(d?.email?.endsWith('@sellsolar.local')?d.email.replace('@sellsolar.local',''):d?.email))||""
                }),jsxs("div",{
                  className:"mt-0.5 flex items-center gap-1.5",children:[jsxs("span",{
                    className:`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${s}`,children:[jsx(l,{
                      className:"h-3 w-3"
                    }),a]
                  }),(h==null?void 0:h.is_verified_dealer)&&jsxs("span",{
                    className:"inline-flex items-center gap-0.5 rounded-full bg-secondary-100 px-2 py-0.5 text-xs font-bold text-secondary-700",children:[jsx(BadgeCheck,{
                      className:"h-3 w-3"
                    }),"Verified"]
                  })]
                })]
              })]
            })]
          }),jsxs("div",{
            className:"mb-2 flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400",children:[jsx(l,{
              className:"h-3.5 w-3.5"
            }),a," Menu"]
          }),t.map(C=>{
            const g=C.icon,f=e===C.id;
            return jsxs("button",{
              onClick:()=>y(C.id),className:`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-all ${f?"bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-bold":"text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"}`,children:[jsx(g,{
                className:`h-4.5 w-4.5 ${f?"text-primary-600 dark:text-primary-400":"text-gray-400"}`
              }),jsx("span",{
                className:"flex-1 text-left",children:C.label
              }),C.badge!==void 0&&C.badge>0&&jsx("span",{
                className:"rounded-full bg-error-100 px-2 py-0.5 text-xs font-bold text-error-700",children:C.badge
              })]
            },C.id)
          })]
        }),jsx("div",{
          className:"mt-auto border-t border-gray-100 dark:border-gray-800 p-3",children:jsxs("button",{
            onClick:n,className:"flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800",children:[jsx(ArrowLeft,{
              className:"h-4 w-4"
            }),"Back to Site"]
          })
        })]
      }),c&&jsx("div",{
        onClick:()=>u(!1),className:"fixed inset-0 top-16 z-20 bg-black/30 lg:hidden"
      }),jsx("main",{
        className:"min-h-[calc(100vh-4rem)] flex-1 overflow-x-clip",children:o
      })]
    })]
  })
}function vx({
  onBack:t
}){
  const{
    profile:e
  }=useAuth(),[r,n]=useState("dashboard"),[s,a]=useState([]),[l,o]=useState([]),[c,u]=useState([]),[d,h]=useState([]),[p,y]=useState([]),[w,j]=useState([]),[C,g]=useState(!0),[f,m]=useState(null),[v,k]=useState(null),[x,S]=useState(""),[L,z]=useState("all"),[I,Y]=useState(null),[ke,ye]=useState(""),Be=(e==null?void 0:e.is_admin)===!0,le=useCallback(async()=>{
    const[b,O,q,V,_a,Bs]=await Promise.all([supabase.from("profiles").select("*").order("created_at",{
      ascending:!1
    }),supabase.from("solar_listings").select("*").order("created_at",{
      ascending:!1
    }),supabase.from("categories").select("*").order("sort_order",{
      ascending:!0
    }),supabase.from("brands").select("*").order("name",{
      ascending:!0
    }),supabase.from("enquiries").select("*").order("created_at",{
      ascending:!1
    }),supabase.from("advertisements").select("*").order("created_at",{
      ascending:!1
    })]);
    const profilesData = (!b.error && b.data && b.data.length > 0) ? b.data : [
      {
        id: DEFAULT_ADMIN_ID,
        email: "admin@sellsolar.pk",
        full_name: "SellSolar Administrator",
        phone: "",
        city: "Lahore",
        account_type: "admin",
        is_admin: true,
        is_verified_dealer: false,
        created_at: "2026-01-01T00:00:00Z"
      },
      {
        id: "00000000-0000-4000-8000-000000000002",
        email: "contact@solartraders.pk",
        full_name: "Tariq Mahmood",
        phone: "03019876543",
        city: "Lahore",
        account_type: "dealer",
        business_name: "Solar Traders Lahore",
        business_address: "Hall Road, Lahore",
        is_admin: false,
        is_verified_dealer: true,
        created_at: "2026-01-15T00:00:00Z"
      }
    ];
    const listingsData = (!O.error && O.data && O.data.length > 0) ? O.data : getLocalOrSeedListings({});
    a(profilesData);
    o(listingsData);
    u(q.data || []);
    h(V.data || []);
    y(_a.data || []);
    j(Bs.data || []);
  },[]);
  useEffect(()=>{
    if(!Be){
      g(!1);
      return
    }g(!0),m(null),le().finally(()=>g(!1))
  },[Be,le]);
  const We=async b=>{
    k(b);
    try {
      await supabase.rpc("admin_update_listing_status",{
        p_listing_id:b,p_new_status:"approved"
      });
    } catch(err) {}
    o(q=>q.map(V=>V.id===b?{
      ...V,status:"approved",rejection_reason:null
    }:V));
    k(null);
  },Xe=async()=>{
    if(!I)return;
    k(I.listingId);
    try {
      await supabase.rpc("admin_update_listing_status",{
        p_listing_id:I.listingId,p_new_status:"rejected",p_reason:ke||"Does not meet guidelines"
      });
    } catch(err) {}
    o(O=>O.map(q=>q.id===I.listingId?{
      ...q,status:"rejected",rejection_reason:ke
    }:q));
    k(null);Y(null);ye("");
  },_=async b=>{
    k(b);
    try {
      await supabase.rpc("admin_toggle_featured",{
        p_listing_id:b
      });
    } catch(err) {}
    o(q=>q.map(V=>V.id===b?{
      ...V,featured:!V.featured
    }:V));
    k(null);
  },A=async b=>{
    k(b);
    try {
      await supabase.rpc("admin_toggle_sponsored",{
        p_listing_id:b
      });
    } catch(err) {}
    o(q=>q.map(V=>V.id===b?{
      ...V,sponsored:!V.sponsored
    }:V));
    k(null);
  },D=async b=>{
    k(b);
    try {
      await supabase.rpc("admin_toggle_sold",{
        p_listing_id:b
      });
    } catch(err) {}
    o(q=>q.map(V=>V.id===b?{
      ...V,is_sold:!V.is_sold
    }:V));
    k(null);
  },H=async b=>{
    if(!confirm("Delete this listing permanently?"))return;
    k(b);
    try {
      await supabase.rpc("admin_delete_listing",{
        listing_id:b
      });
    } catch(err) {}
    o(q=>q.filter(V=>V.id!==b));
    k(null);
  },X=async b=>{
    k(b);
    try {
      await supabase.rpc("admin_verify_dealer",{
        target_user_id:b
      });
    } catch(err) {}
    a(q=>q.map(V=>V.id===b?{
      ...V,is_verified_dealer:!0
    }:V));
    k(null);
  },St=async b=>{
    if(!confirm("Delete this user profile?"))return;
    k(b);
    try {
      await supabase.rpc("admin_delete_profile",{
        target_user_id:b
      });
    } catch(err) {}
    a(q=>q.filter(V=>V.id!==b));
    k(null);
  },we=s.filter(b=>b.account_type==="dealer"),Ve=l.filter(b=>b.status==="pending"),oe=l.filter(b=>b.status==="approved"),xt=l.filter(b=>b.status==="rejected"),yr=l.filter(b=>b.featured),Ft=l.filter(b=>b.sponsored),Ds=l.reduce((b,O)=>b+(getRealisticAdViews(O)||0),0),Ms=l.filter(b=>{
    const O=!x||b.title.toLowerCase().includes(x.toLowerCase())||b.brand.toLowerCase().includes(x.toLowerCase())||b.city.toLowerCase().includes(x.toLowerCase()),q=L==="all"||b.status===L;
    return O&&q
  }),Us=[{
    id:"dashboard",label:"Dashboard",icon:LayoutDashboard
  },{
    id:"users",label:"Users",icon:Users,badge:s.length
  },{
    id:"dealers",label:"Dealers",icon:Store,badge:we.length
  },{
    id:"products",label:"Products",icon:Tag,badge:l.length
  },{
    id:"pending",label:"Pending Approvals",icon:Clock,badge:Ve.length
  },{
    id:"categories",label:"Categories",icon:Layers
  },{
    id:"brands",label:"Brands",icon:Award
  },{
    id:"locations",label:"Locations",icon:MapPin
  },{
    id:"advertisements",label:"Advertisements",icon:Megaphone
  },{
    id:"featured",label:"Featured Products",icon:Star,badge:yr.length
  },{
    id:"sponsored",label:"Sponsored Products",icon:DollarSign,badge:Ft.length
  },{
    id:"enquiries",label:"Messages / Enquiries",icon:MessageSquare,badge:p.length
  },{
    id:"reviews",label:"Reviews & Ratings",icon:Star
  },{
    id:"reports",label:"Reports & Analytics",icon:ChartColumn
  },{
    id:"cms",label:"CMS",icon:FileText
  },{
    id:"settings",label:"Website Settings",icon:Settings
  },{
    id:"roles",label:"Roles & Permissions",icon:ShieldCheck
  },{
    id:"notifications",label:"Notifications",icon:Bell
  },{
    id:"system-logs",label:"System Logs",icon:ScrollText
  },{
    id:"audit-logs",label:"Audit Logs",icon:ScrollText
  }],ja=[{
    label:"Total Users",value:s.length,icon:Users,color:"text-accent-500 bg-accent-50"
  },{
    label:"Total Dealers",value:we.length,icon:Store,color:"text-primary-500 bg-primary-50"
  },{
    label:"Total Products",value:l.length,icon:Tag,color:"text-gray-600 bg-gray-100"
  },{
    label:"Pending",value:Ve.length,icon:Clock,color:"text-warning-500 bg-warning-50"
  },{
    label:"Approved",value:oe.length,icon:CircleCheckBig,color:"text-secondary-500 bg-secondary-50"
  },{
    label:"Rejected",value:xt.length,icon:CircleX,color:"text-error-500 bg-error-50"
  },{
    label:"Featured",value:yr.length,icon:Star,color:"text-primary-500 bg-primary-50"
  },{
    label:"Sponsored",value:Ft.length,icon:DollarSign,color:"text-accent-500 bg-accent-50"
  },{
    label:"Active Ads",value:w.filter(b=>b.is_active).length,icon:Megaphone,color:"text-primary-500 bg-primary-50"
  },{
    label:"Total Enquiries",value:p.length,icon:MessageSquare,color:"text-gray-600 bg-gray-100"
  },{
    label:"Total Views",value:Ds,icon:Eye,color:"text-accent-500 bg-accent-50"
  }];
  if(!Be)return jsx("div",{
    className:"min-h-screen bg-gray-50 flex flex-col items-center justify-center py-24",children:jsxs("div",{
      className:"card max-w-md p-8 text-center",children:[jsx("div",{
        className:"mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-error-100",children:jsx(ShieldCheck,{
          className:"h-8 w-8 text-error-600"
        })
      }),jsx("h2",{
        className:"mt-4 text-2xl font-extrabold text-gray-900",children:"Access Denied"
      }),jsx("p",{
        className:"mt-2 text-sm text-gray-500",children:"You need admin privileges to access this page."
      }),jsx("button",{
        onClick:t,className:"btn-ghost mt-6",children:"Back to Home"
      })]
    })
  });
  const Bt=b=>jsxs("div",{
    className:"card flex items-center gap-4 p-4",children:[jsx("div",{
      className:"h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100",children:b.image_url?jsx("img",{
        src:b.image_url,alt:b.title,className:"h-full w-full object-cover"
      }):jsx("div",{
        className:"flex h-full items-center justify-center",children:jsx(Tag,{
          className:"h-6 w-6 text-gray-300"
        })
      })
    }),jsxs("div",{
      className:"min-w-0 flex-1",children:[jsx("h3",{
        className:"truncate text-sm font-bold text-gray-900",children:b.title
      }),jsxs("div",{
        className:"mt-0.5 flex flex-wrap items-center gap-2 text-xs text-gray-500",children:[jsx("span",{
          className:"font-semibold text-primary-600",children:CATEGORIES[b.category]
        }),jsx("span",{
          children:"•"
        }),jsx("span",{
          children:b.brand
        }),jsx("span",{
          children:"•"
        }),jsx("span",{
          children:b.city
        }),jsx("span",{
          children:"•"
        }),jsx("span",{
          className:"font-bold text-gray-700",children:formatPrice(b.price)
        }),jsx("span",{
          children:"•"
        }),jsxs("span",{
          className:"flex items-center gap-0.5",children:[jsx(Eye,{
            className:"h-3 w-3 text-amber-500"
          }),getRealisticAdViews(b).toLocaleString()]
        }),b.featured&&jsx("span",{
          className:"rounded-full bg-primary-100 px-2 py-0.5 font-semibold text-primary-700",children:"Featured"
        }),b.sponsored&&jsx("span",{
          className:"rounded-full bg-accent-100 px-2 py-0.5 font-semibold text-accent-700",children:"Sponsored"
        }),b.is_sold&&jsx("span",{
          className:"rounded-full bg-gray-200 px-2 py-0.5 font-semibold text-gray-700",children:"Sold"
        })]
      }),jsx("div",{
        className:"mt-1",children:jsx("span",{
          className:`inline-block rounded-full px-2 py-0.5 text-xs font-bold ${b.status==="approved"?"bg-secondary-100 text-secondary-700":b.status==="pending"?"bg-warning-100 text-warning-700":b.status==="rejected"?"bg-error-100 text-error-700":"bg-gray-100 text-gray-600"}`,children:b.status.charAt(0).toUpperCase()+b.status.slice(1)
        })
      })]
    }),jsxs("div",{
      className:"flex shrink-0 flex-wrap items-center justify-end gap-1.5",children:[b.status==="pending"&&jsxs(Fragment,{
        children:[jsxs("button",{
          onClick:()=>We(b.id),disabled:v===b.id,className:"flex items-center gap-1 rounded-lg bg-secondary-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-secondary-600 disabled:opacity-50",children:[v===b.id?jsx(LoaderCircle,{
            className:"h-3 w-3 animate-spin"
          }):jsx(CircleCheckBig,{
            className:"h-3 w-3"
          }),"Approve"]
        }),jsxs("button",{
          onClick:()=>Y({
            listingId:b.id
          }),disabled:v===b.id,className:"flex items-center gap-1 rounded-lg bg-error-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-error-600 disabled:opacity-50",children:[jsx(CircleX,{
            className:"h-3 w-3"
          })," Reject"]
        })]
      }),b.status==="rejected"&&jsxs("button",{
        onClick:()=>We(b.id),disabled:v===b.id,className:"flex items-center gap-1 rounded-lg bg-secondary-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-secondary-600 disabled:opacity-50",children:[jsx(CircleCheckBig,{
          className:"h-3 w-3"
        })," Approve"]
      }),jsx("button",{
        onClick:()=>_(b.id),disabled:v===b.id,className:`flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-50 ${b.featured?"bg-primary-100 text-primary-600":"text-gray-400 hover:bg-gray-100"}`,title:"Toggle Featured",children:v===b.id?jsx(LoaderCircle,{
          className:"h-3.5 w-3.5 animate-spin"
        }):jsx(Star,{
          className:"h-3.5 w-3.5"
        })
      }),jsx("button",{
        onClick:()=>A(b.id),disabled:v===b.id,className:`flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-50 ${b.sponsored?"bg-accent-100 text-accent-600":"text-gray-400 hover:bg-gray-100"}`,title:"Toggle Sponsored",children:v===b.id?jsx(LoaderCircle,{
          className:"h-3.5 w-3.5 animate-spin"
        }):jsx(DollarSign,{
          className:"h-3.5 w-3.5"
        })
      }),jsx("button",{
        onClick:()=>D(b.id),disabled:v===b.id,className:`flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-50 ${b.is_sold?"bg-gray-200 text-gray-700":"text-gray-400 hover:bg-gray-100"}`,title:"Toggle Sold",children:v===b.id?jsx(LoaderCircle,{
          className:"h-3.5 w-3.5 animate-spin"
        }):jsx(CircleCheckBig,{
          className:"h-3.5 w-3.5"
        })
      }),jsx("button",{
        onClick:()=>H(b.id),disabled:v===b.id,className:"flex h-8 w-8 items-center justify-center rounded-lg text-error-500 transition-colors hover:bg-error-50 disabled:opacity-50",title:"Delete",children:v===b.id?jsx(LoaderCircle,{
          className:"h-3.5 w-3.5 animate-spin"
        }):jsx(Trash2,{
          className:"h-3.5 w-3.5"
        })
      })]
    })]
  },b.id),zs=(b,O)=>jsx("div",{
    className:"card p-4",children:jsxs("div",{
      className:"flex items-start gap-4",children:[jsx("div",{
        className:"flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600",children:b.account_type==="dealer"?jsx(Store,{
          className:"h-6 w-6 text-white"
        }):jsx("span",{
          className:"text-lg font-bold text-white",children:b.full_name.charAt(0).toUpperCase()
        })
      }),jsxs("div",{
        className:"min-w-0 flex-1",children:[jsxs("div",{
          className:"flex flex-wrap items-center gap-2",children:[jsx("h3",{
            className:"text-sm font-bold text-gray-900",children:b.business_name||b.full_name
          }),b.account_type==="dealer"&&jsx("span",{
            className:"rounded-full bg-primary-100 px-2 py-0.5 text-xs font-semibold text-primary-700",children:"Dealer"
          }),b.is_verified_dealer&&jsxs("span",{
            className:"flex items-center gap-1 rounded-full bg-secondary-100 px-2 py-0.5 text-xs font-semibold text-secondary-700",children:[jsx(BadgeCheck,{
              className:"h-3 w-3"
            })," Verified"]
          }),b.is_admin&&jsxs("span",{
            className:"flex items-center gap-1 rounded-full bg-error-100 px-2 py-0.5 text-xs font-semibold text-error-700",children:[jsx(ShieldCheck,{
              className:"h-3 w-3"
            })," Admin"]
          })]
        }),jsxs("div",{
          className:"mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500",children:[b.city&&jsxs("span",{
            className:"flex items-center gap-1",children:[jsx(MapPin,{
              className:"h-3 w-3"
            }),b.city]
          }),b.cnic&&jsxs("span",{
            className:"flex items-center gap-1",children:[jsx(CreditCard,{
              className:"h-3 w-3"
            }),b.cnic]
          })]
        })]
      }),jsxs("div",{
        className:"flex shrink-0 items-center gap-2",children:[O&&b.account_type==="dealer"&&!b.is_verified_dealer&&jsxs("button",{
          onClick:()=>X(b.id),disabled:v===b.id,className:"flex items-center gap-1.5 rounded-lg bg-secondary-500 px-3 py-2 text-xs font-semibold text-white hover:bg-secondary-600 disabled:opacity-50",children:[v===b.id?jsx(LoaderCircle,{
            className:"h-3.5 w-3.5 animate-spin"
          }):jsx(BadgeCheck,{
            className:"h-3.5 w-3.5"
          })," Verify"]
        }),!b.is_admin&&jsx("button",{
          onClick:()=>St(b.id),disabled:v===b.id,className:"flex h-9 w-9 items-center justify-center rounded-lg text-error-500 hover:bg-error-50 disabled:opacity-50",children:v===b.id?jsx(LoaderCircle,{
            className:"h-4 w-4 animate-spin"
          }):jsx(Trash2,{
            className:"h-4 w-4"
          })
        })]
      })]
    })
  },b.id),Fs=()=>{
    var b;
    if(C)return jsxs("div",{
      className:"flex flex-col items-center justify-center py-24",children:[jsx(LoaderCircle,{
        className:"h-10 w-10 animate-spin text-primary-500"
      }),jsx("p",{
        className:"mt-4 text-sm text-gray-500",children:"Loading data..."
      })]
    });
    if(f)return jsxs("div",{
      className:"mb-6 flex items-start gap-2 rounded-lg bg-error-50 p-3 text-sm text-error-700",children:[jsx(CircleAlert,{
        className:"h-4 w-4 shrink-0 mt-0.5"
      }),jsx("span",{
        children:f
      }),jsx("button",{
        onClick:()=>m(null),className:"ml-auto text-error-400 hover:text-error-600",children:"×"
      })]
    });
    switch(r){
      case"dashboard":return jsxs("div",{
        children:[jsxs("div",{
          className:"mb-6",children:[jsx("h1",{
            className:"text-2xl font-extrabold tracking-tight text-gray-900",children:"Admin Dashboard"
          }),jsx("p",{
            className:"mt-1 text-sm text-gray-500",children:"Overview of platform activity and moderation."
          })]
        }),jsx("div",{
          className:"grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6",children:ja.map(O=>{
            const q=O.icon;
            return jsxs("div",{
              className:"card p-4",children:[jsx("div",{
                className:`mb-2 flex h-10 w-10 items-center justify-center rounded-xl ${O.color}`,children:jsx(q,{
                  className:"h-5 w-5"
                })
              }),jsx("div",{
                className:"text-2xl font-extrabold text-gray-900",children:O.value
              }),jsx("div",{
                className:"text-xs font-medium text-gray-500",children:O.label
              })]
            },O.label)
          })
        }),Ve.length>0&&jsxs("div",{
          className:"mt-8",children:[jsx("h2",{
            className:"mb-4 text-lg font-bold text-gray-900",children:"Pending Approvals"
          }),jsx("div",{
            className:"space-y-3",children:Ve.map(Bt)
          })]
        })]
      });
      case"users":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"All Users"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[s.length," registered users"]
        }),jsx("div",{
          className:"space-y-3",children:s.map(O=>zs(O,!1))
        })]
      });
      case"dealers":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Dealers"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[we.length," dealer accounts"]
        }),we.length===0?jsx("div",{
          className:"card py-16 text-center text-gray-500",children:"No dealers found."
        }):jsx("div",{
          className:"space-y-3",children:we.map(O=>zs(O,!0))
        })]
      });
      case"products":case"pending":case"featured":case"sponsored":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:r==="pending"?"Pending Approvals":r==="featured"?"Featured Products":r==="sponsored"?"Sponsored Products":"All Products"
        }),jsx("p",{
          className:"mb-6 text-sm text-gray-500",children:r==="pending"?`${Ve.length} awaiting review`:r==="featured"?`${yr.length} featured`:r==="sponsored"?`${Ft.length} sponsored`:`${l.length} total products`
        }),r==="products"&&jsxs("div",{
          className:"mb-4 flex flex-col gap-3 sm:flex-row",children:[jsxs("div",{
            className:"relative flex-1",children:[jsx(Search,{
              className:"absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            }),jsx("input",{
              type:"text",value:x,onChange:O=>S(O.target.value),placeholder:"Search by title, brand, or city...",className:"input-field pl-11"
            })]
          }),jsxs("select",{
            value:L,onChange:O=>z(O.target.value),className:"input-field sm:w-48",children:[jsx("option",{
              value:"all",children:"All Status"
            }),jsx("option",{
              value:"draft",children:"Draft"
            }),jsx("option",{
              value:"pending",children:"Pending"
            }),jsx("option",{
              value:"approved",children:"Approved"
            }),jsx("option",{
              value:"rejected",children:"Rejected"
            })]
          })]
        }),jsx("div",{
          className:"space-y-3",children:r==="pending"?Ve.map(Bt):r==="featured"?yr.length?yr.map(Bt):jsx("div",{
            className:"card py-16 text-center text-gray-500",children:"No featured products."
          }):r==="sponsored"?Ft.length?Ft.map(Bt):jsx("div",{
            className:"card py-16 text-center text-gray-500",children:"No sponsored products."
          }):Ms.length?Ms.map(Bt):jsx("div",{
            className:"card py-16 text-center text-gray-500",children:"No products found."
          })
        })]
      });
      case"categories":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Categories"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[c.length," categories"]
        }),jsx("div",{
          className:"grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",children:c.map(O=>jsx("div",{
            className:"card p-4",children:jsxs("div",{
              className:"flex items-center gap-3",children:[jsx("div",{
                className:"flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600",children:jsx(Sun,{
                  className:"h-5 w-5"
                })
              }),jsxs("div",{
                className:"flex-1",children:[jsx("h3",{
                  className:"text-sm font-bold text-gray-900",children:O.name
                }),jsxs("p",{
                  className:"text-xs text-gray-500",children:["/",O.slug]
                })]
              }),jsx("span",{
                className:`rounded-full px-2 py-0.5 text-xs font-semibold ${O.is_active?"bg-secondary-100 text-secondary-700":"bg-gray-100 text-gray-500"}`,children:O.is_active?"Active":"Inactive"
              })]
            })
          },O.id))
        })]
      });
      case"brands":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Brands"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[d.length," brands"]
        }),jsx("div",{
          className:"grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",children:d.map(O=>jsxs("div",{
            className:"card p-4",children:[jsx("h3",{
              className:"text-sm font-bold text-gray-900",children:O.name
            }),jsxs("p",{
              className:"text-xs text-gray-500",children:["/",O.slug]
            }),jsx("span",{
              className:`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${O.is_active?"bg-secondary-100 text-secondary-700":"bg-gray-100 text-gray-500"}`,children:O.is_active?"Active":"Inactive"
            })]
          },O.id))
        })]
      });
      case"locations":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Locations"
        }),jsx("p",{
          className:"mb-6 text-sm text-gray-500",children:"Cities where products are listed"
        }),jsx("div",{
          className:"grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",children:Array.from(new Set(l.map(O=>O.city))).map(O=>jsxs("div",{
            className:"card p-4",children:[jsxs("div",{
              className:"flex items-center gap-2",children:[jsx(MapPin,{
                className:"h-4 w-4 text-primary-500"
              }),jsx("h3",{
                className:"text-sm font-bold text-gray-900",children:O
              })]
            }),jsxs("p",{
              className:"mt-1 text-xs text-gray-500",children:[l.filter(q=>q.city===O).length," listings"]
            })]
          },O))
        })]
      });
      case"advertisements":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Advertisements"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[w.length," advertisements"]
        }),w.length===0?jsx("div",{
          className:"card py-16 text-center text-gray-500",children:"No advertisements configured."
        }):jsx("div",{
          className:"space-y-3",children:w.map(O=>jsxs("div",{
            className:"card flex items-center gap-4 p-4",children:[jsx("div",{
              className:"h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gray-100",children:O.image_url?jsx("img",{
                src:O.image_url,alt:O.title,className:"h-full w-full object-cover"
              }):jsx(Megaphone,{
                className:"h-6 w-6 text-gray-300 m-auto"
              })
            }),jsxs("div",{
              className:"min-w-0 flex-1",children:[jsx("h3",{
                className:"text-sm font-bold text-gray-900",children:O.title
              }),jsxs("p",{
                className:"text-xs text-gray-500",children:["Placement: ",O.placement]
              })]
            }),jsx("span",{
              className:`rounded-full px-2 py-0.5 text-xs font-semibold ${O.is_active?"bg-secondary-100 text-secondary-700":"bg-gray-100 text-gray-500"}`,children:O.is_active?"Active":"Inactive"
            })]
          },O.id))
        })]
      });
      case"enquiries":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Messages & Enquiries"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[p.length," total enquiries"]
        }),p.length===0?jsx("div",{
          className:"card py-16 text-center text-gray-500",children:"No enquiries yet."
        }):jsx("div",{
          className:"space-y-3",children:p.map(O=>jsx("div",{
            className:"card p-4",children:jsxs("div",{
              className:"flex items-start gap-3",children:[jsx("div",{
                className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600",children:jsx(MessageSquare,{
                  className:"h-5 w-5"
                })
              }),jsxs("div",{
                className:"min-w-0 flex-1",children:[jsx("p",{
                  className:"text-sm text-gray-700",children:O.message||"No message"
                }),O.contact_phone&&jsxs("p",{
                  className:"mt-1 text-xs text-gray-500",children:["Phone: ",O.contact_phone]
                }),jsx("p",{
                  className:"mt-1 text-xs text-gray-400",children:new Date(O.created_at).toLocaleDateString("en-PK")
                })]
              }),!O.is_read&&jsx("span",{
                className:"h-2 w-2 shrink-0 rounded-full bg-error-500"
              })]
            })
          },O.id))
        })]
      });
      case"reports":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Reports & Analytics"
        }),jsx("p",{
          className:"mb-6 text-sm text-gray-500",children:"Platform performance overview"
        }),jsxs("div",{
          className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[jsxs("div",{
            className:"card p-6",children:[jsxs("div",{
              className:"flex items-center gap-2 text-sm font-semibold text-gray-500",children:[jsx(TrendingUp,{
                className:"h-4 w-4"
              })," Total Views"]
            }),jsx("div",{
              className:"mt-2 text-3xl font-extrabold text-gray-900",children:Ds.toLocaleString()
            })]
          }),jsxs("div",{
            className:"card p-6",children:[jsxs("div",{
              className:"flex items-center gap-2 text-sm font-semibold text-gray-500",children:[jsx(Tag,{
                className:"h-4 w-4"
              })," Approval Rate"]
            }),jsxs("div",{
              className:"mt-2 text-3xl font-extrabold text-gray-900",children:[l.length>0?Math.round(oe.length/l.length*100):0,"%"]
            })]
          }),jsxs("div",{
            className:"card p-6",children:[jsxs("div",{
              className:"flex items-center gap-2 text-sm font-semibold text-gray-500",children:[jsx(Store,{
                className:"h-4 w-4"
              })," Verified Dealers"]
            }),jsx("div",{
              className:"mt-2 text-3xl font-extrabold text-gray-900",children:we.filter(O=>O.is_verified_dealer).length
            })]
          }),jsxs("div",{
            className:"card p-6",children:[jsxs("div",{
              className:"flex items-center gap-2 text-sm font-semibold text-gray-500",children:[jsx(MessageSquare,{
                className:"h-4 w-4"
              })," Enquiries"]
            }),jsx("div",{
              className:"mt-2 text-3xl font-extrabold text-gray-900",children:p.length
            })]
          })]
        })]
      });
      default:return jsx("div",{
        className:"flex flex-col items-center justify-center py-24",children:jsxs("div",{
          className:"card max-w-md p-8 text-center",children:[jsx(FileText,{
            className:"mx-auto h-12 w-12 text-gray-300"
          }),jsx("h2",{
            className:"mt-4 text-lg font-bold text-gray-900",children:((b=Us.find(O=>O.id===r))==null?void 0:b.label)||"Section"
          }),jsx("p",{
            className:"mt-2 text-sm text-gray-500",children:"This section is ready for configuration. Content will appear here once set up."
          })]
        })
      })
    }
  };
  return jsxs(Fragment,{
    children:[jsx(Df,{
      navItems:Us,activeTab:r,onTabChange:b=>n(b),onBack:t,badgeColor:"bg-error-100 text-error-700",headerLabel:"Admin",headerIcon:ShieldCheck,children:jsx("div",{
        className:"p-4 lg:p-8",children:Fs()
      })
    }),I&&jsx("div",{
      className:"fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4",onClick:()=>Y(null),children:jsxs("div",{
        className:"card max-w-md p-6",onClick:b=>b.stopPropagation(),children:[jsx("h2",{
          className:"text-lg font-bold text-gray-900",children:"Reject Listing"
        }),jsx("p",{
          className:"mt-1 text-sm text-gray-500",children:"Provide a reason for rejection (optional)."
        }),jsx("textarea",{
          value:ke,onChange:b=>ye(b.target.value),placeholder:"e.g. Does not meet quality guidelines...",className:"input-field mt-4 min-h-[80px]"
        }),jsxs("div",{
          className:"mt-4 flex justify-end gap-2",children:[jsx("button",{
            onClick:()=>{
              Y(null),ye("")
            },className:"btn-ghost",children:"Cancel"
          }),jsx("button",{
            onClick:Xe,className:"btn-primary bg-error-500 hover:bg-error-600",children:"Reject Listing"
          })]
        })]
      })
    })]
  })
}function wx({
  onBack:t
}){
  const {
    user: e,
    profile: r,
    refreshProfile: n,
    updateProfile,
  } = useAuth(),
  [s, a] = useState("dashboard"),
  [l, o] = useState([]),
  [c, u] = useState([]),
  [d, h] = useState([]),
  [p, y] = useState([]),
  [w, j] = useState([]),
  [C, g] = useState(!0),
  [f, m] = useState(null),
  [v, k] = useState(null),
  [x, S] = useState(null),
  [L, z] = useState(""),
  [I, Y] = useState(""),
  [profileEmail, setProfileEmail] = useState(""),
  [fieldErrors, setFieldErrors] = useState({ phone: "", email: "" }),
  [ke, ye] = useState(""),
  [Be, le] = useState(""),
  [We, Xe] = useState(""),
  [_, A] = useState({
    title:"",brand:BRANDS[0],category:"panel",condition:"new",price:"",city:CITIES[0],capacity_kw:"",warranty_years:"",image_url:"",description:"",seller_name:"",seller_phone:""
  }),[D,H]=useState("pending"),[X,St]=useState(""),[we,Ve]=useState(""),oe=(r==null?void 0:r.account_type)==="dealer";
  const xt = useCallback(async () => {
    if (!e) return;
    let effectiveUserId = e.id;
    if (!isValidUuid(effectiveUserId)) {
      if (e.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase()) {
        effectiveUserId = DEFAULT_ADMIN_ID;
      }
    }
    const isPlatformAdmin = Boolean(e?.email?.toLowerCase() === 'mudassir2k6@gmail.com' || e?.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() || r?.is_admin || r?.is_super_admin);
    const hasValidDbUuid = isValidUuid(effectiveUserId);

    let P = { data: [] };
    let Q = { data: [] };
    let de = { data: [] };
    let te = { data: [] };

    if (hasValidDbUuid) {
      try {
        [P, Q, de, te] = await Promise.all([
          isPlatformAdmin ? supabase.from("solar_listings").select("*").order("created_at", { ascending: false }) : supabase.from("solar_listings").select("*").eq("user_id", effectiveUserId).order("created_at", { ascending: false }),
          supabase.from("enquiries").select("*").or(`sender_id.eq.${effectiveUserId},receiver_id.eq.${effectiveUserId}`).order("created_at", {
            ascending: false
          }),
          supabase.from("favorites").select("*").eq("user_id", effectiveUserId).order("created_at", {
            ascending: false
          }),
          supabase.from("notifications").select("*").eq("user_id", effectiveUserId).order("created_at", {
            ascending: false
          })
        ]);
      } catch (fetchErr) {
        console.warn("Dashboard fetch notice:", fetchErr);
      }
    }

    let localListings = [];
    try {
      const raw = localStorage.getItem("sellsolar_custom_listings");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          localListings = isPlatformAdmin
            ? parsed
            : parsed.filter((item) => {
                if (item.user_id && (item.user_id === effectiveUserId || item.user_id === e.id)) return true;
                const email = (e?.email || '').toLowerCase().trim();
                if (!email) return false;
                const listingEmail = (item.seller_email || item.email || '').toLowerCase().trim();
                return Boolean(listingEmail && listingEmail === email);
              });
        }
      }
    } catch (err) {}

    const dbListings = P.data || [];
    const combinedMap = new Map();
    const fpMap = new Map();
    const fingerprint = (item) =>
      `${String(item.title || '').toLowerCase().trim()}|${Number(item.price) || 0}|${String(item.seller_phone || item.phone || '').replace(/\D/g, '')}`;
    dbListings.forEach((item) => {
      combinedMap.set(item.id, item);
      const fp = fingerprint(item);
      if (fp) fpMap.set(fp, item.id);
    });
    localListings.forEach((item) => {
      if (combinedMap.has(item.id)) return;
      const fp = fingerprint(item);
      if (fp && fpMap.has(fp)) return;
      combinedMap.set(item.id, item);
      if (fp) fpMap.set(fp, item.id);
    });
    const deletedMap = getDeletedAds();
    // Keep soft-deleted for owner dashboards; marketplace filters them separately
    const combinedListings = Array.from(combinedMap.values()).filter((item) => {
      if (item?.is_deleted === true || item?.status === 'deleted') return true;
      return !deletedMap[String(item.id)];
    });
    o(combinedListings);

    if (P.error && !P.error.message?.includes("invalid input syntax for type uuid")) {
      m(P.error.message);
    }
    if (Q.error && !Q.error.message?.includes("invalid input syntax for type uuid")) {
      m(Q.error.message);
    } else {
      u(Q.data || []);
    }

    h(de.data || []);
    y(te.data || []);

    if (de.data && de.data.length > 0) {
      const T = de.data.map(ba => ba.listing_id).filter(id => isValidUuid(id));
      if (T.length > 0) {
        const { data: vt } = await supabase.from("solar_listings").select("*").in("id", T);
        j(vt || []);
      }
    }
  }, [e, r]);
  useEffect(()=>{
    if(!e){
      g(!1);
      return
    }g(!0),m(null),xt().finally(()=>g(!1))
  },[e,xt]),useEffect(()=>{
    if (r) {
      z(r.full_name || "");
      Y(r.phone || "");
      ye(r.city || "");
      le(r.business_name || "");
      Xe(r.business_address || "");
      const cleanInitEmail = r.email || e?.email || "";
      setProfileEmail(cleanInitEmail.endsWith("@sellsolar.local") ? "" : cleanInitEmail);
    } else if (e) {
      const cleanInitEmail = e.email || "";
      setProfileEmail(cleanInitEmail.endsWith("@sellsolar.local") ? "" : cleanInitEmail);
    }
  },[r,e]);
  const yr=async P=>{
    if(!confirm("Delete this listing?"))return;
    k(P);
    markAdAsDeleted(P);
    try {
      const raw = localStorage.getItem('sellsolar_custom_listings');
      if (raw) {
        const parsed = JSON.parse(raw);
        const filtered = Array.isArray(parsed) ? parsed.filter((item) => item.id !== P) : [];
        localStorage.setItem('sellsolar_custom_listings', JSON.stringify(filtered));
      }
    } catch {}
    const{
      error:Q
    }=await supabase.from("solar_listings").delete().eq("id",P);
    Q?m(Q.message):o(de=>de.filter(te=>te.id!==P)),k(null)
  },Ft=async P=>{
    k(P);
    const Q=l.find(te=>te.id===P),{
      error:de
    }=await supabase.from("solar_listings").update({
      is_sold:!(Q!=null&&Q.is_sold)
    }).eq("id",P);
    de?m(de.message):o(te=>te.map(T=>T.id===P?{
      ...T,is_sold:!T.is_sold
    }:T)),k(null)
  },Ds=async P=>{
    k(P);
    const{
      error:Q
    }=await supabase.from("solar_listings").update({
      status:"pending"
    }).eq("id",P);
    Q?m(Q.message):o(de=>de.map(te=>te.id===P?{
      ...te,status:"pending"
    }:te)),k(null)
  },Ms=async P=>{
    k(P);
    const{
      error:Q
    }=await supabase.from("favorites").delete().eq("id",P);
    Q?m(Q.message):(h(de=>de.filter(te=>te.id!==P)),j(de=>de.filter(te=>{
      var T;
      return!((T=d.find(vt=>vt.id===P))!=null&&T.listing_id.includes(te.id))
    }))),k(null)
  },Us=async P=>{
    const{
      error:Q
    }=await supabase.from("notifications").update({
      is_read:!0
    }).eq("id",P);
    Q?m(Q.message):y(de=>de.map(te=>te.id===P?{
      ...te,is_read:!0
    }:te))
  },ja=async()=>{
    if(!e&&!r)return;
    m(null);
    S(null);
    setFieldErrors({ phone: "", email: "" });

    if(!L.trim()){
      m("Full Name is required.");
      return;
    }
    if(!ke.trim()){
      m("Please select your city.");
      return;
    }
    if(oe&&!Be.trim()){
      m("Business name is required.");
      return;
    }
    if(oe&&!We.trim()){
      m("Business address is required.");
      return;
    }

    const cleanP = normalizePhone(I);
    if(I&&!isValidPhone(cleanP)){
      const errMsg = "Phone number must be exactly 11 digits (e.g. 03001234567).";
      m(errMsg);
      setFieldErrors(prev => ({ ...prev, phone: errMsg }));
      return;
    }

    const cleanEm = profileEmail.trim().toLowerCase();
    if(cleanEm&&!isValidEmail(cleanEm)){
      const errMsg = "Please enter a valid email address (e.g. name@example.com).";
      m(errMsg);
      setFieldErrors(prev => ({ ...prev, email: errMsg }));
      return;
    }

    k("profile");
    try {
      if (updateProfile) {
        await updateProfile({
          fullName: L,
          phone: I,
          email: cleanEm,
          city: ke,
          businessName: oe ? Be : null,
          businessAddress: oe ? We : null,
        });
      } else {
        let targetProfileId = e?.id || r?.id;
        if (!isValidUuid(targetProfileId) && (e?.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() || r?.is_admin)) {
          targetProfileId = DEFAULT_ADMIN_ID;
        }
        if (isValidUuid(targetProfileId) && isSupabaseConfigured()) {
          const upd = { full_name: L, phone: cleanP || null, city: ke || null, business_name: oe ? Be : null, business_address: oe ? We : null };
          if (cleanEm) upd.email = cleanEm;
          await supabase.from("profiles").update(upd).eq("id", targetProfileId);
        }
      }
      S("Profile and contact details updated successfully!");
      if (n) await n();
      setTimeout(() => S(null), 4000);
    } catch (err) {
      console.warn("Profile update error:", err);
      const msg = err.message || "Failed to update profile. Please try again.";
      m(msg);
      if (msg.toLowerCase().includes("phone") || msg.toLowerCase().includes("number")) {
        setFieldErrors(prev => ({ ...prev, phone: msg }));
      }
      if (msg.toLowerCase().includes("email")) {
        setFieldErrors(prev => ({ ...prev, email: msg }));
      }
    } finally {
      k(null);
    }
  },Bt=async(targetStatus)=>{
    const effectiveStatus = targetStatus || D || "pending";
    if(!e||!r)return;
    if(!_.title.trim()||!_.price.trim()){
      m("Please fill in title and price");
      return
    }
    const pVal = parseFloat(_.price);
    if(isNaN(pVal) || pVal <= 0){
      m("Please enter a valid positive price in PKR");
      return
    }
    if(_.capacity_kw && (isNaN(parseFloat(_.capacity_kw)) || parseFloat(_.capacity_kw) < 0)){
      m("Capacity must be a positive number in kW");
      return
    }
    let cleanDashPhone = String(_.seller_phone || '').replace(/\D/g, '');
    if (/^923[0-9]{9}$/.test(cleanDashPhone)) {
      cleanDashPhone = '0' + cleanDashPhone.slice(2);
    }
    if(!(_.seller_phone || '').trim()){
      m("Mobile phone number is mandatory for listing contact (11 digits).");
      return;
    }
    if(!/^03[0-9]{9}$/.test(cleanDashPhone)){
      m("Phone number must be 11 digits starting with 03 (e.g. 03001234567).");
      return;
    }k("add-product");
    const cloudEnabled = typeof isSupabaseConfigured === 'function' && isSupabaseConfigured();
    let submitUserId = e.id;
    if (cloudEnabled) {
      const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
      const authUser = sessionData?.session?.user;
      if (sessionErr || !authUser?.id || !isValidUuid(authUser.id)) {
        m("Your login session has expired on the server. Please sign out and sign in again to publish your ad live.");
        k(null);
        return;
      }
      submitUserId = authUser.id;
    } else if (!isValidUuid(submitUserId)) {
      submitUserId = e.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() ? DEFAULT_ADMIN_ID : null;
    }
    const parsedDashWarranty = _.warranty_years !== null && _.warranty_years !== "" && !isNaN(Number(_.warranty_years)) && Number(_.warranty_years) > 0
      ? Math.max(1, Math.round(Number(_.warranty_years)))
      : null;
    const newProductData = {
      title:_.title,brand:_.brand,category:_.category,condition:_.condition,price:parseFloat(_.price),city:_.city,capacity_kw:_.capacity_kw?parseFloat(_.capacity_kw):null,warranty_years:parsedDashWarranty,image_url:_.image_url||null,description:_.description||null,seller_name:_.seller_name||r.full_name,seller_phone:cleanDashPhone,seller_email:(e?.email||r?.email||'').toLowerCase().trim()||null,user_id:isValidUuid(submitUserId)?submitUserId:null,status:effectiveStatus,featured:!1,sponsored:!1,is_sold:!1,views:0
    };
    let insertedProduct = null;
    try {
      const { data: insRow, error: insErr } = await supabase.from("solar_listings").insert(newProductData).select().single();
      if (insErr) {
        m(insErr.message || "Could not save the ad. Please try again.");
        k(null);
        return;
      }
      insertedProduct = insRow;
    } catch(err) {
      m(err instanceof Error ? err.message : "Could not save the ad. Please try again.");
      k(null);
      return;
    }
    // Keep the profile in sync with the number used on the ad (Google users have none otherwise).
    try {
      const adPhone = String(newProductData.seller_phone || '').replace(/\D/g, '');
      if (adPhone && isValidUuid(submitUserId)) {
        await supabase.from("profiles").update({ phone: adPhone }).eq("id", submitUserId).then(() => {}, () => {});
      }
    } catch(err) {}
    try {
      const raw = localStorage.getItem("sellsolar_custom_listings");
      const list = raw ? JSON.parse(raw) : [];
      const rowToCache = insertedProduct || {
        ...newProductData,
        id: (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `local-${Date.now()}`,
        created_at: new Date().toISOString()
      };
      const filteredList = Array.isArray(list) ? list.filter((it) => String(it?.id) !== String(rowToCache.id)) : [];
      filteredList.unshift(rowToCache);
      localStorage.setItem("sellsolar_custom_listings", JSON.stringify(filteredList));
    } catch(err) {}
    S(effectiveStatus==="draft"?"Draft saved":"Product submitted for approval");
    A({
      title:"",brand:BRANDS[0],category:"panel",condition:"new",price:"",city:CITIES[0],capacity_kw:"",warranty_years:"",image_url:"",description:"",seller_name:"",seller_phone:""
    });
    await xt();
    a("products");
    setTimeout(()=>S(null),3e3);
    k(null);
  },zs=async()=>{
    if(X!==we){
      m("Passwords do not match");
      return
    }if(X.length<8){
      m("Password must be at least 8 characters");
      return
    }k("password");
    const{
      error:P
    }=await supabase.auth.updateUser({
      password:X
    });
    P?m(P.message):(S("Password changed successfully"),St(""),Ve(""),setTimeout(()=>S(null),3e3)),k(null)
  },Fs=l.filter(P=>P.status==="draft"),b=l.filter(P=>P.status==="pending"),O=l.filter(P=>P.status==="approved"),q=l.filter(P=>P.status==="rejected"),V=l.filter(P=>P.is_sold),_a=l.reduce((P,Q)=>P+(getRealisticAdViews(Q)||0),0),Bs=p.filter(P=>!P.is_read),Mf=[{
    id:"dashboard",label:"Dashboard",icon:LayoutDashboard
  },{
    id:"profile",label:"My Profile",icon:User
  },{
    id:"products",label:"My Products",icon:Tag,badge:l.length
  },{
    id:"add-product",label:"Add Product",icon:CirclePlus
  },{
    id:"drafts",label:"Draft Products",icon:FilePen,badge:Fs.length
  },{
    id:"pending",label:"Pending Products",icon:Clock,badge:b.length
  },{
    id:"approved",label:"Approved Products",icon:CircleCheckBig,badge:O.length
  },{
    id:"rejected",label:"Rejected Products",icon:CircleX,badge:q.length
  },{
    id:"sold",label:"Sold Products",icon:DollarSign,badge:V.length
  },{
    id:"favorites",label:"Favorites",icon:Heart,badge:d.length
  },{
    id:"messages",label:"Messages",icon:MessageSquare,badge:c.length
  },{
    id:"enquiries",label:"Enquiries",icon:Mail
  },{
    id:"notifications",label:"Notifications",icon:Bell,badge:Bs.length
  },{
    id:"settings",label:"Account Settings",icon:Settings
  },{
    id:"password",label:"Change Password",icon:Lock
  }],fc=P=>jsx("div",{
    className:"card p-4",children:jsxs("div",{
      className:"flex items-start gap-4",children:[jsx("div",{
        className:"h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100",children:P.image_url?jsx("img",{
          src:P.image_url,alt:P.title,className:"h-full w-full object-cover"
        }):jsx("div",{
          className:"flex h-full items-center justify-center",children:jsx(Tag,{
            className:"h-6 w-6 text-gray-300"
          })
        })
      }),jsxs("div",{
        className:"min-w-0 flex-1",children:[jsx("h3",{
          className:"truncate text-sm font-bold text-gray-900",children:P.title
        }),jsxs("div",{
          className:"mt-0.5 flex flex-wrap items-center gap-2 text-xs text-gray-500",children:[jsx("span",{
            className:"font-semibold text-primary-600",children:CATEGORIES[P.category]
          }),jsx("span",{
            children:"•"
          }),jsx("span",{
            children:P.brand
          }),jsx("span",{
            children:"•"
          }),jsx("span",{
            children:P.city
          }),jsx("span",{
            children:"•"
          }),jsx("span",{
            className:"font-bold text-gray-700",children:formatPrice(P.price)
          }),jsx("span",{
            children:"•"
          }),jsxs("span",{
            className:"flex items-center gap-0.5",children:[jsx(Eye,{
              className:"h-3 w-3 text-amber-500"
            }),getRealisticAdViews(P).toLocaleString()]
          })]
        }),jsxs("div",{
          className:"mt-1.5 flex flex-wrap items-center gap-2",children:[jsx("span",{
            className:`rounded-full px-2 py-0.5 text-xs font-bold ${P.status==="approved"?"bg-secondary-100 text-secondary-700":P.status==="pending"?"bg-warning-100 text-warning-700":P.status==="rejected"?"bg-error-100 text-error-700":"bg-gray-100 text-gray-600"}`,children:P.status.charAt(0).toUpperCase()+P.status.slice(1)
          }),isFeaturedActive(P)&&jsx("span",{
            className:"rounded-full bg-primary-100 px-2 py-0.5 text-xs font-semibold text-primary-700",children:"Featured"
          }),P.sponsored&&jsx("span",{
            className:"rounded-full bg-accent-100 px-2 py-0.5 text-xs font-semibold text-accent-700",children:"Sponsored"
          }),P.is_sold&&jsx("span",{
            className:"rounded-full bg-gray-200 px-2 py-0.5 text-xs font-semibold text-gray-700",children:"Sold"
          }),P.status==="rejected"&&P.rejection_reason&&jsxs("span",{
            className:"text-xs text-error-500",children:["Reason: ",P.rejection_reason]
          })]
        })]
      }),jsxs("div",{
        className:"flex shrink-0 flex-col items-end gap-1.5",children:[P.status==="draft"&&jsxs("button",{
          onClick:()=>Ds(P.id),disabled:v===P.id,className:"flex items-center gap-1 rounded-lg bg-primary-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-primary-600 disabled:opacity-50",children:[v===P.id?jsx(LoaderCircle,{
            className:"h-3 w-3 animate-spin"
          }):jsx(Clock,{
            className:"h-3 w-3"
          }),"Submit"]
        }),!P.is_sold&&P.status==="approved"&&jsxs("button",{
          onClick:()=>Ft(P.id),disabled:v===P.id,className:"flex items-center gap-1 rounded-lg bg-gray-200 px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-300 disabled:opacity-50",children:[jsx(DollarSign,{
            className:"h-3 w-3"
          })," Mark Sold"]
        }),P.is_sold&&jsxs("button",{
          onClick:()=>Ft(P.id),disabled:v===P.id,className:"flex items-center gap-1 rounded-lg bg-secondary-100 px-2.5 py-1.5 text-xs font-semibold text-secondary-700 hover:bg-secondary-200 disabled:opacity-50",children:[jsx(CircleCheckBig,{
            className:"h-3 w-3"
          })," Mark Available"]
        }),jsx("button",{
          onClick:()=>yr(P.id),disabled:v===P.id,className:"flex h-8 w-8 items-center justify-center rounded-lg text-error-500 hover:bg-error-50 disabled:opacity-50",children:v===P.id?jsx(LoaderCircle,{
            className:"h-3.5 w-3.5 animate-spin"
          }):jsx(Trash2,{
            className:"h-3.5 w-3.5"
          })
        })]
      })]
    })
  },P.id),Uf=()=>{
    var de;
    if(C)return jsxs("div",{
      className:"flex flex-col items-center justify-center py-24",children:[jsx(LoaderCircle,{
        className:"h-10 w-10 animate-spin text-primary-500"
      }),jsx("p",{
        className:"mt-4 text-sm text-gray-500",children:"Loading your dashboard..."
      })]
    });
    const P=()=>f&&jsxs("div",{
      className:"mb-6 flex items-start gap-2 rounded-lg bg-error-50 p-3 text-sm text-error-700",children:[jsx(CircleAlert,{
        className:"h-4 w-4 shrink-0 mt-0.5"
      }),jsx("span",{
        children:f
      }),jsx("button",{
        onClick:()=>m(null),className:"ml-auto text-error-400 hover:text-error-600",children:"×"
      })]
    }),Q=()=>x&&jsxs("div",{
      className:"mb-6 flex items-start gap-2 rounded-lg bg-secondary-50 p-3 text-sm text-secondary-700",children:[jsx(CircleCheckBig,{
        className:"h-4 w-4 shrink-0 mt-0.5"
      }),jsx("span",{
        children:x
      })]
    });
    switch(s){
      case"dashboard":return jsxs("div",{
        children:[jsxs("div",{
          className:"mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",children:[jsxs("div",{
            children:[jsxs("h1",{
              className:"text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white",children:["Welcome, ",((de=r==null?void 0:r.full_name)==null?void 0:de.split(" ")[0])||"User","!"]
            }),jsxs("p",{
              className:"mt-1 text-sm text-gray-500 dark:text-gray-400",children:[oe?"Dealer Dashboard":"Seller Dashboard"," — manage your products and enquiries."]
            })]
          }),jsxs("div",{
            className:"flex items-center gap-2",children:[jsxs("button",{
              type:"button",
              onClick:()=>a("add-product"),
              className:"btn-primary text-sm py-2 px-3.5 shadow-sm inline-flex items-center gap-1.5",
              children:[jsx(CirclePlus,{ className:"h-4 w-4" }),"Add Product"]
            }),jsxs("button",{
              type:"button",
              onClick:()=>a("products"),
              className:"btn-ghost text-sm py-2 px-3.5 border border-gray-200 dark:border-gray-700 inline-flex items-center gap-1.5",
              children:[jsx(Tag,{ className:"h-4 w-4" }),"My Products"]
            })]
          })]
        }),P(),Q(),jsx("div",{
          className:"grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4",children:[{
            label:"All Products",value:l.length,icon:Tag,color:"text-primary-500 bg-primary-50 dark:bg-primary-950/50",tab:"products",hint:"Click to view listings"
          },{
            label:"Approved",value:O.length,icon:CircleCheckBig,color:"text-secondary-500 bg-secondary-50 dark:bg-secondary-950/50",tab:"approved",hint:"Live on site"
          },{
            label:"Pending",value:b.length,icon:Clock,color:"text-warning-500 bg-warning-50 dark:bg-warning-950/50",tab:"pending",hint:"Awaiting approval"
          },{
            label:"Rejected",value:q.length,icon:CircleX,color:"text-error-500 bg-error-50 dark:bg-error-950/50",tab:"rejected",hint:"Needs review"
          },{
            label:"Sold",value:V.length,icon:DollarSign,color:"text-gray-600 bg-gray-100 dark:bg-gray-800",tab:"sold",hint:"Completed sales"
          },{
            label:"Favorites",value:d.length,icon:Heart,color:"text-error-500 bg-error-50 dark:bg-error-950/50",tab:"favorites",hint:"Saved items"
          },{
            label:"Enquiries",value:c.length,icon:MessageSquare,color:"text-accent-500 bg-accent-50 dark:bg-accent-950/50",tab:"enquiries",hint:"Buyer messages"
          },{
            label:"Total Views",value:_a,icon:TrendingUp,color:"text-primary-500 bg-primary-50 dark:bg-primary-950/50",tab:"products",hint:"Listing impressions"
          }].map(T=>{
            const vt=T.icon;
            return jsxs("button",{
              type:"button",
              onClick:()=>a(T.tab),
              title:`View ${T.label}`,
              className:"card p-4 text-left transition-all duration-200 hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-600 hover:-translate-y-0.5 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-primary-500/30",
              children:[
                jsxs("div",{
                  className:"flex items-center justify-between mb-2",
                  children:[
                    jsx("div",{
                      className:`flex h-10 w-10 items-center justify-center rounded-xl ${T.color} transition-transform group-hover:scale-110`,
                      children:jsx(vt,{ className:"h-5 w-5" })
                    }),
                    jsx(ChevronRight,{
                      className:"h-4 w-4 text-gray-300 dark:text-gray-600 group-hover:text-primary-500 group-hover:translate-x-0.5 transition-all"
                    })
                  ]
                }),
                jsx("div",{
                  className:"text-2xl font-extrabold text-gray-900 dark:text-white",
                  children:T.value
                }),
                jsx("div",{
                  className:"text-xs font-bold text-gray-700 dark:text-gray-200 mt-0.5",
                  children:T.label
                }),
                jsx("div",{
                  className:"text-[11px] text-gray-400 dark:text-gray-500 mt-0.5 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors",
                  children:T.hint
                })
              ]
            }, T.label)
          })
        }),b.length>0&&jsxs("div",{
          className:"mt-8",children:[jsx("h2",{
            className:"mb-4 text-lg font-bold text-gray-900 dark:text-white",children:"Awaiting Approval"
          }),jsx("div",{
            className:"space-y-3",children:b.map(fc)
          })]
        })]
      });
      case"profile":return jsxs("div",{
        className:"max-w-2xl",children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white",children:"My Profile"
        }),jsx("p",{
          className:"mb-6 text-sm text-gray-500 dark:text-gray-400",children:"Update your personal information, phone number, and email address."
        }),P(),Q(),jsxs("div",{
          className:"card p-6 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm rounded-2xl",children:[jsxs("div",{
            className:"mb-6 flex items-center gap-4 pb-6 border-b border-gray-100 dark:border-gray-800",children:[jsx("div",{
              className:"flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-md",children:oe?jsx(Store,{
                className:"h-8 w-8 text-white"
              }):jsx("span",{
                className:"text-2xl font-bold text-white",children:(L.trim().charAt(0) || "U").toUpperCase()
              })
            }),jsxs("div",{
              className:"min-w-0 flex-1",children:[jsx("h2",{
                className:"text-lg font-bold text-gray-900 dark:text-white truncate",children:r?.full_name || L || "User Profile"
              }),jsx("p",{
                className:"text-sm text-gray-500 dark:text-gray-400 font-medium truncate",children:profileEmail || r?.username || (e?.email?.endsWith('@sellsolar.local')?e.email.replace('@sellsolar.local',''):e?.email) || ""
              }),oe&&jsx("span",{
                className:`mt-1.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${r!=null&&r.is_verified_dealer?"bg-secondary-100 text-secondary-700 dark:bg-secondary-950/60 dark:text-secondary-400":"bg-warning-100 text-warning-700 dark:bg-warning-950/60 dark:text-warning-400"}`,children:r!=null&&r.is_verified_dealer?jsxs(Fragment,{
                  children:[jsx(BadgeCheck,{
                    className:"h-3.5 w-3.5"
                  })," Verified Dealer"]
                }):"Pending Dealer Verification"
              })]
            })]
          }),jsxs("div",{
            className:"space-y-4",children:[jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-200",children:"Full Name *"
              }),jsx("input",{
                type:"text",value:L,onChange:T=>z(T.target.value),placeholder:"Enter your full name",className:"input-field"
              })]
            }),jsxs("div",{
              children:[jsxs("div",{
                className:"flex items-center justify-between mb-1.5",children:[jsx("label",{
                  className:"block text-sm font-semibold text-gray-700 dark:text-gray-200",children:"Email Address"
                }),jsx("span",{
                  className:"text-xs text-gray-400 dark:text-gray-500",children:"Account & Login Email"
                })]
              }),jsxs("div",{
                className:"relative",children:[jsx(Mail,{
                  className:"pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                }),jsx("input",{
                  type:"email",value:profileEmail,onChange:T=>{
                    setProfileEmail(T.target.value);
                    if(fieldErrors.email)setFieldErrors(prev=>({...prev,email:""}));
                  },placeholder:"yourname@example.com",className:`input-field pl-10 ${fieldErrors.email?"border-error-500 focus:ring-error-500":""}`
                })]
              }),fieldErrors.email?jsxs("p",{
                className:"mt-1.5 text-xs text-error-600 dark:text-error-400 font-medium flex items-center gap-1",children:[jsx(CircleAlert,{className:"h-3.5 w-3.5 shrink-0"}),fieldErrors.email]
              }):jsx("p",{
                className:"mt-1 text-xs text-gray-500 dark:text-gray-400",children:"System checks if email is already registered with another account before updating."
              })]
            }),jsxs("div",{
              children:[jsxs("div",{
                className:"flex items-center justify-between mb-1.5",children:[jsx("label",{
                  className:"block text-sm font-semibold text-gray-700 dark:text-gray-200",children:"Phone Number (11 Digits) *"
                }),jsx("span",{
                  className:"text-xs font-mono text-gray-400 dark:text-gray-500",children:`${normalizePhone(I).length}/11`
                })]
              }),jsxs("div",{
                className:"relative",children:[jsx(Phone,{
                  className:"pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                }),jsx("input",{
                  type:"tel",inputMode:"numeric",maxLength:11,value:I,onChange:T=>{
                    Y(digitsOnlyPhone(T.target.value));
                    if(fieldErrors.phone)setFieldErrors(prev=>({...prev,phone:""}));
                  },placeholder:"03001234567",className:`input-field pl-10 font-mono tracking-wide ${fieldErrors.phone?"border-error-500 focus:ring-error-500":""}`
                })]
              }),fieldErrors.phone?jsxs("p",{
                className:"mt-1.5 text-xs text-error-600 dark:text-error-400 font-medium flex items-center gap-1",children:[jsx(CircleAlert,{className:"h-3.5 w-3.5 shrink-0"}),fieldErrors.phone]
              }):jsx("p",{
                className:"mt-1 text-xs text-gray-500 dark:text-gray-400",children:"Pakistani phone number (03xxxxxxxxx). Verified for duplicate prevention."
              })]
            }),jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-200",children:"City *"
              }),jsxs("select",{
                value:ke,onChange:T=>ye(T.target.value),className:"input-field",children:[jsx("option",{
                  value:"",children:"Select city"
                }),CITIES.map(T=>jsx("option",{
                  value:T,children:T
                },T))]
              })]
            }),oe&&jsxs(Fragment,{
              children:[jsxs("div",{
                children:[jsx("label",{
                  className:"mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-200",children:"Business Name *"
                }),jsx("input",{
                  type:"text",value:Be,onChange:T=>le(T.target.value),placeholder:"Your company or shop name",className:"input-field"
                })]
              }),jsxs("div",{
                children:[jsx("label",{
                  className:"mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-200",children:"Business Address *"
                }),jsx("input",{
                  type:"text",value:We,onChange:T=>Xe(T.target.value),placeholder:"Shop / Office address",className:"input-field"
                })]
              })]
            }),jsxs("div",{
              className:"pt-2 flex flex-col sm:flex-row sm:items-center gap-3",children:[jsxs("button",{
                onClick:ja,disabled:v==="profile",className:"btn-primary inline-flex items-center justify-center gap-2 min-w-[160px]",children:[v==="profile"?jsx(LoaderCircle,{
                  className:"h-4 w-4 animate-spin"
                }):jsx(CircleCheckBig,{
                  className:"h-4 w-4"
                }),v==="profile"?"Saving Changes...":"Save Changes"]
              }),jsx("span",{
                className:"text-xs text-gray-500 dark:text-gray-400",children:"All checks will run automatically before saving."
              })]
            })]
          })]
        })]
      });
      case"add-product":return jsxs("div",{
        className:"max-w-2xl",children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Add Product"
        }),jsx("p",{
          className:"mb-6 text-sm text-gray-500",children:"List a new solar product for sale"
        }),P(),Q(),jsx("div",{
          className:"card p-6",children:jsxs("div",{
            className:"space-y-4",children:[jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Product Title *"
              }),jsx("input",{
                type:"text",value:_.title,onChange:T=>A({
                  ..._,title:T.target.value
                }),placeholder:"e.g. Longi 450W Solar Panel",className:"input-field"
              })]
            }),jsxs("div",{
              className:"grid grid-cols-2 gap-4",children:[jsxs("div",{
                children:[jsx("label",{
                  className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Brand"
                }),jsx("select",{
                  value:_.brand,onChange:T=>A({
                    ..._,brand:T.target.value
                  }),className:"input-field",children:BRANDS.map(T=>jsx("option",{
                    value:T,children:T
                  },T))
                })]
              }),jsxs("div",{
                children:[jsx("label",{
                  className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Category"
                }),jsxs("select",{
                  value:_.category,onChange:T=>A({
                    ..._,category:T.target.value
                  }),className:"input-field",children:[jsx("option",{
                    value:"panel",children:"Solar Panels"
                  }),jsx("option",{
                    value:"inverter",children:"Inverters"
                  }),jsx("option",{
                    value:"battery",children:"Batteries"
                  }),jsx("option",{
                    value:"complete_system",children:"Complete Systems"
                  }),jsx("option",{
                    value:"electric_equipment",children:"Electric Equipment"
                  }),jsx("option",{
                    value:"earthing",children:"Earthing"
                  }),jsx("option",{
                    value:"others",children:"Others"
                  })]
                })]
              })]
            }),jsxs("div",{
              className:"grid grid-cols-2 gap-4",children:[jsxs("div",{
                children:[jsx("label",{
                  className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Condition"
                }),jsxs("select",{
                  value:_.condition,onChange:T=>A({
                    ..._,condition:T.target.value
                  }),className:"input-field",children:[jsx("option",{
                    value:"new",children:"New"
                  }),jsx("option",{
                    value:"used",children:"Used"
                  })]
                })]
              }),jsxs("div",{
                children:[jsx("label",{
                  className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Price (PKR) *"
                }),jsxs("div",{
                  className:"relative",children:[jsx("span",{
                    className:"absolute left-3 top-1/2 -translate-y-1/2 rounded-md bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-xs font-black text-gray-700 dark:text-gray-200 select-none",children:"PKR"
                  }),jsx("input",{
                    type:"number",min:"0",step:"any",onKeyDown:T=>{if(T.key==='-'||T.key==='e'||T.key==='+')T.preventDefault()},value:_.price,onChange:T=>{
                      const v=T.target.value;
                      if(v===""||(!isNaN(v)&&Number(v)>=0)){
                        A({..._,price:v});
                      }
                    },placeholder:"e.g. 50000",className:"input-field pl-16 font-semibold"
                  })]
                })]
              })]
            }),jsxs("div",{
              className:"grid grid-cols-2 gap-4",children:[jsxs("div",{
                children:[jsx("label",{
                  className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"City"
                }),jsx("select",{
                  value:_.city,onChange:T=>A({
                    ..._,city:T.target.value
                  }),className:"input-field",children:CITIES.map(T=>jsx("option",{
                    value:T,children:T
                  },T))
                })]
              }),jsxs("div",{
                children:[jsx("label",{
                  className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Capacity (kW)"
                }),jsxs("div",{
                  className:"relative",children:[jsx(Zap,{
                    className:"absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-amber-500"
                  }),jsx("input",{
                    type:"number",min:"0",step:"any",onKeyDown:T=>{if(T.key==='-'||T.key==='e'||T.key==='+')T.preventDefault()},value:_.capacity_kw,onChange:T=>{
                      const v=T.target.value;
                      if(v===""||(!isNaN(v)&&Number(v)>=0)){
                        A({..._,capacity_kw:v});
                      }
                    },placeholder:"e.g. 5",className:"input-field pl-11 font-semibold"
                  })]
                })]
              })]
            }),jsx("div",{
              className:"rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 p-4",children:jsx(WarrantySelector,{
                value:_.warranty_years,onChange:val=>A({
                  ..._,warranty_years:val
                })
              })
            }),jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Image URL"
              }),jsx("input",{
                type:"text",value:_.image_url,onChange:T=>A({
                  ..._,image_url:T.target.value
                }),placeholder:"https://...",className:"input-field"
              })]
            }),jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Description"
              }),jsx("textarea",{
                value:_.description,onChange:T=>A({
                  ..._,description:T.target.value
                }),placeholder:"Describe your product...",className:"input-field min-h-[80px]"
              })]
            }),jsxs("div",{
              className:"flex gap-3 pt-2",children:[jsxs("button",{
                onClick:()=>{
                  H("pending"),Bt("pending")
                },disabled:v==="add-product",className:"btn-primary flex-1",children:[v==="add-product"?jsx(LoaderCircle,{
                  className:"h-4 w-4 animate-spin"
                }):jsx(CirclePlus,{
                  className:"h-4 w-4"
                }),"Submit for Approval"]
              }),jsxs("button",{
                onClick:()=>{
                  H("draft"),Bt("draft")
                },disabled:v==="add-product",className:"btn-ghost flex-1",children:[jsx(FilePen,{
                  className:"h-4 w-4"
                }),"Save as Draft"]
              })]
            })]
          })
        })]
      });
      case"products":case"drafts":case"pending":case"approved":case"rejected":case"sold":const te=s==="products"?l:s==="drafts"?Fs:s==="pending"?b:s==="approved"?O:s==="rejected"?q:V;
      return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:s==="products"?"All Products":s==="drafts"?"Draft Products":s==="pending"?"Pending Products":s==="approved"?"Approved Products":s==="rejected"?"Rejected Products":"Sold Products"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[te.length," ",te.length===1?"product":"products"]
        }),P(),te.length===0?jsxs("div",{
          className:"card py-16 text-center",children:[jsx(Package,{
            className:"mx-auto h-12 w-12 text-gray-300"
          }),jsx("p",{
            className:"mt-4 text-sm font-semibold text-gray-700",children:"No products here"
          }),jsxs("button",{
            onClick:()=>a("add-product"),className:"btn-primary mt-4",children:[jsx(CirclePlus,{
              className:"h-4 w-4"
            })," Add a Product"]
          })]
        }):jsx("div",{
          className:"space-y-3",children:te.map(fc)
        })]
      });
      case"favorites":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Favorites"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[w.length," saved listings"]
        }),w.length===0?jsxs("div",{
          className:"card py-16 text-center",children:[jsx(Heart,{
            className:"mx-auto h-12 w-12 text-gray-300"
          }),jsx("p",{
            className:"mt-4 text-sm font-semibold text-gray-700",children:"No favorites yet"
          }),jsx("p",{
            className:"mt-1 text-sm text-gray-500",children:"Browse listings and tap the heart icon to save them."
          })]
        }):jsx("div",{
          className:"space-y-3",children:w.map(T=>{
            const vt=d.find(ba=>ba.listing_id===T.id);
            return jsxs("div",{
              className:"card flex items-center gap-4 p-4",children:[jsx("div",{
                className:"h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100",children:T.image_url?jsx("img",{
                  src:T.image_url,alt:T.title,className:"h-full w-full object-cover"
                }):jsx(Tag,{
                  className:"h-6 w-6 text-gray-300 m-auto"
                })
              }),jsxs("div",{
                className:"min-w-0 flex-1",children:[jsx("h3",{
                  className:"truncate text-sm font-bold text-gray-900",children:T.title
                }),jsxs("div",{
                  className:"mt-0.5 flex flex-wrap items-center gap-2 text-xs text-gray-500",children:[jsx("span",{
                    className:"font-semibold text-primary-600",children:CATEGORIES[T.category]
                  }),jsx("span",{
                    children:"•"
                  }),jsx("span",{
                    children:formatPrice(T.price)
                  }),jsx("span",{
                    children:"•"
                  }),jsxs("span",{
                    className:"flex items-center gap-0.5",children:[jsx(MapPin,{
                      className:"h-3 w-3"
                    }),T.city]
                  })]
                })]
              }),vt&&jsx("button",{
                onClick:()=>Ms(vt.id),disabled:v===vt.id,className:"flex h-9 w-9 items-center justify-center rounded-lg text-error-500 hover:bg-error-50 disabled:opacity-50",children:v===vt.id?jsx(LoaderCircle,{
                  className:"h-4 w-4 animate-spin"
                }):jsx(Trash2,{
                  className:"h-4 w-4"
                })
              })]
            },T.id)
          })
        })]
      });
      case"messages":case"enquiries":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:s==="messages"?"Messages":"Enquiries"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[c.length," total"]
        }),c.length===0?jsxs("div",{
          className:"card py-16 text-center",children:[jsx(MessageSquare,{
            className:"mx-auto h-12 w-12 text-gray-300"
          }),jsx("p",{
            className:"mt-4 text-sm font-semibold text-gray-700",children:"No messages yet"
          })]
        }):jsx("div",{
          className:"space-y-3",children:c.map(T=>jsx("div",{
            className:"card p-4",children:jsxs("div",{
              className:"flex items-start gap-3",children:[jsx("div",{
                className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600",children:jsx(MessageSquare,{
                  className:"h-5 w-5"
                })
              }),jsxs("div",{
                className:"min-w-0 flex-1",children:[jsx("p",{
                  className:"text-sm text-gray-700",children:T.message||"No message"
                }),T.contact_phone&&jsxs("p",{
                  className:"mt-1 flex items-center gap-1 text-xs text-gray-500",children:[jsx(Phone,{
                    className:"h-3 w-3"
                  }),T.contact_phone]
                }),jsxs("p",{
                  className:"mt-1 flex items-center gap-1 text-xs text-gray-400",children:[jsx(Calendar,{
                    className:"h-3 w-3"
                  }),new Date(T.created_at).toLocaleDateString("en-PK")]
                })]
              }),!T.is_read&&jsx("span",{
                className:"h-2 w-2 shrink-0 rounded-full bg-error-500"
              })]
            })
          },T.id))
        })]
      });
      case"notifications":return jsxs("div",{
        children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Notifications"
        }),jsxs("p",{
          className:"mb-6 text-sm text-gray-500",children:[p.length," total, ",Bs.length," unread"]
        }),p.length===0?jsxs("div",{
          className:"card py-16 text-center",children:[jsx(Bell,{
            className:"mx-auto h-12 w-12 text-gray-300"
          }),jsx("p",{
            className:"mt-4 text-sm font-semibold text-gray-700",children:"No notifications"
          })]
        }):jsx("div",{
          className:"space-y-3",children:p.map(T=>jsx("div",{
            className:`card p-4 ${T.is_read?"":"ring-1 ring-primary-200"}`,children:jsxs("div",{
              className:"flex items-start gap-3",children:[jsx("div",{
                className:`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${T.is_read?"bg-gray-100 text-gray-400":"bg-primary-50 text-primary-600"}`,children:jsx(Bell,{
                  className:"h-5 w-5"
                })
              }),jsxs("div",{
                className:"min-w-0 flex-1",children:[jsx("h3",{
                  className:"text-sm font-bold text-gray-900",children:T.title
                }),T.message&&jsx("p",{
                  className:"mt-0.5 text-sm text-gray-600",children:T.message
                }),jsx("p",{
                  className:"mt-1 text-xs text-gray-400",children:new Date(T.created_at).toLocaleDateString("en-PK")
                })]
              }),!T.is_read&&jsx("button",{
                onClick:()=>Us(T.id),className:"text-xs font-semibold text-primary-600 hover:text-primary-700",children:"Mark read"
              })]
            })
          },T.id))
        })]
      });
      case"settings":return jsxs("div",{
        className:"max-w-2xl",children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Account Settings"
        }),jsx("p",{
          className:"mb-6 text-sm text-gray-500",children:"Manage your account preferences"
        }),P(),jsx("div",{
          className:"card p-6",children:jsxs("div",{
            className:"space-y-4",children:[jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Username"
              }),jsx("input",{
                type:"text",value:(r?.username||(e?.email?.endsWith('@sellsolar.local')?e.email.replace('@sellsolar.local',''):e?.email))||"",disabled:!0,className:"input-field bg-gray-50 font-medium"
              }),jsx("p",{
                className:"mt-1 text-xs text-gray-400",children:"Username cannot be changed"
              })]
            }),jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Account Type"
              }),jsxs("div",{
                className:"flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3",children:[oe?jsx(Store,{
                  className:"h-5 w-5 text-primary-500"
                }):jsx(User,{
                  className:"h-5 w-5 text-primary-500"
                }),jsx("span",{
                  className:"text-sm font-semibold text-gray-700",children:oe?"Dealer":"Individual"
                }),oe&&(r==null?void 0:r.is_verified_dealer)&&jsx(BadgeCheck,{
                  className:"h-4 w-4 text-secondary-500"
                })]
              })]
            }),jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Member Since"
              }),jsx("p",{
                className:"text-sm text-gray-600",children:r!=null&&r.created_at?new Date(r.created_at).toLocaleDateString("en-PK",{
                  year:"numeric",month:"long",day:"numeric"
                }):"N/A"
              })]
            })]
          })
        })]
      });
      case"password":return jsxs("div",{
        className:"max-w-md",children:[jsx("h1",{
          className:"mb-1 text-2xl font-extrabold tracking-tight text-gray-900",children:"Change Password"
        }),jsx("p",{
          className:"mb-6 text-sm text-gray-500",children:"Update your account password"
        }),P(),Q(),jsx("div",{
          className:"card p-6",children:jsxs("div",{
            className:"space-y-4",children:[jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"New Password"
              }),jsx("input",{
                type:"password",value:X,onChange:T=>St(T.target.value),placeholder:"At least 8 characters",className:"input-field"
              }),jsx("p",{
                className:"mt-1.5 text-xs text-gray-400",children:"Any 8 or more characters."
              })]
            }),jsxs("div",{
              children:[jsx("label",{
                className:"mb-1.5 block text-sm font-semibold text-gray-700",children:"Confirm Password"
              }),jsx("input",{
                type:"password",value:we,onChange:T=>Ve(T.target.value),className:"input-field"
              })]
            }),jsxs("button",{
              onClick:zs,disabled:v==="password",className:"btn-primary",children:[v==="password"?jsx(LoaderCircle,{
                className:"h-4 w-4 animate-spin"
              }):jsx(Lock,{
                className:"h-4 w-4"
              }),"Change Password"]
            })]
          })
        })]
      });
      default:return null
    }
  };
  return jsx(Df,{
    navItems:Mf,activeTab:s,onTabChange:P=>a(P),onBack:t,badgeColor:"bg-primary-100 text-primary-700",headerLabel:oe?"Dealer":"Individual",headerIcon:oe?Store:User,children:jsx("div",{
      className:"p-4 lg:p-8",children:Uf()
    })
  })
}function jx({
  listingId:t,onBack:e,hasOuterNavbar=false,onOpenListing
}){
  const { settings: siteSettings } = useSiteSettings();
  const [lightboxOpen, setLightboxOpen] = useState(!1);
  const [reportOpen, setReportOpen] = useState(!1);
  const [similarAds, setSimilarAds] = useState([]);
  const [sellerAds, setSellerAds] = useState([]);
  const[r,n]=useState(null),[s,a]=useState(null),[l,o]=useState(!0),[c,u]=useState(null),[d,h]=useState(!1),[activePhotoIdx,setActivePhotoIdx]=useState(0),[inquiryModalOpen,setInquiryModalOpen]=useState(!1);
  const { user: currentUser, profile: currentProfile, isAdmin, isSuperAdmin } = useAuth();
  const toastCtx = useToast();
  const [editPhoneModalOpen, setEditPhoneModalOpen] = useState(!1);
  const [phoneInputVal, setPhoneInputVal] = useState("");
  const [phoneInputError, setPhoneInputError] = useState("");
  const [savingPhone, setSavingPhone] = useState(!1);
  const [viewCount, setViewCount] = useState(0);

  useEffect(()=>{
    (async()=>{
      o(!0),u(null);
      setActivePhotoIdx(0),setLightboxOpen(!1),h(!1),setSimilarAds([]),setSellerAds([]),a(null);
      try{
        if (isAdDeleted(t)) {
          u("Listing has been removed or is no longer available");
          return;
        }
        let found = null;
        if (t && isValidUuid(t) && isSupabaseConfigured() && supabase) {
          try {
            const timeoutPromise = new Promise((_, reject) =>
              setTimeout(() => reject(new Error('timeout')), 3500)
            );
            const queryPromise = supabase.from("solar_listings").select("*").eq("id", t).maybeSingle();
            const { data: m, error: v } = await Promise.race([queryPromise, timeoutPromise]);
            if (!v && m && !isAdDeleted(m.id) && isListingPublicVisible(m)) found = m;
          } catch(err) {
            // ignore supabase error and try local
          }
        }
        if (!found && (!isSupabaseConfigured() || !String(t || '').startsWith('cust-'))) {
          found = getLocalOrSeedListingById(t);
        }
        if(!found){
          u("Listing not found");
          return;
        }
        if (isListingHiddenFromBuyers(found)) {
          u("This listing has been removed or is no longer available.");
          return;
        }
        const k = found;
        const initialViews = recordAndIncrementAdView(k, (updatedViews) => {
          setViewCount(prev => Math.max(prev, updatedViews));
        });
        k.views = initialViews;
        n(k);
        setViewCount(initialViews);
        recordProductView(k.id, k.title);
        applyPageSeo('listing-detail', { listing: k, listingId: t });
        if(k.user_id && isValidUuid(k.user_id) && isSupabaseConfigured() && supabase){
          try {
            const timeoutPromise = new Promise((_, reject) =>
              setTimeout(() => reject(new Error('timeout')), 3500)
            );
            const queryPromise = supabase.from("public_profiles").select("*").eq("id", k.user_id).maybeSingle();
            const { data: x } = await Promise.race([queryPromise, timeoutPromise]);
            x && a(x);
          } catch(err) {}
        }
      }catch(m){
        u(m instanceof Error?m.message:"Failed to load listing")
      }finally{
        o(!1)
      }
    })()
  },[t]);

  useEffect(() => {
    if (!r?.id) return;
    const initialViews = recordAndIncrementAdView(r, (updatedViews) => {
      setViewCount(prev => Math.max(prev, updatedViews));
    });
    setViewCount(initialViews);

    // Keep hourly deterministic view count ticking live while staying on the page
    const timer = setInterval(() => {
      const nextViews = getRealisticAdViews(r);
      setViewCount(prev => Math.max(prev, nextViews));
    }, 30000);

    return () => clearInterval(timer);
  }, [r?.id]);

  const isOwner = Boolean(
    currentUser && r && (
      (r.user_id && currentUser.id === r.user_id) ||
      (r.seller_email && currentUser.email && r.seller_email.toLowerCase() === currentUser.email.toLowerCase()) ||
      (!r.user_id && String(r.id || '').startsWith('cust-'))
    )
  );
  const canEditPhone = isOwner || isAdmin || isSuperAdmin;

  const pMap = typeof getUserPhonesMap === 'function' ? getUserPhonesMap() : {};
  let resolvedPhone = (r == null ? void 0 : r.seller_phone) || (r == null ? void 0 : r.phone) || (r == null ? void 0 : r.contact_phone) || (s == null ? void 0 : s.phone) || null;
  if (!resolvedPhone && r) {
    if (r.user_id && pMap[r.user_id]) resolvedPhone = pMap[r.user_id];
    else if (r.seller_email && pMap[r.seller_email]) resolvedPhone = pMap[r.seller_email];
    else if (s?.email && pMap[s.email]) resolvedPhone = pMap[s.email];
    // Never borrow the viewer's number (e.g. an admin opening someone else's ad) and never match by display name.
    else if (isOwner) {
      resolvedPhone = (currentProfile == null ? void 0 : currentProfile.phone) || (currentUser == null ? void 0 : currentUser.user_metadata?.phone) || (currentUser?.email && pMap[currentUser.email]) || null;
    }
  }
  // No fallback number: if the seller has no phone on file we never show someone else's number.
  const w = resolvedPhone || null;
  const hasSellerPhone = Boolean(w);
  const supportWaUrl = (extra) => buildWhatsAppUrl(siteSettings, extra);

  useEffect(() => {
    if (r && !r.seller_phone && resolvedPhone && isOwner) {
      n(prev => prev ? ({ ...prev, seller_phone: resolvedPhone }) : prev);
      try {
        const raw = localStorage.getItem("sellsolar_custom_listings");
        if (raw) {
          const list = JSON.parse(raw);
          const updated = list.map(item => {
            if (String(item.id) === String(r.id)) {
              return { ...item, seller_phone: resolvedPhone };
            }
            return item;
          });
          localStorage.setItem("sellsolar_custom_listings", JSON.stringify(updated));
        }
      } catch (err) {}
      if (r.id) {
        supabase.from("solar_listings").update({ seller_phone: resolvedPhone }).eq("id", r.id).then(() => {}, () => {});
      }
    }
  }, [r == null ? void 0 : r.id, r == null ? void 0 : r.seller_phone, resolvedPhone]);

  // Similar ads (same category/brand/city) + more ads from the same seller
  useEffect(() => {
    if (!r?.id) return;
    let cancelled = false;
    const selfId = String(r.id);
    const sellerEmail = (r.seller_email || '').toLowerCase();
    const isSameSeller = (x) =>
      Boolean((r.user_id && x.user_id === r.user_id) || (sellerEmail && (x.seller_email || '').toLowerCase() === sellerEmail));
    const isVisible = (x) =>
      x && x.id && String(x.id) !== selfId && !x.is_sold && !x.is_deleted && x.status !== 'deleted' &&
      x.status !== 'disabled' && !x.is_ad_disabled && !isAdDeleted(x.id);
    const score = (x) => {
      let s = 0;
      if (x.category === r.category) s += 4;
      if (x.brand && x.brand === r.brand) s += 3;
      if (x.city && x.city === r.city) s += 2;
      if (x.condition === r.condition) s += 1;
      const pr = Number(r.price) || 0;
      const px = Number(x.price) || 0;
      if (pr && px && Math.abs(px - pr) / pr < 0.35) s += 1;
      return s;
    };
    const apply = (pool) => {
      if (cancelled) return;
      const visible = dedupeSellerAds((pool || []).filter(isVisible));
      setSellerAds(visible.filter(isSameSeller).slice(0, 4));
      setSimilarAds(
        visible
          .filter((x) => !isSameSeller(x) && x.category === r.category)
          .map((x) => ({ x, s: score(x) }))
          .sort((a, b) => b.s - a.s)
          .slice(0, 4)
          .map((o) => o.x),
      );
    };
    apply(getLocalOrSeedListings());
    (async () => {
      if (!isSupabaseConfigured() || !supabase) return;
      try {
        const res = await Promise.race([
          supabase.from("solar_listings").select("*").eq("is_deleted", false).order("created_at", { ascending: false }).limit(60),
          new Promise((resolve) => setTimeout(() => resolve({ data: null }), 4000)),
        ]);
        if (res?.data?.length) {
          const cloud = res.data.filter(isListingPublicVisible);
          const cloudIds = new Set(cloud.map((d) => String(d.id)));
          const extraLocal = isSupabaseConfigured()
            ? []
            : (getLocalOrSeedListings() || []).filter(
                (item) => isListingPublicVisible(item) && !cloudIds.has(String(item.id))
              );
          apply([...cloud, ...extraLocal]);
        }
      } catch (err) {}
    })();
    return () => { cancelled = true; };
  }, [r?.id, r?.category]);

  // Open another listing from a card (SPA navigation when available, hard link otherwise)
  const openListingFromCard = (id) => {
    if (typeof onOpenListing === 'function') onOpenListing(id);
    else if (typeof window !== 'undefined') window.location.href = `/listing/${encodeURIComponent(id)}`;
  };

  const handleSaveListingPhone = async () => {
    setPhoneInputError("");
    const clean = (phoneInputVal || "").trim();
    if (!clean) {
      setPhoneInputError("Phone number is required.");
      return;
    }
    if (!isValidPhone(clean)) {
      setPhoneInputError("Phone number must be exactly 11 digits (e.g. 03001234567).");
      return;
    }
    setSavingPhone(!0);
    try {
      try {
        const raw = localStorage.getItem("sellsolar_custom_listings");
        if (raw) {
          const list = JSON.parse(raw);
          let foundInLocal = !1;
          const updated = list.map(item => {
            if (String(item.id) === String(r?.id)) {
              foundInLocal = !0;
              return { ...item, seller_phone: clean };
            }
            return item;
          });
          if (foundInLocal) {
            localStorage.setItem("sellsolar_custom_listings", JSON.stringify(updated));
          }
        }
      } catch (e) {}

      try {
        const currentPMap = typeof getUserPhonesMap === 'function' ? getUserPhonesMap() : {};
        if (r?.user_id) currentPMap[r.user_id] = clean;
        if (r?.seller_name) currentPMap[r.seller_name] = clean;
        if (currentUser?.email) currentPMap[currentUser.email] = clean;
        if (currentUser?.id) currentPMap[currentUser.id] = clean;
        if (typeof saveUserPhonesMap === 'function') saveUserPhonesMap(currentPMap);
      } catch (e) {}

      try {
        if (r?.id) {
          await supabase.from("solar_listings").update({ seller_phone: clean }).eq("id", r.id);
        }
      } catch (e) {
        console.warn("Supabase update listing phone:", e);
      }

      if (currentUser?.id && isValidUuid(currentUser.id)) {
        try {
          await supabase.from("profiles").update({ phone: clean }).eq("id", currentUser.id);
        } catch (e) {}
      }

      n(prev => prev ? ({ ...prev, seller_phone: clean }) : prev);
      setEditPhoneModalOpen(!1);
      if (toastCtx && toastCtx.showToast) {
        toastCtx.showToast({
          title: "Phone Number Saved",
          message: `Mobile number ${clean} linked to listing successfully!`,
          type: "success"
        });
      }
    } catch (err) {
      setPhoneInputError(err instanceof Error ? err.message : "Failed to update phone number");
    } finally {
      setSavingPhone(!1);
    }
  };

  if(l)return jsx("div",{
    className:"min-h-screen bg-gray-50",children:jsxs("div",{
      className:"container-page flex flex-col items-center justify-center py-24",children:[jsx(LoaderCircle,{
        className:"h-10 w-10 animate-spin text-primary-500"
      }),jsx("p",{
        className:"mt-4 text-sm text-gray-500",children:"Loading listing..."
      })]
    })
  });
  if(c||!r)return jsx("div",{
    className:`min-h-screen bg-gray-50 dark:bg-gray-950 ${hasOuterNavbar ? "pt-20 sm:pt-24 lg:pt-28" : ""}`,children:jsx("div",{
      className:"container-page flex flex-col items-center justify-center py-24",children:jsxs("div",{
        className:"card max-w-md p-8 text-center",children:[jsx("div",{
          className:"mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600",children:jsx(PackageOpen,{className:"h-7 w-7"})
        }),jsx("p",{
          className:"text-lg font-semibold text-gray-700 dark:text-gray-200",children:c||"Listing not found"
        }),jsx("p",{
          className:"mt-2 text-sm text-gray-500 dark:text-gray-400",children:"This ad may have been sold, removed or the link is incomplete. Browse thousands of other solar ads on SellSolar."
        }),jsxs("button",{
          onClick:e,className:"btn-primary mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold",children:[jsx(Search,{
            className:"h-4 w-4"
          }),"Browse all ads"]
        })]
      })
    })
  });
  const p=r.condition==="used",y=(s==null?void 0:s.business_name)||(s==null?void 0:s.full_name)||r.seller_name||"Seller",j=(s==null?void 0:s.account_type)==="dealer",C=[{
    label:"Brand",value:r.brand
  },{
    label:"Category",value:CATEGORIES[r.category]||r.category
  },{
    label:"Condition",value:p?"Used":"New"
  },{
    label:"Capacity",value:r.capacity_kw?`${r.capacity_kw} kW`:null
  },{
    label:"Warranty",value:formatWarrantyLong(r.warranty_years)
  },{
    label:"City",value:r.city
  }],g=new Date(r.created_at).toLocaleDateString("en-PK",{
    year:"numeric",month:"long",day:"numeric"
  });
  const photos = listingImages(r);
  const detailImg = photos[activePhotoIdx] || r.image_url || getEquipmentFallbackImage(r.category, r.title);
  const capKw = Number(r.capacity_kw);
  const priceNum = Number(r.price);
  const perUnitPrice = capKw > 0 && priceNum > 0
    ? (r.category === "panel"
      ? `≈ PKR ${Math.round(priceNum / (capKw * 1000)).toLocaleString("en-PK")} / Watt`
      : `≈ PKR ${Math.round(priceNum / capKw).toLocaleString("en-PK")} / kW`)
    : null;

  const adDirectUrl = `${(typeof window !== 'undefined' && window.location.origin) || 'https://sellsolar.pk'}/listing/${encodeURIComponent(r.id || t)}`;
  const handleWhatsApp = () => {
    if (r && r.id) {
      recordProductInquiry(r.id, 'whatsapp');
      const nextV = recordAndIncrementAdView(r);
      setViewCount(prev => Math.max(prev, nextV));
    }
    if (!w) {
      // Seller has no phone on file: ask SellSolar support to connect the buyer
      const supportMsg = `Salam! I want to contact the seller of "${r.title}" (${formatPrice(r.price)}) on SellSolar.pk.\n${adDirectUrl}`;
      if (typeof window !== 'undefined') window.open(supportWaUrl(supportMsg), '_blank', 'noopener,noreferrer');
      return;
    }
    const targetPhone = w;
    let clean = targetPhone.replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) {
      clean = '92' + clean.slice(1);
    } else if (!clean.startsWith('92') && clean.length === 10) {
      clean = '92' + clean;
    }
    const msg = `Salam! I am interested in your listing: "${r.title}" (${formatPrice(r.price)}) on SellSolar.pk. Is it still available?\n${adDirectUrl}`;
    const waUrl = `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`;
    if (typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return jsxs(Fragment, {
    children: [
      jsxs("div",{
    className:`min-h-screen bg-gray-50 dark:bg-gray-950 pb-36 lg:pb-0 ${hasOuterNavbar ? "pt-20 sm:pt-24 lg:pt-28" : ""}`,children:[
    !hasOuterNavbar ? jsx("div",{
      className:"sticky top-0 z-40 border-b border-gray-100 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md",children:jsxs("div",{
        className:"container-page flex h-16 items-center justify-between",children:[jsxs("button",{
          onClick:e,className:"flex items-center gap-2",children:[jsx("div",{
            className:"flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-500/30",children:jsx(Sun,{
              className:"h-5 w-5 text-white",strokeWidth:2.5
            })
          }),jsxs("span",{
            className:"text-xl font-extrabold tracking-tight text-gray-900 dark:text-white",children:["Sell",jsx("span",{
              className:"text-primary-500",children:"Solar"
            })]
          })]
        }),jsxs("button",{
          onClick:e,className:"flex items-center gap-1 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white",children:[jsx(ArrowLeft,{
            className:"h-4 w-4"
          }),"Back to Listings"]
        })]
      })
    }) : null,
    jsx("div",{
      className:"container-page py-8 lg:py-12",children:jsxs("div",{
        className:"mx-auto max-w-5xl",children:[jsxs("div",{
          "aria-label":"Breadcrumb",className:"mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400",children:[jsx("a",{
            href:"/",onClick:ev=>{ if(ev.button===0&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey){ ev.preventDefault(); e(); } },className:"hover:text-gray-700 dark:hover:text-gray-200 hover:underline",children:"Home"
          }),jsx("span",{
            children:"/"
          }),jsx("a",{
            href:"/",onClick:ev=>{ if(ev.button===0&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey){ ev.preventDefault(); e(); } },title:`Browse ${CATEGORIES[r.category]||r.category}`,className:"font-semibold text-primary-600 dark:text-primary-400 hover:underline",children:CATEGORIES[r.category]||r.category
          }),jsx("span",{
            children:"/"
          }),jsx("span",{
            className:"truncate text-gray-400 dark:text-gray-500",children:r.title
          })]
        }),jsxs("div",{
          className:"grid grid-cols-1 gap-8 lg:grid-cols-5",children:[jsxs("div",{
            className:"lg:col-span-3",children:[jsxs("div",{
              className:"card overflow-hidden",children:[jsxs("div",{
                className:"relative aspect-[4/3] bg-gray-100 dark:bg-gray-800",children:[jsx("img",{
                  src:detailImg,alt:r.title,fetchPriority:"high",decoding:"async",referrerPolicy:"no-referrer",className:`h-full w-full object-cover cursor-zoom-in ${r.is_sold?"grayscale opacity-70":""}`,onClick:()=>setLightboxOpen(!0),onError:s=>{
                    s.currentTarget.onerror = null;
                    s.currentTarget.src = getEquipmentFallbackImage(r.category, r.title);
                  }
                }),r.is_sold&&jsx("div",{
                  className:"pointer-events-none absolute inset-0 flex items-center justify-center",children:jsx("span",{
                    className:"-rotate-12 rounded-xl border-4 border-rose-500 bg-white/90 px-6 py-2 text-3xl font-black uppercase tracking-widest text-rose-600 shadow-xl",children:"Sold"
                  })
                }),jsxs("button",{
                  type:"button",onClick:()=>setLightboxOpen(!0),"aria-label":"View photos fullscreen",
                  className:"absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-black/85 cursor-pointer",children:[jsx(Maximize2,{className:"h-3.5 w-3.5"}),photos.length>1?`${photos.length} photos`:"View"]
                }),jsxs("div",{
                  className:"absolute left-4 top-4 flex gap-2",children:[jsx("span",{
                    className:`rounded-full px-3 py-1 text-xs font-bold shadow-sm ${p?"bg-warning-500 text-white":"bg-secondary-500 text-white"}`,children:p?"Used":"New"
                  }),isFeaturedActive(r)&&jsxs("span",{
                    className:"flex items-center gap-1 rounded-full bg-primary-500 px-3 py-1 text-xs font-bold text-white shadow-sm",children:[jsx(Tag,{
                      className:"h-3 w-3"
                    }),"Featured"]
                  })]
                }),jsxs("div",{
                  className:"absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-xs font-bold text-white backdrop-blur-md shadow-md border border-white/15 select-none ring-1 ring-white/10",children:[
                    jsx("span",{className:"inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0"}),
                    jsx(Eye,{
                      className:"h-3.5 w-3.5 text-amber-400 shrink-0"
                    }),
                    jsx("span",{className:"tabular-nums font-extrabold text-white",children:(viewCount || getRealisticAdViews(r) || 0).toLocaleString()}),
                    " views"
                  ]
                }),photos.length > 1 && jsx("button",{
                  type:"button","aria-label":"Previous photo",
                  onClick:ev=>{ ev.stopPropagation(); setActivePhotoIdx(i=>(i-1+photos.length)%photos.length); },
                  className:"absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-lg backdrop-blur-md border border-white/20 transition hover:bg-black/80 active:scale-95 cursor-pointer",
                  children:jsx(ChevronLeft,{ className:"h-6 w-6" })
                }),photos.length > 1 && jsx("button",{
                  type:"button","aria-label":"Next photo",
                  onClick:ev=>{ ev.stopPropagation(); setActivePhotoIdx(i=>(i+1)%photos.length); },
                  className:"absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-lg backdrop-blur-md border border-white/20 transition hover:bg-black/80 active:scale-95 cursor-pointer",
                  children:jsx(ChevronRight,{ className:"h-6 w-6" })
                })]
              }),photos.length > 1 && jsx("div",{
                className:"p-3 flex gap-2 overflow-x-auto bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800",children:photos.map((ph, idx)=>jsx("button",{
                  onClick:()=>setActivePhotoIdx(idx),className:`relative h-16 w-16 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${activePhotoIdx===idx?"border-primary-500 ring-2 ring-primary-500/30 scale-105":"border-transparent opacity-70 hover:opacity-100"}`,children:jsx("img",{
                    src:ph,alt:`${r.title} photo ${idx + 1}`,loading:"lazy",decoding:"async",referrerPolicy:"no-referrer",className:"h-full w-full object-cover",onError:s=>{
                      s.currentTarget.onerror = null;
                      s.currentTarget.src = getEquipmentFallbackImage(r.category, r.title);
                    }
                  })
                },idx))
              })]
            }),r.description&&jsxs("div",{
              className:"card mt-6 p-6",children:[jsx("h2",{
                className:"mb-3 text-lg font-bold text-gray-900 dark:text-white",children:"Description"
              }),jsx("p",{
                className:"text-sm leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line",children:r.description
              })]
            }),jsxs("div",{
              className:"card mt-6 p-6",children:[jsx("h2",{
                className:"mb-4 text-lg font-bold text-gray-900 dark:text-white",children:"Specifications"
              }),jsx("div",{
                className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:C.map(f=>jsxs("div",{
                  className:"flex items-center justify-between rounded-xl bg-gray-50 dark:bg-gray-800/60 px-4 py-3",children:[jsx("span",{
                    className:"text-sm font-medium text-gray-500 dark:text-gray-400",children:f.label
                  }),jsx("span",{
                    className:"text-sm font-bold text-gray-900 dark:text-gray-100",children:f.value||"—"
                  })]
                },f.label))
              })]
            })]
          }),jsx("div",{
            className:"lg:col-span-2",children:jsxs("div",{
              className:"sticky top-24 space-y-4",children:[jsxs("div",{
                className:"card p-6",children:[jsx("h1",{
                  className:"text-xl font-extrabold leading-tight text-gray-900 dark:text-white",children:r.title
                }),jsx("div",{
                  className:"mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1",children:[jsx("span",{
                    className:"text-3xl font-extrabold text-primary-600 dark:text-primary-400",children:formatPrice(r.price)
                  }),perUnitPrice&&jsx("span",{
                    className:"text-xs font-semibold text-gray-500 dark:text-gray-400",title:"Approximate unit price",children:perUnitPrice
                  }),r.negotiable===true&&jsx("span",{
                    className:"rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",children:"Negotiable"
                  }),r.negotiable===false&&jsx("span",{
                    className:"rounded-full bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-[11px] font-bold text-gray-600 dark:text-gray-300",children:"Fixed price"
                  })]
                }),r.is_sold&&jsx("div",{
                  className:"mt-3 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-xs font-bold text-rose-700 dark:text-rose-300",children:"This item has been marked as sold. See similar ads below."
                }),jsxs("div",{
                  className:"mt-3 flex flex-wrap items-center gap-2 sm:gap-3 text-sm text-gray-500 dark:text-gray-400",children:[jsxs("span",{
                    className:"flex items-center gap-1",children:[jsx(MapPin,{
                      className:"h-4 w-4 text-primary-500"
                    }),r.city]
                  }),jsxs("span",{
                    className:"flex items-center gap-1",children:[jsx(Calendar,{
                      className:"h-4 w-4"
                    }),g]
                  }),jsxs("span",{
                    className:"inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-2.5 py-0.5 text-xs font-bold border border-amber-200 dark:border-amber-800/80 shadow-xs",
                    title:"Total Views (4 daily update cycles + real-time visitor tracking)",
                    children:[
                      jsx("span",{className:"inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0"}),
                      jsx(Eye,{className:"h-3.5 w-3.5 text-amber-500 shrink-0"}),
                      jsx("span",{className:"tabular-nums font-black text-gray-900 dark:text-white",children:(viewCount || getRealisticAdViews(r) || 0).toLocaleString()}),
                      " views"
                    ]
                  })]
                }),jsxs("div",{
                  className:"mt-5 space-y-3",children:[
                    jsxs("button",{
                      type:"button",
                      onClick:handleWhatsApp,
                      className:"flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] px-4 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.01] active:scale-98 cursor-pointer",children:[jsx(MessageCircle,{
                        className:"h-5 w-5 fill-white"
                      }),hasSellerPhone?"Contact Seller via WhatsApp":"Ask SellSolar to Connect You (WhatsApp)"]
                    }),
                    hasSellerPhone&&jsxs("a",{
                      href:`tel:${w.replace(/[^0-9+]/g,'')}`,
                      onClick:()=>{
                        if(r && r.id) {
                          recordProductInquiry(r.id, 'phone');
                          const nv = recordAndIncrementAdView(r);
                          setViewCount(prev => Math.max(prev, nv));
                        }
                      },
                      className:"btn-primary w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-extrabold cursor-pointer",children:[jsx(Phone,{
                        className:"h-5 w-5"
                      }),"Call Seller"]
                    }),
                    !hasSellerPhone?jsxs("div",{
                      className:"rounded-xl border border-amber-200 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs font-medium text-amber-800 dark:text-amber-200 space-y-2",children:[jsx("p",{
                        children:"The seller has not added a phone number to this ad yet. Use the online message, or WhatsApp SellSolar and we will connect you."
                      }),(r.seller_email||'').trim()&&jsxs("div",{
                        className:"flex items-center justify-between gap-2 rounded-lg bg-white/70 dark:bg-gray-900/40 border border-amber-200 dark:border-amber-800/70 px-3 py-2",children:[jsxs("a",{
                          href:`mailto:${(r.seller_email||'').trim()}?subject=${encodeURIComponent('Inquiry: '+(r.title||'SellSolar ad'))}`,
                          onClick:()=>{ if(r && r.id) recordProductInquiry(r.id, 'email'); },
                          className:"flex min-w-0 items-center gap-1.5 font-bold text-amber-900 dark:text-amber-100 hover:underline",children:[jsx(Mail,{className:"h-4 w-4 shrink-0"}),jsx("span",{className:"truncate",children:(r.seller_email||'').trim()})]
                        }),jsx("button",{
                          type:"button",title:"Copy email",
                          onClick:()=>{
                            const em=(r.seller_email||'').trim();
                            if(typeof navigator!=='undefined'&&navigator.clipboard){
                              navigator.clipboard.writeText(em);
                              if(toastCtx&&toastCtx.showToast) toastCtx.showToast({title:"Email Copied",message:`${em} copied to clipboard`,type:"success"});
                            }
                          },
                          className:"shrink-0 rounded-lg p-1.5 hover:bg-amber-100 dark:hover:bg-amber-900/60 cursor-pointer",children:jsx(Copy,{className:"h-4 w-4"})
                        })]
                      }),canEditPhone&&jsx("button",{
                        type:"button",onClick:()=>{setPhoneInputVal("");setPhoneInputError("");setEditPhoneModalOpen(!0);},className:"inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700 cursor-pointer",children:"Add phone number to this ad"
                      })]
                    }):!d?jsxs("button",{
                      type:"button",
                      onClick:()=>{
                        h(!0);
                        if(r && r.id) {
                          recordProductInquiry(r.id, 'phone');
                          const nv = recordAndIncrementAdView(r);
                          setViewCount(prev => Math.max(prev, nv));
                        }
                      },
                      className:"btn-ghost w-full flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700 py-3 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer",children:[jsx(Eye,{
                        className:"h-4 w-4 text-primary-500"
                      }),`Show Phone Number (${w.slice(0, 4)} •••••••)`]
                    }):jsxs("div",{
                      className:"rounded-xl bg-primary-50 dark:bg-primary-950/60 p-4 text-center border border-primary-200 dark:border-primary-800 shadow-xs space-y-2",children:[jsx("div",{
                        className:"text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400",children:"Seller Mobile Number"
                      }),jsxs("div",{
                        className:"flex items-center justify-center gap-2",children:[jsxs("a",{
                          href:`tel:${w.replace(/[^0-9+]/g,'')}`,
                          onClick:()=>{ if(r && r.id) recordProductInquiry(r.id, 'phone'); },
                          className:"text-xl font-black text-primary-600 dark:text-primary-400 tracking-wider hover:underline font-mono py-0.5",children:[jsx(Phone,{
                            className:"inline-block h-4 w-4 mr-1.5 align-middle text-primary-500"
                          }),w]
                        }),jsx("button",{
                          type:"button",
                          onClick:()=>{
                            const toCopy = w;
                            if(typeof navigator !== 'undefined' && navigator.clipboard){
                              navigator.clipboard.writeText(toCopy);
                              if(toastCtx && toastCtx.showToast){
                                toastCtx.showToast({title:"Number Copied",message:`${toCopy} copied to clipboard`,type:"success"});
                              }
                            }
                          },
                          title:"Copy Phone Number",
                          className:"p-1.5 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900 text-primary-700 dark:text-primary-300 transition-colors cursor-pointer",children:jsx(Copy,{
                            className:"h-4 w-4"
                          })
                        })]
                      }),jsx("div",{
                        className:"text-[11px] text-gray-500 dark:text-gray-400 font-medium",children:"Tap number to dial or copy to clipboard"
                      })]
                    }),
                    jsxs("button",{
                      type:"button",onClick:()=>setInquiryModalOpen(!0),className:"flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 px-4 py-3 text-sm font-bold text-white shadow-md shadow-amber-500/20 transition-all hover:scale-[1.01] active:scale-98 cursor-pointer",children:[jsx(Mail,{
                        className:"h-4 w-4"
                      }),"Send Online Message / Inquiry"]
                    }),
                    jsxs("button",{
                      type:"button",onClick:()=>{
                        const directUrl = adDirectUrl;
                        if(typeof navigator !== 'undefined' && navigator.share){
                          navigator.share({title:r.title,text:`Check out ${r.title} on SellSolar.pk:`,url:directUrl}).catch(()=>{});
                        }else if(typeof navigator !== 'undefined' && navigator.clipboard){
                          navigator.clipboard.writeText(directUrl);
                          if(toastCtx && toastCtx.showToast){
                            toastCtx.showToast({title:"Link Copied",message:"Listing link copied to clipboard",type:"success"});
                          }
                        }
                      },className:"btn-ghost w-full flex items-center justify-center gap-2 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors text-gray-700 dark:text-gray-300",children:[jsx(Share2,{
                        className:"h-4 w-4 text-gray-500"
                      }),"Share Listing"]
                    }),
                    jsxs("button",{
                      type:"button",onClick:()=>setReportOpen(!0),className:"w-full flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer",children:[jsx(Flag,{
                        className:"h-3.5 w-3.5"
                      }),"Report this ad"]
                    })
                  ]
                })]
              }),jsxs("div",{
                className:"card p-6",children:[jsx("h3",{
                  className:"mb-4 text-sm font-bold uppercase tracking-wide text-gray-500",children:"Seller Information"
                }),jsxs("div",{
                  className:"flex items-center gap-3",children:[jsx("div",{
                    className:"flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600",children:j?jsx(Store,{
                      className:"h-6 w-6 text-white"
                    }):jsx("span",{
                      className:"text-lg font-bold text-white",children:y.charAt(0).toUpperCase()
                    })
                  }),jsxs("div",{
                    className:"min-w-0 flex-1",children:[jsxs("div",{
                      className:"flex items-center gap-2",children:[jsx("h4",{
                        className:"truncate text-sm font-bold text-gray-900 dark:text-white",children:y
                      }),j&&(s==null?void 0:s.is_verified_dealer)&&jsx(BadgeCheck,{
                        className:"h-4 w-4 shrink-0 text-secondary-500"
                      })]
                    }),j&&jsx("span",{
                      className:"text-xs font-semibold text-primary-600",children:s!=null&&s.is_verified_dealer?"Verified Dealer":"Dealer"
                    })]
                  })]
                }),jsxs("div",{
                  className:"mt-4 space-y-2 text-sm text-gray-600",children:[jsxs("div",{
                    className:"flex items-center justify-between text-sm text-gray-600 dark:text-gray-300",children:[
                      jsxs("div",{
                        className:"flex items-center gap-2",children:[jsx(Phone,{
                          className:"h-4 w-4 text-primary-500 shrink-0"
                        }),jsx("span",{className:`font-semibold ${hasSellerPhone?"text-emerald-600 dark:text-emerald-400":"text-amber-600 dark:text-amber-400"}`,children:hasSellerPhone?"Phone number available":"Phone number not added"})]
                      })
                    ]
                  }),(s==null?void 0:s.city)&&jsxs("div",{
                    className:"flex items-center gap-2",children:[jsx(MapPin,{
                      className:"h-4 w-4 text-gray-400"
                    }),s.city]
                  }),j&&(s==null?void 0:s.business_address)&&jsxs("div",{
                    className:"flex items-start gap-2",children:[jsx(Store,{
                      className:"h-4 w-4 mt-0.5 text-gray-400 shrink-0"
                    }),jsx("span",{
                      className:"line-clamp-2",children:s.business_address
                    })]
                  }),j&&(s==null?void 0:s.cnic)&&jsxs("div",{
                    className:"flex items-center gap-2",children:[jsx(ShieldCheck,{
                      className:"h-4 w-4 text-gray-400"
                    }),"CNIC: ",s.cnic.slice(0,5),"••••••",s.cnic.slice(-1)]
                  })]
                })]
              }),jsxs("div",{
                className:"card bg-warning-50/50 p-4 ring-1 ring-warning-100",children:[jsxs("h4",{
                  className:"flex items-center gap-1.5 text-sm font-bold text-warning-700",children:[jsx(ShieldCheck,{
                    className:"h-4 w-4"
                  }),"Safety Tips"]
                }),jsxs("ul",{
                  className:"mt-2 space-y-1 text-xs text-warning-600",children:[jsx("li",{
                    children:"• Meet in a safe, public place"
                  }),jsx("li",{
                    children:"• Check the item before paying"
                  }),jsx("li",{
                    children:"• Never pay in advance"
                  }),jsx("li",{
                    children:"• Verify seller identity"
                  })]
                })]
              })]
            })
          })]
        }),sellerAds.length>0&&jsxs("section",{
          "aria-label":"More ads from this seller",className:"mt-12",children:[jsxs("h2",{
            className:"mb-4 flex items-center gap-2 text-lg font-extrabold text-gray-900 dark:text-white",children:[jsx(Store,{className:"h-5 w-5 text-primary-500"}),`More ads from ${y}`]
          }),jsx("div",{
            className:"grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4",children:sellerAds.map(x=>jsx(ax,{listing:x,onClick:()=>openListingFromCard(x.id)},`seller-${x.id}`))
          })]
        }),similarAds.length>0&&jsxs("section",{
          "aria-label":"Similar ads",className:"mt-12",children:[jsxs("h2",{
            className:"mb-4 flex items-center gap-2 text-lg font-extrabold text-gray-900 dark:text-white",children:[jsx(Layers,{className:"h-5 w-5 text-amber-500"}),"Similar ads you may like"]
          }),jsx("div",{
            className:"grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4",children:similarAds.map(x=>jsx(ax,{listing:x,onClick:()=>openListingFromCard(x.id)},`similar-${x.id}`))
          })]
        })]
      })
    })]
  }),
  jsx(EmailContactModal, {
    isOpen: inquiryModalOpen,
    onClose: () => setInquiryModalOpen(!1),
    recipientEmail: r.seller_email || "info@sellsolar.pk",
    defaultSubject: `Inquiry: ${r.title} (${formatPrice(r.price)})`
  }),
  // Mobile sticky contact bar (sits above the mobile bottom nav)
  jsxs("div", {
    id: "listing-sticky-contact",
    className: "fixed inset-x-0 bottom-14 md:bottom-0 z-40 flex items-center gap-2 border-t border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 px-3 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden",
    children: [
      jsxs("div", {
        className: "min-w-0 shrink-0",
        children: [
          jsx("div", { className: "text-[10px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400", children: "Price" }),
          jsx("div", { className: "text-sm font-black text-primary-600 dark:text-primary-400 whitespace-nowrap", children: formatPrice(r.price) })
        ]
      }),
      jsxs("button", {
        type: "button",
        onClick: handleWhatsApp,
        className: "flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-3 text-sm font-extrabold text-white shadow-md cursor-pointer active:scale-95",
        children: [jsx(MessageCircle, { className: "h-4 w-4 fill-white" }), "WhatsApp"]
      }),
      hasSellerPhone ? jsxs("a", {
        href: `tel:${w.replace(/[^0-9+]/g, '')}`,
        onClick: () => {
          if (r && r.id) {
            recordProductInquiry(r.id, 'phone');
            const nv = recordAndIncrementAdView(r);
            setViewCount(prev => Math.max(prev, nv));
          }
        },
        className: "btn-primary flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-sm font-extrabold",
        children: [jsx(Phone, { className: "h-4 w-4" }), "Call"]
      }) : jsxs("button", {
        type: "button",
        onClick: () => setInquiryModalOpen(!0),
        className: "flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-3 text-sm font-extrabold text-white cursor-pointer active:scale-95",
        children: [jsx(Mail, { className: "h-4 w-4" }), "Message"]
      })
    ]
  }),
  lightboxOpen && jsx(ListingLightbox, {
    images: photos.length ? photos : [detailImg],
    index: Math.min(activePhotoIdx, Math.max(0, (photos.length || 1) - 1)),
    onIndexChange: setActivePhotoIdx,
    onClose: () => setLightboxOpen(!1),
    alt: r.title,
    getFallback: () => getEquipmentFallbackImage(r.category, r.title)
  }),
  jsx(ReportAdModal, {
    isOpen: reportOpen,
    onClose: () => setReportOpen(!1),
    listing: r,
    defaultName: currentProfile?.full_name || "",
    defaultEmail: currentUser?.email || ""
  }),
  editPhoneModalOpen && jsx("div", {
    className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200",
    children: jsxs("div", {
      className: "card w-full max-w-md p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-2xl rounded-2xl",
      children: [
        jsxs("div", {
          className: "flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800",
          children: [
            jsxs("div", {
              className: "flex items-center gap-2.5",
              children: [
                jsx("div", {
                  className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400",
                  children: jsx(Phone, { className: "h-5 w-5" })
                }),
                jsxs("div", {
                  children: [
                    jsx("h3", {
                      className: "text-base font-bold text-gray-900 dark:text-white",
                      children: w ? "Update Mobile Number" : "Add Mobile Number"
                    }),
                    jsx("p", {
                      className: "text-xs text-gray-500 dark:text-gray-400",
                      children: "Mandatory for WhatsApp and direct phone calls"
                    })
                  ]
                })
              ]
            }),
            jsx("button", {
              type: "button",
              onClick: () => setEditPhoneModalOpen(!1),
              className: "rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-600 cursor-pointer",
              children: jsx(X, { className: "h-5 w-5" })
            })
          ]
        }),
        jsxs("div", {
          className: "mt-4 space-y-3.5",
          children: [
            jsxs("div", {
              children: [
                jsx("label", {
                  className: "block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5",
                  children: "Seller Mobile Number (Pakistan) *"
                }),
                jsxs("div", {
                  className: "relative",
                  children: [
                    jsx(Phone, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-500" }),
                    jsx("input", {
                      type: "tel",
                      value: phoneInputVal,
                      onChange: e => {
                        setPhoneInputVal(e.target.value);
                        setPhoneInputError("");
                      },
                      placeholder: "03001234567",
                      maxLength: 12,
                      className: "input-field pl-10 font-mono font-bold text-base tracking-wide",
                      autoFocus: !0
                    })
                  ]
                }),
                jsx("p", {
                  className: "mt-1.5 text-[11px] text-gray-500 dark:text-gray-400",
                  children: "Must be exactly 11 digits starting with 03 (e.g. 03001234567)."
                })
              ]
            }),
            phoneInputError && jsxs("div", {
              className: "flex items-center gap-1.5 rounded-lg bg-red-50 dark:bg-red-950/50 p-2.5 text-xs font-semibold text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50",
              children: [
                jsx(CircleAlert, { className: "h-4 w-4 shrink-0" }),
                jsx("span", { children: phoneInputError })
              ]
            }),
            jsxs("div", {
              className: "mt-5 flex gap-2 justify-end pt-3 border-t border-gray-100 dark:border-gray-800",
              children: [
                jsx("button", {
                  type: "button",
                  onClick: () => setEditPhoneModalOpen(!1),
                  disabled: savingPhone,
                  className: "btn-ghost text-xs cursor-pointer",
                  children: "Cancel"
                }),
                jsxs("button", {
                  type: "button",
                  onClick: handleSaveListingPhone,
                  disabled: savingPhone,
                  className: "btn-primary text-xs flex items-center gap-1.5 px-4 py-2 cursor-pointer",
                  children: [
                    savingPhone ? jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : jsx(CircleCheck, { className: "h-4 w-4" }),
                    jsx("span", { children: savingPhone ? "Saving..." : "Save Mobile Number" })
                  ]
                })
              ]
            })
          ]
        })
      ]
    })
  })
]
});
}
function BrandLogosRow({ onSelectBrand }) {
  const brands = [
    { name: "Longi Solar", short: "Longi", color: "from-blue-600 to-blue-800" },
    { name: "Jinko Solar", short: "Jinko", color: "from-blue-500 to-blue-700" },
    { name: "Canadian Solar", short: "Canadian", color: "from-red-600 to-red-800" },
    { name: "Inverex", short: "Inverex", color: "from-emerald-600 to-emerald-800" },
    { name: "Growatt", short: "Growatt", color: "from-amber-500 to-amber-700" },
    { name: "Knox Solar", short: "Knox", color: "from-purple-600 to-purple-800" }
  ];
  return jsx("section", {
    className: "bg-white dark:bg-gray-950 py-1.5 sm:py-2 border-b border-gray-200/60 dark:border-gray-800 transition-colors",
    children: jsx("div", {
      className: "container-page",
      children: jsxs("div", {
        className: "flex items-center gap-1.5 sm:gap-2.5",
        children: [
          jsxs("span", {
            className: "text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1 shrink-0",
            children: [
              jsx(Award, { className: "h-3 w-3 text-primary-500 shrink-0" }),
              jsx("span", { className: "hidden xs:inline", children: "Top" }),
              "Brands:"
            ]
          }),
          jsx("div", {
            className: "grid grid-cols-6 gap-1 sm:gap-1.5 flex-1 min-w-0",
            children: brands.map(b => jsx("button", {
              onClick: () => onSelectBrand(b.name),
              className: `h-6 sm:h-7.5 w-full rounded-md bg-gradient-to-br ${b.color} flex items-center justify-center shadow-2xs hover:opacity-90 active:scale-95 transition-all cursor-pointer px-0.5`,
              children: jsx("span", { className: "text-white font-bold text-[9px] sm:text-xs tracking-tight truncate", children: b.short })
            }, b.name))
          })
        ]
      })
    })
  });
}

const Vu={
  category:"",brand:"",condition:"",city:"",minPrice:"",maxPrice:"",query:""
};
function _x({
  onSelectListing:t,onNavigate:nav,initialFilters,isHome
}){
  const { settings } = useSiteSettings();
  const calcBanner = settings?.homePageCms?.calculatorBanner;
  const initialListingsRef = useRef(null);
  if (initialListingsRef.current === null) {
    // Live site: start empty and load from cloud (no demo seed flash). Offline dev may paint seeds instantly.
    try {
      if (useDemoSeedListings()) {
        const startFilters = initialFilters ? { ...Vu, ...initialFilters } : Vu;
        const deletedMap = getDeletedAds();
        initialListingsRef.current = (getLocalOrSeedListings(startFilters) || []).filter(
          (item) => !deletedMap[String(item.id)] && isListingPublicVisible(item)
        );
      } else {
        initialListingsRef.current = [];
      }
    } catch {
      initialListingsRef.current = [];
    }
  }
  const hasInstantListingsRef = useRef(initialListingsRef.current.length > 0);
  const[e,r]=useState(()=>initialFilters?{...Vu,...initialFilters}:Vu),[n,s]=useState(()=>initialListingsRef.current),[a,l]=useState(()=>initialListingsRef.current.length===0),[o,c]=useState(null),[u,d]=useState(()=>initialListingsRef.current.length),[h,p]=useState(0),y=useCallback((g,m)=>{
    r(v=>({
      ...v,[g]:m
    }))
  },[]),w=useCallback(()=>{
    p(f=>f+1);
    const g=document.getElementById("listings");
    g&&g.scrollIntoView({
      behavior:"smooth",block:"start"
    })
  },[]),j=useCallback(()=>{
    r(Vu),p(g=>g+1)
  },[]),C=useCallback(g=>{
    r(m=>({
      ...m,category:g
    })),p(m=>m+1);
    const f=document.getElementById("listings");
    f&&f.scrollIntoView({
      behavior:"smooth",block:"start"
    })
  },[]);
  const[_,setListingsResync]=useState(0);
  useEffect(()=>{
    const resync=()=>{ if(typeof document!=="undefined"&&document.visibilityState==="visible") setListingsResync((n)=>n+1); };
    const onListingsUpdated=()=>setListingsResync((n)=>n+1);
    window.addEventListener("focus",resync);
    window.addEventListener("sellsolar_listings_updated",onListingsUpdated);
    document.addEventListener("visibilitychange",resync);
    return ()=>{ window.removeEventListener("focus",resync); window.removeEventListener("sellsolar_listings_updated",onListingsUpdated); document.removeEventListener("visibilitychange",resync); };
  },[]);

  useEffect(()=>{
    if(initialFilters){
      r(prev=>({
        ...prev,
        ...initialFilters
      }));
      p(cnt=>cnt+1);
      setTimeout(()=>{
        const g=document.getElementById("listings");
        g&&g.scrollIntoView({
          behavior:"smooth",block:"start"
        });
      }, 100);
    }
  },[initialFilters]);

  useEffect(()=>{
    let active = true;
    (async()=>{
      // Only show the skeleton when there is nothing to display yet.
      if(!hasInstantListingsRef.current) l(!0);
      c(null);
      try{
        let f=supabase.from("solar_listings").select("*",{
          count:"estimated"
        }).eq("is_deleted", false).order("featured",{
          ascending:!1
        }).order("created_at",{
          ascending:!1
        });
        e.category&&(f=f.eq("category",e.category)),e.brand&&(f=f.eq("brand",e.brand)),e.condition&&(f=f.eq("condition",e.condition)),e.city&&(f=f.eq("city",e.city)),e.minPrice&&(f=f.gte("price",parseFloat(e.minPrice))),e.maxPrice&&(f=f.lte("price",parseFloat(e.maxPrice))),e.query&&buildSupabaseSearchClauses(e.query).forEach((clause)=>{f=f.or(clause)});
        // Hard 5s cap so a slow network never leaves the page stuck on skeletons.
        const queryResult = await Promise.race([
          f.limit(60),
          new Promise((resolve) => setTimeout(() => resolve({ data: null, error: new Error('timeout'), count: null }), 5000))
        ]);
        const{
          data:m,error:v,count:k
        }=queryResult;
        if(!active) return;
        if(!v && Array.isArray(m) && (m.length > 0 || isSupabaseConfigured())){
          let combined = m.filter(isListingPublicVisible);
          try {
            const raw = localStorage.getItem('sellsolar_custom_listings');
            if (raw) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed) && parsed.length > 0) {
                const cloudLive = isSupabaseConfigured();
                // Purge legacy non-UUID local ghosts (cust-... / local-...) once live cloud data is active
                if (cloudLive && parsed.some((it) => it && !isValidUuid(it.id))) {
                  try {
                    const uuidOnly = parsed.filter((it) => it && isValidUuid(it.id));
                    localStorage.setItem('sellsolar_custom_listings', JSON.stringify(uuidOnly));
                  } catch {}
                }
                const goneIds = new Set();
                const hiddenById = new Map();
                const liveIds = new Set(combined.map((c) => String(c.id)));
                const toCheck = parsed
                  .map((it) => it && it.id)
                  .filter((id) => id && isValidUuid(id) && !liveIds.has(String(id)))
                  .slice(0, 200);
                if (toCheck.length > 0) {
                  try {
                    const { data: states } = await supabase
                      .from('solar_listings')
                      .select('id,is_deleted,status')
                      .in('id', toCheck);
                    (states || []).forEach((r) => {
                      if (isListingHiddenFromBuyers(r)) {
                        goneIds.add(String(r.id));
                        hiddenById.set(String(r.id), r);
                      }
                    });
                  } catch {}
                  if (goneIds.size > 0) {
                    try {
                      localStorage.setItem(
                        'sellsolar_custom_listings',
                        JSON.stringify(
                          parsed
                            .filter((it) => !cloudLive || (it && isValidUuid(it.id)))
                            .map((it) => {
                              if (!it || !goneIds.has(String(it.id))) return it;
                              const row = hiddenById.get(String(it.id));
                              return {
                                ...it,
                                is_deleted: row?.is_deleted === true || it.is_deleted === true,
                                status: row?.status || (row?.is_deleted ? 'deleted' : 'disabled'),
                                is_ad_disabled: row?.status === 'disabled' || row?.status === 'inactive' || it.is_ad_disabled === true,
                              };
                            })
                        )
                      );
                    } catch {}
                  }
                }
                parsed.forEach((item) => {
                  if (cloudLive && (!item?.id || !isValidUuid(item.id))) return;
                  if (isListingHiddenFromBuyers(item)) return;
                  if (item && goneIds.has(String(item.id))) return;
                  if (!matchesListingFilters(item, e)) return;
                  if (!combined.some((c) => c.id === item.id)) {
                    combined.unshift(item);
                  }
                });
              }
            }
          } catch {}
          const deletedMap = getDeletedAds();
          const cleanM = combined.filter(item => !deletedMap[String(item.id)] && isListingPublicVisible(item));
          s(cleanM);
          d(cleanM.length);
        } else {
          const fallback = getLocalOrSeedListings(e);
          s(fallback);
          d(fallback.length);
        }
      }catch(f){
        if(!active) return;
        const fallback = getLocalOrSeedListings(e);
        s(fallback);
        d(fallback.length);
      }finally{
        if(active) l(!1);
      }
    })();
    return () => { active = false; };
  },[h,e.category,e.brand,e.condition,e.city,e.minPrice,e.maxPrice,e.query,_]);

  return jsxs(Fragment,{
    children:[jsx(nx,{
      filters:e,onFilterChange:y,onSearch:w,onReset:j,onNavigatePrices:nav?()=>nav("prices"):void 0,onNavigateCalculator:nav?()=>nav("calculator"):void 0,onNavigateDealers:nav?()=>nav("dealers"):void 0,onNavigateInstallation:nav?()=>nav("install"):void 0,onNavigatePricing:nav?()=>nav("pricing"):void 0,onNavigateVerification:nav?()=>nav("verification"):void 0
    }),jsx(HomeAdvertisementBoard,{ onNavigate:nav }),jsx(HomeStaticSpotlight,{ onNavigate:nav }),jsx(PakWheelsSellCards,{
      onPostAd:()=>nav?nav("post-ad"):void 0,
      onInstall:()=>nav?nav("install"):void 0,
      onNavigate:nav
    }),jsx(ix,{
      filters:e,
      onSelectCategory:C,
      onSelectCity:(cityName)=>{
        y("city", cityName);
        setTimeout(w, 50);
      },
      onSelectBrand:(brandName)=>{
        y("brand", brandName);
        setTimeout(w, 50);
      }
    }),jsx(BrandLogosRow, { onSelectBrand: (brandName) => { y("brand", brandName); setTimeout(w, 50); } }),jsx(lx,{
      isCarousel:false,
      listings:n,loading:a,error:o,totalCount:u,onSelectListing:t,onResetFilters:j,onNavigate:nav,currentCondition:e.condition,onConditionChange:(newCond)=>{
        y("condition", newCond);
        p(cnt => cnt + 1);
      },
      currentCategory:e.category,
      onCategoryChange:(newCat)=>{
        y("category", newCat);
        p(cnt => cnt + 1);
      },
      filters:e,
      onRemoveFilter:(keys)=>{
        (Array.isArray(keys)?keys:[keys]).forEach(k=>y(k,""));
        p(cnt => cnt + 1);
      }
    })]
  })
}

export default function App({ initialPathname, initialSlug }){
  const {
    user: t, profile: e, loading: r, passwordRecovery: pr, isSuperAdmin, isAdmin
  } = useAuth();
  const isUserAdmin = Boolean(t && (isSuperAdmin || isAdmin || e?.is_admin || e?.is_super_admin || e?.role === 'super_admin' || e?.role === 'admin' || t?.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() || t?.email?.toLowerCase() === 'mudassir2k6@gmail.com' || t?.email?.toLowerCase() === 'admin@sellsolar.pk'));
  
  const getInitialLocation = () => {
    if (typeof window !== 'undefined') {
      return parseLocation(window.location.pathname, window.location.hash);
    }
    if (initialPathname) {
      return parseLocation(initialPathname, '');
    }
    if (initialSlug && initialSlug.length > 0) {
      return parseLocation(`/${initialSlug.join('/')}`, '');
    }
    return { page: 'home', listingId: null };
  };

  const initialLoc = getInitialLocation();
  const [n, s] = useState(initialLoc.page || "home");
  const [a, l] = useState(initialLoc.listingId || null);
  const [customPageData, setCustomPageData] = useState(initialLoc.customPage || null);
  const [searchFilters, setSearchFilters] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const loc = parseLocation(window.location.pathname, window.location.hash);
      if (loc.page && loc.page !== n) {
        s(loc.page);
        if (loc.listingId) l(loc.listingId);
        if (loc.customPage) setCustomPageData(loc.customPage);
      }
    }
  }, []);

  const { settings: appSiteSettings } = useSiteSettings();
  useEffect(() => {
    if (appSiteSettings?.gaMeasurementId) {
      syncGoogleAnalyticsConfig(appSiteSettings.gaMeasurementId);
    }
    if (appSiteSettings?.gscVerificationToken) {
      syncGoogleVerificationTag(appSiteSettings.gscVerificationToken);
    }
  }, [appSiteSettings?.gaMeasurementId, appSiteSettings?.gscVerificationToken]);

  const gaMountedRef = useRef(false);
  useEffect(() => {
    applyPageSeo(n, { listingId: a });
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    recordPageView(path);
    if (gaMountedRef.current) {
      trackPageView(path, typeof document !== 'undefined' ? document.title : 'SellSolar');
    } else {
      gaMountedRef.current = true;
    }
  }, [n, a]);

  // If user is already authenticated and visits login/signup, redirect automatically
  useEffect(() => {
    if (t && (n === "login" || n === "signup")) {
      const userEmail = (t?.email || '').toLowerCase();
      const isAdminUser = Boolean(
        isUserAdmin ||
        userEmail === 'mudassir2k6@gmail.com' ||
        userEmail === DEFAULT_ADMIN_EMAIL.toLowerCase() ||
        userEmail === 'admin@sellsolar.pk'
      );
      o(isAdminUser ? "admin-dashboard" : "dashboard");
    }
  }, [t, n, isUserAdmin]);

  useEffect(() => {
    const handlePopState = () => {
      const loc = parseLocation(window.location.pathname, window.location.hash);
      s(loc.page || 'home');
      l(loc.listingId || null);
      if (loc.customPage) setCustomPageData(loc.customPage);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const o = d => {
    s(d);
    try {
      const newPath = pageToPath(d, a);
      if (window.location.pathname !== newPath) {
        window.history.pushState({}, '', newPath);
      }
    } catch {
      // ignore
    }
    window.scrollTo({
      top: 0, behavior: "smooth"
    });
  };

  const c = () => {
    o(t ? "post-ad" : "login");
  };

  const handleNavigate = d => {
    if (d === "post-ad") {
      c();
    } else if (d === "admin" || d === "admin-dashboard") {
      if (!t) {
        o("login");
      } else if (isUserAdmin) {
        o("admin-dashboard");
      } else {
        o("dashboard");
      }
    } else if (d === "dashboard") {
      o(t ? "dashboard" : "login");
    } else if (d === "inbox") {
      if (!t) {
        o("login");
      } else if (isUserAdmin) {
        o("inbox");
      } else {
        o("dashboard");
      }
    } else if (d === "password" || d === "change-password") {
      o("password");
    } else if (typeof d === 'string' && (d.startsWith('custom:') || d.startsWith('/'))) {
      const loc = parseLocation(d.startsWith('/') ? d : d.replace('custom:', ''), '');
      if (loc.customPage) setCustomPageData(loc.customPage);
      o(loc.page);
    } else {
      o(d);
    }
  };

  const u = d => {
    l(d);
    recordProductView(d);
    s("listing-detail");
    try {
      const newPath = pageToPath("listing-detail", d);
      window.history.pushState({}, '', newPath);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGlobalSearchSubmit = filterObj => {
    const formatted = typeof filterObj === 'string' ? { query: filterObj } : (filterObj || {});
    if (formatted.query && String(formatted.query).trim().length >= 2) {
      recordSearchQuery(formatted.query, {
        source: 'Global Search Bar',
        category: formatted.category || 'all',
        path: '/',
      });
    } else if (formatted.brand || formatted.category) {
      recordUserActivity('search', {
        label: `Filtered Marketplace: ${formatted.brand || formatted.category}`,
        detail: `Category: ${formatted.category || 'all'}${formatted.brand ? ` · Brand: ${formatted.brand}` : ''}`,
        path: '/',
      });
    }
    setSearchFilters(formatted);
    if (n !== "home") {
      o("home");
    }
    setTimeout(() => {
      const el = document.getElementById("listings");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };

  const isAuthProtectedPage = n === "dashboard" || n === "admin-dashboard" || n === "post-ad";
  const pageContent = (r && isAuthProtectedPage) ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100",
    children: [
      jsx(Xy, {
        onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
      }),
      jsx("div", {
        className: "flex min-h-[70vh] items-center justify-center pt-24",
        children: jsx("div", {
          className: "flex h-12 w-12 animate-spin rounded-full border-4 border-primary-200 dark:border-primary-800 border-t-primary-500"
        })
      })
    ]
  }) : pr ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: "reset-password", onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(PasswordPage, {
        initialMode: "reset", onSuccess: () => o("home"), onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "password" || n === "change-password" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(PasswordPage, {
        initialMode: t ? "change" : "forgot", onSuccess: () => o(t ? "dashboard" : "home"), onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "forgot-password" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(PasswordPage, {
        initialMode: "forgot", onSuccess: () => o("home"), onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "reset-password" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(PasswordPage, {
        initialMode: "reset", onSuccess: () => o("home"), onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "login" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(Bn, {
        onSuccess: () => {
          const storedSess = typeof getStoredSession === 'function' ? getStoredSession() : null;
          const authUser = storedSess?.user || t;
          const authProfile = storedSess?.profile || e;
          const userEmail = (authUser?.email || authProfile?.email || '').toLowerCase();
          const isAdminUser = Boolean(
            isUserAdmin ||
            authProfile?.is_admin ||
            authProfile?.is_super_admin ||
            authProfile?.role === 'admin' ||
            authProfile?.role === 'super_admin' ||
            userEmail === 'mudassir2k6@gmail.com' ||
            userEmail === DEFAULT_ADMIN_EMAIL.toLowerCase() ||
            userEmail === 'admin@sellsolar.pk'
          );
          o(isAdminUser ? "admin-dashboard" : "dashboard");
        }, onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, onForgotPassword: () => o("forgot-password"), onNavigate: handleNavigate, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "dealers" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(DealersPage, {
        onNavigate: handleNavigate, onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "install" || n === "installation" || n === "request-installation" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(InstallationRequestPage, {
        onNavigate: handleNavigate, onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "calculator" || n === "load-calculator" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(LoadCalculatorPage, {
        onNavigate: handleNavigate, onSelectCategory: cat => {
          handleGlobalSearchSubmit(typeof cat === 'object' ? cat : { category: cat });
        }
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "prices" || n === "today-prices" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(TodayPricesPage, {
        onNavigate: handleNavigate, onSelectCategory: cat => {
          handleGlobalSearchSubmit(typeof cat === 'object' ? cat : { category: cat });
        }
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "verification" || n === "tier-1-verification" || n === "panel-verification" || n === "tier1-verification" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(Tier1VerificationPage, {
        onNavigate: handleNavigate
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "social-insights" || n === "trends" || n === "discover-trends" || n === "social-insight" || n === "insights" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: "social-insights", onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(SocialInsightsPublicPage, {
        onNavigate: handleNavigate
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "news" || n === "solar-news" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      className: "container-page pt-20 sm:pt-24 pb-10",
      children: jsx(DailySolarNews, {
        onNavigate: handleNavigate, isStandalonePage: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : KEYWORD_LANDING_KEYS.includes(n) ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(KeywordLandingPage, {
        pageKey: n, onNavigate: handleNavigate
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : FOOTER_PAGES_KEYS.includes(n) ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(CompanyMarketplacePage, {
        page: n, onNavigate: handleNavigate, onPostAd: c
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : (n && typeof n === 'string' && (n.startsWith('custom:') || n === 'custom-page')) ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(CustomPageView, {
        pageData: customPageData || {
          title: n.replace('custom:', '').replace(/^\//, '').toUpperCase(),
          path: n.replace('custom:', '')
        },
        onNavigate: handleNavigate,
        onPostAd: c
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "post-ad" ? t ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: "post-ad", onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(yx, {
        onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, onPosted: () => o("home"), onNavigate: handleNavigate, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: "login", onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(Bn, {
        onSuccess: () => o("post-ad"), onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, onForgotPassword: () => o("forgot-password"), onNavigate: handleNavigate, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : n === "admin" || n === "admin-dashboard" || n === "dashboard" || n === "inbox" ? (!t) ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: "login", onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(Bn, {
        onSuccess: () => o(n), onBack: () => {
    try {
      if (typeof window !== 'undefined') {
        window.history.pushState({}, '', '/');
      }
    } catch (err) {}
    o("home");
  }, onForgotPassword: () => o("forgot-password"), onNavigate: handleNavigate, hasOuterNavbar: true
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  }) : jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200",
    children: [
      jsx(Xy, {
        onNavigate: handleNavigate,
        currentPage: n === "inbox" ? "inbox" : "dashboard",
        onSelectListing: u,
        onSearchSubmit: handleGlobalSearchSubmit
      }),
      jsx("main", {
        id: "main",
        children: jsx(AdminSuperDashboard, {
          onBack: () => {
            try {
              if (typeof window !== 'undefined') {
                window.history.pushState({}, '', '/');
              }
            } catch (err) {}
            o("home");
          },
          onNavigateToListing: u,
          onPostAd: c,
          onChangePassword: () => o("password"),
          initialTab: n === "inbox" ? "inbox" : "dashboard",
          hasOuterNavbar: true
        })
      })
    ]
  }) : n === "listing-detail" && a ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200",
    children: [
      jsx(Xy, {
        onNavigate: handleNavigate,
        currentPage: "listing-detail",
        onSelectListing: u,
        onSearchSubmit: handleGlobalSearchSubmit
      }),
      jsx("main", {
        id: "main",
        children: jsx(jx, {
          listingId: a,
          onBack: () => o("home"),
          onOpenListing: u,
          hasOuterNavbar: true
        })
      }),
      jsx(hx, {
        onPostAd: c, onNavigate: handleNavigate
      })
    ]
  }) : n === "not-found" ? jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100",
    children: [
      jsx(Xy, {
        onNavigate: handleNavigate,
        currentPage: "home",
        onSelectListing: u,
        onSearchSubmit: handleGlobalSearchSubmit
      }),
      jsx("main", {
        id: "main",
        className: "container-page pt-24 sm:pt-28 pb-12 sm:pb-16 text-center max-w-4xl mx-auto px-4",
        children: jsxs("div", {
          className: "flex flex-col items-center",
          children: [
            jsx("div", {
              className: "inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-300 text-xs font-bold tracking-wide shadow-sm",
              children: [
                jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }),
                "HTTP 404 • Marketplace Operational"
              ]
            }),
            jsx("h1", {
              className: "text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white max-w-2xl leading-tight mb-4",
              children: "This page is missing, but SellSolar is online"
            }),
            jsx("p", {
              className: "text-gray-600 dark:text-gray-300 max-w-xl text-base sm:text-lg leading-relaxed mb-8",
              children: "The link you followed may be broken, outdated, or mistyped. Don't worry — our marketplace, daily rates, load calculator, and seller directory are running normally."
            }),
            jsxs("div", {
              className: "flex flex-wrap items-center justify-center gap-3 mb-10",
              children: [
                jsx("button", {
                  type: "button",
                  onClick: () => o("home"),
                  className: "btn-primary",
                  id: "app-404-btn-home",
                  children: "Return to Homepage"
                }),
                jsx("button", {
                  type: "button",
                  onClick: () => o("buy-solar"),
                  className: "btn-secondary",
                  id: "app-404-btn-buy",
                  children: "Browse Solar Marketplace"
                }),
                jsx("button", {
                  type: "button",
                  onClick: () => o("calculator"),
                  className: "btn-secondary",
                  id: "app-404-btn-calc",
                  children: "Load Calculator"
                })
              ]
            }),
            jsxs("div", {
              className: "w-full text-left mb-10",
              children: [
                jsx("h2", {
                  className: "text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4 text-center",
                  children: "Helpful Sections You Might Be Looking For"
                }),
                jsxs("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5",
                  children: [
                    jsx("button", {
                      type: "button",
                      onClick: () => o("prices"),
                      className: "p-4 text-left rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-amber-500 transition-all group",
                      id: "app-404-card-rates",
                      children: jsxs("div", {
                        children: [
                          jsx("h3", { className: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-amber-600", children: "📈 Today's Solar Rates" }),
                          jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400 mt-1", children: "Live daily market prices for panels, inverters & batteries." })
                        ]
                      })
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => o("calculator"),
                      className: "p-4 text-left rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-amber-500 transition-all group",
                      id: "app-404-card-calc",
                      children: jsxs("div", {
                        children: [
                          jsx("h3", { className: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-amber-600", children: "⚡ Solar Load Calculator" }),
                          jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400 mt-1", children: "Calculate required kW system size & battery backup." })
                        ]
                      })
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => o("buy-solar"),
                      className: "p-4 text-left rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-amber-500 transition-all group",
                      id: "app-404-card-buy",
                      children: jsxs("div", {
                        children: [
                          jsx("h3", { className: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-amber-600", children: "🛒 Buy Solar Equipment" }),
                          jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400 mt-1", children: "Browse verified listings for new & used solar panels." })
                        ]
                      })
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => o("dealers"),
                      className: "p-4 text-left rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-amber-500 transition-all group",
                      id: "app-404-card-dealers",
                      children: jsxs("div", {
                        children: [
                          jsx("h3", { className: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-amber-600", children: "🛡 Verified Dealers" }),
                          jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400 mt-1", children: "Directory of certified distributors in major cities." })
                        ]
                      })
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => o("install"),
                      className: "p-4 text-left rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-amber-500 transition-all group",
                      id: "app-404-card-install",
                      children: jsxs("div", {
                        children: [
                          jsx("h3", { className: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-amber-600", children: "🔧 Solar Installation" }),
                          jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400 mt-1", children: "Professional installation and net-metering consultancy." })
                        ]
                      })
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: c,
                      className: "p-4 text-left rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-amber-500 transition-all group",
                      id: "app-404-card-post",
                      children: jsxs("div", {
                        children: [
                          jsx("h3", { className: "text-sm font-bold text-gray-900 dark:text-white group-hover:text-amber-600", children: "➕ Sell Solar (Free Ad)" }),
                          jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400 mt-1", children: "List your equipment for free to thousands of buyers." })
                        ]
                      })
                    })
                  ]
                })
              ]
            }),
            jsxs("div", {
              className: "w-full max-w-2xl rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-gray-900 p-5 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
              children: [
                jsxs("div", {
                  children: [
                    jsx("h3", { className: "text-sm font-bold text-gray-900 dark:text-white", children: "Found a broken link or technical bug?" }),
                    jsx("p", { className: "text-xs text-gray-600 dark:text-gray-300 mt-1", children: "Help us keep SellSolar working smoothly by reporting missing links or errors." })
                  ]
                }),
                jsxs("div", {
                  className: "flex items-center gap-2 shrink-0",
                  children: [
                    jsx("button", {
                      type: "button",
                      onClick: () => o("report-issue"),
                      className: "px-3.5 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-950 text-xs font-bold transition-colors",
                      id: "app-404-report-btn",
                      children: "Report Issue"
                    }),
                    jsx("button", {
                      type: "button",
                      onClick: () => o("contact"),
                      className: "px-3.5 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors",
                      id: "app-404-contact-btn",
                      children: "Contact"
                    })
                  ]
                })
              ]
            })
          ]
        })
      }),
      jsx(hx, {
        onPostAd: c, onNavigate: o
      })
    ]
  }) : jsxs("div", {
    className: "min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200", children: [jsx(Xy, {
      onNavigate: handleNavigate, currentPage: n, onSelectListing: u, onSearchSubmit: handleGlobalSearchSubmit
    }), jsx("main", {
      id: "main",
      children: jsx(_x, {
        onSelectListing: u, onNavigate: handleNavigate, initialFilters: searchFilters, isHome: n === "home" || !n
      })
    }), jsx(hx, {
      onPostAd: c, onNavigate: handleNavigate
    })]
  });

  const showFloatingPostBtn = !r && !pr && n !== "post-ad" && n !== "login" && n !== "password" && n !== "forgot-password" && n !== "reset-password";

  // Keep the bar visible on Sell Used / Sign In pages too, so it never "disappears" after a tap.
  // Also keep it while auth is loading / right after sign-in, so it never flickers away.
  const showMobileBottomNav = true;

  return jsxs(Fragment, {
    children: [
      jsx(Suspense, {
        fallback: jsx("div", {
          className: "flex min-h-screen items-center justify-center bg-white dark:bg-gray-950",
          role: "status",
          "aria-label": "Loading page",
          children: jsx("div", {
            className: "h-10 w-10 animate-spin rounded-full border-4 border-amber-200 dark:border-amber-900 border-t-amber-500"
          })
        }),
        children: pageContent
      }),
      showFloatingPostBtn ? jsx(FloatingPostAdButton, { onPostAd: c }) : null,
      jsx(FloatingWhatsAppWidget, { hideOnMobile: n === "listing-detail" }),
      jsx(RequirePhoneModal, { currentPage: n }),
      showMobileBottomNav ? jsx(MobileBottomNav, {
        currentPage: n,
        onNavigate: handleNavigate,
        onPostAd: c
      }) : null
    ]
  });
}

