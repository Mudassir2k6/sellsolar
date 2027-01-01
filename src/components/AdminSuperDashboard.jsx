'use client';

import { useState, useEffect, useMemo, useCallback, useRef, Component } from 'react';
import {
  LayoutDashboard,
  Calendar,
  Users,
  Store,
  Tag,
  Clock,
  CircleCheckBig,
  CircleX,
  Star,
  Flame,
  MessageSquare,
  ChartColumn,
  FileText,
  Settings,
  ShieldCheck,
  Bell,
  Search,
  Check,
  Send,
  Trash2,
  ExternalLink,
  Eye,
  Phone,
  Mail,
  MapPin,
  RefreshCw,
  Share2,
  Sparkles,
  ArrowLeft,
  Home,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  CircleAlert,
  SlidersHorizontal,
  Filter,
  Package,
  PlusCircle,
  User,
  UserCheck,
  UserPlus,
  Lock,
  LogOut,
  DollarSign,
  Building,
  Globe,
  Edit3,
  Plus,
  X,
  Image,
  Layers,
  Sun,
  Wrench,
  Calculator,
  Zap,
  ChevronUp,
  ChevronDown,
  Copy,
  Download,
  Upload,
  Menu,
  Ban,
  AlertTriangle,
  RotateCcw,
  CalendarDays,
  BookOpen,
  TrendingUp,
} from 'lucide-react';
import {
  useAuth,
  USER_ROLES,
  getStoredUsers,
  saveStoredUsers,
  DEFAULT_ADMIN_ID,
  DEFAULT_ADMIN_EMAIL,
  getDisabledUsers,
  saveDisabledUsers,
  getDeletedUsers,
  getUserPhonesMap,
  getUserCitiesMap,
  saveUserCitiesMap,
  saveUserPhonesMap,
  isAccountDisabled,
  isAccountDeleted,
  getDeletedAds,
  markAdAsDeleted,
} from '../context/AuthContext';
import { isValidUuid } from '../lib/auth';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useToast } from '../context/ToastContext';
import { useSiteSettings, DEFAULT_SITE_SETTINGS } from '../context/SiteSettingsContext';
import {
  getInboxMessages,
  clearInboxMessagesToZero,
  fetchSharedInboxMessages,
  createDirectMessage,
  replyToInboxMessage,
  markMessageAsRead,
  deleteInboxMessage,
  countUnreadInboxMessages,
  isInboxMessageUnread,
} from '../services/inboxService';
import { getAnalyticsSummary, resetAllAnalyticsToZero } from '../services/analyticsService';
import {
  fetchAdminQuotationDownloads,
  QUOTATION_DOWNLOAD_EVENT,
  QUOTATION_DOWNLOADS_KEY,
  QUOTATION_SEEN_MAP_KEY,
  isQuotationUnread,
  markAllQuotationsAsSeen,
  getQuotationKey,
} from '../lib/quotationTracking';
import { formatPrice, CATEGORIES } from '../lib/constants';
import AdminDailyRatesModule from './AdminDailyRatesModule';
import AdminDealersModule from './AdminDealersModule';
import AdminInstallationsModule from './AdminInstallationsModule';
import AdminQuotationsModule, { downloadAdminQuotationPdf } from './AdminQuotationsModule';
import AdminDrillDownModal from './AdminDrillDownModal';
import EditSolarAdModal from './EditSolarAdModal';
import AdminAdvertisementSettings from './AdminAdvertisementSettings';
import AdminBlogModule from './AdminBlogModule';
import AdminSocialInsights from './AdminSocialInsights';
import ThemeRadioToggle from './ThemeRadioToggle';
import GlobalNavbarSearch from './GlobalNavbarSearch';
import { getStoredInstallationRequests, fetchInstallationRequests } from '../lib/installation';
import { VERIFIED_DEALERS } from '../data/dealersData';
import { SEED_LISTINGS } from '../data/seedListings';
import {
  getEquipmentFallbackImage,
  SOLAR_PANEL_IMAGE,
  INVERTER_IMAGE,
  BATTERY_IMAGE,
  COMPLETE_SYSTEM_IMAGE,
  SELL_SOLAR_PROMO_IMAGE,
  TURNKEY_INSTALL_PROMO_IMAGE
} from '../utils/solarImages';
import { getRealisticAdViews } from '../lib/adViews';
import { formatListingDate, formatListingDateRelative } from '../lib/dateUtils';
import {
  listingBelongsToUser,
  mergeListingsPreferRemote,
  dedupeSellerAds,
  listingDuplicateKey,
  isListingSoftDeleted,
} from '../lib/listingsOwnership';

const SOLAR_PRESET_IMAGES = [
  { label: 'Solar Field (SVG)', url: SELL_SOLAR_PROMO_IMAGE },
  { label: 'Turnkey Rooftop (SVG)', url: TURNKEY_INSTALL_PROMO_IMAGE },
  { label: 'Solar Panel Hi-MO (SVG)', url: SOLAR_PANEL_IMAGE },
  { label: 'Hybrid Inverter (SVG)', url: INVERTER_IMAGE },
  { label: 'Lithium Battery (SVG)', url: BATTERY_IMAGE },
  { label: 'Complete System (SVG)', url: COMPLETE_SYSTEM_IMAGE },
];

export const SYSTEM_PAGES = [
  { path: '/', title: 'Home & Daily Price Benchmark', category: 'Core', description: 'Main marketplace landing, featured solar systems and daily benchmark rates' },
  { path: '/prices', title: 'Solar Price Today Pakistan', category: 'Marketplace', description: 'Live solar panel PKR/watt, inverter rates & battery pricing' },
  { path: '/calculator', title: 'Solar Load Calculator', category: 'Core', description: 'Calculate required system size in kW, panel count, and battery backup' },
  { path: '/dealers', title: 'Verified Solar Dealers Directory', category: 'Marketplace', description: 'Browse verified solar equipment dealers and distributors across Pakistan' },
  { path: '/install', title: 'Solar Installation Request', category: 'Services', description: 'Request professional on-site solar installation and assessment' },
  { path: '/used-solar', title: 'Used Solar Marketplace', category: 'Marketplace', description: 'Buy and sell second-hand solar panels, hybrid inverters and batteries' },
  { path: '/solar-price', title: 'Live Solar Rates & Benchmark', category: 'Marketplace', description: 'Compare market rates before buying used or new solar hardware' },
  { path: '/solar-inverter', title: 'Solar Inverters Directory', category: 'Marketplace', description: 'Inverex, Homage, Growatt, GoodWe hybrid & on-grid inverters' },
  { path: '/solar-batteries', title: 'Solar Batteries & Lithium Price', category: 'Marketplace', description: 'Lithium, tubular and gel solar batteries across Pakistani cities' },
  { path: '/solar-panels', title: 'Solar Panels Directory', category: 'Marketplace', description: 'Longi, Jinko, JA Solar, Canadian Tier-1 panels' },
  { path: '/contact', title: 'Contact Us & Support', category: 'Support', description: 'Reach Islamabad headquarters, WhatsApp desk, or email info@sellsolar.pk' },
  { path: '/about', title: 'About SellSolar', category: 'Company', description: 'Our mission to digitize Pakistan’s clean renewable energy ecosystem' },
  { path: '/careers', title: 'Careers & Solar Jobs', category: 'Company', description: 'Join the fastest growing clean-tech team in Pakistan' },
  { path: '/press', title: 'Press & Media Center', category: 'Company', description: 'Latest news, press releases, and media inquiries' },
  { path: '/blog', title: 'Solar Blog & Net-Metering Guides', category: 'Company', description: 'NEPRA net metering guidelines, solar maintenance and tips' },
  { path: '/buy-solar', title: 'Buy Solar Guide', category: 'Marketplace', description: 'Beginner and commercial guide to purchasing verified solar panels' },
  { path: '/sell-solar', title: 'Sell Solar Free in Pakistan', category: 'Marketplace', description: 'How to list pre-owned or stock equipment without commission' },
  { path: '/how-it-works', title: 'How SellSolar Works', category: 'Marketplace', description: 'Guide for buyers and sellers on how to trade solar equipment safely' },
  { path: '/pricing', title: 'Pricing & Packages', category: 'Marketplace', description: 'Marketplace seller packages and verified dealer subscription tiers' },
  { path: '/help', title: 'Help Center & FAQs', category: 'Support', description: 'Frequently asked questions, troubleshooting, and support documentation' },
  { path: '/safety', title: 'Solar Safety Guidelines', category: 'Support', description: 'Essential electrical safety tips, fake product detection and precautions' },
  { path: '/report-issue', title: 'Report an Issue', category: 'Support', description: 'Submit scam alerts, copyright notices, or platform bugs' },
  { path: '/terms', title: 'Terms of Service', category: 'Legal', description: 'Terms and conditions governing the use of SellSolar marketplace' },
  { path: '/privacy', title: 'Privacy Policy', category: 'Legal', description: 'Information collection, data security, and privacy practices' },
  { path: '/cookies', title: 'Cookie Policy', category: 'Legal', description: 'Details about cookies and tracking technologies used on SellSolar' },
  { path: '/disclaimer', title: 'Disclaimer', category: 'Legal', description: 'Marketplace liability disclaimers, price volatility, and third-party links' },
];

class TabErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('TabErrorBoundary caught:', error, errorInfo);
  }
  componentDidUpdate(prevProps) {
    if (prevProps.activeTab !== this.props.activeTab && this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/30 p-8 text-center space-y-4 my-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <CircleAlert className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Temporary Issue in this Section
            </h3>
            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              This tab encountered an unexpected state. You can retry loading this section or return to Overview.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, error: null })}
              className="btn-primary text-xs px-4 py-2 cursor-pointer"
            >
              Retry Section
            </button>
            {this.props.onReset && (
              <button
                type="button"
                onClick={this.props.onReset}
                className="btn-secondary text-xs px-4 py-2 cursor-pointer"
              >
                Go to Overview
              </button>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function AdminSuperDashboard({
  onBack,
  onNavigateToListing,
  onPostAd,
  onChangePassword,
  initialTab = 'dashboard',
  hasOuterNavbar = false,
}) {
  const {
    user,
    profile,
    isSuperAdmin,
    isAdmin,
    isDealer,
    isCustomer,
    updateUserRole,
    updateProfile,
    signOut,
    toggleUserDisabled,
    deleteUserAccount,
    adminUpdateUserProfile,
  } = useAuth();
  const { showToast } = useToast();
  const { settings, updateSiteSettings, updateHomePageCms } = useSiteSettings();
  const handleGoHome = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (typeof onBack === 'function') {
      try {
        onBack();
      } catch (err) {}
    }
    if (typeof window !== 'undefined') {
      try {
        window.history.pushState({}, '', '/');
      } catch (err) {}
      window.location.href = '/';
    }
  };


  const userEmail = (user?.email || profile?.email || '').toLowerCase().trim();
  const isMasterAdminEmail = userEmail === 'mudassir2k6@gmail.com' || userEmail === 'admin@sellsolar.pk' || userEmail === DEFAULT_ADMIN_EMAIL.toLowerCase();
  const effectiveIsSuperAdmin = Boolean(
    isSuperAdmin ||
    profile?.role === 'super_admin' ||
    profile?.is_super_admin ||
    isMasterAdminEmail ||
    ['admin@sellsolar.pk', 'info@sellsolar.pk', DEFAULT_ADMIN_EMAIL.toLowerCase(), 'mudassirkhan78907890@gmail.com', 'mudassir2k6@gmail.com'].includes(userEmail)
  );
  const effectiveIsAdmin = Boolean(
    effectiveIsSuperAdmin ||
    isAdmin ||
    profile?.role === 'admin' ||
    profile?.is_admin
  );

  const [activeTab, setActiveTab] = useState(initialTab);
  const [initialQuoteKey, setInitialQuoteKey] = useState(null);
  const handleQuickQuotePdf = async (q) => {
    try {
      const savedRef = await downloadAdminQuotationPdf(q);
      showToast?.({ title: 'PDF Downloaded', message: `Saved SellSolar-Cost-Estimate-${savedRef}.pdf`, type: 'success' });
    } catch {
      showToast?.({ title: 'PDF Failed', message: 'Could not generate PDF.', type: 'error' });
    }
  };
  const [usersList, setUsersList] = useState([]);
  const [listingsList, setListingsList] = useState([]);
  const [featureDialog, setFeatureDialog] = useState(null);
  const [inboxMessages, setInboxMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [inboxFilter, setInboxFilter] = useState('all'); // 'all' | 'unread' | 'replied'
  const [inboxSearchQuery, setInboxSearchQuery] = useState('');
  const [syncingInbox, setSyncingInbox] = useState(false);
  const [productFilter, setProductFilter] = useState('all'); // 'all' | 'featured' | 'hot_sell' | 'pending' | 'approved'
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [myAdsFilter, setMyAdsFilter] = useState('all'); // 'all' | 'active' | 'sold' | 'pending' | 'featured' | 'deleted'
  const [adsScope, setAdsScope] = useState('all'); // 'all' (All Platform Ads) | 'my' (My Personal Ads)
  const [adsSearchQuery, setAdsSearchQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [cmsForm, setCmsForm] = useState({ ...settings });
  const [cmsSaved, setCmsSaved] = useState(false);
  const [isComposing, setIsComposing] = useState(false);
  const [composeForm, setComposeForm] = useState({
    recipientEmail: '',
    subject: '',
    category: 'General Inquiry',
    message: '',
  });

  // Pages & Content CMS State
  const [customPages, setCustomPages] = useState([]);
  useEffect(() => {
    if (!Array.isArray(settings?.customPages)) return;
    setCustomPages(settings.customPages);
    try {
      localStorage.setItem('sellsolar_custom_pages', JSON.stringify(settings.customPages));
    } catch {}
  }, [settings?.customPages]);
  const [pageFilter, setPageFilter] = useState('all'); // 'all' | 'core' | 'marketplace' | 'company' | 'support' | 'legal' | 'custom'
  const [pageSearchQuery, setPageSearchQuery] = useState('');
  const [editingPage, setEditingPage] = useState(null);
  const [pageEditTab, setPageEditTab] = useState('cards'); // 'cards' | 'hero' | 'calculator' | 'seo'
  const [isAddingPage, setIsAddingPage] = useState(false);
  const [pageEditForm, setPageEditForm] = useState({
    title: '',
    description: '',
    heroHeading: '',
    category: 'Core',
    isPublished: true,
    homeCms: null,
  });
  const [newPageForm, setNewPageForm] = useState({
    path: '',
    title: '',
    description: '',
    heroHeading: '',
    category: 'Custom',
  });

  // User Management State
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [userMetricFilter, setUserMetricFilter] = useState('all'); // 'all' | 'signed_in' | 'dealers' | 'admins'
  const [userUniquenessFilter, setUserUniquenessFilter] = useState('all'); // 'all' | 'super_admin' | 'admin' | 'dealer' | 'customer'
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [isSyncingUsers, setIsSyncingUsers] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);


  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Drill-Down & Edit Modal States
  const [drillDownModalOpen, setDrillDownModalOpen] = useState(false);
  const [editingAd, setEditingAd] = useState(null);
  const [drillDownMetric, setDrillDownMetric] = useState('users');
  const [drillDownFilter, setDrillDownFilter] = useState('all');
  const openDrillDown = (metric, filter = 'all') => {
    setDrillDownMetric(metric);
    setDrillDownFilter(filter);
    setDrillDownModalOpen(true);
  };

  // Pure Real Data Mode (Zero Fake Baseline):
  // When active, all simulated traffic, seed demo accounts, and mock equipment listings are 0.
  // Real Installation Leads are strictly preserved and live.
  // Analytics Date-wise Filtering State
  const [analyticsDateFilter, setAnalyticsDateFilter] = useState('all');
  const [analyticsCustomStart, setAnalyticsCustomStart] = useState('');
  const [analyticsCustomEnd, setAnalyticsCustomEnd] = useState('');

  const [zeroDashboardMode, setZeroDashboardMode] = useState(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('sellsolar_zero_dashboard_mode') !== 'false';
  });

  // Installation Leads live tracking for notification badge
  const [installationRequests, setInstallationRequests] = useState(() => {
    try {
      return getStoredInstallationRequests();
    } catch {
      return [];
    }
  });
  useEffect(() => {
    const loadLeads = () => {
      try {
        setInstallationRequests(getStoredInstallationRequests());
      } catch (e) {}
      fetchInstallationRequests().then((res) => {
        if (Array.isArray(res)) setInstallationRequests(res);
      }).catch(() => {});
    };
    loadLeads();
    if (typeof window !== 'undefined') {
      window.addEventListener('sellsolar_installation_updated', loadLeads);
      return () => window.removeEventListener('sellsolar_installation_updated', loadLeads);
    }
  }, []);

  const pendingLeadsCount = useMemo(() => {
    return installationRequests.filter((r) => r.status === 'pending').length;
  }, [installationRequests]);

  const handleResetEverythingToZeroExceptLeads = () => {
    try {
      // 1. Reset all visitor & product view analytics
      resetAllAnalyticsToZero();
      setAnalyticsTick((p) => p + 1);

      // 2. Clear inbox mock messages (sets to pure [])
      clearInboxMessagesToZero();
      setInboxMessages([]);

      // 3. Clear custom listings from localStorage
      localStorage.removeItem('sellsolar_custom_listings');
      setListingsList([]);

      // 4. Clear any local mock users / roles
      localStorage.removeItem('sellsolar_stored_users');
      localStorage.removeItem('sellsolar_users_roles');

      // 5. Enforce zero dashboard mode
      localStorage.setItem('sellsolar_zero_dashboard_mode', 'true');
      setZeroDashboardMode(true);

      // 6. CRITICAL: NEVER touch sellsolar_install_requests_v2!
      // Real installation leads are 100% preserved.
      const preservedLeads = getStoredInstallationRequests();
      setInstallationRequests(preservedLeads);

      // Reload data cleanly
      loadData();

      showToast({
        title: 'Dashboard Zeroed Out',
        message: `All simulated metrics, visits, inquiries, and mock listings set to 0. Real Installation Leads (${preservedLeads.length}) safely preserved!`,
        type: 'success',
      });
    } catch (err) {
      showToast({ title: 'Error', message: 'Failed to reset dashboard: ' + err.message, type: 'error' });
    }
  };

  // Automatic clean zero initialization as requested by user
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const flag = localStorage.getItem('sellsolar_zero_dashboard_v2');
      if (!flag) {
        resetAllAnalyticsToZero();
        clearInboxMessagesToZero();
        localStorage.setItem('sellsolar_zero_dashboard_mode', 'true');
        localStorage.setItem('sellsolar_zero_dashboard_v2', 'true');
        setZeroDashboardMode(true);
        loadData();
      }
    }
  }, []);

  const [newUserForm, setNewUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Lahore',
    role: 'dealer',
  });

  const [editingPhoneUser, setEditingPhoneUser] = useState(null);
  const [newPhoneNumber, setNewPhoneNumber] = useState('');
  const [newUserCity, setNewUserCity] = useState('Lahore');
  const [confirmDeleteUser, setConfirmDeleteUser] = useState(null);
  const [isSubmittingUserAction, setIsSubmittingUserAction] = useState(false);

  const resolveActivePhone = useCallback(() => {
    const pMap = getUserPhonesMap();
    const activeEmail = (user?.email || profile?.email || '').toLowerCase();
    const activeId = user?.id || profile?.id;
    return (
      (activeEmail && pMap[activeEmail]) ||
      (activeId && pMap[activeId]) ||
      (activeId && pMap[String(activeId).toLowerCase()]) ||
      profile?.phone ||
      user?.user_metadata?.phone ||
      ''
    );
  }, [user, profile]);

  const resolveActiveCity = useCallback(() => {
    const isOwner = (user?.email || profile?.email || '').toLowerCase() === 'mudassir2k6@gmail.com';
    return profile?.city || user?.user_metadata?.city || (isOwner ? 'Lahore' : '');
  }, [user, profile]);

  const [profileForm, setProfileForm] = useState({
    fullName: profile?.full_name || user?.user_metadata?.full_name || '',
    phone: '',
    city: 'Lahore',
    businessName: profile?.business_name || '',
    showroomAddress: profile?.showroom_address || '',
  });

  useEffect(() => {
    if (profile || user) {
      const activePhone = resolveActivePhone();
      const activeCity = resolveActiveCity();
      setProfileForm((prev) => ({
        ...prev,
        fullName: profile?.full_name || user?.user_metadata?.full_name || prev.fullName || '',
        phone: activePhone || prev.phone || '',
        city: activeCity || prev.city || 'Lahore',
        businessName: profile?.business_name || prev.businessName || '',
        showroomAddress: profile?.showroom_address || prev.showroomAddress || '',
      }));
    }
  }, [profile, user, resolveActivePhone, resolveActiveCity]);

  // Compute user's personal ads (strict ownership + fingerprint dedupe; exclude soft-deleted from main counts)
  const myAdsAll = useMemo(() => {
    if (!user) return [];
    return dedupeSellerAds(
      listingsList.filter((item) => listingBelongsToUser(item, user, profile))
    );
  }, [listingsList, user, profile]);

  const myAds = useMemo(
    () => myAdsAll.filter((item) => !isListingSoftDeleted(item)),
    [myAdsAll]
  );

  const myDeletedAds = useMemo(
    () => myAdsAll.filter((item) => isListingSoftDeleted(item)),
    [myAdsAll]
  );

  const isListingActiveForCount = (ad) => {
    if (!ad || isListingSoftDeleted(ad)) return false;
    const st = String(ad.status || '').toLowerCase();
    if (ad.is_ad_disabled || ad.is_sold || st === 'disabled' || st === 'inactive' || st === 'draft' || st === 'rejected') {
      return false;
    }
    return true;
  };

  const activePlatformAdsCount = useMemo(
    () => (listingsList || []).filter(isListingActiveForCount).length,
    [listingsList]
  );

  const activeMyAdsCount = useMemo(
    () => (myAds || []).filter(isListingActiveForCount).length,
    [myAds]
  );

  // Load users, listings, inquiries
  const loadData = async () => {
    // 1. Users Map
    const usersMap = new Map();
    const phoneMap = getUserPhonesMap();
    const cityMap = getUserCitiesMap();
    const disabledUsersMap = getDisabledUsers();
    const deletedUsersMap = getDeletedUsers();

    // 1A. Fetch registered profiles directly from Supabase DB (Primary Source of Truth)
    let fetchedSupabaseProfiles = false;
    if (isSupabaseConfigured()) {
      try {
        const { data: remoteProfiles, error } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && Array.isArray(remoteProfiles) && remoteProfiles.length > 0) {
          fetchedSupabaseProfiles = true;
          let tombstoneCleaned = false;
          remoteProfiles.forEach((rp) => {
            const mapKey = (rp.email || rp.id || '').toLowerCase();
            const rpId = (rp.id || '').toLowerCase();
            const rpEmail = (rp.email || '').toLowerCase();
            const rpPhone = (rp.phone || '').replace(/\D/g, '');

            // Database Reconciliation: If user is actively present in Supabase Cloud DB,
            // clean any stale deleted tombstones from browser localStorage
            if (deletedUsersMap[mapKey]) { delete deletedUsersMap[mapKey]; tombstoneCleaned = true; }
            if (deletedUsersMap[rpId]) { delete deletedUsersMap[rpId]; tombstoneCleaned = true; }
            if (rpEmail && deletedUsersMap[rpEmail]) { delete deletedUsersMap[rpEmail]; tombstoneCleaned = true; }
            if (rpPhone && deletedUsersMap[rpPhone]) { delete deletedUsersMap[rpPhone]; tombstoneCleaned = true; }
            if (rp.phone && deletedUsersMap[rp.phone]) { delete deletedUsersMap[rp.phone]; tombstoneCleaned = true; }

            const isDisabled = Boolean(
              disabledUsersMap[mapKey]?.is_disabled ||
              disabledUsersMap[rpId]?.is_disabled ||
              (rpEmail && disabledUsersMap[rpEmail]?.is_disabled) ||
              (rpPhone && disabledUsersMap[rpPhone]?.is_disabled) ||
              rp.is_disabled ||
              rp.status === 'disabled'
            );

            const isSuperAdmRow =
              rpEmail === DEFAULT_ADMIN_EMAIL.toLowerCase() ||
              rpEmail === 'mudassir2k6@gmail.com' ||
              Boolean(rp.is_super_admin) ||
              rp.role === 'super_admin';

            usersMap.set(mapKey, {
              id: rp.id,
              email: rp.email || '',
              name: rp.full_name || rp.username || (rp.email ? rp.email.split('@')[0] : 'User'),
              phone: rp.phone || phoneMap[mapKey] || phoneMap[rpId] || '',
              city: cityMap[mapKey] || cityMap[rpId] || rp.city || '',
              role: isSuperAdmRow
                ? 'super_admin'
                : (rp.account_type === 'admin' || rp.is_admin || rp.role === 'admin'
                    ? 'admin'
                    : (rp.account_type === 'dealer' || rp.is_verified_dealer || rp.role === 'dealer'
                        ? 'dealer'
                        : (rp.role || 'customer'))),
              is_verified_dealer: isSuperAdmRow ? false : !!rp.is_verified_dealer,
              account_type: isSuperAdmRow ? 'admin' : (rp.account_type || 'individual'),
              created_at: rp.created_at || '2026-01-01T00:00:00Z',
              is_disabled: isDisabled,
              isCurrentSession: false,
              source: 'supabase_db',
              business_name: rp.business_name || '',
            });
          });
          if (tombstoneCleaned) {
            saveDeletedUsers(deletedUsersMap);
          }
        }
      } catch (sbErr) {
        console.warn('Supabase profiles query error:', sbErr);
      }
    }

    // 1B. Local fallback users ONLY when Cloud DB profiles could not be fetched
    // (Prevents extra stale/localStorage accounts from inflating the live DB user count)
    if (!fetchedSupabaseProfiles) {
      const rawUsers = getStoredUsers();
      Object.entries(rawUsers).forEach(([key, val]) => {
        const p = val.profile || {};
        const u = val.user || {};
        const id = p.id || u.id || key;
        const email = p.email || u.email || (key.includes('@') ? key : '');
        const mapKey = (email || id).toLowerCase();
        const idKey = (id || '').toLowerCase();
        if (deletedUsersMap[mapKey] || deletedUsersMap[idKey]) return;
        if (usersMap.has(mapKey) || (id && usersMap.has(idKey))) return;

        const isDisabled = Boolean(
          disabledUsersMap[mapKey]?.is_disabled ||
          disabledUsersMap[idKey]?.is_disabled ||
          p.is_disabled ||
          val.is_disabled ||
          p.status === 'disabled'
        );

        const resolvedPhone = p.phone || u.user_metadata?.phone || phoneMap[mapKey] || phoneMap[idKey] || '';

        usersMap.set(mapKey, {
          id,
          email,
          name: p.full_name || u.user_metadata?.full_name || p.username || (email ? email.split('@')[0] : key),
          phone: resolvedPhone,
          city: cityMap[mapKey] || cityMap[idKey] || p.city || u.user_metadata?.city || 'Pakistan',
          role: (email || '').toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() ? 'super_admin' : (p.role || (p.is_super_admin ? 'super_admin' : p.is_admin ? 'admin' : p.account_type === 'dealer' || p.is_verified_dealer ? 'dealer' : 'customer')),
          is_verified_dealer: (email || '').toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() ? false : !!p.is_verified_dealer,
          account_type: (email || '').toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() ? 'admin' : (p.account_type || 'individual'),
          created_at: p.created_at || '2026-09-22T14:46:31.615909+00:00',
          is_disabled: isDisabled,
          isCurrentSession: false,
          source: 'local_and_supabase',
        });
      });
    }

    // 1C. Authenticated User Profile (always ensure currently logged in user is represented)
    if (user && (user.email || user.id)) {
      const activeEmail = (user.email || profile?.email || '').toLowerCase();
      const activeId = user.id || profile?.id;
      const activeKey = (activeEmail || activeId || '').toLowerCase();
      if (activeKey && !deletedUsersMap[activeKey]) {
        const effectiveIsSuperAdmin =
          activeEmail === DEFAULT_ADMIN_EMAIL.toLowerCase() ||
          activeEmail === 'mudassir2k6@gmail.com' ||
          isSuperAdmin ||
          profile?.role === 'super_admin';

        const existing = usersMap.get(activeKey) || (activeId && usersMap.get(String(activeId).toLowerCase())) || (activeEmail && usersMap.get(activeEmail));
        const resolvedActivePhone =
          (activeId && phoneMap[activeId]) ||
          (activeEmail && phoneMap[activeEmail]) ||
          profile?.phone ||
          user?.user_metadata?.phone ||
          existing?.phone ||
          '';

        if (existing) {
          existing.isCurrentSession = true;
          if (resolvedActivePhone && !existing.phone) existing.phone = resolvedActivePhone;
          if (profile?.full_name) existing.name = profile.full_name;
        } else {
          usersMap.set(activeKey, {
            id: activeId || DEFAULT_ADMIN_ID,
            email: activeEmail || '',
            name: profile?.full_name || user?.user_metadata?.full_name || (activeEmail ? activeEmail.split('@')[0] : 'You'),
            phone: resolvedActivePhone,
            city: profile?.city || user?.user_metadata?.city || (effectiveIsSuperAdmin ? 'Lahore' : ''),
            role: effectiveIsSuperAdmin ? 'super_admin' : (profile?.role || (isSuperAdmin ? 'super_admin' : isAdmin ? 'admin' : isDealer ? 'dealer' : 'customer')),
            is_verified_dealer: effectiveIsSuperAdmin ? false : (!!profile?.is_verified_dealer || isDealer),
            account_type: effectiveIsSuperAdmin ? 'admin' : (profile?.account_type || 'individual'),
            created_at: profile?.created_at || new Date().toISOString(),
            is_disabled: false,
            isCurrentSession: true,
            source: 'session',
          });
        }
      }
    }

    // 2. Solar Ads & Listings (For Listings Tab ONLY - never inject synthetic accounts into usersMap)
    let fetchedListings = [];
    if (isSupabaseConfigured()) {
      try {
        const { data: remoteListings, error: listErr } = await supabase
          .from('solar_listings')
          .select('*')
          .order('created_at', { ascending: false });
        if (!listErr && Array.isArray(remoteListings) && remoteListings.length > 0) {
          fetchedListings = [...remoteListings];
        }
      } catch (sbListErr) {
        console.warn('Supabase solar_listings query notice:', sbListErr);
      }
    }

    let localListings = [];
    try {
      const rawListings = localStorage.getItem('sellsolar_custom_listings');
      if (rawListings) {
        const parsed = JSON.parse(rawListings);
        if (Array.isArray(parsed) && parsed.length > 0) {
          localListings = isSupabaseConfigured()
            ? parsed.filter((item) => item?.id && isValidUuid(item.id))
            : parsed;
        }
      }
    } catch {}

    fetchedListings = mergeListingsPreferRemote(fetchedListings, localListings);

    if (!zeroDashboardMode && fetchedListings.length === 0) {
      fetchedListings = [...SEED_LISTINGS];
    }

    // Keep soft-deleted ads in state (owner "Deleted Ads" tab).
    // Only hide legacy hard-deleted tombstones that were never soft-deleted in DB.
    const deletedAdsMap = getDeletedAds();
    if (Object.keys(deletedAdsMap).length > 0) {
      fetchedListings = fetchedListings.filter((item) => {
        if (isListingSoftDeleted(item)) return true;
        return !deletedAdsMap[String(item.id)];
      });
    }
    const enrichedListings = fetchedListings.map(l => ({
      ...l,
      // DB column is "featured"; the dashboard UI reads is_featured.
      is_featured: Boolean(l.featured || l.is_featured),
      views: getRealisticAdViews(l),
    }));
    setListingsList(enrichedListings);

    // 3. Installation Requests (For Installation Tab ONLY - never inject synthetic accounts into usersMap)
    let allInstReqs = [];
    try {
      allInstReqs = (await fetchInstallationRequests()) || getStoredInstallationRequests() || [];
    } catch {
      allInstReqs = getStoredInstallationRequests() || [];
    }

    // 4. Enrich existing registered users with missing phones from listings, messages, or installation requests
    try {
      const allInboxMsgs = getInboxMessages() || [];

      usersMap.forEach((uObj) => {
        const uEmail = (uObj.email || '').toLowerCase();
        const uId = uObj.id;

        // Fallback from phoneMap if not yet set
        if (!uObj.phone && phoneMap) {
          if (uEmail && phoneMap[uEmail]) uObj.phone = phoneMap[uEmail];
          else if (uId && phoneMap[uId]) uObj.phone = phoneMap[uId];
        }

        // Fallback from listings
        if (!uObj.phone) {
          const match = fetchedListings.find(
            (l) =>
              (l.seller_email && l.seller_email.toLowerCase() === uEmail) ||
              (l.email && l.email.toLowerCase() === uEmail) ||
              (l.user_id && l.user_id === uId)
          );
          if (match?.seller_phone || match?.phone) {
            uObj.phone = match.seller_phone || match.phone;
          }
        }

        // Fallback from inbox / enquiries
        if (!uObj.phone && Array.isArray(allInboxMsgs)) {
          const matchMsg = allInboxMsgs.find(
            (m) =>
              (m.sender_email && m.sender_email.toLowerCase() === uEmail) ||
              (m.email && m.email.toLowerCase() === uEmail) ||
              (m.sender_id && m.sender_id === uId)
          );
          if (matchMsg?.contact_phone || matchMsg?.phone || matchMsg?.sender_phone) {
            uObj.phone = matchMsg.contact_phone || matchMsg.phone || matchMsg.sender_phone;
          }
        }

        // Fallback from installation requests
        if (!uObj.phone && Array.isArray(allInstReqs)) {
          const matchInst = allInstReqs.find(
            (req) => req.email && req.email.toLowerCase() === uEmail
          );
          if (matchInst?.phone) {
            uObj.phone = matchInst.phone;
          }
        }
      });
    } catch {}

    // 5. Enforce uniqueness: Smart deduplication by both UUID and Email
    const deduplicatedUsers = new Map();
    usersMap.forEach((uObj) => {
      const emailKey = (uObj.email || '').trim().toLowerCase();
      const idKey = (uObj.id || '').trim().toLowerCase();
      const isOwner = emailKey === 'mudassir2k6@gmail.com' || emailKey === 'admin@sellsolar.pk' || idKey === '5a565a87-6891-45b1-b9b5-5c740c2645c0';

      let existingKey = null;
      for (const [key, exist] of deduplicatedUsers.entries()) {
        const existEmail = (exist.email || '').trim().toLowerCase();
        const existId = (exist.id || '').trim().toLowerCase();

        // 1. Owner unification: Merge admin@sellsolar.pk and mudassir2k6@gmail.com into a single owner record
        if (isOwner && (existEmail === 'mudassir2k6@gmail.com' || existEmail === 'admin@sellsolar.pk' || existId === '5a565a87-6891-45b1-b9b5-5c740c2645c0')) {
          existingKey = key;
          break;
        }

        // 2. UUID Match: If both have valid UUID and they match, they are the SAME user!
        if (isValidUuid(uObj.id) && isValidUuid(exist.id) && existId === idKey) {
          existingKey = key;
          break;
        }

        // 3. Email Match
        if (emailKey && existEmail && emailKey === existEmail) {
          existingKey = key;
          break;
        }
      }

      if (existingKey) {
        const exist = deduplicatedUsers.get(existingKey);
        if (isOwner) {
          exist.email = 'mudassir2k6@gmail.com';
          exist.name = 'mudassir nisar';
          exist.phone = '0334-5453761';
          exist.role = 'super_admin';
          exist.account_type = 'admin';
          exist.is_admin = true;
          exist.is_super_admin = true;
          if (uObj.isCurrentSession) exist.isCurrentSession = true;
          return;
        }

        if (!exist.phone && uObj.phone) exist.phone = uObj.phone;
        if (isValidUuid(uObj.id) && !isValidUuid(exist.id)) exist.id = uObj.id;
        if (uObj.isCurrentSession) exist.isCurrentSession = true;
        if (uObj.role === 'dealer' || uObj.is_verified_dealer) {
          exist.role = 'dealer';
          exist.is_verified_dealer = true;
        }
        if (uObj.is_disabled !== undefined) {
          exist.is_disabled = uObj.is_disabled;
        }
        return;
      }

      if (isOwner) {
        uObj.email = 'mudassir2k6@gmail.com';
        uObj.name = 'mudassir nisar';
        uObj.phone = '0334-5453761';
        uObj.role = 'super_admin';
        uObj.account_type = 'admin';
        uObj.is_admin = true;
        uObj.is_super_admin = true;
      }

      const primaryKey = (isValidUuid(uObj.id) ? uObj.id : (uObj.email || uObj.id)).toLowerCase();
      deduplicatedUsers.set(primaryKey, uObj);
    });

    setUsersList(Array.from(deduplicatedUsers.values()));

    // 3. Inbox
    setInboxMessages(getInboxMessages());
    if (typeof window !== 'undefined') {
      fetchSharedInboxMessages().then((msgs) => {
        if (msgs && msgs.length > 0) setInboxMessages(msgs);
      }).catch(() => {});
    }

    // 4. Custom Pages & CMS — cloud settings win over this browser's local copy
    try {
      const fromSettings = settings?.customPages;
      if (Array.isArray(fromSettings)) {
        setCustomPages(fromSettings);
        localStorage.setItem('sellsolar_custom_pages', JSON.stringify(fromSettings));
      } else {
        const rawPages = localStorage.getItem('sellsolar_custom_pages');
        if (rawPages) setCustomPages(JSON.parse(rawPages));
      }
    } catch {}
  };

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    loadData();
    const handleInboxUpdate = () => setInboxMessages(getInboxMessages());
    const handleUsersUpdate = () => loadData();
    const handleStorageChange = (e) => {
      if (e.key === 'sellsolar_inbox_messages' || !e.key) {
        setInboxMessages(getInboxMessages());
      }
      if (e.key === 'sellsolar_custom_pages' || e.key === 'sellsolar_settings' || e.key === 'sellsolar_site_settings' || e.key === 'sellsolar_users_roles') {
        loadData();
      }
    };
    window.addEventListener('sellsolar_inbox_updated', handleInboxUpdate);
    window.addEventListener('sellsolar_users_updated', handleUsersUpdate);
    window.addEventListener('sellsolar_auth_updated', handleUsersUpdate);

    // Auto-refresh every 30s to sync DB additions/deletions
    const _dbRefreshTimer = setInterval(() => { loadData(); }, 30000);
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('sellsolar_inbox_updated', handleInboxUpdate);
      window.removeEventListener('sellsolar_users_updated', handleUsersUpdate);
      window.removeEventListener('sellsolar_auth_updated', handleUsersUpdate);
      clearInterval(_dbRefreshTimer);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    if (activeTab === 'inbox') {
      setInboxMessages(getInboxMessages());
      fetchSharedInboxMessages().then((msgs) => {
        if (msgs && msgs.length > 0) setInboxMessages(msgs);
      }).catch(() => {});
    }
  }, [activeTab]);

  useEffect(() => {
    setCmsForm({
      ...settings,
      advertisementSettings: settings?.advertisementSettings,
    });
  }, [settings]);

  // Analytics summary with live event listener
  const [analyticsTick, setAnalyticsTick] = useState(0);
  const [quotationDownloads, setQuotationDownloads] = useState([]);
  const knownQuoteKeysRef = useRef(null);

  const loadQuotes = useCallback(async () => {
    if (!effectiveIsAdmin) {
      setQuotationDownloads([]);
      return [];
    }
    try {
      const res = await fetchAdminQuotationDownloads();
      const items = Array.isArray(res?.items) ? res.items : [];
      setQuotationDownloads(items);

      if (knownQuoteKeysRef.current === null) {
        knownQuoteKeysRef.current = new Set(items.map((it) => getQuotationKey(it)).filter(Boolean));
        return items;
      }

      const newlyArrived = items.filter((it) => {
        const k = getQuotationKey(it);
        return k && !knownQuoteKeysRef.current.has(k) && isQuotationUnread(it);
      });
      items.forEach((it) => {
        const k = getQuotationKey(it);
        if (k) knownQuoteKeysRef.current.add(k);
      });

      if (newlyArrived.length > 0 && effectiveIsAdmin) {
        const latest = newlyArrived[0];
        showToast({
          title: `New Solar Quotation (${latest.system_kw || '?'} kW)`,
          message: `${latest.customer_name || 'Customer'} (${latest.customer_phone || 'No phone'}) — ${latest.city || 'Pakistan'} · ${formatPrice(latest.total_amount || 0)}`,
          type: 'info',
        });
      }
      return items;
    } catch {
      return [];
    }
  }, [effectiveIsAdmin, showToast]);

  const unreadQuotationsCount = useMemo(
    () => quotationDownloads.filter((q) => isQuotationUnread(q)).length,
    [quotationDownloads]
  );

  const latestUnreadQuote = useMemo(
    () => quotationDownloads.find((q) => isQuotationUnread(q)) || quotationDownloads[0] || null,
    [quotationDownloads]
  );

  useEffect(() => {
    loadQuotes();
    if (typeof window === 'undefined') return undefined;

    const handleStorageSync = (e) => {
      if (!e.key || e.key === QUOTATION_DOWNLOADS_KEY || e.key === QUOTATION_SEEN_MAP_KEY) {
        loadQuotes();
      }
    };
    window.addEventListener(QUOTATION_DOWNLOAD_EVENT, loadQuotes);
    window.addEventListener('sellsolar_inbox_updated', loadQuotes);
    window.addEventListener('storage', handleStorageSync);

    const pollTimer = setInterval(loadQuotes, 20000);

    let realtimeChannel = null;
    if (effectiveIsAdmin && isSupabaseConfigured() && supabase) {
      try {
        realtimeChannel = supabase
          .channel('admin-quotation-alerts')
          .on(
            'postgres_changes',
            { event: 'INSERT', schema: 'public', table: 'quotation_downloads' },
            () => loadQuotes()
          )
          .on(
            'postgres_changes',
            { event: 'INSERT', schema: 'public', table: 'enquiries' },
            (payload) => {
              if (!payload?.new?.category || payload.new.category === 'Solar Quotation') {
                loadQuotes();
              }
            }
          )
          .subscribe();
      } catch {
        /* realtime optional fallback */
      }
    }

    return () => {
      window.removeEventListener(QUOTATION_DOWNLOAD_EVENT, loadQuotes);
      window.removeEventListener('sellsolar_inbox_updated', loadQuotes);
      window.removeEventListener('storage', handleStorageSync);
      clearInterval(pollTimer);
      if (realtimeChannel && supabase) {
        try {
          supabase.removeChannel(realtimeChannel);
        } catch {}
      }
    };
  }, [loadQuotes, effectiveIsAdmin]);
  useEffect(() => {
    const handleAnalyticsUpdate = () => {
      setAnalyticsTick((prev) => prev + 1);
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('sellsolar_analytics_updated', handleAnalyticsUpdate);
      return () => window.removeEventListener('sellsolar_analytics_updated', handleAnalyticsUpdate);
    }
  }, []);

  const analytics = useMemo(
    () => getAnalyticsSummary(listingsList, analyticsDateFilter, analyticsCustomStart, analyticsCustomEnd),
    [listingsList, analyticsTick, analyticsDateFilter, analyticsCustomStart, analyticsCustomEnd]
  );

  // Uniqueness & Phone Metrics for Filters
  const userStats = useMemo(() => {
    const phoneCounts = {};
    const emailCounts = {};
    usersList.forEach((u) => {
      const p = (u.phone || '').trim().replace(/\D/g, '');
      if (p) phoneCounts[p] = (phoneCounts[p] || 0) + 1;
      const em = (u.email || '').trim().toLowerCase();
      if (em) emailCounts[em] = (emailCounts[em] || 0) + 1;
    });

    const uniquePhones = Object.keys(phoneCounts).length;
    const uniqueEmails = Object.keys(emailCounts).length;
    const duplicatePhones = usersList.filter((u) => {
      const p = (u.phone || '').trim().replace(/\D/g, '');
      return p && phoneCounts[p] > 1;
    }).length;
    const missingPhones = usersList.filter((u) => !(u.phone || '').trim()).length;

    return {
      uniquePhones,
      uniqueEmails,
      duplicatePhones,
      missingPhones,
    };
  }, [usersList]);

  // Filtered Users List with Role, Search, Uniqueness, and Metric Card filter
  const filteredUsersList = useMemo(() => {
    let list = usersList.filter((u) => {
      // Metric Card Quick Filter
      if (userMetricFilter === 'signed_in') {
        const isSelf = Boolean(u.isCurrentSession || (user?.email && (u.email || '').toLowerCase() === user.email.toLowerCase()));
        if (!isSelf) return false;
      } else if (userMetricFilter === 'dealers') {
        if (u.role !== 'dealer' && !u.is_verified_dealer) return false;
      } else if (userMetricFilter === 'admins') {
        if (u.role !== 'super_admin' && u.role !== 'admin') return false;
      }

      // Role filter check
      if (userRoleFilter === 'admin_all') {
        if (u.role !== 'super_admin' && u.role !== 'admin') return false;
      } else if (userRoleFilter !== 'all' && u.role !== userRoleFilter) {
        return false;
      }

      if (!userSearchQuery) return true;
      const q = userSearchQuery.toLowerCase().trim();
      const qDigits = q.replace(/\D/g, '');
      const userPhoneDigits = (u.phone || '').replace(/\D/g, '');
      const phoneMatched = (u.phone || '').toLowerCase().includes(q) || (qDigits.length >= 3 && userPhoneDigits.includes(qDigits));
      return (
        (u.name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        phoneMatched ||
        (u.city || '').toLowerCase().includes(q) ||
        (u.id || '').toLowerCase().includes(q)
      );
    });

    if (userUniquenessFilter === 'unique_numbers') {
      const seenPhones = new Set();
      list = list.filter((u) => {
        const cleanP = (u.phone || '').trim().replace(/\D/g, '');
        if (!cleanP) return false;
        if (seenPhones.has(cleanP)) return false;
        seenPhones.add(cleanP);
        return true;
      });
    } else if (userUniquenessFilter === 'unique_emails') {
      const seenEmails = new Set();
      list = list.filter((u) => {
        const cleanE = (u.email || '').trim().toLowerCase();
        if (!cleanE) return true;
        if (seenEmails.has(cleanE)) return false;
        seenEmails.add(cleanE);
        return true;
      });
    } else if (userUniquenessFilter === 'duplicate_numbers') {
      const phoneCounts = {};
      usersList.forEach((u) => {
        const cleanP = (u.phone || '').trim().replace(/\D/g, '');
        if (cleanP) phoneCounts[cleanP] = (phoneCounts[cleanP] || 0) + 1;
      });
      list = list.filter((u) => {
        const cleanP = (u.phone || '').trim().replace(/\D/g, '');
        return cleanP && phoneCounts[cleanP] > 1;
      });
    } else if (userUniquenessFilter === 'missing_phone') {
      list = list.filter((u) => !(u.phone || '').trim());
    }

    return [...list].sort((a, b) => {
      const ta = a?.created_at ? new Date(a.created_at).getTime() : 0;
      const tb = b?.created_at ? new Date(b.created_at).getTime() : 0;
      return (Number.isFinite(tb) ? tb : 0) - (Number.isFinite(ta) ? ta : 0);
    });
  }, [usersList, userRoleFilter, userSearchQuery, userUniquenessFilter, userMetricFilter, user]);

  // Handle User Role Change
  const handleRoleChange = async (userIdOrEmail, newRole) => {
    const isOwner = (userIdOrEmail || '').toLowerCase() === 'mudassir2k6@gmail.com';
    if (isOwner) {
      showToast({
        title: 'Action Not Allowed',
        message: 'The Platform Owner (mudassir2k6@gmail.com) role cannot be changed.',
        type: 'error',
      });
      return;
    }
    try {
      // Optimistic update
      setUsersList((prev) =>
        prev.map((u) => {
          const match =
            u.id === userIdOrEmail ||
            (u.email && u.email.toLowerCase() === (userIdOrEmail || '').toLowerCase());
          if (match) {
            return {
              ...u,
              role: newRole,
              is_verified_dealer: newRole === 'dealer',
              account_type: newRole === 'dealer' ? 'dealer' : newRole === 'admin' || newRole === 'super_admin' ? 'admin' : 'individual',
            };
          }
          return u;
        })
      );
      if (updateUserRole) {
        await updateUserRole(userIdOrEmail, newRole);
      }
      if (newRole === 'dealer') {
        try {
          const { upsertDealerToDatabase } = await import('../data/seedDealers');
          const target = usersList.find(
            (u) =>
              u.id === userIdOrEmail ||
              (u.email && u.email.toLowerCase() === (userIdOrEmail || '').toLowerCase())
          );
          if (target) {
            await upsertDealerToDatabase({
              id: target.id || userIdOrEmail,
              business_name: target.business_name || target.full_name || target.name || 'Solar Dealer',
              full_name: target.full_name || target.name || 'Authorized Representative',
              phone: target.phone || '',
              email: target.email || '',
              city: target.city || 'Pakistan',
              business_address: target.business_address || '',
              is_verified_dealer: true,
              registration_source: 'manual_admin',
              registered_by_display: 'Admin Role Assignment',
              tier: 'Verified Dealer',
              created_at: target.created_at || new Date().toISOString(),
            });
            window.dispatchEvent(new Event('sellsolar_dealers_updated'));
          }
        } catch (dealerSyncErr) {
          console.warn('Dealer directory sync notice:', dealerSyncErr);
        }
      }
      await loadData();
      showToast({
        title: 'Role Updated',
        message: `Assigned role updated to ${newRole.toUpperCase()}${newRole === 'dealer' ? ' — also listed in Dealers directory' : ''}.`,
        type: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Update Failed',
        message: err.message || 'Could not update role.',
        type: 'error',
      });
    }
  };

  // 1-Click Export Users Directory to CSV
  const handleExportUsersCSV = () => {
    const list = filteredUsersList && filteredUsersList.length > 0 ? filteredUsersList : usersList || [];
    if (!list || list.length === 0) {
      showToast({
        title: 'Export Info',
        message: 'No users found to export.',
        type: 'info',
      });
      return;
    }
    const headers = ['User ID', 'Name', 'Email', 'Phone', 'City', 'Account Type', 'Role', 'Status'];
    const rows = list.map((u) => [
      `"${u.id || ''}"`,
      `"${(u.name || '').replace(/"/g, '""')}"`,
      `"${(u.email || '').replace(/"/g, '""')}"`,
      `"${u.phone || ''}"`,
      `"${(u.city || '').replace(/"/g, '""')}"`,
      `"${u.account_type || ''}"`,
      `"${u.role || ''}"`,
      `"${u.is_disabled ? 'Disabled' : 'Active'}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sellsolar-users-directory-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast({
      title: 'Export Complete',
      message: `${list.length} users successfully exported to CSV spreadsheet.`,
      type: 'success',
    });
  };

    // Dedicated Supabase DB Users Sync
  const handleSyncDatabaseUsers = async () => {
    try {
      setIsSyncingUsers(true);
      if (typeof saveDeletedUsers === 'function') {
        saveDeletedUsers({});
      }
      await loadData();
      showToast({
        title: 'Database Synced',
        message: 'All registered profiles synced directly from Supabase Cloud DB.',
        type: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Sync Notice',
        message: err.message || 'Database sync completed.',
        type: 'info',
      });
    } finally {
      setIsSyncingUsers(false);
    }
  };

  // Create or add new user directly from Admin (with Supabase insert + optimistic UI)
  const handleCreateNewUser = async (e) => {
    e?.preventDefault();
    const name = (newUserForm.name || '').trim();
    const email = (newUserForm.email || '').trim().toLowerCase();
    const phone = (newUserForm.phone || '').trim();
    const city = (newUserForm.city || 'Lahore').trim();
    const role = newUserForm.role || 'dealer';

    if (!name || (!email && !phone)) {
      showToast({ title: 'Required Details', message: 'Please provide user name and at least an email or phone number.', type: 'error' });
      return;
    }

    const cleanMail = email || name.toLowerCase().replace(/[^a-z0-9]/g, '') + '@sellsolar.pk';
    const cleanPhoneDigits = phone ? phone.replace(/\D/g, '') : '';

    // Uniqueness Check 1: Check existing users in current dashboard
    if (cleanMail) {
      const emailConflict = usersList.find(
        (u) => u.email && u.email.toLowerCase() === cleanMail
      );
      if (emailConflict) {
        showToast({
          title: 'Duplicate Email Address',
          message: `The email "${cleanMail}" is already assigned to "${emailConflict.name || 'User'}". A 2nd user cannot be created with the same email.`,
          type: 'error',
        });
        return;
      }
    }

    if (cleanPhoneDigits && cleanPhoneDigits.length >= 10) {
      const phoneConflict = usersList.find(
        (u) => u.phone && u.phone.replace(/\D/g, '') === cleanPhoneDigits
      );
      if (phoneConflict) {
        showToast({
          title: 'Duplicate Mobile Number',
          message: `The mobile number "${phone}" is already assigned to "${phoneConflict.name || phoneConflict.email}". A 2nd user cannot be created with the same mobile number.`,
          type: 'error',
        });
        return;
      }
    }

    // Uniqueness Check 2: Check live database via contact_already_exists RPC
    if (isSupabaseConfigured() && (cleanMail || cleanPhoneDigits)) {
      try {
        const { data: contactCheck } = await supabase.rpc('contact_already_exists', {
          p_email: cleanMail,
          p_phone: cleanPhoneDigits,
        });
        const checkResult = Array.isArray(contactCheck) ? contactCheck[0] : contactCheck;
        if (checkResult?.email_exists) {
          showToast({
            title: 'Duplicate Email Address',
            message: `The email "${cleanMail}" is already registered in the database. Please enter a different email.`,
            type: 'error',
          });
          return;
        }
        if (checkResult?.phone_exists) {
          showToast({
            title: 'Duplicate Mobile Number',
            message: `The mobile number "${phone}" is already registered in the database. Please enter a different phone number.`,
            type: 'error',
          });
          return;
        }
      } catch (dbCheckErr) {
        console.warn('Database uniqueness check notice:', dbCheckErr);
      }
    }
    const newUserId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : ('admin_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8));

    try {
      const optimisticUser = {
        id: newUserId, email: cleanMail, name, full_name: name, phone, city, role,
        account_type: role === 'dealer' ? 'dealer' : (role === 'admin' || role === 'super_admin') ? 'admin' : 'individual',
        is_verified_dealer: role === 'dealer',
        is_admin: role === 'admin' || role === 'super_admin',
        created_at: new Date().toISOString(),
        is_disabled: false, isCurrentSession: false, source: 'admin_created',
      };
      setUsersList((prev) => {
        if (prev.some((u) => cleanMail && u.email?.toLowerCase() === cleanMail)) return prev;
        return [optimisticUser, ...prev];
      });
      if (isSupabaseConfigured()) {
        try {
          const { error: ie } = await supabase.from('profiles').upsert(
            { id: newUserId, email: cleanMail, full_name: name, phone: phone || null, city: city || null,
              account_type: optimisticUser.account_type, is_admin: optimisticUser.is_admin,
              is_verified_dealer: optimisticUser.is_verified_dealer, created_at: optimisticUser.created_at },
            { onConflict: 'email', ignoreDuplicates: false }
          );
          if (ie) console.warn('[AdminDashboard] Supabase insert notice:', ie.message);
        } catch (sbErr) { console.warn('[AdminDashboard] Supabase insert error:', sbErr); }
      }
      if (updateUserRole) await updateUserRole(cleanMail, role).catch(() => {});
      if (role === 'dealer') {
        try {
          const { upsertDealerToDatabase } = await import('../data/seedDealers');
          await upsertDealerToDatabase({
            id: newUserId,
            business_name: name,
            full_name: name,
            phone: phone || '',
            email: cleanMail,
            city: city || 'Pakistan',
            is_verified_dealer: true,
            registration_source: 'manual_admin',
            registered_by_display: 'Admin Created Dealer',
            tier: 'Verified Dealer',
            created_at: optimisticUser.created_at,
          });
          window.dispatchEvent(new Event('sellsolar_dealers_updated'));
        } catch (dealerSyncErr) {
          console.warn('New dealer directory sync notice:', dealerSyncErr);
        }
      }
      const localUsers = getStoredUsers();
      const ek = Object.keys(localUsers).find(
        (k) => k.toLowerCase() === cleanMail || localUsers[k]?.profile?.email?.toLowerCase() === cleanMail
      );
      const uk = ek || cleanMail;
      if (localUsers[uk]) {
        localUsers[uk].profile = { ...localUsers[uk].profile, full_name: name, phone, city };
      } else {
        localUsers[uk] = {
          user: { id: newUserId, email: cleanMail },
          profile: { id: newUserId, email: cleanMail, full_name: name, phone, city,
            account_type: optimisticUser.account_type, is_admin: optimisticUser.is_admin,
            is_verified_dealer: optimisticUser.is_verified_dealer, created_at: optimisticUser.created_at },
        };
      }
      saveStoredUsers(localUsers);
      await loadData();
      setIsAddingUser(false);
      setNewUserForm({ name: '', email: '', phone: '', city: 'Lahore', role: 'dealer' });
      showToast({ title: 'User Added', message: name + ' added as ' + role.toUpperCase() + ' and saved to database.', type: 'success' });
    } catch (err) {
      setUsersList((prev) => prev.filter((u) => u.id !== newUserId));
      showToast({ title: 'Error', message: err.message, type: 'error' });
    }
  };

  // Toggle User Disabled / Enabled Status
  const handleToggleUserStatus = async (targetUser, shouldDisable) => {
    if (isSubmittingUserAction) return;
    const targetIdentifier = targetUser.id || targetUser.email;
    const isOwner = (targetUser.email || '').toLowerCase() === 'mudassir2k6@gmail.com';
    if (isOwner) {
      showToast({
        title: 'Action Not Allowed',
        message: 'The Platform Owner account (mudassir2k6@gmail.com) cannot be disabled.',
        type: 'error',
      });
      return;
    }

    try {
      setIsSubmittingUserAction(true);
      const uId = (targetUser.id || '').trim().toLowerCase();
      const uEmail = (targetUser.email || '').trim().toLowerCase();

      // 1. Direct registry update in disabled map for both ID and Email
      const disabledMap = getDisabledUsers();
      if (shouldDisable) {
        if (uId) disabledMap[uId] = { is_disabled: true, disabled: true, updatedAt: new Date().toISOString() };
        if (uEmail) disabledMap[uEmail] = { is_disabled: true, disabled: true, updatedAt: new Date().toISOString() };
      } else {
        if (uId) delete disabledMap[uId];
        if (uEmail) delete disabledMap[uEmail];
      }
      if (typeof saveDisabledUsers === 'function') {
        saveDisabledUsers(disabledMap);
      }

      // 2. Optimistic update in React state
      setUsersList((prev) =>
        prev.map((u) => {
          const match =
            (uId && (u.id || '').toLowerCase() === uId) ||
            (uEmail && (u.email || '').toLowerCase() === uEmail);
          if (match) {
            return { ...u, is_disabled: shouldDisable };
          }
          return u;
        })
      );

      // 3. Delegate to toggleUserDisabled in AuthContext
      if (typeof toggleUserDisabled === 'function') {
        await toggleUserDisabled(targetIdentifier, shouldDisable).catch(() => {});
      }

      await loadData();
      showToast({
        title: shouldDisable ? 'Account Disabled' : 'Account Enabled',
        message: `${targetUser.name || targetUser.email} has been ${shouldDisable ? 'disabled / suspended' : 're-enabled and activated'}.`,
        type: shouldDisable ? 'warning' : 'success',
      });
    } catch (err) {
      await loadData();
      showToast({
        title: 'Action Failed',
        message: err.message || 'Could not update user status.',
        type: 'error',
      });
    } finally {
      setIsSubmittingUserAction(false);
    }
  };

  // Permanently Delete User Account
  const handleConfirmDeleteUser = async () => {
    if (!confirmDeleteUser || isSubmittingUserAction) return;
    const targetUser = confirmDeleteUser;
    const targetIdentifier = targetUser.id || targetUser.email;
    const isOwner = (targetUser.email || '').toLowerCase() === 'mudassir2k6@gmail.com';
    if (isOwner) {
      showToast({
        title: 'Action Not Allowed',
        message: 'The Platform Owner account (mudassir2k6@gmail.com) cannot be deleted.',
        type: 'error',
      });
      setConfirmDeleteUser(null);
      return;
    }

    try {
      setIsSubmittingUserAction(true);
      // Optimistic update - filter out user by all known identifiers
      const targetId = (targetUser.id || '').toLowerCase();
      const targetEmail = (targetUser.email || '').toLowerCase();
      const targetPhone = (targetUser.phone || '').replace(/\D/g, '');

      setUsersList((prev) =>
        prev.filter((u) => {
          const uId = (u.id || '').toLowerCase();
          const uEmail = (u.email || '').toLowerCase();
          const uPhone = (u.phone || '').replace(/\D/g, '');
          if (targetId && uId === targetId) return false;
          if (targetEmail && uEmail === targetEmail) return false;
          if (targetPhone && uPhone === targetPhone) return false;
          return true;
        })
      );

      if (deleteUserAccount) {
        await deleteUserAccount(targetIdentifier, targetUser);
      }

      setConfirmDeleteUser(null);
      await loadData();
      showToast({
        title: 'Account Deleted',
        message: `Account for ${targetUser.name || targetUser.email || targetUser.phone} has been permanently deleted.`,
        type: 'success',
      });
    } catch (err) {
      await loadData();
      showToast({
        title: 'Delete Failed',
        message: err.message || 'Could not delete user account.',
        type: 'error',
      });
    } finally {
      setIsSubmittingUserAction(false);
    }
  };

  // Open Edit User Contact & Location Modal
  const handleOpenEditPhone = (targetUser) => {
    setEditingPhoneUser(targetUser);
    setNewPhoneNumber(targetUser.phone || '');
    const isSelf =
      (user?.id && targetUser.id === user.id) ||
      (user?.email && targetUser.email && targetUser.email.toLowerCase() === user.email.toLowerCase()) ||
      (targetUser.email && targetUser.email.toLowerCase() === 'mudassir2k6@gmail.com');
    const cityMap = getUserCitiesMap();
    const resolvedTargetCity =
      (targetUser.id && cityMap[targetUser.id]) ||
      (targetUser.email && cityMap[targetUser.email.toLowerCase()]) ||
      targetUser.city ||
      (isSelf ? (profileForm.city || profile?.city) : null) ||
      'Lahore';
    setNewUserCity(resolvedTargetCity);
  };

  // Save Updated User Phone and Location
  const handleSaveUserPhone = async (e) => {
    e?.preventDefault();
    if (!editingPhoneUser) return;
    const targetIdentifier = editingPhoneUser.id || editingPhoneUser.email;
    const cleanPhone = newPhoneNumber.trim();
    const cleanCity = newUserCity.trim() || 'Lahore';
    const cleanPhoneDigits = cleanPhone.replace(/\D/g, '');

    // Uniqueness Check: Ensure another user does not already use this mobile number
    if (cleanPhoneDigits && cleanPhoneDigits.length >= 10) {
      const conflict = usersList.find(
        (u) =>
          u.id !== editingPhoneUser.id &&
          u.email?.toLowerCase() !== editingPhoneUser.email?.toLowerCase() &&
          u.phone &&
          u.phone.replace(/\D/g, '') === cleanPhoneDigits
      );
      if (conflict) {
        showToast({
          title: 'Duplicate Mobile Number',
          message: `This mobile number (${cleanPhone}) is already assigned to "${conflict.name || conflict.email}". A 2nd user cannot have the same mobile number.`,
          type: 'error',
        });
        return;
      }
    }

    try {
      setIsSubmittingUserAction(true);

      // 1. Immediately save to persistent user phones map across ALL keys
      const pMap = getUserPhonesMap();
      if (editingPhoneUser.id) {
        pMap[editingPhoneUser.id] = cleanPhone;
        pMap[String(editingPhoneUser.id).toLowerCase()] = cleanPhone;
      }
      if (editingPhoneUser.email) {
        pMap[editingPhoneUser.email.toLowerCase()] = cleanPhone;
      }
      saveUserPhonesMap(pMap);

      // 2. Immediately save to persistent user cities map across ALL keys
      const cMap = getUserCitiesMap();
      if (editingPhoneUser.id) {
        cMap[editingPhoneUser.id] = cleanCity;
        cMap[String(editingPhoneUser.id).toLowerCase()] = cleanCity;
      }
      if (editingPhoneUser.email) {
        cMap[editingPhoneUser.email.toLowerCase()] = cleanCity;
      }
      saveUserCitiesMap(cMap);

      // 3. Immediately update in local stored users
      const localUsers = getStoredUsers();
      let foundLocal = false;
      for (const [k, v] of Object.entries(localUsers)) {
        const p = v.profile || {};
        const u = v.user || {};
        const match =
          (editingPhoneUser.id && (k.toLowerCase() === String(editingPhoneUser.id).toLowerCase() || p.id?.toLowerCase() === String(editingPhoneUser.id).toLowerCase() || u.id?.toLowerCase() === String(editingPhoneUser.id).toLowerCase())) ||
          (editingPhoneUser.email && (k.toLowerCase() === editingPhoneUser.email.toLowerCase() || p.email?.toLowerCase() === editingPhoneUser.email.toLowerCase() || u.email?.toLowerCase() === editingPhoneUser.email.toLowerCase()));
        if (match) {
          v.profile = { ...(v.profile || {}), phone: cleanPhone, city: cleanCity };
          foundLocal = true;
        }
      }
      if (!foundLocal) {
        const storeKey = editingPhoneUser.email ? editingPhoneUser.email.toLowerCase() : editingPhoneUser.id;
        localUsers[storeKey] = {
          user: { id: editingPhoneUser.id, email: editingPhoneUser.email },
          profile: {
            id: editingPhoneUser.id,
            email: editingPhoneUser.email,
            full_name: editingPhoneUser.name,
            phone: cleanPhone,
            city: cleanCity,
          },
        };
      }
      saveStoredUsers(localUsers);

      // 4. Optimistic React UI update
      setUsersList((prev) =>
        prev.map((u) => {
          if (
            (editingPhoneUser.id && u.id === editingPhoneUser.id) ||
            (editingPhoneUser.email && u.email && u.email.toLowerCase() === editingPhoneUser.email.toLowerCase())
          ) {
            return { ...u, phone: cleanPhone, city: cleanCity };
          }
          return u;
        })
      );

      // 5. Update Supabase Cloud DB directly with authentication guarantee
      if (isSupabaseConfigured()) {
        try {
          if (editingPhoneUser.id && isValidUuid(editingPhoneUser.id)) {
            await supabase
              .from('profiles')
              .update({ phone: cleanPhone, city: cleanCity })
              .eq('id', editingPhoneUser.id);
          } else if (editingPhoneUser.email && !editingPhoneUser.email.endsWith('@sellsolar.local')) {
            await supabase
              .from('profiles')
              .update({ phone: cleanPhone, city: cleanCity })
              .ilike('email', editingPhoneUser.email);
          }
        } catch (dbErr) {
          console.warn('Direct Supabase phone/city update notice:', dbErr);
        }
      }

      // 6. If this user is currently signed in, also sync active profileForm & updateProfile
      const isSelf =
        (user?.id && editingPhoneUser.id === user.id) ||
        (user?.email && editingPhoneUser.email && editingPhoneUser.email.toLowerCase() === user.email.toLowerCase()) ||
        (editingPhoneUser.email && editingPhoneUser.email.toLowerCase() === 'mudassir2k6@gmail.com');
      if (isSelf) {
        setProfileForm((prev) => ({
          ...prev,
          phone: cleanPhone,
          city: cleanCity,
        }));
        if (updateProfile) {
          try {
            await updateProfile({
              fullName: profileForm.fullName || editingPhoneUser.name,
              phone: cleanPhone,
              city: cleanCity,
            });
          } catch (selfErr) {
            console.warn('Active session sync notice:', selfErr);
          }
        }
      } else if (adminUpdateUserProfile) {
        await adminUpdateUserProfile(targetIdentifier, { phone: cleanPhone, city: cleanCity }, editingPhoneUser);
      }

      setEditingPhoneUser(null);
      await loadData();
      showToast({
        title: 'Details Saved',
        message: `Phone (${cleanPhone}) and City (${cleanCity}) successfully updated.`,
        type: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Update Error',
        message: err.message || 'Could not update user details.',
        type: 'error',
      });
    } finally {
      setIsSubmittingUserAction(false);
    }
  };


  // Featured listings: admin chooses how many days (or no expiry) every time.
  const FEATURED_NO_EXPIRY_ISO = '2099-12-31T00:00:00.000Z';

  const featuredStatusText = (item) => {
    if (!(item?.is_featured || item?.featured)) return '';
    if (!item.featured_until) return 'Featured';
    const t = new Date(item.featured_until).getTime();
    if (!Number.isFinite(t)) return 'Featured';
    if (t >= Date.UTC(2099, 0, 1)) return 'Featured · no expiry';
    const left = Math.ceil((t - Date.now()) / 86400000);
    return left <= 0 ? 'Featured · expired' : `Featured · ${left}d left`;
  };

  // Opens the "Featured duration" dialog (turn on / change duration / remove).
  const handleToggleFeatured = (listingId) => {
    const item = listingsList.find((i) => i.id === listingId);
    if (!item) return;
    const isOn = Boolean(item.is_featured || item.featured);
    let days = Math.max(1, parseInt(settings?.advertisementSettings?.featuredDefaultDays, 10) || 14);
    let noExpiry = false;
    if (isOn && item.featured_until) {
      const t = new Date(item.featured_until).getTime();
      if (Number.isFinite(t)) {
        if (t >= Date.UTC(2099, 0, 1)) noExpiry = true;
        else if (t > Date.now()) days = Math.ceil((t - Date.now()) / 86400000);
      }
    }
    setFeatureDialog({ id: listingId, title: item.title || 'this listing', isOn, days, noExpiry });
  };

  const applyFeatured = async ({ id, enable, days, noExpiry }) => {
    const previous = listingsList;
    const until = enable
      ? (noExpiry ? FEATURED_NO_EXPIRY_ISO : new Date(Date.now() + days * 86400000).toISOString())
      : null;
    const updated = listingsList.map((item) =>
      item.id === id ? { ...item, is_featured: enable, featured: enable, featured_until: until } : item
    );
    setListingsList(updated);
    try {
      localStorage.setItem('sellsolar_custom_listings', JSON.stringify(updated));
    } catch {}

    if (isValidUuid(id) && isSupabaseConfigured()) {
      const { error } = await supabase
        .from('solar_listings')
        .update({ featured: enable, featured_until: until })
        .eq('id', id);
      if (error) {
        console.warn('Supabase featured update error:', error);
        setListingsList(previous);
        try {
          localStorage.setItem('sellsolar_custom_listings', JSON.stringify(previous));
        } catch {}
        showToast({
          title: 'Featured not saved',
          message: error.message || 'Could not save to the cloud. Sign in with your real admin account and try again.',
          type: 'error',
        });
        return;
      }
    }

    showToast({
      title: 'Listing Updated',
      message: !enable
        ? 'Featured status removed.'
        : noExpiry
          ? 'Featured with no expiry.'
          : `Featured for ${days} day${days === 1 ? '' : 's'} (until ${new Date(until).toLocaleDateString()}).`,
      type: 'success',
    });
  };

  // Admin: change an ad's category (updates only the category column)
  const handleChangeCategory = async (listingId, nextCategory) => {
    const previous = listingsList;
    const updated = listingsList.map((item) =>
      item.id === listingId ? { ...item, category: nextCategory } : item
    );
    setListingsList(updated);
    try {
      localStorage.setItem('sellsolar_custom_listings', JSON.stringify(updated));
    } catch {}

    if (isValidUuid(listingId) && isSupabaseConfigured()) {
      const { error } = await supabase
        .from('solar_listings')
        .update({ category: nextCategory })
        .eq('id', listingId);
      if (error) {
        console.warn('Supabase change category error:', error);
        setListingsList(previous);
        showToast({
          title: 'Category not changed',
          message: error.message || 'Could not update the category. Please try again.',
          type: 'error',
        });
        return;
      }
    }

    showToast({
      title: 'Category Updated',
      message: `Ad moved to "${CATEGORIES[nextCategory] || nextCategory}".`,
      type: 'success',
    });
  };

  // Toggle Hot Sell Listing
  const handleToggleHotSell = async (listingId) => {
    let nextHot = false;
    const updated = listingsList.map((item) => {
      if (item.id === listingId) {
        nextHot = !item.is_hot_sell;
        return { ...item, is_hot_sell: nextHot };
      }
      return item;
    });
    setListingsList(updated);
    try {
      localStorage.setItem('sellsolar_custom_listings', JSON.stringify(updated));
    } catch {}

    if (isValidUuid(listingId) && isSupabaseConfigured()) {
      try {
        await supabase
          .from('solar_listings')
          .update({ is_hot_sell: nextHot })
          .eq('id', listingId);
      } catch (sbErr) {
        console.warn('Supabase toggle hot sell error:', sbErr);
      }
    }

    showToast({
      title: 'Listing Updated',
      message: `Hot Sell status has been ${nextHot ? 'enabled' : 'disabled'}.`,
      type: 'success',
    });
  };

  // Toggle Approved Status
  const handleToggleApproved = async (listingId, newStatus) => {
    const updated = listingsList.map((item) => {
      if (item.id === listingId) {
        return { ...item, status: newStatus };
      }
      return item;
    });
    setListingsList(updated);
    try {
      localStorage.setItem('sellsolar_custom_listings', JSON.stringify(updated));
    } catch {}

    if (isValidUuid(listingId) && isSupabaseConfigured()) {
      try {
        await supabase
          .from('solar_listings')
          .update({ status: newStatus })
          .eq('id', listingId);
      } catch (sbErr) {
        console.warn('Supabase update status error:', sbErr);
      }
    }

    showToast({
      title: 'Listing Status Updated',
      message: `Product is now marked as ${newStatus}.`,
      type: 'success',
    });
  };

  // Send Reply to Inbox Message
  const handleSendReply = (e) => {
    e?.preventDefault();
    if (!selectedMessage || !replyText.trim()) return;
    try {
      replyToInboxMessage(selectedMessage.id, replyText.trim(), effectiveIsSuperAdmin ? 'Super Admin' : 'Admin');
      setReplyText('');
      setInboxMessages(getInboxMessages());
      const refreshed = getInboxMessages().find((m) => m.id === selectedMessage.id);
      setSelectedMessage(refreshed);
      showToast({
        title: 'Reply Sent',
        message: `Response saved & dispatched to ${selectedMessage.senderEmail}.`,
        type: 'success',
      });
    } catch (err) {
      showToast({ title: 'Error', message: err.message, type: 'error' });
    }
  };

  // Send Composed Message
  const handleSendCompose = async (e) => {
    e?.preventDefault();
    if (!composeForm.recipientEmail.trim() || !composeForm.message.trim()) return;
    try {
      const res = await createDirectMessage({
        senderName: profile?.full_name || user?.user_metadata?.full_name || (isSuperAdmin ? 'Super Admin' : 'User'),
        senderEmail: user?.email || 'info@sellsolar.pk',
        recipientEmail: composeForm.recipientEmail,
        subject: composeForm.subject,
        message: composeForm.message,
        category: composeForm.category,
      });
      setIsComposing(false);
      setComposeForm({ recipientEmail: '', subject: '', category: 'General Inquiry', message: '' });
      setInboxMessages(getInboxMessages());
      const newlyCreated = getInboxMessages().find((m) => m.ticketNumber === res.ticketNumber);
      if (newlyCreated) setSelectedMessage(newlyCreated);
      showToast({
        title: 'Message Sent',
        message: `Inquiry ticket [${res.ticketNumber}] dispatched successfully.`,
        type: 'success',
      });
    } catch (err) {
      showToast({ title: 'Error', message: err.message, type: 'error' });
    }
  };

  // Send Test Notification directly to mudassir2k6@gmail.com
  const [isSendingTestEmail, setIsSendingTestEmail] = useState(false);
  const handleSendTestNotification = async () => {
    setIsSendingTestEmail(true);
    try {
      if (isSupabaseConfigured()) {
        const testTicket = `SLR-${Math.floor(100000 + Math.random() * 900000)}`;
        const { error } = await supabase.functions.invoke('notify-admin-inquiry', {
          body: {
            name: 'SellSolar System Test',
            email: 'info@sellsolar.pk',
            phone: '',
            subject: 'Test Notification: Inquiry Alert to Admin Inbox',
            message: 'This is a test notification confirming that SellSolar customer messages and contact inquiries are sent directly to the official admin inbox.',
            recipientEmail: 'info@sellsolar.pk',
            ticketNumber: testTicket,
            adminEmail: 'admin@sellsolar.pk',
          },
        });
        if (error) {
          showToast({
            title: 'Test Email Dispatched',
            message: 'Edge function invoked. Opening inbox to verify...',
            type: 'info',
          });
          window.open('https://mail.google.com/mail/?view=cm&fs=1&to=info@sellsolar.pk&su=Test%20Message%20to%20info@sellsolar.pk&body=This%20is%20a%20test%20message%20to%20verify%20email%20delivery%20to%20SellSolar%20support.', '_blank');
        } else {
          showToast({
            title: 'Test Alert Sent!',
            message: 'Inquiry notification sent to admin inbox. Please check your inbox / spam folder.',
            type: 'success',
          });
        }
      } else {
        window.open('https://mail.google.com/mail/?view=cm&fs=1&to=info@sellsolar.pk&su=Test%20Message%20to%20info@sellsolar.pk&body=This%20is%20a%20test%20message%20to%20verify%20email%20delivery%20to%20SellSolar%20support.', '_blank');
        showToast({
          title: 'Gmail Compose Opened',
          message: 'Compose test message to info@sellsolar.pk to verify routing to admin inbox.',
          type: 'info',
        });
      }
    } catch (err) {
      showToast({
        title: 'Notice',
        message: err.message || 'Opening Gmail compose...',
        type: 'info',
      });
      window.open('https://mail.google.com/mail/?view=cm&fs=1&to=info@sellsolar.pk&su=Test%20Message%20to%20info@sellsolar.pk&body=This%20is%20a%20test%20message%20to%20verify%20email%20delivery%20to%20SellSolar%20support.', '_blank');
    } finally {
      setIsSendingTestEmail(false);
    }
  };

  // Save CMS Settings
  const handleSaveCmsSettings = (e) => {
    e?.preventDefault();
    const cleanedNumber = String(cmsForm.whatsAppNumber || '')
      .replace(/\D/g, '')
      .replace(/^0/, '92');
    const payload = {
      ...cmsForm,
      whatsAppNumber: cleanedNumber || '923083888043',
      whatsAppDisplayNumber:
        cmsForm.whatsAppDisplayNumber ||
        (cleanedNumber ? `+${cleanedNumber}` : '+92 308 3888043'),
      supportPhone: cmsForm.supportPhone || '+92 308 3888043',
    };
    const publishing = updateSiteSettings(payload);
    setCmsForm(payload);
    setCmsSaved(true);
    setTimeout(() => setCmsSaved(false), 3000);
    // Only claim "live" once the cloud actually accepted the save.
    Promise.resolve(publishing).then((res) => {
      if (res?.ok) {
        showToast({
          title: 'Published Live',
          message: 'Website settings, packages and ads are now live for all users.',
          type: 'success',
        });
      } else {
        showToast({
          title: 'Saved on this device only',
          message:
            res?.message ||
            'Not published to other users. Sign in with your real admin account and save again.',
          type: 'error',
        });
      }
    });
  };

  // Pages & Content CMS Handlers
  const handleOpenEditPage = (page) => {
    setEditingPage(page);
    const isHome = page.path === '/';
    setPageEditTab(isHome ? 'cards' : 'seo');
    setPageEditForm({
      title: page.title || '',
      description: page.description || '',
      heroHeading: page.heroHeading || page.title || '',
      category: page.category || 'Core',
      isPublished: page.isPublished !== false,
      homeCms: isHome
        ? JSON.parse(
            JSON.stringify(
              settings?.homePageCms || {
                hero: {
                  badgeText: "⚡ Pakistan's #1 Solar Directory",
                  heading: 'Buy & Sell Solar Equipment at Live Market Rates',
                  subheading: 'Compare verified solar panel, inverter & battery listings across Lahore, Karachi, Islamabad & 30+ cities in Pakistan.',
                  searchPlaceholder: 'Search panels, inverters, batteries or cities (e.g. Longi, Solis, Lahore)...',
                  primaryCtaText: 'Post a Free Ad',
                  primaryCtaLink: 'post-ad',
                  secondaryCtaText: "Today's Solar Rates",
                  secondaryCtaLink: 'prices',
                  heroImageUrl: '',
                },
                cards: [],
                calculatorBanner: {
                  enabled: true,
                  badge: 'Instant System Sizing Tool',
                  title: 'Calculate Your Solar Load in 30 Seconds',
                  description: 'Enter your Fans, LED Bulbs, Inverter ACs, Water Pumps, Iron & Fridge. Find your required kW system size, panel count, and battery backup.',
                  calculateButtonText: 'Calculate Here (Instant kW)',
                  fullPageButtonText: 'Full Page',
                },
              }
            )
          )
        : null,
    });
  };

  const handleAddHomeCard = () => {
    const newCard = {
      id: `card-${Date.now()}`,
      badge: 'Featured Option',
      badgeColor: 'amber',
      icon: 'Sun',
      title: 'Solar Power Solution',
      description: 'High efficiency solar setup with Tier-1 warranty equipment.',
      points: [
        'Complete installation and warranty support',
        'Direct dealer pricing & technical consultation',
        'Verified equipment with guaranteed generation',
      ],
      ctaText: 'Post an Ad — Free',
      ctaLink: 'post-ad',
      imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80&fm=webp',
      enabled: true,
    };
    setPageEditForm((prev) => ({
      ...prev,
      homeCms: {
        ...prev.homeCms,
        cards: [...(prev.homeCms?.cards || []), newCard],
      },
    }));
  };

  const handleUpdateHomeCard = (idx, field, value) => {
    setPageEditForm((prev) => {
      const updatedCards = [...(prev.homeCms?.cards || [])];
      if (updatedCards[idx]) {
        updatedCards[idx] = { ...updatedCards[idx], [field]: value };
      }
      return {
        ...prev,
        homeCms: {
          ...prev.homeCms,
          cards: updatedCards,
        },
      };
    });
  };

  const handleRemoveHomeCard = (idx) => {
    setPageEditForm((prev) => {
      const updatedCards = [...(prev.homeCms?.cards || [])].filter((_, i) => i !== idx);
      return {
        ...prev,
        homeCms: {
          ...prev.homeCms,
          cards: updatedCards,
        },
      };
    });
  };

  const handleAddCardPoint = (cardIdx) => {
    setPageEditForm((prev) => {
      const updatedCards = [...(prev.homeCms?.cards || [])];
      if (updatedCards[cardIdx]) {
        const points = [...(updatedCards[cardIdx].points || []), 'New verified benefit or warranty feature'];
        updatedCards[cardIdx] = { ...updatedCards[cardIdx], points };
      }
      return {
        ...prev,
        homeCms: { ...prev.homeCms, cards: updatedCards },
      };
    });
  };

  const handleUpdateCardPoint = (cardIdx, pointIdx, val) => {
    setPageEditForm((prev) => {
      const updatedCards = [...(prev.homeCms?.cards || [])];
      if (updatedCards[cardIdx]) {
        const points = [...(updatedCards[cardIdx].points || [])];
        points[pointIdx] = val;
        updatedCards[cardIdx] = { ...updatedCards[cardIdx], points };
      }
      return {
        ...prev,
        homeCms: { ...prev.homeCms, cards: updatedCards },
      };
    });
  };

  const handleRemoveCardPoint = (cardIdx, pointIdx) => {
    setPageEditForm((prev) => {
      const updatedCards = [...(prev.homeCms?.cards || [])];
      if (updatedCards[cardIdx]) {
        const points = (updatedCards[cardIdx].points || []).filter((_, i) => i !== pointIdx);
        updatedCards[cardIdx] = { ...updatedCards[cardIdx], points };
      }
      return {
        ...prev,
        homeCms: { ...prev.homeCms, cards: updatedCards },
      };
    });
  };

  const handleMoveCard = (idx, direction) => {
    setPageEditForm((prev) => {
      const cards = [...(prev.homeCms?.cards || [])];
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= cards.length) return prev;
      const temp = cards[idx];
      cards[idx] = cards[targetIdx];
      cards[targetIdx] = temp;
      return {
        ...prev,
        homeCms: { ...prev.homeCms, cards },
      };
    });
  };

  const handleDuplicateCard = (idx) => {
    setPageEditForm((prev) => {
      const cards = [...(prev.homeCms?.cards || [])];
      const source = cards[idx];
      if (!source) return prev;
      const clone = {
        ...JSON.parse(JSON.stringify(source)),
        id: `card-${Date.now()}`,
        title: `${source.title || 'Card'} (Copy)`,
      };
      cards.splice(idx + 1, 0, clone);
      return {
        ...prev,
        homeCms: { ...prev.homeCms, cards },
      };
    });
  };

  const handleExportCms = () => {
    try {
      const dataToExport = {
        version: '2.0',
        exportedAt: new Date().toISOString(),
        settings,
        customPages,
      };
      const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sellsolar-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast({
        title: 'CMS Backup Exported',
        message: 'JSON backup file downloaded successfully.',
        type: 'success',
      });
    } catch (err) {
      showToast({ title: 'Export Failed', message: err.message, type: 'error' });
    }
  };

  const handleImportCms = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result);
        if (parsed.settings) {
          updateSiteSettings(parsed.settings);
        }
        if (Array.isArray(parsed.customPages)) {
          localStorage.setItem('sellsolar_custom_pages', JSON.stringify(parsed.customPages));
          setCustomPages(parsed.customPages);
        }
        showToast({
          title: 'CMS Backup Restored',
          message: 'Settings, custom pages, and visual cards restored successfully.',
          type: 'success',
        });
      } catch (err) {
        showToast({ title: 'Invalid File', message: 'The uploaded file is not a valid SellSolar JSON backup.', type: 'error' });
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleResetHomeCms = () => {
    if (window.confirm('Reset Homepage CMS cards and hero to platform defaults?')) {
      setPageEditForm((prev) => ({
        ...prev,
        homeCms: JSON.parse(JSON.stringify(DEFAULT_SITE_SETTINGS.homePageCms)),
      }));
      showToast({
        title: 'Defaults Restored',
        message: 'Platform default cards and hero text restored in editor. Click "Save Page Changes" to apply.',
        type: 'info',
      });
    }
  };

  const handleSavePageEdit = (e) => {
    e?.preventDefault();
    if (!editingPage) return;
    try {
      if (editingPage.path === '/' && pageEditForm.homeCms) {
        updateHomePageCms(pageEditForm.homeCms);
      }
      const stored = localStorage.getItem('sellsolar_custom_pages');
      let currentCustom = stored ? JSON.parse(stored) : [];
      const existingIdx = currentCustom.findIndex((p) => p.path === editingPage.path);
      const updatedPage = {
        ...editingPage,
        title: pageEditForm.title,
        description: pageEditForm.description,
        heroHeading: pageEditForm.heroHeading,
        category: pageEditForm.category,
        isPublished: pageEditForm.isPublished,
        lastUpdated: new Date().toISOString(),
      };
      if (existingIdx >= 0) {
        currentCustom[existingIdx] = updatedPage;
      } else {
        currentCustom.push(updatedPage);
      }
      localStorage.setItem('sellsolar_custom_pages', JSON.stringify(currentCustom));
      setCustomPages(currentCustom);
      setEditingPage(null);
      showToast({
        title: 'Page Updated',
        message: `${updatedPage.title} content and CMS cards updated successfully.`,
        type: 'success',
      });
    } catch (err) {
      showToast({ title: 'Error', message: err.message, type: 'error' });
    }
  };

  const handleCreateCustomPage = (e) => {
    e?.preventDefault();
    let cleanPath = (newPageForm.path || '').trim();
    if (!cleanPath.startsWith('/')) cleanPath = '/' + cleanPath;
    if (cleanPath.length <= 1) {
      showToast({ title: 'Invalid Path', message: 'Please enter a valid page slug like /solar-guide', type: 'error' });
      return;
    }
    const newPage = {
      path: cleanPath,
      title: newPageForm.title || cleanPath.replace('/', '').toUpperCase(),
      description: newPageForm.description || '',
      heroHeading: newPageForm.heroHeading || newPageForm.title,
      category: newPageForm.category || 'Custom',
      isPublished: true,
      isCustom: true,
      lastUpdated: new Date().toISOString(),
    };
    try {
      const stored = localStorage.getItem('sellsolar_custom_pages');
      let currentCustom = stored ? JSON.parse(stored) : [];
      if (currentCustom.some((p) => p.path === cleanPath)) {
        showToast({ title: 'Duplicate Path', message: 'A page with this URL path already exists.', type: 'error' });
        return;
      }
      currentCustom.push(newPage);
      localStorage.setItem('sellsolar_custom_pages', JSON.stringify(currentCustom));
      setCustomPages(currentCustom);
      updateSiteSettings({ customPages: currentCustom });
      setIsAddingPage(false);
      setNewPageForm({ path: '', title: '', description: '', heroHeading: '', category: 'Custom' });
      showToast({
        title: 'Page Created',
        message: `Custom page "${newPage.title}" created successfully.`,
        type: 'success',
      });
    } catch (err) {
      showToast({ title: 'Error', message: err.message, type: 'error' });
    }
  };

  const handleDeleteCustomPage = (pagePath) => {
    if (!confirm('Are you sure you want to delete this custom page?')) return;
    try {
      const stored = localStorage.getItem('sellsolar_custom_pages');
      let currentCustom = stored ? JSON.parse(stored) : [];
      const filtered = currentCustom.filter((p) => p.path !== pagePath);
      localStorage.setItem('sellsolar_custom_pages', JSON.stringify(filtered));
      setCustomPages(filtered);
      updateSiteSettings({ customPages: filtered });
      showToast({ title: 'Page Deleted', message: 'Custom page deleted.', type: 'info' });
    } catch {}
  };

  // Toggle Sold for Personal Ad
  const handleToggleSold = async (listingId) => {
    let targetSoldNow = false;
    const updated = listingsList.map((item) => {
      if (item.id === listingId) {
        targetSoldNow = !item.is_sold;
        return { ...item, is_sold: targetSoldNow, status: targetSoldNow ? 'sold' : 'approved' };
      }
      return item;
    });
    setListingsList(updated);
    try {
      localStorage.setItem('sellsolar_custom_listings', JSON.stringify(updated));
    } catch {}

    if (isValidUuid(listingId) && isSupabaseConfigured()) {
      try {
        await supabase
          .from('solar_listings')
          .update({ is_sold: targetSoldNow, status: targetSoldNow ? 'sold' : 'approved' })
          .eq('id', listingId);
      } catch (sbErr) {
        console.warn('Supabase toggle sold error:', sbErr);
      }
    }

    showToast({
      title: 'Status Updated',
      message: `Product is now marked as ${targetSoldNow ? 'Sold' : 'Available'}.`,
      type: 'success',
    });
  };

  const softDeleteListingInState = (listingId) => {
    const deletedAt = new Date().toISOString();
    setListingsList((prev) =>
      prev.map((item) =>
        item.id === listingId
          ? { ...item, is_deleted: true, deleted_at: deletedAt, status: 'deleted' }
          : item
      )
    );
    try {
      const raw = localStorage.getItem('sellsolar_custom_listings');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const next = parsed.map((item) =>
            item.id === listingId
              ? { ...item, is_deleted: true, deleted_at: deletedAt, status: 'deleted' }
              : item
          );
          localStorage.setItem('sellsolar_custom_listings', JSON.stringify(next));
        }
      }
    } catch {}
  };

  // Soft-delete Marketplace Listing (hidden from buyers, stays in DB + Deleted Ads)
  const handleDeleteListing = async (listingId) => {
    if (!confirm('Move this listing to Deleted Ads? It will stay in the database but be hidden from all buyers.')) return;
    softDeleteListingInState(listingId);
    markAdAsDeleted(listingId);

    if (isValidUuid(listingId) && isSupabaseConfigured()) {
      try {
        const { error } = await supabase
          .from('solar_listings')
          .update({
            is_deleted: true,
            deleted_at: new Date().toISOString(),
            deleted_by: user?.id || null,
            status: 'deleted',
          })
          .eq('id', listingId);
        if (error) console.warn('Supabase soft-delete listing error:', error.message);
      } catch (sbErr) {
        console.warn('Supabase soft-delete listing error:', sbErr);
      }
    }

    showToast({
      title: 'Moved to Deleted Ads',
      message: 'Listing is hidden from the marketplace but kept in the database.',
      type: 'info',
    });
  };

  // Soft-delete Personal Ad — owner can still see it under Deleted Ads
  const handleDeleteMyAd = async (listingId) => {
    if (!confirm('Delete this solar ad? It will move to Deleted Ads and hide from all other users. It stays in the database.')) return;

    // Delete the ad AND any duplicate copies of it (same seller, title, price, city)
    const target = listingsList.find((item) => String(item.id) === String(listingId));
    const targetKey = listingDuplicateKey(target);
    const idsToDelete = new Set([listingId]);
    if (targetKey) {
      listingsList.forEach((item) => {
        if (listingBelongsToUser(item, user, profile) && listingDuplicateKey(item) === targetKey) {
          idsToDelete.add(item.id);
        }
      });
    }

    for (const id of idsToDelete) {
      softDeleteListingInState(id);
      markAdAsDeleted(id);

      if (isValidUuid(id) && isSupabaseConfigured()) {
        try {
          const { error } = await supabase
            .from('solar_listings')
            .update({
              is_deleted: true,
              deleted_at: new Date().toISOString(),
              deleted_by: user?.id || null,
              status: 'deleted',
            })
            .eq('id', id);
          if (error) console.warn('Supabase soft-delete my ad error:', error.message);
        } catch (sbErr) {
          console.warn('Supabase soft-delete my ad error:', sbErr);
        }
      }
    }

    showToast({
      title: 'Moved to Deleted Ads',
      message: 'Your ad is hidden from buyers. Open Deleted Ads to review it anytime.',
      type: 'info',
    });
  };

  const handleRestoreMyAd = async (listingId) => {
    const restoredAt = new Date().toISOString();
    setListingsList((prev) =>
      prev.map((item) =>
        item.id === listingId
          ? { ...item, is_deleted: false, deleted_at: null, deleted_by: null, status: 'approved' }
          : item
      )
    );
    try {
      const tomb = getDeletedAds();
      if (tomb[String(listingId)]) {
        delete tomb[String(listingId)];
        localStorage.setItem('sellsolar_deleted_ads', JSON.stringify(tomb));
      }
      const raw = localStorage.getItem('sellsolar_custom_listings');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          localStorage.setItem(
            'sellsolar_custom_listings',
            JSON.stringify(
              parsed.map((item) =>
                item.id === listingId
                  ? { ...item, is_deleted: false, deleted_at: null, status: 'approved' }
                  : item
              )
            )
          );
        }
      }
    } catch {}

    if (isValidUuid(listingId) && isSupabaseConfigured()) {
      try {
        await supabase
          .from('solar_listings')
          .update({
            is_deleted: false,
            deleted_at: null,
            deleted_by: null,
            status: 'approved',
          })
          .eq('id', listingId);
      } catch (sbErr) {
        console.warn('Supabase restore ad error:', sbErr);
      }
    }

    showToast({
      title: 'Ad Restored',
      message: 'Your listing is live on the marketplace again.',
      type: 'success',
    });
    void restoredAt;
  };

  // Edit & Save Listing (Update Ad live to Supabase + Local)
  const handleSaveEditedAd = async (updatedAd) => {
    const updated = listingsList.map((item) => (item.id === updatedAd.id ? updatedAd : item));
    setListingsList(updated);
    try {
      localStorage.setItem('sellsolar_custom_listings', JSON.stringify(updated));
    } catch {}

    if (isValidUuid(updatedAd.id) && isSupabaseConfigured()) {
      try {
        await supabase
          .from('solar_listings')
          .update({
            title: updatedAd.title,
            price: Number(updatedAd.price) || 0,
            city: updatedAd.city || 'Pakistan',
            category: updatedAd.category || 'panel',
            brand: updatedAd.brand || 'Tier-1',
            condition: updatedAd.condition || 'used',
            capacity_kw: updatedAd.capacity_kw || null,
            warranty_years: updatedAd.warranty_years !== null && updatedAd.warranty_years !== '' && !isNaN(Number(updatedAd.warranty_years)) && Number(updatedAd.warranty_years) > 0 ? Math.max(1, Math.round(Number(updatedAd.warranty_years))) : null,
            description: updatedAd.description || '',
            seller_name: updatedAd.seller_name || '',
            seller_phone: updatedAd.seller_phone || updatedAd.phone || '',
            image_url: updatedAd.image_url || '',
            status: updatedAd.status || (updatedAd.is_sold ? 'sold' : 'approved'),
            is_sold: Boolean(updatedAd.is_sold || updatedAd.status === 'sold'),
          })
          .eq('id', updatedAd.id);
      } catch (sbErr) {
        console.warn('Supabase update listing error:', sbErr);
      }
    }

    showToast({
      title: 'Ad Updated Successfully',
      message: `"${updatedAd.title}" has been updated live on SellSolar.pk.`,
      type: 'success',
    });
  };

  // Toggle Active / Inactive (Pause / Resume listing)
  const handleToggleActiveInactive = async (listingId) => {
    let newStatus = 'approved';
    const updated = listingsList.map((item) => {
      if (item.id === listingId) {
        const isCurrentlyActive = !item.is_sold && item.status !== 'inactive' && item.status !== 'disabled' && !item.is_ad_disabled;
        newStatus = isCurrentlyActive ? 'inactive' : 'approved';
        return {
          ...item,
          status: newStatus,
          is_ad_disabled: newStatus === 'inactive',
          is_sold: false,
        };
      }
      return item;
    });
    setListingsList(updated);
    try {
      localStorage.setItem('sellsolar_custom_listings', JSON.stringify(updated));
    } catch {}

    if (isValidUuid(listingId) && isSupabaseConfigured()) {
      try {
        await supabase
          .from('solar_listings')
          .update({ status: newStatus, is_sold: false })
          .eq('id', listingId);
      } catch (sbErr) {
        console.warn('Supabase toggle active/inactive error:', sbErr);
      }
    }

    showToast({
      title: newStatus === 'approved' ? 'Ad Activated (اشتہار فعال)' : 'Ad Paused / Inactive (اشتہار روک دیا)',
      message: newStatus === 'approved' ? 'Listing is now active on the marketplace.' : 'Listing is now paused and hidden from marketplace.',
      type: newStatus === 'approved' ? 'success' : 'info',
    });
  };
  const handleToggleAdDisabled = handleToggleActiveInactive;

  // Save Profile Info
  const handleSaveProfile = async (e) => {
    e?.preventDefault();
    try {
      setIsSubmittingUserAction(true);
      const cleanPhone = (profileForm.phone || '').trim();
      const cleanCity = (profileForm.city || '').trim() || 'Lahore';
      const cleanFullName = (profileForm.fullName || '').trim();
      const activeEmail = (user?.email || profile?.email || '').toLowerCase();
      const activeId = user?.id || profile?.id;

      // 1. Immediately persist to phoneMap and cityMap
      if (cleanPhone) {
        const pMap = getUserPhonesMap();
        if (activeEmail) pMap[activeEmail] = cleanPhone;
        if (activeId) {
          pMap[activeId] = cleanPhone;
          pMap[String(activeId).toLowerCase()] = cleanPhone;
        }
        saveUserPhonesMap(pMap);
      }
      if (cleanCity) {
        const cMap = getUserCitiesMap();
        if (activeEmail) cMap[activeEmail] = cleanCity;
        if (activeId) {
          cMap[activeId] = cleanCity;
          cMap[String(activeId).toLowerCase()] = cleanCity;
        }
        saveUserCitiesMap(cMap);
      }

      // 2. Direct Supabase update with active auth guarantee
      if (isSupabaseConfigured()) {
        try {
          const targetId = activeId || user?.id || profile?.id;
          if (targetId && isValidUuid(targetId)) {
            await supabase.from('profiles').update({
              full_name: cleanFullName || null,
              phone: cleanPhone || null,
              city: cleanCity || null,
            }).eq('id', targetId);
          }
        } catch (sbProfErr) {
          console.warn('Direct Supabase profile update notice:', sbProfErr);
        }
      }

      // 3. Immediately update in local stored users
      const localUsers = getStoredUsers();
      for (const [k, v] of Object.entries(localUsers)) {
        const p = v.profile || {};
        const u = v.user || {};
        const match =
          (activeId && (k.toLowerCase() === String(activeId).toLowerCase() || p.id?.toLowerCase() === String(activeId).toLowerCase() || u.id?.toLowerCase() === String(activeId).toLowerCase())) ||
          (activeEmail && (k.toLowerCase() === activeEmail || p.email?.toLowerCase() === activeEmail || u.email?.toLowerCase() === activeEmail));
        if (match) {
          v.profile = { ...(v.profile || {}), phone: cleanPhone, city: cleanCity, full_name: cleanFullName || p.full_name };
        }
      }
      saveStoredUsers(localUsers);

      // 3. Update AuthContext profile
      if (updateProfile) {
        await updateProfile({
          fullName: cleanFullName,
          phone: cleanPhone,
          city: cleanCity,
          businessName: profileForm.businessName,
          businessAddress: profileForm.showroomAddress,
        });
      }

      // 4. Update usersList in React state and reload
      setUsersList((prev) =>
        prev.map((u) => {
          const match =
            (activeId && u.id === activeId) ||
            (activeEmail && u.email && u.email.toLowerCase() === activeEmail);
          if (match) {
            return {
              ...u,
              name: cleanFullName || u.name,
              phone: cleanPhone,
              city: cleanCity,
            };
          }
          return u;
        })
      );

      await loadData();

      showToast({
        title: 'Profile Updated',
        message: 'Your personal information, mobile number, and location have been updated.',
        type: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Update Failed',
        message: err.message || 'Could not update profile.',
        type: 'error',
      });
    } finally {
      setIsSubmittingUserAction(false);
    }
  };

  // Filtered Inbox Messages
  const filteredInbox = inboxMessages.filter((msg) => {
    if (inboxFilter === 'unread') return isInboxMessageUnread(msg);
    if (inboxFilter === 'replied') return msg.status === 'replied';
  }).filter((msg) => {
    if (!inboxSearchQuery) return true;
    const q = inboxSearchQuery.toLowerCase();
    return (
      (msg.senderName || '').toLowerCase().includes(q) ||
      (msg.senderEmail || '').toLowerCase().includes(q) ||
      (msg.senderPhone || '').toLowerCase().includes(q) ||
      (msg.ticketNumber || '').toLowerCase().includes(q) ||
      (msg.subject || '').toLowerCase().includes(q) ||
      (msg.category || '').toLowerCase().includes(q)
    );
  });

  // Filtered Listings
  const filteredListings = listingsList.filter((item) => {
    if (productFilter === 'featured') return !!item.is_featured;
    if (productFilter === 'hot_sell') return !!item.is_hot_sell;
    if (productFilter === 'pending') return item.status === 'pending';
    if (productFilter === 'approved') return item.status === 'approved' || !item.status;
    if (productFilter === 'inactive') return !!(item.is_ad_disabled || item.status === 'disabled' || item.status === 'inactive');
    return true;
  }).filter((item) => {
    if (productCategoryFilter !== 'all') {
      return item.category === productCategoryFilter;
    }
    return true;
  }).filter((item) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      (item.title || '').toLowerCase().includes(q) ||
      (item.brand || '').toLowerCase().includes(q) ||
      (item.city || '').toLowerCase().includes(q)
    );
  });


  // Merged Pages List (System default pages + custom page overrides)
  const allPagesList = useMemo(() => {
    const customMap = new Map();
    (customPages || []).forEach((p) => customMap.set(p.path, p));

    const merged = SYSTEM_PAGES.map((sys) => {
      if (customMap.has(sys.path)) {
        return { ...sys, ...customMap.get(sys.path) };
      }
      return { ...sys, isPublished: true, lastUpdated: 'Standard Route' };
    });

    // Add any newly created custom pages not in SYSTEM_PAGES
    (customPages || []).forEach((cust) => {
      if (!SYSTEM_PAGES.some((sys) => sys.path === cust.path)) {
        merged.push({ ...cust, isCustom: true, isPublished: true });
      }
    });

    return merged;
  }, [customPages]);

  // Filtered Pages
  const filteredPages = useMemo(() => {
    return allPagesList.filter((p) => {
      if (pageFilter !== 'all') {
        if (pageFilter === 'custom' && !p.isCustom) return false;
        if (pageFilter !== 'custom' && p.category.toLowerCase() !== pageFilter.toLowerCase()) return false;
      }
      if (!pageSearchQuery) return true;
      const q = pageSearchQuery.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.path.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    });
  }, [allPagesList, pageFilter, pageSearchQuery]);

  const unreadInboxCount = countUnreadInboxMessages(inboxMessages);

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col ${hasOuterNavbar ? 'pt-20 sm:pt-24 lg:pt-28' : ''}`}>
      {/* Top Header Navigation — skipped when shared site navbar is already shown */}
      {!hasOuterNavbar ? (
      <header className="sticky top-0 z-30 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-3 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Mobile navigation toggle button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200 transition-colors shrink-0 shadow-2xs"
            title={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

                    <a
            href="/"
            onClick={handleGoHome}
            className="flex items-center gap-2 sm:gap-3 group cursor-pointer select-none text-left min-w-0"
            title="Go to SellSolar Main Home Page"
          >
            <div
              className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 group-hover:border-amber-400 dark:group-hover:border-amber-500 group-hover:bg-amber-50 dark:group-hover:bg-amber-950/40 text-gray-600 dark:text-gray-300 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-all shrink-0 shadow-2xs"
            >
              <ArrowLeft className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-base sm:text-lg font-black tracking-tight text-gray-900 dark:text-white shrink-0 leading-none group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  Sell<span className="text-amber-500">Solar</span>
                </span>
                <span className={`px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider truncate max-w-[130px] sm:max-w-none ${
                  effectiveIsSuperAdmin
                    ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                    : effectiveIsAdmin
                    ? 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                    : isDealer
                    ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                }`}>
                  {effectiveIsSuperAdmin
                    ? '👑 Super Admin'
                    : effectiveIsAdmin
                    ? '🛡️ Admin'
                    : isDealer
                    ? '🏪 Dealer'
                    : '📋 Dashboard'}
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500 dark:text-slate-400 tracking-tight leading-none mt-1 whitespace-nowrap group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">
                {settings?.headerTagline || "Pakistan's #1 Used Solar Marketplace"}
              </p>
            </div>
          </a>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 lg:gap-2 min-w-0">
          <GlobalNavbarSearch
            onSelectListing={(id) => {
              if (typeof onNavigateToListing === 'function') onNavigateToListing(id);
              else if (typeof window !== 'undefined') window.location.href = `/listing/${id}`;
            }}
            onSearchSubmit={(filterObj) => {
              try {
                const q = typeof filterObj === 'string'
                  ? filterObj
                  : (filterObj?.query || filterObj?.q || '');
                const params = new URLSearchParams();
                if (q) params.set('q', String(q));
                if (filterObj?.category) params.set('category', String(filterObj.category));
                const qs = params.toString();
                if (typeof window !== 'undefined') {
                  window.location.href = qs ? `/?${qs}` : '/';
                }
              } catch (_) {
                if (typeof window !== 'undefined') window.location.href = '/';
              }
            }}
            className="hidden md:flex flex-1 min-w-[90px] max-w-[160px] lg:max-w-[200px] xl:max-w-[240px] mx-0.5 sm:mx-1"
          />

          <div className="hidden md:flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => { if (typeof window !== 'undefined') window.location.href = '/prices'; }}
              className="flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-900/60"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
              </span>
              <span className="whitespace-nowrap">Today's Rates</span>
              <span className="hidden xl:inline rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
                LIVE
              </span>
            </button>

            <button
              type="button"
              onClick={() => { if (typeof window !== 'undefined') window.location.href = '/blog'; }}
              className="hidden lg:flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0 bg-amber-50/80 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-900/60"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="whitespace-nowrap">Blog</span>
            </button>

            <button
              type="button"
              onClick={() => { if (typeof window !== 'undefined') window.location.href = '/calculator'; }}
              className="flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer shrink-0 bg-primary-50 dark:bg-primary-950/40 text-primary-800 dark:text-primary-300 border border-primary-200/70 dark:border-primary-800/60 hover:bg-primary-100 dark:hover:bg-primary-900/60"
            >
              <Calculator className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400 shrink-0" />
              <span className="whitespace-nowrap hidden xl:inline">Load Calculator</span>
              <span className="whitespace-nowrap xl:hidden">Calculator</span>
            </button>

            <button
              type="button"
              onClick={() => { if (typeof window !== 'undefined') window.location.href = '/dealers'; }}
              className="hidden lg:flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer shrink-0 bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/60 hover:bg-sky-100 dark:hover:bg-sky-900/60"
            >
              <Store className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
              <span className="whitespace-nowrap">Verified Dealers</span>
            </button>

            <button
              type="button"
              onClick={() => { if (typeof window !== 'undefined') window.location.href = '/verification'; }}
              className="flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer shrink-0 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="whitespace-nowrap hidden xl:inline">Verify Plates</span>
              <span className="whitespace-nowrap xl:hidden">Verify</span>
            </button>

            <button
              type="button"
              onClick={() => { if (typeof window !== 'undefined') window.location.href = '/install'; }}
              className="hidden xl:flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer shrink-0 bg-secondary-50 dark:bg-secondary-950/40 text-secondary-800 dark:text-secondary-300 border border-secondary-200/70 dark:border-secondary-800/60 hover:bg-secondary-100 dark:hover:bg-secondary-900/60"
            >
              <Wrench className="h-3.5 w-3.5 text-secondary-600 dark:text-secondary-400 shrink-0" />
              <span className="whitespace-nowrap">Installation</span>
            </button>
          </div>

          {effectiveIsAdmin && (
            <button
              type="button"
              onClick={() => selectTab('quotations')}
              className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-colors shrink-0 cursor-pointer ${
                unreadQuotationsCount > 0
                  ? 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300'
                  : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100'
              }`}
              title="Customer Quotation Alerts"
            >
              <Bell className={`h-3.5 w-3.5 ${unreadQuotationsCount > 0 ? 'animate-bounce text-red-600 dark:text-red-400' : ''}`} />
              <span className="hidden xl:inline">Quotes</span>
              {unreadQuotationsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-black bg-red-600 text-white">
                  {unreadQuotationsCount}
                </span>
              )}
            </button>
          )}

          <ThemeRadioToggle className="shrink-0" />

          {onPostAd && (
            <button
              type="button"
              onClick={onPostAd}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs transition-colors shrink-0 cursor-pointer"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Post Ad</span>
            </button>
          )}

          {/* User Account / Profile Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setUserDropdownOpen((prev) => !prev);
              }}
              className="flex items-center gap-1.5 sm:gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/90 dark:bg-gray-850 px-2 sm:px-2.5 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer shrink-0"
              title="User Account Menu"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-xs font-black text-white shadow-2xs shrink-0">
                {(profile?.full_name || user?.user_metadata?.full_name || userEmail || 'A').charAt(0).toUpperCase()}
              </div>
              <div className="hidden md:block text-left leading-tight">
                <p className="text-xs font-bold text-gray-900 dark:text-white truncate max-w-[140px]">
                  {profile?.full_name || userEmail.split('@')[0]}
                </p>
                <p className="text-[10px] text-gray-400 capitalize font-medium">
                  {userEmail === 'mudassir2k6@gmail.com'
                    ? '👑 Platform Owner'
                    : effectiveIsSuperAdmin
                    ? 'Super Administrator'
                    : effectiveIsAdmin
                    ? 'Administrator'
                    : isDealer
                    ? 'Solar Dealer'
                    : 'Verified User'}
                </p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-gray-400 shrink-0" />
            </button>

            {userDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setUserDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-2 shadow-2xl z-50 animate-in fade-in duration-150">
                  <div className="px-3 py-2.5 border-b border-gray-100 dark:border-gray-800 mb-1">
                    <p className="text-xs font-bold text-gray-900 dark:text-white truncate">
                      {profile?.full_name || user?.user_metadata?.full_name || 'mudassir nisar'}
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate font-mono">
                      {userEmail || 'mudassir2k6@gmail.com'}
                    </p>
                    <span className="mt-1 inline-block text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                      {userEmail === 'mudassir2k6@gmail.com' ? '👑 Platform Owner' : effectiveIsSuperAdmin ? '👑 Super Admin' : effectiveIsAdmin ? '🛡️ Admin' : '👤 User'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectTab('dashboard')}
                    className="flex w-full items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5 text-amber-500" />
                    <span>Dashboard Overview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab('my-ads')}
                    className="flex w-full items-center justify-between px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Package className="h-3.5 w-3.5 text-blue-500" />
                      <span>{effectiveIsAdmin ? 'All Solar Ads' : 'My Solar Ads'}</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono">({effectiveIsAdmin ? activePlatformAdsCount : activeMyAdsCount})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab('inbox')}
                    className="flex w-full items-center justify-between px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-3.5 w-3.5 text-purple-500" />
                      <span>Inbox</span>
                    </div>
                    {unreadInboxCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-rose-500 text-white font-black">
                        {unreadInboxCount}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab('profile')}
                    className="flex w-full items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                  >
                    <User className="h-3.5 w-3.5 text-emerald-500" />
                    <span>My Profile & Security</span>
                  </button>

                  {effectiveIsAdmin && (
                    <button
                      type="button"
                      onClick={() => selectTab('settings')}
                      className="flex w-full items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                    >
                      <Settings className="h-3.5 w-3.5 text-slate-500" />
                      <span>Website Settings & CMS</span>
                    </button>
                  )}

                  {onChangePassword && (
                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onChangePassword();
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                    >
                      <Lock className="h-3.5 w-3.5 text-amber-500" />
                      <span>Change Password</span>
                    </button>
                  )}

                  <div className="border-t border-gray-100 dark:border-gray-800 my-1 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        if (signOut) signOut();
                        else onBack();
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>
      ) : (
        <div className="md:hidden sticky top-0 z-30 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-2.5 py-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="px-2.5 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200 text-xs font-bold shrink-0 flex items-center gap-1.5"
            aria-label="Toggle dashboard menu"
          >
            {mobileMenuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            <span>Dashboard Menu</span>
          </button>
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800">
            Dashboard
          </span>
        </div>
      )}

      {/* Mobile Horizontal Subnav Quick Switcher */}
      <div className={`md:hidden sticky ${hasOuterNavbar ? 'top-11' : 'top-16'} z-20 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-2.5 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shadow-2xs`}>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="px-2.5 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-200 text-xs font-bold shrink-0 flex items-center gap-1.5 active:scale-95 transition-transform"
        >
          <Menu className="h-3.5 w-3.5" />
          <span>All Tabs</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab('dashboard')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
            activeTab === 'dashboard'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          Overview
        </button>

        <button
          type="button"
          onClick={() => selectTab('my-ads')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1.5 transition-colors ${
            activeTab === 'my-ads'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          <span>{effectiveIsAdmin ? 'All Ads' : 'My Ads'}</span>
          <span className="text-[10px] opacity-80 font-mono">({effectiveIsAdmin ? activePlatformAdsCount : activeMyAdsCount})</span>
        </button>

        <button
          type="button"
          onClick={() => selectTab('inbox')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1.5 transition-colors ${
            activeTab === 'inbox'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          <span>Inbox</span>
          {unreadInboxCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-rose-500 text-white font-black">
              {unreadInboxCount}
            </span>
          )}
        </button>

        {effectiveIsAdmin && (
          <>
            <button
              type="button"
              onClick={() => selectTab('products')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                activeTab === 'products'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Moderation ({activePlatformAdsCount})
            </button>

            <button
              type="button"
              onClick={() => selectTab('daily-rates')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                activeTab === 'daily-rates'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Daily Rates
            </button>

            <button
              type="button"
              onClick={() => selectTab('dealers-directory')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                activeTab === 'dealers-directory'
                  ? 'bg-primary-600 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Dealers
            </button>

            <button
              type="button"
              onClick={() => selectTab('installation-leads')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors flex items-center gap-1.5 ${
                activeTab === 'installation-leads'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <span>Installation Leads</span>
              {pendingLeadsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black bg-red-600 text-white animate-pulse">
                  {pendingLeadsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => selectTab('quotations')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors flex items-center gap-1.5 ${
                activeTab === 'quotations'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <span>Quotations</span>
              {unreadQuotationsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black bg-red-600 text-white animate-pulse ring-1 ring-white/50">
                  {unreadQuotationsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => selectTab('blog')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors flex items-center gap-1.5 ${
                activeTab === 'blog'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Blog</span>
            </button>

            <button
              type="button"
              onClick={() => selectTab('social-insights')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors flex items-center gap-1.5 ${
                activeTab === 'social-insights'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Social</span>
            </button>

            <button
              type="button"
              onClick={() => selectTab('pages')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                activeTab === 'pages'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              CMS Pages
            </button>

            <button
              type="button"
              onClick={() => selectTab('roles')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors flex items-center gap-1.5 ${
                activeTab === 'roles'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-purple-400" />
              <span>Roles & Permissions</span>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-mono bg-purple-950/60 text-purple-200">
                {usersList.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectTab('settings')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
                activeTab === 'settings'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Site Settings
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => selectTab('profile')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors ${
            activeTab === 'profile'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          Profile
        </button>
      </div>

      {/* Main Unified Dashboard Body */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        {/* Mobile Backdrop Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Navigation Sidebar (Desktop persistent sidebar + Mobile slide-out drawer) */}
        <aside
          className={`fixed md:sticky top-0 md:top-16 left-0 z-50 md:z-10 h-full md:h-[calc(100vh-4rem)] w-72 md:w-64 max-w-[85vw] md:max-w-none border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shrink-0 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-in-out ${
            mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
          }`}
        >
          <nav className="space-y-1">
            {/* Mobile Drawer Close Header */}
            <div className="flex md:hidden items-center justify-between pb-3 mb-3 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
                  Navigation Menu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* User card in sidebar */}
            <div className="mb-4 p-3 rounded-2xl bg-slate-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white font-black flex items-center justify-center text-sm shadow-xs">
                {(profile?.full_name || user?.email || 'U').charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-gray-900 dark:text-white truncate">
                  {profile?.full_name || user?.user_metadata?.full_name || 'My Account'}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
              </div>
            </div>

            {/* TAB 1: OVERVIEW */}
            <button
              type="button"
              onClick={() => selectTab('dashboard')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'dashboard'
                  ? 'bg-amber-500 text-white shadow-sm font-black'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <LayoutDashboard className="h-4 w-4" />
                <span>Overview</span>
              </div>
            </button>

            {/* TAB 2: MY ADS & INVENTORY */}
            <button
              type="button"
              onClick={() => selectTab('my-ads')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'my-ads'
                  ? 'bg-amber-500 text-white shadow-sm font-black'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Package className="h-4 w-4" />
                <span>{effectiveIsAdmin ? 'Platform Solar Ads' : 'My Solar Ads'}</span>
              </div>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                activeTab === 'my-ads' ? 'bg-amber-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}>
                {effectiveIsAdmin ? activePlatformAdsCount : activeMyAdsCount}
              </span>
            </button>

            {/* TAB 3: PRODUCTS & MODERATION (SUPER ADMIN & ADMIN ONLY) */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('products')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'products'
                    ? 'bg-amber-500 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Tag className="h-4 w-4" />
                  <span>Marketplace Moderation</span>
                </div>
                <span className="text-[10px] text-gray-400 font-mono">{activePlatformAdsCount}</span>
              </button>
            )}

            {/* TAB 4: INBOX & INQUIRIES */}
            <button
              type="button"
              onClick={() => selectTab('inbox')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'inbox'
                  ? 'bg-amber-500 text-white shadow-sm font-black'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4" />
                <span>Inbox {effectiveIsAdmin ? '(info@sellsolar.pk)' : 'Messages'}</span>
              </div>
              {unreadInboxCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-black">
                  {unreadInboxCount}
                </span>
              )}
            </button>

            {/* TAB 5: ANALYTICS & TRAFFIC */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('analytics')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'analytics'
                    ? 'bg-amber-500 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ChartColumn className="h-4 w-4" />
                  <span>Analytics & Traffic</span>
                </div>
              </button>
            )}

            {/* TAB: BLOG & GUIDES (SUPER ADMIN & ADMIN) */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('blog')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'blog'
                    ? 'bg-amber-500 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-amber-500" />
                  <span>Blog & Guides</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 font-bold">
                  Add
                </span>
              </button>
            )}

            {/* TAB: SOCIAL INSIGHTS (SUPER ADMIN & ADMIN) */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('social-insights')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'social-insights'
                    ? 'bg-amber-500 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <TrendingUp className={`h-4 w-4 ${activeTab === 'social-insights' ? 'text-white' : 'text-amber-500'}`} />
                  <span>Social Insights</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 font-bold">
                  Live
                </span>
              </button>
            )}

            {/* TAB 6: PAGES & CONTENT CMS (SUPER ADMIN & ADMIN) */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('pages')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'pages'
                    ? 'bg-amber-500 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4" />
                  <span>Pages & CMS</span>
                </div>
                <span className="text-[10px] text-gray-400 font-mono">{allPagesList.length}</span>
              </button>
            )}

            {/* TAB 7: DAILY PRICE BENCHMARKS & SHEETS */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('daily-rates')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'daily-rates'
                    ? 'bg-emerald-600 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <DollarSign className="h-4 w-4 text-emerald-500" />
                  <span>Daily Prices & Sheets</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 font-bold">
                  Live
                </span>
              </button>
            )}

            {/* TAB 8: VERIFIED DEALERS DIRECTORY */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('dealers-directory')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'dealers-directory'
                    ? 'bg-primary-600 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Store className="h-4 w-4 text-primary-500" />
                  <span>Solar Dealers (80+)</span>
                </div>
                <span className="text-[10px] text-gray-400 font-mono">8 Cities</span>
              </button>
            )}

            {/* TAB 9: TURNKEY INSTALLATION LEADS */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('installation-leads')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'installation-leads'
                    ? 'bg-indigo-600 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Wrench className={`h-4 w-4 ${activeTab === 'installation-leads' ? 'text-white' : 'text-indigo-500'}`} />
                  <span>Installation Leads</span>
                </div>
                {pendingLeadsCount > 0 ? (
                  <span className="flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-black rounded-full bg-red-600 text-white shadow-xs animate-pulse ring-1 ring-white/50">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                    {pendingLeadsCount} New
                  </span>
                ) : (
                  <span className={`text-[10px] font-mono ${activeTab === 'installation-leads' ? 'text-indigo-200' : 'text-gray-400'}`}>
                    {installationRequests.length}
                  </span>
                )}
              </button>
            )}

            {/* TAB 10: CUSTOMER QUOTATIONS & LIVE ALERTS */}
            {effectiveIsAdmin && (
              <button
                type="button"
                onClick={() => selectTab('quotations')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === 'quotations'
                    ? 'bg-red-600 text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FileText className={`h-4 w-4 ${activeTab === 'quotations' ? 'text-white' : 'text-amber-500'}`} />
                  <span>Customer Quotations</span>
                </div>
                {unreadQuotationsCount > 0 ? (
                  <span className="flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-black rounded-full bg-red-600 text-white shadow-xs animate-pulse ring-1 ring-white/50">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                    {unreadQuotationsCount} New
                  </span>
                ) : (
                  <span className={`text-[10px] font-mono ${activeTab === 'quotations' ? 'text-red-100' : 'text-gray-400'}`}>
                    {quotationDownloads.length}
                  </span>
                )}
              </button>
            )}

            {/* SUPER ADMIN & ADMIN ROLES TABS */}
            {effectiveIsAdmin && (
              <>
                <div className="pt-3 pb-1 px-3 text-[10px] font-black uppercase tracking-wider text-purple-600 dark:text-purple-400">
                  Administration & Access
                </div>

                <button
                  type="button"
                  onClick={() => selectTab('roles')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    activeTab === 'roles'
                      ? 'bg-purple-600 text-white shadow-sm font-black'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-purple-500" />
                    <span>Roles & Permissions</span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono">{usersList.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab('settings')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    activeTab === 'settings'
                      ? 'bg-purple-600 text-white shadow-sm font-black'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Settings className="h-4 w-4 text-purple-500" />
                    <span>Website Settings & CMS</span>
                  </div>
                </button>
              </>
            )}

            {/* TAB: MY PROFILE & SECURITY */}
            <div className="pt-3 pb-1 px-3 text-[10px] font-black uppercase tracking-wider text-gray-400">
              Personal Account
            </div>
            <button
              type="button"
              onClick={() => selectTab('profile')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'profile'
                  ? 'bg-amber-500 text-white shadow-sm font-black'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <User className="h-4 w-4" />
                <span>My Profile & Security</span>
              </div>
            </button>
          </nav>

          {/* Sidebar Footer */}
          <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800 space-y-2">
            <div className="px-1 pb-1">
              <p className="px-2 pb-1.5 text-[10px] font-black uppercase tracking-wider text-gray-400">
                Marketplace
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { href: '/prices', label: "Today's Rates", icon: Zap },
                  { href: '/blog', label: 'Blog', icon: BookOpen },
                  { href: '/calculator', label: 'Load Calculator', icon: Calculator },
                  { href: '/dealers', label: 'Verified Dealers', icon: Store },
                  { href: '/verification', label: 'Verify Plates', icon: ShieldCheck },
                  { href: '/install', label: 'Installation', icon: Wrench },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileMenuOpen(false);
                        if (typeof window !== 'undefined') window.location.href = item.href;
                      }}
                      className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-800 text-[11px] font-bold text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-amber-950/30 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
                    >
                      <Icon className="h-3 w-3 text-amber-500 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
            <a
              href="/"
              onClick={handleGoHome}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer"
            >
              <Home className="h-3.5 w-3.5 text-amber-500" />
              <span>Back to Main Marketplace</span>
            </a>
            {onPostAd && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onPostAd();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-bold shadow-sm hover:from-amber-600 hover:to-amber-700 transition-all"
              >
                <PlusCircle className="h-4 w-4" />
                <span>Post New Solar Ad</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                signOut?.();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 min-w-0 p-3 sm:p-6 lg:p-8 overflow-y-auto">
          {effectiveIsAdmin && unreadQuotationsCount > 0 && (
            <div className="mb-5 p-3.5 sm:p-4 rounded-2xl border-2 border-red-400/80 dark:border-red-700 bg-gradient-to-r from-red-50 via-amber-50/80 to-white dark:from-red-950/60 dark:via-amber-950/30 dark:to-gray-900 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-xs animate-pulse">
                  <Bell className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black uppercase tracking-wider text-red-700 dark:text-red-300">
                      New Solar Quotation Alert ({unreadQuotationsCount} Unseen)
                    </span>
                    {latestUnreadQuote?.quotation_ref && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/90 dark:bg-gray-800 border border-red-200 dark:border-red-800 text-gray-800 dark:text-gray-200">
                        {latestUnreadQuote.quotation_ref}
                      </span>
                    )}
                  </div>
                  {latestUnreadQuote && (
                    <p className="text-xs text-gray-800 dark:text-gray-200 mt-1">
                      <strong>{latestUnreadQuote.customer_name || 'Customer'}</strong>
                      {latestUnreadQuote.customer_phone ? ` (${latestUnreadQuote.customer_phone})` : ''} took a{' '}
                      <strong className="text-amber-700 dark:text-amber-400">
                        {latestUnreadQuote.system_kw} kW {String(latestUnreadQuote.system_type || '').toUpperCase()}
                      </strong>{' '}
                      quotation in <strong>{latestUnreadQuote.city || 'Pakistan'}</strong> (
                      <strong className="text-emerald-700 dark:text-emerald-400">
                        {formatPrice(latestUnreadQuote.total_amount || 0)}
                      </strong>
                      ).
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => selectTab('quotations')}
                  className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-xs cursor-pointer"
                >
                  Open Quotations →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    markAllQuotationsAsSeen(quotationDownloads);
                    loadQuotes();
                  }}
                  className="px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 text-xs font-bold cursor-pointer"
                >
                  Mark Seen
                </button>
              </div>
            </div>
          )}

          <TabErrorBoundary activeTab={activeTab} onReset={() => selectTab('dashboard')}>
          {/* TAB 1: DASHBOARD / OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Role-aware Welcome Banner */}
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/5 to-transparent border border-amber-200/60 dark:border-amber-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                      Welcome back,
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      effectiveIsSuperAdmin
                        ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                        : effectiveIsAdmin
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                        : isDealer
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                    }`}>
                      {effectiveIsSuperAdmin
                        ? '👑 Super Admin Master'
                        : effectiveIsAdmin
                        ? '🛡️ Administrator'
                        : isDealer
                        ? '🏬 Verified Dealer'
                        : '👤 Registered Seller'}
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white mt-1">
                    {profile?.full_name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'SellSolar User'}
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {effectiveIsSuperAdmin
                      ? 'You have master control over website CMS, user roles, inbox, and marketplace equipment.'
                      : isDealer
                      ? 'Manage your commercial solar inventory, monitor buyer inquiries, and update showroom profile.'
                      : 'Manage your active solar listings, monitor ad views, and check customer inquiries.'}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {onPostAd && (
                    <button
                      type="button"
                      onClick={onPostAd}
                      className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition-all"
                    >
                      <PlusCircle className="h-4 w-4" />
                      <span>Post Solar Ad</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveTab('my-ads')}
                    className="btn-secondary text-xs px-3.5 py-2.5 font-bold"
                  >
                    My Ads ({activeMyAdsCount})
                  </button>
                </div>
              </div>

              {/* Backend Status & Drill-Down Action Bar */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-gray-900 border border-emerald-200/80 dark:border-emerald-900/40 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <div>
                    <p className="text-xs font-black text-gray-900 dark:text-white flex items-center gap-2 flex-wrap">
                      <span>Pure Real Data Active</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                        {installationRequests.length} Real Installation Lead{installationRequests.length === 1 ? '' : 's'} Preserved
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        Demo Data Zeroed (0)
                      </span>
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                      All visits, mock inquiries, and sample listings set to 0. Genuine turnkey installation leads remain protected and live.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-center shrink-0 flex-wrap">
                  <button
                    type="button"
                    onClick={handleResetEverythingToZeroExceptLeads}
                    className="px-3 py-1.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                    title="Reset all mock data, visits, and inquiries to 0 while keeping installation leads safe"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                    <span>Set All to 0 (Keep Leads Safe)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openDrillDown('users')}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Open Drill-Down</span>
                  </button>
                  <button
                    type="button"
                    onClick={loadData}
                    className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs font-bold transition-all cursor-pointer"
                    title="Refresh data from backend"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* KPI Cards: Platform KPIs (if Super Admin/Admin) or Personal KPIs (if Dealer/Customer) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 gap-3 sm:gap-4">
                {effectiveIsAdmin ? (
                  <>
                    {/* Customer Quotations Alert KPI Card */}
                    <button
                      type="button"
                      onClick={() => selectTab('quotations')}
                      className={`p-4 rounded-2xl border-2 shadow-xs hover:shadow-md transition-all cursor-pointer group text-left relative overflow-hidden ${
                        unreadQuotationsCount > 0
                          ? 'bg-red-50/90 dark:bg-red-950/50 border-red-500/80 dark:border-red-500/60'
                          : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-black text-red-900 dark:text-red-200 uppercase tracking-wider flex items-center gap-1.5">
                          <span>Quotations</span>
                          {unreadQuotationsCount > 0 && (
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                          )}
                        </p>
                        <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      </div>
                      <div className="flex items-baseline justify-between mt-1">
                        <p className="text-2xl font-black text-gray-900 dark:text-white">
                          {quotationDownloads.length}
                        </p>
                        {unreadQuotationsCount > 0 ? (
                          <span className="px-1.5 py-0.5 rounded-full text-[9px] font-black bg-red-600 text-white animate-pulse">
                            {unreadQuotationsCount} New
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold text-amber-700 dark:text-amber-400">
                            Saved
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-amber-700 dark:text-amber-300 font-bold flex items-center gap-0.5 mt-1">
                        Customer Alerts →
                      </span>
                    </button>

                    {/* Synchronized Turnkey Installation Leads KPI Card (Highlighted - Real Data) */}
                    <button
                      type="button"
                      onClick={() => selectTab('installation-leads')}
                      className="p-4 rounded-2xl bg-indigo-50/90 dark:bg-indigo-950/60 border-2 border-indigo-500/80 dark:border-indigo-500/60 shadow-xs hover:border-indigo-600 hover:shadow-md transition-all cursor-pointer group text-left relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-black text-indigo-900 dark:text-indigo-200 uppercase tracking-wider flex items-center gap-1.5">
                          <span>Installation Leads</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Real User Leads Live" />
                        </p>
                        <Wrench className="w-4 h-4 text-indigo-600 dark:text-indigo-400 group-hover:rotate-45 transition-transform" />
                      </div>
                      <div className="flex items-baseline justify-between mt-1">
                        <p className="text-2xl font-black text-indigo-950 dark:text-indigo-100">
                          {installationRequests.length}
                        </p>
                        {pendingLeadsCount > 0 ? (
                          <span className="px-1.5 py-0.5 rounded-full text-[9px] font-black bg-red-600 text-white animate-pulse">
                            {pendingLeadsCount} New
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400">
                            Real
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-indigo-600 dark:text-indigo-300 font-bold flex items-center gap-0.5 mt-1">
                        Protected &amp; Live →
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openDrillDown('users')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-amber-400 dark:hover:border-amber-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Total Users</p>
                        <Users className="w-3.5 h-3.5 text-gray-400 group-hover:text-amber-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-gray-900 dark:text-white mt-1">{usersList.length}</p>
                      <span className="text-[10px] text-amber-500 dark:text-amber-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('dealers')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-primary-400 dark:hover:border-primary-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Dealers</p>
                        <Store className="w-3.5 h-3.5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-primary-600 dark:text-primary-400 mt-1">
                        {usersList.filter((u) => u.role === 'dealer' || u.is_verified_dealer).length}
                      </p>
                      <span className="text-[10px] text-primary-500 dark:text-primary-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('listings')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-amber-400 dark:hover:border-amber-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Market Listings</p>
                        <Tag className="w-3.5 h-3.5 text-gray-400 group-hover:text-amber-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-gray-900 dark:text-white mt-1">{activePlatformAdsCount}</p>
                      <span className="text-[10px] text-amber-500 dark:text-amber-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('my-ads')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-amber-400 dark:hover:border-amber-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">My Active Ads</p>
                        <Package className="w-3.5 h-3.5 text-gray-400 group-hover:text-amber-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-amber-500 mt-1">{effectiveIsAdmin ? activePlatformAdsCount : activeMyAdsCount}</p>
                      <span className="text-[10px] text-amber-500 dark:text-amber-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('hot-sell')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-rose-400 dark:hover:border-rose-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Hot Sell Badges</p>
                        <Flame className="w-3.5 h-3.5 text-gray-400 group-hover:text-rose-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-rose-500 mt-1">
                        {listingsList.filter((l) => l.is_hot_sell || l.featured).length}
                      </p>
                      <span className="text-[10px] text-rose-500 dark:text-rose-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('inbox', 'unread')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-purple-400 dark:hover:border-purple-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Inbox Unread</p>
                        <MessageSquare className="w-3.5 h-3.5 text-gray-400 group-hover:text-purple-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-purple-600 dark:text-purple-400 mt-1">{unreadInboxCount}</p>
                      <span className="text-[10px] text-purple-500 dark:text-purple-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => openDrillDown('my-ads')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-amber-400 dark:hover:border-amber-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">My Total Ads</p>
                        <Package className="w-3.5 h-3.5 text-gray-400 group-hover:text-amber-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-gray-900 dark:text-white mt-1">{effectiveIsAdmin ? activePlatformAdsCount : activeMyAdsCount}</p>
                      <span className="text-[10px] text-amber-500 dark:text-amber-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('listings')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-emerald-400 dark:hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Active Listings</p>
                        <Tag className="w-3.5 h-3.5 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                        {myAds.filter((a) => !a.is_sold && a.status !== 'sold').length}
                      </p>
                      <span className="text-[10px] text-emerald-500 dark:text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('listings')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-gray-400 dark:hover:border-gray-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Sold Products</p>
                        <CheckCircle2 className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-gray-600 dark:text-gray-300 mt-1">
                        {myAds.filter((a) => a.is_sold || a.status === 'sold').length}
                      </p>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('views')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-amber-400 dark:hover:border-amber-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Views on My Ads</p>
                        <Eye className="w-3.5 h-3.5 text-gray-400 group-hover:text-amber-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-amber-500 mt-1">
                        {myAds.reduce((acc, curr) => acc + (getRealisticAdViews(curr) || 0), 0).toLocaleString()}
                      </p>
                      <span className="text-[10px] text-amber-500 dark:text-amber-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('users')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-primary-400 dark:hover:border-primary-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Account Role</p>
                        <Users className="w-3.5 h-3.5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                      </div>
                      <p className="text-base font-black text-primary-600 capitalize mt-2">
                        {isDealer ? 'Dealer' : 'Seller'}
                      </p>
                      <span className="text-[10px] text-primary-500 dark:text-primary-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDrillDown('inbox')}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs hover:border-purple-400 dark:hover:border-purple-500 hover:shadow-md transition-all cursor-pointer group text-left"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Inquiries</p>
                        <MessageSquare className="w-3.5 h-3.5 text-gray-400 group-hover:text-purple-500 transition-colors" />
                      </div>
                      <p className="text-2xl font-black text-purple-600 dark:text-purple-400 mt-1">
                        {unreadInboxCount}
                      </p>
                      <span className="text-[10px] text-purple-500 dark:text-purple-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 mt-1">
                        Drill down →
                      </span>
                    </button>
                  </>
                )}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-amber-500" />
                      Inquiries & Messages
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {isSuperAdmin
                        ? 'Check incoming contact messages to info@sellsolar.pk and reply directly.'
                        : 'Check inquiries from buyers interested in your solar equipment.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inbox')}
                    className="mt-4 btn-primary text-xs w-full py-2"
                  >
                    Open Inbox ({unreadInboxCount} New)
                  </button>
                </div>

                <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                      <Package className="h-4 w-4 text-amber-500" />
                      My Solar Equipment
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {effectiveIsAdmin ? `Viewing all ${activePlatformAdsCount} active solar listings live across Pakistan (${activeMyAdsCount} personal).` : `You currently have ${activeMyAdsCount} active solar listings on the SellSolar marketplace.`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('my-ads')}
                    className="mt-4 btn-secondary text-xs w-full py-2"
                  >
                    {effectiveIsAdmin ? `Manage All Platform Ads (${activePlatformAdsCount})` : `Manage My Ads (${activeMyAdsCount})`}
                  </button>
                </div>

                {effectiveIsSuperAdmin ? (
                  <div className="p-5 rounded-2xl border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-purple-950/20 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-purple-900 dark:text-purple-200 flex items-center gap-2">
                        <Settings className="h-4 w-4 text-purple-600" />
                        Website Settings & CMS
                      </h3>
                      <p className="text-xs text-purple-700 dark:text-purple-300 mt-1">
                        Control WhatsApp number, site logo, brand text and social media links.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('settings')}
                      className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white transition-colors"
                    >
                      Configure Site Settings
                    </button>
                  </div>
                ) : (
                  <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                        <User className="h-4 w-4 text-emerald-500" />
                        Profile & Security
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Update your contact number, city, and change your account password.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('profile')}
                      className="mt-4 btn-secondary text-xs w-full py-2"
                    >
                      View Profile Settings
                    </button>
                  </div>
                )}
              </div>

              {/* Quick Navigation Cards for Administrative Modules */}
              {effectiveIsSuperAdmin && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-emerald-950 dark:text-emerald-200 flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-emerald-600" />
                        Daily Rates & Benchmarks
                      </h3>
                      <p className="text-xs text-emerald-800/80 dark:text-emerald-300 mt-1">
                        Adjust official Islamabad PKR/Watt panel rates, inverters, and lithium storage prices live.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('daily-rates')}
                      className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                    >
                      Update Benchmark Rates
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl border border-primary-200 dark:border-primary-900/60 bg-primary-50/40 dark:bg-primary-950/20 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-primary-950 dark:text-primary-200 flex items-center gap-2">
                        <Store className="h-4 w-4 text-primary-600" />
                        Solar Dealers Directory
                      </h3>
                      <p className="text-xs text-primary-800/80 dark:text-primary-300 mt-1">
                        Manage 80+ certified verified solar dealers, authorized brands, and city showrooms.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('dealers-directory')}
                      className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-primary-600 hover:bg-primary-700 text-white transition-colors"
                    >
                      Manage Verified Dealers
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-indigo-950 dark:text-indigo-200 flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Wrench className="h-4 w-4 text-indigo-600" />
                          Installation Leads
                        </span>
                        {pendingLeadsCount > 0 && (
                          <span className="px-2 py-0.5 text-[10px] font-black rounded-full bg-red-600 text-white animate-pulse">
                            {pendingLeadsCount} New
                          </span>
                        )}
                      </h3>
                      <p className="text-xs text-indigo-800/80 dark:text-indigo-300 mt-1">
                        Review customer site surveys, EPC requests, tracking codes, and WhatsApp dispatch.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('installation-leads')}
                      className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors flex items-center justify-between"
                    >
                      <span>View Installation Leads</span>
                      {pendingLeadsCount > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-red-500 text-white">
                          {pendingLeadsCount} Pending
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* My Recent Listings on Overview */}
              <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-base text-gray-900 dark:text-white flex items-center gap-2">
                      <Package className="h-4 w-4 text-amber-500" />
                      My Recent Solar Ads
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Your recently listed solar equipment on SellSolar.pk
                    </p>
                  </div>
                  {onPostAd && (
                    <button
                      type="button"
                      onClick={onPostAd}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
                    >
                      <PlusCircle className="h-3.5 w-3.5" />
                      <span>Post New Ad</span>
                    </button>
                  )}
                </div>

                {myDeletedAds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMyAdsFilter('deleted');
                      selectTab('my-ads');
                    }}
                    className="w-full mb-3 px-3 py-2 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/70 dark:bg-rose-950/30 text-left text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
                  >
                    {myDeletedAds.length} Deleted Ad{myDeletedAds.length === 1 ? '' : 's'} — open Deleted Ads
                  </button>
                )}

                {myAds.length === 0 ? (
                  <div className="py-8 text-center border border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
                    <Package className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-xs font-bold text-gray-700 dark:text-gray-300">You haven't posted any ads yet</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">Sell your used or new solar panels, inverters and batteries.</p>
                    {onPostAd && (
                      <button
                        type="button"
                        onClick={onPostAd}
                        className="mt-3 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold"
                      >
                        + Post Free Ad
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {myAds.slice(0, 3).map((ad) => {
                      const isAdSold = ad.is_sold || ad.status === 'sold';
                      const isAdInactive = ad.status === 'inactive' || ad.status === 'disabled' || ad.is_ad_disabled;
                      return (
                        <div
                          key={ad.id}
                          className="p-3.5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 flex flex-col justify-between gap-3 shadow-2xs hover:border-amber-300 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-gray-900 dark:text-white truncate" title={ad.title}>
                                {ad.title}
                              </p>
                              <p className="text-xs font-black text-amber-600 dark:text-amber-400 mt-0.5">
                                {formatPrice(ad.price)}
                              </p>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 ${
                                isAdSold
                                  ? 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                                  : isAdInactive
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              }`}
                            >
                              {isAdSold ? 'Sold' : isAdInactive ? 'Inactive' : 'Active'}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 pt-2 border-t border-gray-200/60 dark:border-gray-700/60">
                            <button
                              type="button"
                              onClick={() => handleToggleActiveInactive(ad.id)}
                              className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                                isAdInactive || isAdSold
                                  ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                                  : 'bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                              }`}
                              title={isAdInactive || isAdSold ? 'Activate Ad' : 'Pause Ad'}
                            >
                              {isAdInactive || isAdSold ? '▶ Active' : '⏸ Pause'}
                            </button>

                            <button
                              type="button"
                              onClick={() => setEditingAd(ad)}
                              className="py-1 px-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                              title="Edit Ad Details"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>Edit</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onNavigateToListing?.(ad.id)}
                              className="py-1 px-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1"
                              title="View Ad on Marketplace"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>View</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteMyAd(ad.id)}
                              className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                              title="Delete Ad"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: INBOX (info@sellsolar.pk) */}
          {activeTab === 'inbox' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                    <Mail className="h-6 w-6 text-amber-500" />
                    Inbox (info@sellsolar.pk)
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Customer contact messages, dealer inquiries, and direct responses.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://mail.google.com/mail/u/0/#search/info%40sellsolar.pk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
                    title="Open incoming emails forwarded to admin inbox"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open in Gmail</span>
                  </a>

                  <button
                    type="button"
                    onClick={async () => {
                      setSyncingInbox(true);
                      try {
                        const msgs = await fetchSharedInboxMessages();
                        if (msgs && msgs.length > 0) setInboxMessages(msgs);
                        showToast?.('Inbox synchronized successfully', 'success');
                      } catch {}
                      setSyncingInbox(false);
                    }}
                    disabled={syncingInbox}
                    className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${syncingInbox ? 'animate-spin text-amber-500' : ''}`} />
                    <span>{syncingInbox ? 'Syncing...' : 'Sync'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsComposing(true);
                      setSelectedMessage(null);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
                  >
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span>Compose Message</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setInboxFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      inboxFilter === 'all'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    All ({inboxMessages.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setInboxFilter('unread')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      inboxFilter === 'unread'
                        ? 'bg-rose-500 text-white shadow-xs'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    Unread ({unreadInboxCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setInboxFilter('replied')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      inboxFilter === 'replied'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    Replied ({inboxMessages.filter((m) => m.status === 'replied').length})
                  </button>

                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search tickets, senders..."
                      value={inboxSearchQuery}
                      onChange={(e) => setInboxSearchQuery(e.target.value)}
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 outline-none focus:ring-1 focus:ring-amber-500 w-44 sm:w-56"
                    />
                  </div>
                </div>
              </div>

              {/* Email Routing Info Banner */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
                <div className="flex items-start sm:items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
                  <div>
                    <span className="font-bold text-amber-900 dark:text-amber-200">Email Routing to Admin Inbox:</span>{' '}
                    <span className="text-amber-800/90 dark:text-amber-300/90">
                      Emails sent to <strong>info@sellsolar.pk</strong> route straight to your administrator email inbox.
                      Website contact inquiries and messages also log in real time below.
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  <button
                    type="button"
                    onClick={handleSendTestNotification}
                    disabled={isSendingTestEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-amber-300 dark:border-amber-700 hover:bg-amber-100 text-amber-900 dark:text-amber-200 font-bold text-xs shadow-2xs transition-all active:scale-95 cursor-pointer disabled:opacity-60"
                    title="Send a test email notification to admin inbox"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-600" />
                    <span>{isSendingTestEmail ? 'Sending Alert...' : 'Send Test Email'}</span>
                  </button>
                  <a
                    href="https://mail.google.com/mail/u/0/#search/info%40sellsolar.pk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs transition-all active:scale-95"
                  >
                    <span>Open Gmail Inbox</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Message Layout: List + Detail */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Message List (hidden on mobile if a message is selected or composing) */}
                <div className={`lg:col-span-5 space-y-2 ${(selectedMessage || isComposing) ? 'hidden lg:block' : 'block'}`}>
                  {filteredInbox.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-xs text-gray-400">
                      No messages found in this category.
                    </div>
                  ) : (
                    filteredInbox.map((msg) => {
                      const isSelected = selectedMessage?.id === msg.id;
                      return (
                        <div
                          key={msg.id}
                          onClick={() => {
                            setIsComposing(false);
                            setSelectedMessage(msg);
                            markMessageAsRead(msg.id);
                          }}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'border-amber-500 bg-amber-50/40 dark:bg-amber-950/20 shadow-xs'
                              : isInboxMessageUnread(msg)
                              ? 'border-rose-200 dark:border-rose-900/60 bg-white dark:bg-gray-900 font-bold'
                              : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 opacity-80 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                              {msg.ticketNumber}
                            </span>
                            <span className="text-[10px] text-gray-400">
                              {new Date(msg.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-gray-900 dark:text-white mt-1 truncate">
                            {msg.subject || 'Inquiry'}
                          </h4>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate mt-0.5">
                            {msg.senderName} • {msg.senderEmail}
                          </p>
                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100 dark:border-gray-800 text-[10px]">
                            <span className="text-gray-400">{msg.category}</span>
                            <span className={`px-1.5 py-0.5 rounded font-black uppercase ${
                              msg.status === 'replied'
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                : !msg.is_read
                                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                                : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                            }`}>
                              {msg.status}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Message Detail / Composer Panel */}
                <div className={`lg:col-span-7 ${(!selectedMessage && !isComposing) ? 'hidden lg:block' : 'block'}`}>
                  {isComposing ? (
                    <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 space-y-4">
                      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setIsComposing(false)}
                            className="p-1.5 -ml-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
                          >
                            <ArrowLeft className="h-4 w-4" />
                          </button>
                          <h3 className="text-base font-black text-gray-900 dark:text-white flex items-center gap-2">
                            <Mail className="h-4 w-4 text-amber-500" />
                            Compose New Message
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsComposing(false)}
                          className="text-xs font-bold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                        >
                          Cancel
                        </button>
                      </div>

                      <form onSubmit={handleSendCompose} className="space-y-3.5 text-xs">
                        <div>
                          <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                            Recipient Email *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. customer@example.com or info@sellsolar.pk"
                            value={composeForm.recipientEmail}
                            onChange={(e) => setComposeForm({ ...composeForm, recipientEmail: e.target.value })}
                            className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                              Subject *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Turnkey 10kW Solar Quotation"
                              value={composeForm.subject}
                              onChange={(e) => setComposeForm({ ...composeForm, subject: e.target.value })}
                              className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                            />
                          </div>
                          <div>
                            <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                              Category
                            </label>
                            <select
                              value={composeForm.category}
                              onChange={(e) => setComposeForm({ ...composeForm, category: e.target.value })}
                              className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                            >
                              <option value="General Inquiry">General Inquiry</option>
                              <option value="Dealer Verification">Dealer Verification</option>
                              <option value="Product Inquiry">Product Inquiry</option>
                              <option value="Customer Support">Customer Support</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                            Message Body *
                          </label>
                          <textarea
                            rows={5}
                            required
                            placeholder="Write your message here..."
                            value={composeForm.message}
                            onChange={(e) => setComposeForm({ ...composeForm, message: e.target.value })}
                            className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                          />
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-[11px] text-gray-400">
                            Sender: <strong>{user?.email || 'info@sellsolar.pk'}</strong>
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setIsComposing(false)}
                              className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="btn-primary text-xs px-4 py-2 flex items-center gap-1.5"
                            >
                              <Send className="h-3.5 w-3.5" />
                              Send Message
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
                  ) : selectedMessage ? (
                    <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 space-y-4">
                      {/* Mobile back button */}
                      <div className="flex items-center justify-between lg:hidden pb-2 border-b border-gray-100 dark:border-gray-800">
                        <button
                          type="button"
                          onClick={() => setSelectedMessage(null)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          Back to all messages
                        </button>
                      </div>

                      <div className="flex items-start justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                              {selectedMessage.ticketNumber}
                            </span>
                            <span className="text-xs text-gray-400">
                              Sent to: <strong>{selectedMessage.recipientEmail || 'info@sellsolar.pk'}</strong>
                            </span>
                          </div>
                          <h3 className="text-lg font-black text-gray-900 dark:text-white mt-2">
                            {selectedMessage.subject}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                            From: <strong>{selectedMessage.senderName}</strong> ({selectedMessage.senderEmail}){' '}
                            {selectedMessage.senderPhone && `• Phone: ${selectedMessage.senderPhone}`}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            deleteInboxMessage(selectedMessage.id);
                            setSelectedMessage(null);
                            setInboxMessages(getInboxMessages());
                          }}
                          className="p-2 text-gray-400 hover:text-rose-500 transition-colors"
                          title="Delete message"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Message Content */}
                      <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 text-xs sm:text-sm text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-wrap">
                        {selectedMessage.message}
                      </div>

                      {/* Reply Thread */}
                      {selectedMessage.replies && selectedMessage.replies.length > 0 && (
                        <div className="space-y-3 pt-2">
                          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Responses Sent</h4>
                          {selectedMessage.replies.map((rep) => (
                            <div
                              key={rep.id}
                              className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs"
                            >
                              <div className="flex items-center justify-between text-[11px] font-bold text-emerald-800 dark:text-emerald-300 mb-1">
                                <span>{rep.sender}</span>
                                <span className="font-normal text-gray-400">
                                  {new Date(rep.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              <p className="text-gray-700 dark:text-gray-300">{rep.text}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply Composer */}
                      <form onSubmit={handleSendReply} className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
                        <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block">
                          Send Reply to {selectedMessage.senderEmail}
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Type your official response to this inquiry..."
                          className="w-full p-3 text-xs sm:text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] text-gray-400">
                            Reply will be sent from <strong>info@sellsolar.pk</strong>
                          </span>
                          <div className="flex items-center gap-2 flex-wrap">
                            {selectedMessage.senderEmail && (
                              <>
                                <a
                                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                                    selectedMessage.senderEmail
                                  )}&su=${encodeURIComponent(
                                    `Re: [${selectedMessage.ticketNumber}] ${selectedMessage.subject || 'SellSolar Inquiry'}`
                                  )}&body=${encodeURIComponent(
                                    `Dear ${selectedMessage.senderName || 'Valued User'},\n\n${replyText || ''}\n\nBest regards,\nSellSolar Support Team\ninfo@sellsolar.pk`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all active:scale-95"
                                  title="Open reply draft in Gmail web"
                                >
                                  <span className="h-3.5 w-3.5 rounded bg-white/20 flex items-center justify-center text-[9px] font-black">M</span>
                                  <span>Reply in Gmail</span>
                                </a>
                                <a
                                  href={`mailto:${encodeURIComponent(selectedMessage.senderEmail)}?subject=${encodeURIComponent(
                                    `Re: [${selectedMessage.ticketNumber}] ${selectedMessage.subject || 'SellSolar Inquiry'}`
                                  )}&body=${encodeURIComponent(
                                    `Dear ${selectedMessage.senderName || 'Valued User'},\n\n${replyText || ''}\n\nBest regards,\nSellSolar Support Team\ninfo@sellsolar.pk`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold text-xs flex items-center gap-1.5 transition-all"
                                  title="Open draft in default email app"
                                >
                                  <Mail className="h-3.5 w-3.5 text-amber-500" />
                                  <span className="hidden sm:inline">Mail App</span>
                                </a>
                              </>
                            )}
                            <button
                              type="submit"
                              disabled={!replyText.trim()}
                              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
                            >
                              <Send className="h-3.5 w-3.5" />
                              Dispatch Reply
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 text-xs text-gray-400">
                      <Mail className="h-8 w-8 text-gray-300 dark:text-gray-700 mb-2" />
                      Select an inquiry from the list on the left to read and reply, or click Compose Message.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ANALYTICS & TRAFFIC */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                    <ChartColumn className="h-6 w-6 text-amber-500" />
                    Visitor Traffic & Product Views Analytics
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Real-time metrics for platform visits, route breakdown, device channels, and equipment view counts.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm("Do you want to reset all visitor traffic, page views, and channel statistics to 0? (Real installation leads will be safely kept)")) {
                        resetAllAnalyticsToZero();
                        setAnalyticsTick((p) => p + 1);
                        showToast({
                          title: "Traffic Reset to 0",
                          message: "Visitor traffic, product views, and channel stats have been set to 0. Real visits will now count from zero.",
                          type: "success",
                        });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                    title="Reset visitor traffic counters to 0"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-rose-500" />
                    <span>Reset Traffic to 0</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    Live Tracking Active
                  </span>
                </div>
              </div>

              {/* Modern Date Filter Bar */}
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-xs space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <span>Date Range Filter</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                          {analytics.activeFilterLabel || 'All Time'}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">
                        Select predefined time periods or choose custom dates to analyze site performance.
                      </p>
                    </div>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      { id: 'all', label: 'All Time' },
                      { id: 'today', label: 'Today' },
                      { id: 'last_day', label: 'Yesterday' },
                      { id: 'last_week', label: 'Last 7 Days' },
                      { id: 'this_month', label: 'This Month' },
                      { id: 'last_month', label: 'Last Month' },
                      { id: 'custom', label: 'Custom Range' },
                    ].map((pill) => {
                      const isActive = analyticsDateFilter === pill.id;
                      return (
                        <button
                          key={pill.id}
                          type="button"
                          onClick={() => setAnalyticsDateFilter(pill.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isActive
                              ? 'bg-amber-500 text-white shadow-xs scale-102 ring-2 ring-amber-300 dark:ring-amber-700'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 border border-transparent'
                          }`}
                        >
                          {pill.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Date Pickers Row (Visible when Custom Range selected) */}
                {analyticsDateFilter === 'custom' && (
                  <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">From:</label>
                      <input
                        type="date"
                        value={analyticsCustomStart}
                        onChange={(e) => setAnalyticsCustomStart(e.target.value)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">To:</label>
                      <input
                        type="date"
                        value={analyticsCustomEnd}
                        onChange={(e) => setAnalyticsCustomEnd(e.target.value)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    {(analyticsCustomStart || analyticsCustomEnd) && (
                      <button
                        type="button"
                        onClick={() => {
                          setAnalyticsCustomStart('');
                          setAnalyticsCustomEnd('');
                        }}
                        className="text-xs text-rose-500 hover:underline font-semibold cursor-pointer"
                      >
                        Clear Dates
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Site Visits</span>
                    <Eye className="h-4 w-4 text-amber-500" />
                  </div>
                  <p className="text-3xl font-black text-gray-900 dark:text-white mt-2">
                    {analytics.totalVisits.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-semibold">
                    ↑ All recorded page views
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Today's Visits</span>
                    <Clock className="h-4 w-4 text-blue-500" />
                  </div>
                  <p className="text-3xl font-black text-gray-900 dark:text-white mt-2">
                    {analytics.todayVisits.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-1 font-semibold">Today's sessions</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Unique Visitors</span>
                    <Users className="h-4 w-4 text-purple-500" />
                  </div>
                  <p className="text-3xl font-black text-gray-900 dark:text-white mt-2">
                    {analytics.uniqueVisitors.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-purple-600 dark:text-purple-400 mt-1 font-semibold">
                    Distinct browser sessions
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Product Views</span>
                    <Tag className="h-4 w-4 text-emerald-500" />
                  </div>
                  <p className="text-3xl font-black text-gray-900 dark:text-white mt-2">
                    {analytics.totalProductViews.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-semibold">
                    Listing impressions
                  </p>
                </div>

                {/* Synchronized Turnkey Installation Leads KPI Card */}
                <div
                  onClick={() => selectTab('installation-leads')}
                  className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 shadow-xs cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-700 transition-all group"
                  title="Click to view Turnkey Installation Leads & Site Surveys"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">Turnkey Leads</span>
                    <Wrench className="h-4 w-4 text-indigo-600 dark:text-indigo-400 group-hover:rotate-45 transition-transform" />
                  </div>
                  <div className="flex items-baseline justify-between mt-2">
                    <p className="text-3xl font-black text-indigo-950 dark:text-indigo-100">
                      {installationRequests.length}
                    </p>
                    {pendingLeadsCount > 0 ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white animate-pulse">
                        {pendingLeadsCount} New
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-indigo-500 dark:text-indigo-400 font-bold">
                        Synced
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-indigo-600 dark:text-indigo-400 mt-1 font-semibold flex items-center justify-between">
                    <span>Site Surveys</span>
                    <span className="underline group-hover:translate-x-0.5 transition-transform">View Tab →</span>
                  </p>
                </div>
              </div>

              {/* Visitor Traffic Breakdown: Top Pages & Channels */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Top Visited Pages */}
                <div className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
                  <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-gray-900 dark:text-white">
                        📍 Top Visited Pages & Routes
                      </h3>
                      <p className="text-[11px] text-gray-400">Traffic distribution across SellSolar.pk</p>
                    </div>
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono">
                      {analytics.topVisitedPages?.length || 0} Routes Tracked
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
                        <tr>
                          <th className="p-3">Route Path</th>
                          <th className="p-3">Visits</th>
                          <th className="p-3">Traffic Share</th>
                          <th className="p-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {(!analytics.topVisitedPages || analytics.topVisitedPages.length === 0) ? (
                          <tr>
                            <td colSpan="4" className="p-8 text-center text-gray-400">
                              No route visits recorded yet. Real visits will automatically increment from 0 as users browse the platform.
                            </td>
                          </tr>
                        ) : (
                          analytics.topVisitedPages.map((page) => (
                            <tr key={page.path} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                              <td className="p-3 font-mono font-bold text-amber-600 dark:text-amber-400">
                                {page.path}
                              </td>
                              <td className="p-3 font-bold text-gray-900 dark:text-white">
                                {page.count.toLocaleString()}
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-24 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                    <div
                                      className="h-full bg-amber-500 rounded-full"
                                      style={{ width: `${Math.min(100, page.percentage * 2)}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-[11px] font-mono text-gray-500">{page.percentage}%</span>
                                </div>
                              </td>
                              <td className="p-3 text-right">
                                <a
                                  href={page.path}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500 hover:text-amber-600"
                                >
                                  View ↗
                                </a>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Traffic Channels & Device Share */}
                <div className="space-y-6">
                  {/* Traffic Sources */}
                  <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs">
                    <h3 className="text-sm font-black text-gray-900 dark:text-white mb-3">
                      🌐 Traffic Acquisition Sources
                    </h3>
                    <div className="space-y-3">
                      {Object.entries(analytics.trafficSources || {}).map(([source, count]) => {
                        const total = Object.values(analytics.trafficSources || {}).reduce((a, b) => a + b, 0) || 1;
                        const pct = Math.round((count / total) * 100);
                        return (
                          <div key={source}>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="font-bold text-gray-700 dark:text-gray-300">{source}</span>
                              <span className="font-mono text-gray-500">{count.toLocaleString()} ({pct}%)</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                              <div className="h-full bg-purple-500 rounded-full" style={{ width: `${pct}%` }}></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Device Share */}
                  <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs">
                    <h3 className="text-sm font-black text-gray-900 dark:text-white mb-3">
                      📱 Device Breakdown
                    </h3>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Mobile</p>
                        <p className="text-lg font-black text-amber-500 mt-0.5">{analytics.devicePercentages?.mobile || 0}%</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Desktop</p>
                        <p className="text-lg font-black text-blue-500 mt-0.5">{analytics.devicePercentages?.desktop || 0}%</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/60">
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Tablet</p>
                        <p className="text-lg font-black text-purple-500 mt-0.5">{analytics.devicePercentages?.tablet || 0}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Views & Marketplace Performance Details */}
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                      <Flame className="h-4 w-4 text-rose-500" />
                      Detailed Equipment Views & Buyer Inquiries
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Classified marketplace listings ranked by total views and buyer contact inquiries (WhatsApp & phone calls).
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                      ⭐ {analytics.totalFeatured} Featured
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300">
                      🔥 {analytics.totalHotSell} Hot Sell
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
                      <tr>
                        <th className="p-3.5">Rank</th>
                        <th className="p-3.5">Solar Equipment</th>
                        <th className="p-3.5">Brand & Category</th>
                        <th className="p-3.5">City</th>
                        <th className="p-3.5">Price</th>
                        <th className="p-3.5">Total Views</th>
                        <th className="p-3.5">Buyer Inquiries</th>
                        <th className="p-3.5">Badges</th>
                        <th className="p-3.5 text-right">Quick Toggle</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {(analytics.topViewedProducts || []).map((item, idx) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                          <td className="p-3.5 font-mono font-bold text-gray-400">#{idx + 1}</td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-2.5">
                              {item.image_url ? (
                                <img
                                  src={item.image_url}
                                  alt=""
                                  referrerPolicy="no-referrer"
                                  className="w-9 h-9 rounded-xl object-cover shrink-0"
                                  onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = getEquipmentFallbackImage(item.category, item.title);
                                  }}
                                />
                              ) : null}
                              <div className="min-w-0">
                                <p className="font-bold text-gray-900 dark:text-white truncate max-w-xs">{item.title}</p>
                                <p className="text-[10px] text-gray-400 capitalize">{item.condition || 'Used'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-3.5 text-gray-500">
                            {item.brand} • <span>{CATEGORIES[item.category] || item.category}</span>
                          </td>
                          <td className="p-3.5 text-gray-500">{item.city}</td>
                          <td className="p-3.5 font-bold text-amber-600 dark:text-amber-400">
                            {formatPrice(item.price)}
                          </td>
                          <td className="p-3.5 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                            {item.totalViews.toLocaleString()} views
                          </td>
                          <td className="p-3.5 font-mono font-bold text-purple-600 dark:text-purple-400">
                            {item.inquiriesCount || 0} inquiries
                          </td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-1">
                              {item.is_featured && (
                                <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-black text-[9px]">
                                  ⭐ FEATURED
                                </span>
                              )}
                              {item.is_hot_sell && (
                                <span className="px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 font-black text-[9px]">
                                  🔥 HOT
                                </span>
                              )}
                              {!item.is_featured && !item.is_hot_sell && (
                                <span className="text-[10px] text-gray-400">Standard</span>
                              )}
                            </div>
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                type="button"
                                onClick={() => handleToggleFeatured(item.id)}
                                className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                                  item.is_featured
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 hover:text-amber-600'
                                }`}
                                title="Toggle Featured"
                              >
                                ⭐ {item.is_featured ? (featuredStatusText(item) || 'Featured') : 'Feature'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleHotSell(item.id)}
                                className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                                  item.is_hot_sell
                                    ? 'bg-rose-500 text-white'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 hover:text-rose-600'
                                }`}
                                title="Toggle Hot Sell"
                              >
                                🔥 {item.is_hot_sell ? 'Hot' : 'Hot Sell'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleSold(item.id)}
                                className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                                  item.is_sold || item.status === 'sold'
                                    ? 'bg-gray-700 text-white dark:bg-gray-700'
                                    : 'bg-emerald-500 text-white'
                                }`}
                                title="Click to toggle Sold / Active status"
                              >
                                {item.is_sold || item.status === 'sold' ? '🏷️ Sold' : '✅ Active'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Quotation PDF Downloads Tracker */}
              <div className="rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-black text-gray-900 dark:text-white">
                      Quotation PDF Downloads ({quotationDownloads.length})
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Users who generated and downloaded itemized solar quotations from Load Calculator.
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
                      <tr>
                        <th className="p-3.5">Customer Name</th>
                        <th className="p-3.5">Phone No.</th>
                        <th className="p-3.5">City</th>
                        <th className="p-3.5">System</th>
                        <th className="p-3.5">Total Amount</th>
                        <th className="p-3.5">Ref</th>
                        <th className="p-3.5">Date</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {quotationDownloads.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="p-6 text-center text-gray-400">
                            No quotation downloads recorded yet.
                          </td>
                        </tr>
                      ) : (
                        quotationDownloads.slice(0, 50).map((q) => (
                          <tr key={q.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                            <td className="p-3.5 font-bold text-gray-900 dark:text-white">
                              {q.customer_name || '—'}
                            </td>
                            <td className="p-3.5 font-mono text-gray-700 dark:text-gray-300">
                              {q.customer_phone || '—'}
                            </td>
                            <td className="p-3.5 text-gray-500">{q.city || '—'}</td>
                            <td className="p-3.5 font-semibold text-amber-600 dark:text-amber-400">
                              {q.system_kw ? `${q.system_kw} kW` : '—'} {q.system_type ? `(${String(q.system_type).toUpperCase()})` : ''}
                            </td>
                            <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                              {q.total_amount ? formatPrice(q.total_amount) : '—'}
                            </td>
                            <td className="p-3.5 font-mono text-[11px] text-gray-500">
                              {q.quotation_ref || '—'}
                            </td>
                            <td className="p-3.5 text-gray-500">
                              {q.created_at ? new Date(q.created_at).toLocaleString('en-PK') : '—'}
                            </td>
                            <td className="p-3.5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleQuickQuotePdf(q)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold cursor-pointer"
                                  title="Download Quotation PDF"
                                >
                                  <Download className="h-3 w-3" />
                                  <span>PDF</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setInitialQuoteKey(getQuotationKey(q) || String(q.id || ''));
                                    selectTab('quotations');
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 text-[11px] font-bold cursor-pointer"
                                  title="View Quotation Details & BOM"
                                >
                                  <Eye className="h-3 w-3" />
                                  <span>View</span>
                                </button>
                              </div>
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

          {/* TAB: BLOG & GUIDES */}
          {activeTab === 'blog' && effectiveIsAdmin && <AdminBlogModule />}

          {/* TAB: SOCIAL INSIGHTS */}
          {activeTab === 'social-insights' && effectiveIsAdmin && (
            <AdminSocialInsights onBackToSite={handleGoHome} />
          )}

          {/* TAB: PAGES & CONTENT CMS */}
          {activeTab === 'pages' && effectiveIsAdmin && (
            <div className="space-y-6">
              {/* Header & Add Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                    <FileText className="h-6 w-6 text-amber-500" />
                    Pages & Content CMS Manager
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Inspect, customize SEO titles & headings, and create new marketplace or custom content pages.
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleExportCms}
                    className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/60 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-2xs"
                    title="Download full backup of site settings, custom pages, and visual cards"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Backup CMS</span>
                  </button>
                  <label
                    className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/60 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs"
                    title="Upload and restore a previous CMS backup JSON"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Restore CMS</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportCms}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsAddingPage(true)}
                    className="btn-primary text-xs px-3.5 py-2 flex items-center gap-1.5 shadow-2xs"
                  >
                    <Plus className="h-4 w-4" />
                    <span>+ Add Custom Page</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1">
                  {['all', 'core', 'marketplace', 'company', 'support', 'legal', 'custom'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPageFilter(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all shrink-0 ${
                        pageFilter === cat
                          ? 'bg-amber-500 text-white shadow-xs'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search pages by name or slug..."
                    value={pageSearchQuery}
                    onChange={(e) => setPageSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
              </div>

              {/* Pages Directory Table */}
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
                      <tr>
                        <th className="p-3.5">Page Title & URL Slug</th>
                        <th className="p-3.5">Category</th>
                        <th className="p-3.5">SEO Description & Content</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {filteredPages.map((page) => (
                        <tr key={page.path} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                          <td className="p-3.5">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-gray-900 dark:text-white">{page.title}</span>
                                {page.isCustom && (
                                  <span className="px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-[9px] font-bold">
                                    CUSTOM
                                  </span>
                                )}
                              </div>
                              <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                                {page.path}
                              </span>
                            </div>
                          </td>
                          <td className="p-3.5">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                              {page.category}
                            </span>
                          </td>
                          <td className="p-3.5 text-gray-500 max-w-sm">
                            <p className="truncate text-xs">{page.description || 'Standard platform route'}</p>
                            {page.heroHeading && (
                              <p className="text-[10px] text-gray-400 truncate">Hero: {page.heroHeading}</p>
                            )}
                          </td>
                          <td className="p-3.5">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              page.isPublished !== false
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                            }`}>
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              {page.isPublished !== false ? 'Live / Published' : 'Draft'}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <a
                                href={page.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                title="Open Live Page"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                              <button
                                type="button"
                                onClick={() => handleOpenEditPage(page)}
                                className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold text-[11px] flex items-center gap-1 transition-colors"
                              >
                                <Edit3 className="h-3 w-3" />
                                Edit
                              </button>
                              {page.isCustom && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCustomPage(page.path)}
                                  className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                                  title="Delete Custom Page"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Quotation PDF Downloads Tracker */}
              <div className="rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-black text-gray-900 dark:text-white">
                      Quotation PDF Downloads ({quotationDownloads.length})
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Users who generated and downloaded itemized solar quotations from Load Calculator.
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
                      <tr>
                        <th className="p-3.5">Customer Name</th>
                        <th className="p-3.5">Phone No.</th>
                        <th className="p-3.5">City</th>
                        <th className="p-3.5">System</th>
                        <th className="p-3.5">Total Amount</th>
                        <th className="p-3.5">Ref</th>
                        <th className="p-3.5">Date</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {quotationDownloads.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="p-6 text-center text-gray-400">
                            No quotation downloads recorded yet.
                          </td>
                        </tr>
                      ) : (
                        quotationDownloads.slice(0, 50).map((q) => (
                          <tr key={q.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                            <td className="p-3.5 font-bold text-gray-900 dark:text-white">
                              {q.customer_name || '—'}
                            </td>
                            <td className="p-3.5 font-mono text-gray-700 dark:text-gray-300">
                              {q.customer_phone || '—'}
                            </td>
                            <td className="p-3.5 text-gray-500">{q.city || '—'}</td>
                            <td className="p-3.5 font-semibold text-amber-600 dark:text-amber-400">
                              {q.system_kw ? `${q.system_kw} kW` : '—'} {q.system_type ? `(${String(q.system_type).toUpperCase()})` : ''}
                            </td>
                            <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                              {q.total_amount ? formatPrice(q.total_amount) : '—'}
                            </td>
                            <td className="p-3.5 font-mono text-[11px] text-gray-500">
                              {q.quotation_ref || '—'}
                            </td>
                            <td className="p-3.5 text-gray-500">
                              {q.created_at ? new Date(q.created_at).toLocaleString('en-PK') : '—'}
                            </td>
                            <td className="p-3.5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleQuickQuotePdf(q)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold cursor-pointer"
                                  title="Download Quotation PDF"
                                >
                                  <Download className="h-3 w-3" />
                                  <span>PDF</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setInitialQuoteKey(getQuotationKey(q) || String(q.id || ''));
                                    selectTab('quotations');
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 text-[11px] font-bold cursor-pointer"
                                  title="View Quotation Details & BOM"
                                >
                                  <Eye className="h-3 w-3" />
                                  <span>View</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Edit Page Modal */}
              {editingPage && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
                  <div className={`w-full ${editingPage.path === '/' ? 'max-w-4xl' : 'max-w-xl'} max-h-[92vh] flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-auto`}>
                    {/* Header */}
                    <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between shrink-0 bg-gray-50/50 dark:bg-gray-800/30">
                      <div>
                        <h3 className="font-black text-sm sm:text-base text-gray-900 dark:text-white flex items-center gap-2">
                          <Edit3 className="h-4 w-4 text-amber-500" />
                          Edit Page Content: {editingPage.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
                            {editingPage.path}
                          </span>
                          {editingPage.path === '/' && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                              VISUAL CMS ACTIVE
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingPage(null)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Sub-tabs if home page */}
                    {editingPage.path === '/' && (
                      <div className="flex items-center gap-1.5 px-4 sm:px-5 py-2.5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/50 overflow-x-auto shrink-0">
                        <button
                          type="button"
                          onClick={() => setPageEditTab('cards')}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap ${
                            pageEditTab === 'cards'
                              ? 'bg-amber-500 text-white shadow-xs'
                              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200/60 dark:hover:bg-gray-700/60'
                          }`}
                        >
                          <Layers className="h-3.5 w-3.5" />
                          Cards & Features ({pageEditForm.homeCms?.cards?.length || 0})
                        </button>
                        <button
                          type="button"
                          onClick={() => setPageEditTab('hero')}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap ${
                            pageEditTab === 'hero'
                              ? 'bg-amber-500 text-white shadow-xs'
                              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200/60 dark:hover:bg-gray-700/60'
                          }`}
                        >
                          <Sun className="h-3.5 w-3.5" />
                          Hero Banner
                        </button>
                        <button
                          type="button"
                          onClick={() => setPageEditTab('calculator')}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap ${
                            pageEditTab === 'calculator'
                              ? 'bg-amber-500 text-white shadow-xs'
                              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200/60 dark:hover:bg-gray-700/60'
                          }`}
                        >
                          <Calculator className="h-3.5 w-3.5" />
                          Load Calculator Banner
                        </button>
                        <button
                          type="button"
                          onClick={() => setPageEditTab('seo')}
                          className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap ${
                            pageEditTab === 'seo'
                              ? 'bg-amber-500 text-white shadow-xs'
                              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200/60 dark:hover:bg-gray-700/60'
                          }`}
                        >
                          <Globe className="h-3.5 w-3.5" />
                          SEO & Page Info
                        </button>
                      </div>
                    )}

                    <form onSubmit={handleSavePageEdit} className="flex flex-col flex-1 overflow-hidden">
                      <div className="p-4 sm:p-5 space-y-4 text-xs overflow-y-auto flex-1">
                        {/* TAB 1: CARDS & FEATURES (Home Page) */}
                        {editingPage.path === '/' && pageEditTab === 'cards' && (
                          <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40">
                              <div>
                                <h4 className="font-black text-xs text-amber-950 dark:text-amber-300">
                                  Homepage Promotional & Action Cards
                                </h4>
                                <p className="text-[11px] text-amber-800/80 dark:text-amber-400/80 mt-0.5">
                                  Add, edit, remove, or customize cards with custom titles, images, badges, bullet points, and CTA actions.
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={handleAddHomeCard}
                                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs shrink-0 self-start sm:self-center transition-colors"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Add New Card
                              </button>
                            </div>

                            {(!pageEditForm.homeCms?.cards || pageEditForm.homeCms.cards.length === 0) ? (
                              <div className="text-center py-10 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl p-6">
                                <Layers className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                <p className="font-bold text-gray-700 dark:text-gray-300 text-sm">No Cards Configured</p>
                                <p className="text-gray-400 text-xs mt-1">Click "+ Add New Card" above to add your first interactive card to the homepage.</p>
                                <button
                                  type="button"
                                  onClick={handleAddHomeCard}
                                  className="mt-3.5 px-4 py-2 rounded-xl bg-amber-500 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-xs"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                  Add First Card
                                </button>
                              </div>
                            ) : (
                              <div className="space-y-4">
                                {pageEditForm.homeCms.cards.map((card, cardIdx) => (
                                  <div
                                    key={card.id || cardIdx}
                                    className={`rounded-2xl border transition-all p-4 space-y-3.5 ${
                                      card.enabled !== false
                                        ? 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs'
                                        : 'border-gray-200/50 dark:border-gray-800/50 bg-gray-50/50 dark:bg-gray-900/40 opacity-70'
                                    }`}
                                  >
                                    {/* Card header */}
                                    <div className="flex items-center justify-between pb-2.5 border-b border-gray-100 dark:border-gray-800">
                                      <div className="flex items-center gap-2">
                                        <span className="w-5 h-5 rounded-full bg-gray-100 dark:bg-gray-800 font-bold text-[10px] flex items-center justify-center text-gray-600 dark:text-gray-400">
                                          {cardIdx + 1}
                                        </span>
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                          card.badgeColor === 'emerald'
                                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                            : card.badgeColor === 'blue'
                                            ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                                            : card.badgeColor === 'purple'
                                            ? 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300'
                                            : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                                        }`}>
                                          {card.badge || 'Featured'}
                                        </span>
                                        <span className="font-bold text-gray-900 dark:text-white truncate max-w-xs">
                                          {card.title || 'Untitled Card'}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          disabled={cardIdx === 0}
                                          onClick={() => handleMoveCard(cardIdx, 'up')}
                                          className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                          title="Move Card Up"
                                        >
                                          <ChevronUp className="h-3.5 w-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          disabled={cardIdx === pageEditForm.homeCms.cards.length - 1}
                                          onClick={() => handleMoveCard(cardIdx, 'down')}
                                          className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                          title="Move Card Down"
                                        >
                                          <ChevronDown className="h-3.5 w-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleDuplicateCard(cardIdx)}
                                          className="p-1.5 rounded-lg text-gray-500 hover:bg-amber-50 dark:hover:bg-amber-950/40 hover:text-amber-600 transition-colors"
                                          title="Duplicate Card"
                                        >
                                          <Copy className="h-3.5 w-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleUpdateHomeCard(cardIdx, 'enabled', card.enabled === false)}
                                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors ${
                                            card.enabled !== false
                                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                              : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                                          }`}
                                        >
                                          {card.enabled !== false ? '● Live' : '○ Hidden'}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => handleRemoveHomeCard(cardIdx)}
                                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                                          title="Delete Card"
                                        >
                                          <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                      </div>
                                    </div>

                                    {/* Image Section with Preview and Presets */}
                                    <div className="space-y-1.5">
                                      <label className="font-bold text-gray-700 dark:text-gray-300 block">
                                        Card Image URL & Preview
                                      </label>
                                      <div className="flex flex-col sm:flex-row items-start gap-3">
                                        <div className="w-28 h-20 shrink-0 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                                          {card.imageUrl ? (
                                            <img
                                              src={card.imageUrl}
                                              alt={card.title}
                                              className="w-full h-full object-cover"
                                              onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = (card.id === 'card-turnkey-install' || card.ctaLink === 'installation')
                                                  ? TURNKEY_INSTALL_PROMO_IMAGE
                                                  : SELL_SOLAR_PROMO_IMAGE;
                                              }}
                                            />
                                          ) : (
                                            <Image className="h-6 w-6 text-gray-400" />
                                          )}
                                        </div>
                                        <div className="flex-1 w-full space-y-1.5">
                                          <div className="flex items-center gap-2">
                                            <input
                                              type="url"
                                              value={card.imageUrl || ''}
                                              onChange={(e) => handleUpdateHomeCard(cardIdx, 'imageUrl', e.target.value)}
                                              className="input-field text-xs flex-1"
                                              placeholder="Paste image URL (e.g. https://images.unsplash.com/...)"
                                            />
                                            <label
                                              className="px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors shadow-2xs"
                                              title="Upload image from device"
                                            >
                                              <Upload className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400" />
                                              <span>Upload</span>
                                              <input
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp,image/jpg"
                                                className="hidden"
                                                onChange={(e) => {
                                                  const file = e.target.files?.[0];
                                                  if (!file) return;
                                                  const reader = new FileReader();
                                                  reader.onload = (event) => {
                                                    handleUpdateHomeCard(cardIdx, 'imageUrl', event.target?.result);
                                                  };
                                                  reader.readAsDataURL(file);
                                                  e.target.value = '';
                                                }}
                                              />
                                            </label>
                                          </div>
                                          <div className="flex items-center gap-1.5 flex-wrap">
                                            <span className="text-[10px] text-gray-400">Quick Presets:</span>
                                            {SOLAR_PRESET_IMAGES.map((preset) => (
                                              <button
                                                key={preset.label}
                                                type="button"
                                                onClick={() => handleUpdateHomeCard(cardIdx, 'imageUrl', preset.url)}
                                                className="px-2 py-0.5 rounded text-[10px] bg-gray-100 dark:bg-gray-800 hover:bg-amber-100 dark:hover:bg-amber-950/40 text-gray-700 dark:text-gray-300 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
                                              >
                                                {preset.label}
                                              </button>
                                            ))}
                                            {card.imageUrl && (
                                              <button
                                                type="button"
                                                onClick={() => handleUpdateHomeCard(cardIdx, 'imageUrl', '')}
                                                className="px-2 py-0.5 rounded text-[10px] text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                                              >
                                                Remove Image
                                              </button>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Titles and Badges */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                      <div className="sm:col-span-2">
                                        <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                          Card Title *
                                        </label>
                                        <input
                                          type="text"
                                          required
                                          value={card.title || ''}
                                          onChange={(e) => handleUpdateHomeCard(cardIdx, 'title', e.target.value)}
                                          className="input-field text-xs"
                                          placeholder="e.g. Sell Your Solar Equipment on SellSolar"
                                        />
                                      </div>
                                      <div>
                                        <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                          Badge Color
                                        </label>
                                        <select
                                          value={card.badgeColor || 'amber'}
                                          onChange={(e) => handleUpdateHomeCard(cardIdx, 'badgeColor', e.target.value)}
                                          className="input-field text-xs"
                                        >
                                          <option value="amber">Amber / Yellow</option>
                                          <option value="emerald">Emerald / Green</option>
                                          <option value="blue">Blue</option>
                                          <option value="purple">Purple</option>
                                        </select>
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                      <div>
                                        <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                          Badge Pill Text
                                        </label>
                                        <input
                                          type="text"
                                          value={card.badge || ''}
                                          onChange={(e) => handleUpdateHomeCard(cardIdx, 'badge', e.target.value)}
                                          className="input-field text-xs"
                                          placeholder="e.g. Post Solar Ad"
                                        />
                                      </div>
                                      <div>
                                        <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                          CTA Button Label
                                        </label>
                                        <input
                                          type="text"
                                          value={card.ctaText || ''}
                                          onChange={(e) => handleUpdateHomeCard(cardIdx, 'ctaText', e.target.value)}
                                          className="input-field text-xs"
                                          placeholder="e.g. Post an Ad — Free"
                                        />
                                      </div>
                                    </div>

                                    {/* Description */}
                                    <div>
                                      <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                        Card Description
                                      </label>
                                      <textarea
                                        rows={2}
                                        value={card.description || ''}
                                        onChange={(e) => handleUpdateHomeCard(cardIdx, 'description', e.target.value)}
                                        className="input-field text-xs"
                                        placeholder="Brief explanation of this service or offering..."
                                      />
                                    </div>

                                    {/* Bullet Points */}
                                    <div>
                                      <div className="flex items-center justify-between mb-1.5">
                                        <label className="font-bold text-gray-700 dark:text-gray-300">
                                          Feature Bullet Points ({card.points?.length || 0})
                                        </label>
                                        <button
                                          type="button"
                                          onClick={() => handleAddCardPoint(cardIdx)}
                                          className="text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                                        >
                                          <Plus className="h-3 w-3" />
                                          Add Bullet Point
                                        </button>
                                      </div>
                                      <div className="space-y-1.5">
                                        {(card.points || []).map((pt, ptIdx) => (
                                          <div key={ptIdx} className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                                            <input
                                              type="text"
                                              value={pt}
                                              onChange={(e) => handleUpdateCardPoint(cardIdx, ptIdx, e.target.value)}
                                              className="input-field text-xs flex-1"
                                              placeholder="e.g. 10,000+ monthly active solar buyers"
                                            />
                                            <button
                                              type="button"
                                              onClick={() => handleRemoveCardPoint(cardIdx, ptIdx)}
                                              className="p-1 text-gray-400 hover:text-rose-500 transition-colors"
                                              title="Delete point"
                                            >
                                              <X className="h-3.5 w-3.5" />
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Action Link Target */}
                                    <div>
                                      <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                        CTA Button Action Link
                                      </label>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        <select
                                          value={['post-ad', 'installation', 'calculator', 'prices', 'dealers', 'used-solar'].includes(card.ctaLink) ? card.ctaLink : 'custom'}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            if (val !== 'custom') {
                                              handleUpdateHomeCard(cardIdx, 'ctaLink', val);
                                            }
                                          }}
                                          className="input-field text-xs"
                                        >
                                          <option value="post-ad">Post Free Ad Modal (/post-ad)</option>
                                          <option value="installation">Turnkey Installation Modal (/installation)</option>
                                          <option value="calculator">Load Calculator (/calculator)</option>
                                          <option value="prices">Daily Benchmark Rates (/prices)</option>
                                          <option value="dealers">Verified Solar Dealers (/dealers)</option>
                                          <option value="used-solar">Used Solar Market (/used-solar)</option>
                                          <option value="custom">Custom URL Path</option>
                                        </select>
                                        <input
                                          type="text"
                                          value={card.ctaLink || ''}
                                          onChange={(e) => handleUpdateHomeCard(cardIdx, 'ctaLink', e.target.value)}
                                          className="input-field text-xs font-mono"
                                          placeholder="e.g. post-ad or /custom-route"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* TAB 2: HERO BANNER & SEARCH (Home Page) */}
                        {editingPage.path === '/' && pageEditTab === 'hero' && (
                          <div className="space-y-4">
                            <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40">
                              <h4 className="font-black text-xs text-amber-950 dark:text-amber-300">
                                Homepage Hero Section & Search
                              </h4>
                              <p className="text-[11px] text-amber-800/80 dark:text-amber-400/80 mt-0.5">
                                Customize the main welcome banner text, headline, search bar placeholder, and promotional badge.
                              </p>
                            </div>

                            <div>
                              <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                Hero Pill Badge Text
                              </label>
                              <input
                                type="text"
                                value={pageEditForm.homeCms?.hero?.badgeText || ''}
                                onChange={(e) =>
                                  setPageEditForm((prev) => ({
                                    ...prev,
                                    homeCms: {
                                      ...prev.homeCms,
                                      hero: { ...prev.homeCms?.hero, badgeText: e.target.value },
                                    },
                                  }))
                                }
                                className="input-field text-xs"
                                placeholder="e.g. ⚡ Pakistan's #1 Solar Directory"
                              />
                            </div>

                            <div>
                              <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                Main Hero Heading *
                              </label>
                              <input
                                type="text"
                                required
                                value={pageEditForm.homeCms?.hero?.heading || ''}
                                onChange={(e) =>
                                  setPageEditForm((prev) => ({
                                    ...prev,
                                    homeCms: {
                                      ...prev.homeCms,
                                      hero: { ...prev.homeCms?.hero, heading: e.target.value },
                                    },
                                  }))
                                }
                                className="input-field text-xs"
                                placeholder="e.g. Buy & Sell Solar Equipment at Live Market Rates"
                              />
                            </div>

                            <div>
                              <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                Hero Subheading
                              </label>
                              <textarea
                                rows={3}
                                value={pageEditForm.homeCms?.hero?.subheading || ''}
                                onChange={(e) =>
                                  setPageEditForm((prev) => ({
                                    ...prev,
                                    homeCms: {
                                      ...prev.homeCms,
                                      hero: { ...prev.homeCms?.hero, subheading: e.target.value },
                                    },
                                  }))
                                }
                                className="input-field text-xs"
                                placeholder="e.g. Compare verified solar panel, inverter & battery listings..."
                              />
                            </div>

                            <div>
                              <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                Search Input Placeholder
                              </label>
                              <input
                                type="text"
                                value={pageEditForm.homeCms?.hero?.searchPlaceholder || ''}
                                onChange={(e) =>
                                  setPageEditForm((prev) => ({
                                    ...prev,
                                    homeCms: {
                                      ...prev.homeCms,
                                      hero: { ...prev.homeCms?.hero, searchPlaceholder: e.target.value },
                                    },
                                  }))
                                }
                                className="input-field text-xs"
                                placeholder="e.g. Search panels, inverters, batteries or cities..."
                              />
                            </div>

                            <div className="space-y-1.5 pt-2 border-t border-gray-100 dark:border-gray-800">
                              <label className="font-bold text-gray-700 dark:text-gray-300 block">
                                Ambient Hero Background Image (Optional)
                              </label>
                              <div className="flex flex-col sm:flex-row items-start gap-3">
                                <div className="w-28 h-20 shrink-0 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                                  {pageEditForm.homeCms?.hero?.heroImageUrl ? (
                                    <img
                                      src={pageEditForm.homeCms.hero.heroImageUrl}
                                      alt="Hero Background"
                                      className="w-full h-full object-cover"
                                      onError={(e) => { e.target.style.display = 'none'; }}
                                    />
                                  ) : (
                                    <Image className="h-6 w-6 text-gray-400" />
                                  )}
                                </div>
                                <div className="flex-1 w-full space-y-1.5">
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="url"
                                      value={pageEditForm.homeCms?.hero?.heroImageUrl || ''}
                                      onChange={(e) =>
                                        setPageEditForm((prev) => ({
                                          ...prev,
                                          homeCms: {
                                            ...prev.homeCms,
                                            hero: { ...prev.homeCms?.hero, heroImageUrl: e.target.value },
                                          },
                                        }))
                                      }
                                      className="input-field text-xs flex-1"
                                      placeholder="Paste background image URL (e.g. https://images.unsplash.com/...)"
                                    />
                                    <label
                                      className="px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors shadow-2xs"
                                      title="Upload image from device"
                                    >
                                      <Upload className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400" />
                                      <span>Upload</span>
                                      <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp,image/jpg"
                                        className="hidden"
                                        onChange={(e) => {
                                          const file = e.target.files?.[0];
                                          if (!file) return;
                                          const reader = new FileReader();
                                          reader.onload = (event) => {
                                            setPageEditForm((prev) => ({
                                              ...prev,
                                              homeCms: {
                                                ...prev.homeCms,
                                                hero: { ...prev.homeCms?.hero, heroImageUrl: event.target?.result },
                                              },
                                            }));
                                          };
                                          reader.readAsDataURL(file);
                                          e.target.value = '';
                                        }}
                                      />
                                    </label>
                                  </div>
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-[10px] text-gray-400">Presets:</span>
                                    {SOLAR_PRESET_IMAGES.map((preset) => (
                                      <button
                                        key={preset.label}
                                        type="button"
                                        onClick={() =>
                                          setPageEditForm((prev) => ({
                                            ...prev,
                                            homeCms: {
                                              ...prev.homeCms,
                                              hero: { ...prev.homeCms?.hero, heroImageUrl: preset.url },
                                            },
                                          }))
                                        }
                                        className="px-2 py-0.5 rounded text-[10px] bg-gray-100 dark:bg-gray-800 hover:bg-amber-100 dark:hover:bg-amber-950/40 text-gray-700 dark:text-gray-300 transition-colors"
                                      >
                                        {preset.label}
                                      </button>
                                    ))}
                                    {pageEditForm.homeCms?.hero?.heroImageUrl && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setPageEditForm((prev) => ({
                                            ...prev,
                                            homeCms: {
                                              ...prev.homeCms,
                                              hero: { ...prev.homeCms?.hero, heroImageUrl: '' },
                                            },
                                          }))
                                        }
                                        className="px-2 py-0.5 rounded text-[10px] text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                                      >
                                        Remove Background
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* TAB 3: LOAD CALCULATOR BANNER (Home Page) */}
                        {editingPage.path === '/' && pageEditTab === 'calculator' && (
                          <div className="space-y-4">
                            <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40">
                              <h4 className="font-black text-xs text-amber-950 dark:text-amber-300">
                                Homepage Solar Load Calculator Banner
                              </h4>
                              <p className="text-[11px] text-amber-800/80 dark:text-amber-400/80 mt-0.5">
                                Configure the inline 30-second solar sizing calculator banner displayed on the homepage.
                              </p>
                            </div>

                            <label className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 dark:border-gray-800 cursor-pointer bg-gray-50/50 dark:bg-gray-800/30">
                              <input
                                type="checkbox"
                                checked={pageEditForm.homeCms?.calculatorBanner?.enabled !== false}
                                onChange={(e) =>
                                  setPageEditForm((prev) => ({
                                    ...prev,
                                    homeCms: {
                                      ...prev.homeCms,
                                      calculatorBanner: {
                                        ...prev.homeCms?.calculatorBanner,
                                        enabled: e.target.checked,
                                      },
                                    },
                                  }))
                                }
                                className="rounded text-amber-500 focus:ring-amber-500 h-4 w-4"
                              />
                              <div>
                                <span className="font-bold text-gray-900 dark:text-white block">
                                  Enable Calculator Banner on Homepage
                                </span>
                                <span className="text-[11px] text-gray-500">
                                  When enabled, visitors can calculate system kW sizing directly on the homepage.
                                </span>
                              </div>
                            </label>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                  Banner Pill Badge
                                </label>
                                <input
                                  type="text"
                                  value={pageEditForm.homeCms?.calculatorBanner?.badge || ''}
                                  onChange={(e) =>
                                    setPageEditForm((prev) => ({
                                      ...prev,
                                      homeCms: {
                                        ...prev.homeCms,
                                        calculatorBanner: {
                                          ...prev.homeCms?.calculatorBanner,
                                          badge: e.target.value,
                                        },
                                      },
                                    }))
                                  }
                                  className="input-field text-xs"
                                  placeholder="e.g. Instant System Sizing Tool"
                                />
                              </div>
                              <div>
                                <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                  Banner Title
                                </label>
                                <input
                                  type="text"
                                  value={pageEditForm.homeCms?.calculatorBanner?.title || ''}
                                  onChange={(e) =>
                                    setPageEditForm((prev) => ({
                                      ...prev,
                                      homeCms: {
                                        ...prev.homeCms,
                                        calculatorBanner: {
                                          ...prev.homeCms?.calculatorBanner,
                                          title: e.target.value,
                                        },
                                      },
                                    }))
                                  }
                                  className="input-field text-xs"
                                  placeholder="e.g. Calculate Your Solar Load in 30 Seconds"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                Banner Description
                              </label>
                              <textarea
                                rows={2}
                                value={pageEditForm.homeCms?.calculatorBanner?.description || ''}
                                onChange={(e) =>
                                  setPageEditForm((prev) => ({
                                    ...prev,
                                    homeCms: {
                                      ...prev.homeCms,
                                      calculatorBanner: {
                                        ...prev.homeCms?.calculatorBanner,
                                        description: e.target.value,
                                      },
                                    },
                                  }))
                                }
                                className="input-field text-xs"
                                placeholder="e.g. Enter your Fans, LED Bulbs, Inverter ACs..."
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                  Instant Button Text
                                </label>
                                <input
                                  type="text"
                                  value={pageEditForm.homeCms?.calculatorBanner?.calculateButtonText || ''}
                                  onChange={(e) =>
                                    setPageEditForm((prev) => ({
                                      ...prev,
                                      homeCms: {
                                        ...prev.homeCms,
                                        calculatorBanner: {
                                          ...prev.homeCms?.calculatorBanner,
                                          calculateButtonText: e.target.value,
                                        },
                                      },
                                    }))
                                  }
                                  className="input-field text-xs"
                                  placeholder="e.g. Calculate Here (Instant kW)"
                                />
                              </div>
                              <div>
                                <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                  Full Page Button Text
                                </label>
                                <input
                                  type="text"
                                  value={pageEditForm.homeCms?.calculatorBanner?.fullPageButtonText || ''}
                                  onChange={(e) =>
                                    setPageEditForm((prev) => ({
                                      ...prev,
                                      homeCms: {
                                        ...prev.homeCms,
                                        calculatorBanner: {
                                          ...prev.homeCms?.calculatorBanner,
                                          fullPageButtonText: e.target.value,
                                        },
                                      },
                                    }))
                                  }
                                  className="input-field text-xs"
                                  placeholder="e.g. Full Page"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* TAB 4: SEO & PAGE INFO (Home Page or Any Page) */}
                        {(editingPage.path !== '/' || pageEditTab === 'seo') && (
                          <div className="space-y-4">
                            <div>
                              <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                Page Navigation Title *
                              </label>
                              <input
                                type="text"
                                required
                                value={pageEditForm.title}
                                onChange={(e) => setPageEditForm({ ...pageEditForm, title: e.target.value })}
                                className="input-field text-xs"
                              />
                            </div>

                            <div>
                              <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                Hero Banner Heading
                              </label>
                              <input
                                type="text"
                                value={pageEditForm.heroHeading}
                                onChange={(e) => setPageEditForm({ ...pageEditForm, heroHeading: e.target.value })}
                                className="input-field text-xs"
                                placeholder="e.g. Find Verified Solar Panels in Pakistan"
                              />
                            </div>

                            <div>
                              <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                SEO Meta Description
                              </label>
                              <textarea
                                rows={3}
                                value={pageEditForm.description}
                                onChange={(e) => setPageEditForm({ ...pageEditForm, description: e.target.value })}
                                className="input-field text-xs"
                                placeholder="Search engine summary..."
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                  Page Category
                                </label>
                                <select
                                  value={pageEditForm.category}
                                  onChange={(e) => setPageEditForm({ ...pageEditForm, category: e.target.value })}
                                  className="input-field text-xs"
                                >
                                  <option value="Core">Core</option>
                                  <option value="Marketplace">Marketplace</option>
                                  <option value="Company">Company</option>
                                  <option value="Support">Support</option>
                                  <option value="Legal">Legal</option>
                                  <option value="Custom">Custom</option>
                                </select>
                              </div>
                              <div>
                                <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                                  Status
                                </label>
                                <select
                                  value={pageEditForm.isPublished ? 'published' : 'draft'}
                                  onChange={(e) => setPageEditForm({ ...pageEditForm, isPublished: e.target.value === 'published' })}
                                  className="input-field text-xs"
                                >
                                  <option value="published">Live / Published</option>
                                  <option value="draft">Draft / Hidden</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Modal Footer */}
                      <div className="flex items-center justify-between gap-2 p-4 sm:p-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 shrink-0">
                        <div>
                          {editingPage.path === '/' && (
                            <button
                              type="button"
                              onClick={handleResetHomeCms}
                              className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 font-bold text-xs transition-colors"
                            >
                              Reset to Defaults
                            </button>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingPage(null)}
                            className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold text-xs"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="btn-primary text-xs px-5 py-2"
                          >
                            Save Page Changes
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Add Custom Page Modal */}
              {isAddingPage && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="w-full max-w-xl bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                      <h3 className="font-black text-sm text-gray-900 dark:text-white flex items-center gap-2">
                        <Plus className="h-4 w-4 text-amber-500" />
                        Create New Custom Page
                      </h3>
                      <button
                        type="button"
                        onClick={() => setIsAddingPage(false)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <form onSubmit={handleCreateCustomPage} className="p-5 space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                            Page Slug / Route * (e.g. /solar-guide)
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="/my-page"
                            value={newPageForm.path}
                            onChange={(e) => setNewPageForm({ ...newPageForm, path: e.target.value })}
                            className="input-field text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                            Page Title *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Net Metering Guide"
                            value={newPageForm.title}
                            onChange={(e) => setNewPageForm({ ...newPageForm, title: e.target.value })}
                            className="input-field text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                          Hero Heading
                        </label>
                        <input
                          type="text"
                          placeholder="Big heading on top of page..."
                          value={newPageForm.heroHeading}
                          onChange={(e) => setNewPageForm({ ...newPageForm, heroHeading: e.target.value })}
                          className="input-field text-xs"
                        />
                      </div>

                      <div>
                        <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                          Meta Description
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Brief description for SEO..."
                          value={newPageForm.description}
                          onChange={(e) => setNewPageForm({ ...newPageForm, description: e.target.value })}
                          className="input-field text-xs"
                        />
                      </div>

                      <div>
                        <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                          Category
                        </label>
                        <select
                          value={newPageForm.category}
                          onChange={(e) => setNewPageForm({ ...newPageForm, category: e.target.value })}
                          className="input-field text-xs"
                        >
                          <option value="Custom">Custom Content</option>
                          <option value="Marketplace">Marketplace Guide</option>
                          <option value="Support">Support & Help</option>
                          <option value="Company">Company Information</option>
                          <option value="Legal">Legal Notice</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
                        <button
                          type="button"
                          onClick={() => setIsAddingPage(false)}
                          className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="btn-primary text-xs px-5 py-2"
                        >
                          Create Page Live
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PRODUCTS MANAGEMENT (Featured & Hot Sell) */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-white">Solar Equipment & Services Moderation</h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Manage all platform listings across solar equipment and services. Toggle ⭐ Featured and 🔥 Hot Sell badges with 1 click.
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {onPostAd && (
                    <button
                      type="button"
                      onClick={onPostAd}
                      className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all shrink-0 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>+ Post Ad / Service</span>
                    </button>
                  )}

                  {/* Category Filter */}
                  <select
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl text-xs font-bold border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-amber-500 shrink-0 cursor-pointer"
                    title="Filter listings by category"
                  >
                    <option value="all">All Categories</option>
                    {Object.entries(CATEGORIES).map(([catKey, catLabel]) => (
                      <option key={catKey} value={catKey}>{catLabel}</option>
                    ))}
                  </select>

                  {/* Filter Tabs */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {['all', 'featured', 'hot_sell', 'pending', 'approved', 'inactive'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setProductFilter(f)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all shrink-0 cursor-pointer ${
                          productFilter === f
                            ? 'bg-amber-500 text-white shadow-xs'
                            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        {f === 'inactive' ? 'In-Active' : f.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Products Table */}
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
                      <tr>
                        <th className="p-3.5">Product</th>
                        <th className="p-3.5">Brand / City</th>
                        <th className="p-3.5">Price</th>
                        <th className="p-3.5">Badges</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {filteredListings.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="p-8 text-center text-gray-400">
                            No solar equipment listings found matching this filter.
                          </td>
                        </tr>
                      ) : (
                        filteredListings.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                          <td className="p-3.5">
                            <div className="flex items-center gap-3">
                              {item.image_url ? (
                                <img
                                  src={item.image_url}
                                  alt=""
                                  referrerPolicy="no-referrer"
                                  onClick={() => onNavigateToListing && onNavigateToListing(item.id)}
                                  title="Open ad page"
                                  className="w-10 h-10 rounded-xl object-cover shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
                                  onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = getEquipmentFallbackImage(item.category, item.title);
                                  }}
                                />
                              ) : null}
                              <div>
                                <button
                                  type="button"
                                  onClick={() => onNavigateToListing && onNavigateToListing(item.id)}
                                  title="Open ad page"
                                  className="font-bold text-left text-gray-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 hover:underline truncate max-w-xs block cursor-pointer"
                                >
                                  {item.title}
                                </button>
                                <div className="mt-0.5 flex items-center gap-1.5 flex-wrap">
                                  <select
                                    value={CATEGORIES[item.category] ? item.category : (item.category || 'panel')}
                                    onChange={(e) => handleChangeCategory(item.id, e.target.value)}
                                    title="Change category"
                                    aria-label="Change category"
                                    className="max-w-[170px] rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-1.5 py-0.5 text-[11px] font-semibold text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-amber-400"
                                  >
                                    {!CATEGORIES[item.category] && item.category ? (
                                      <option value={item.category}>{item.category}</option>
                                    ) : null}
                                    {Object.entries(CATEGORIES).map(([value, label]) => (
                                      <option key={value} value={value}>{label}</option>
                                    ))}
                                  </select>
                                  <span className="text-[11px] text-gray-400 capitalize">• {item.condition}</span>
                                </div>
                                {(item.seller_phone || item.phone || item.seller_email) && (
                                  <div className="mt-1 flex items-center gap-2.5 flex-wrap text-[11px] text-gray-500 dark:text-gray-400">
                                    {(item.seller_phone || item.phone) && (
                                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-gray-700 dark:text-gray-300">
                                        <Phone className="h-3 w-3 text-emerald-500 shrink-0" />
                                        {item.seller_phone || item.phone}
                                      </span>
                                    )}
                                    {item.seller_email && (
                                      <span className="inline-flex items-center gap-1 truncate max-w-[200px]">
                                        <Mail className="h-3 w-3 text-amber-500 shrink-0" />
                                        {item.seller_email}
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="p-3.5 text-gray-500">
                            <p className="font-semibold text-gray-700 dark:text-gray-300">{item.brand}</p>
                            <p className="text-[11px] text-gray-400">{item.city}</p>
                          </td>
                          <td className="p-3.5 font-bold text-amber-600 dark:text-amber-400">
                            {formatPrice(item.price)}
                          </td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {/* Toggle Featured Button */}
                              <button
                                type="button"
                                onClick={() => handleToggleFeatured(item.id)}
                                className={`px-2 py-1 rounded-lg text-[10px] font-black transition-all flex items-center gap-1 ${
                                  item.is_featured
                                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-gray-700'
                                }`}
                                title="Click to toggle Featured"
                              >
                                <Star className={`w-3 h-3 ${item.is_featured ? 'fill-current' : ''}`} />
                                {item.is_featured ? (featuredStatusText(item) || 'Featured') : 'Add Feature'}
                              </button>

                              {/* Toggle Hot Sell Button */}
                              <button
                                type="button"
                                onClick={() => handleToggleHotSell(item.id)}
                                className={`px-2 py-1 rounded-lg text-[10px] font-black transition-all flex items-center gap-1 ${
                                  item.is_hot_sell
                                    ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-700'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-gray-700'
                                }`}
                                title="Click to toggle Hot Sell"
                              >
                                <Flame className={`w-3 h-3 ${item.is_hot_sell ? 'fill-current' : ''}`} />
                                {item.is_hot_sell ? 'Hot Sell' : 'Add Hot Sell'}
                              </button>
                            </div>
                          </td>
                          <td className="p-3.5">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                              item.status === 'approved' || !item.status
                                ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                                : item.status === 'pending'
                                ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300'
                                : 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                            }`}>
                              {item.status || 'approved'}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => onNavigateToListing && onNavigateToListing(item.id)}
                                className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                title="View Product Page"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </button>
                              {item.status !== 'approved' && (
                                <button
                                  type="button"
                                  onClick={() => handleToggleApproved(item.id, 'approved')}
                                  className="px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 text-[10px] font-black inline-flex items-center gap-1 transition-colors cursor-pointer"
                                  title={item.status === 'inactive' || item.status === 'disabled' || item.is_ad_disabled ? 'Activate Listing' : 'Approve Listing'}
                                >
                                  <Check className="h-3 w-3 stroke-[3]" />
                                  <span>{item.status === 'inactive' || item.status === 'disabled' || item.is_ad_disabled ? 'Activate' : 'Approve'}</span>
                                </button>
                              )}
                              {item.status !== 'rejected' && (
                                <button
                                  type="button"
                                  onClick={() => handleToggleApproved(item.id, 'rejected')}
                                  className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950 text-rose-600 hover:bg-rose-100 transition-colors"
                                  title="Reject Listing"
                                >
                                  <CircleX className="h-3.5 w-3.5" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteListing(item.id)}
                                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                                title="Delete Listing Permanently"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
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

          {/* TAB 5: ROLES & ACCESS (SUPER ADMIN & ADMIN) */}
          {activeTab === 'roles' && effectiveIsAdmin && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                    <ShieldCheck className="h-6 w-6 text-purple-600" />
                    Roles & Permissions Management
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Manage permissions for all platform users across <strong>Super Admin</strong>, <strong>Admin</strong>, <strong>Verified Dealer</strong>, and <strong>Customer</strong> tiers.
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleExportUsersCSV}
                    className="btn-secondary text-xs px-3 py-2 flex items-center gap-1.5 cursor-pointer"
                    title="Export users directory as CSV spreadsheet"
                  >
                    <Download className="h-3.5 w-3.5 text-purple-600" />
                    <span>Export Users CSV</span>
                  </button>
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Cloud DB: {usersList.filter((u) => u.source === 'supabase_db' || (u.id && u.id.length > 25)).length} Users</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSyncDatabaseUsers}
                    disabled={isSyncingUsers}
                    className="btn-secondary text-xs px-3 py-2 flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                    title="Reconcile and refresh all profiles directly from Supabase Cloud DB"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isSyncingUsers ? 'animate-spin text-purple-600' : ''}`} />
                    <span>{isSyncingUsers ? 'Syncing...' : 'Sync Database'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddingUser(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>+ Add User / Assign Role</span>
                  </button>
                </div>
              </div>

              {/* Metric Cards - Interactive Filter Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setUserMetricFilter('all');
                    setUserRoleFilter('all');
                    setUserUniquenessFilter('all');
                  }}
                  className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md transform hover:-translate-y-0.5 group ${
                    userMetricFilter === 'all' && userRoleFilter === 'all'
                      ? 'bg-purple-50 dark:bg-purple-950/40 border-2 border-purple-500 ring-2 ring-purple-300 dark:ring-purple-800'
                      : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-purple-300'
                  }`}
                  title="Click to view all platform accounts"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total Accounts</p>
                    <Users className={`h-4 w-4 transition-transform group-hover:scale-110 ${userMetricFilter === 'all' && userRoleFilter === 'all' ? 'text-purple-600 dark:text-purple-400' : 'text-purple-500'}`} />
                  </div>
                  <p className="text-2xl font-black text-gray-900 dark:text-white mt-1.5">{usersList.length}</p>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-[10px] text-gray-400">Synced across platform</p>
                    {userMetricFilter === 'all' && userRoleFilter === 'all' && (
                      <span className="text-[9px] font-black text-purple-600 dark:text-purple-400 uppercase tracking-wider bg-purple-100 dark:bg-purple-900/60 px-1.5 py-0.5 rounded-md">Filter Active</span>
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setUserMetricFilter((prev) => (prev === 'signed_in' ? 'all' : 'signed_in'));
                    setUserRoleFilter('all');
                  }}
                  className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md transform hover:-translate-y-0.5 group ${
                    userMetricFilter === 'signed_in'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-500 ring-2 ring-emerald-300 dark:ring-emerald-800'
                      : 'bg-white dark:bg-gray-900 border border-emerald-200 dark:border-emerald-900/50 hover:border-emerald-400'
                  }`}
                  title="Click to filter by currently active signed-in session"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Signed In Now</p>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>
                  <p className="text-2xl font-black text-emerald-700 dark:text-emerald-300 mt-1.5">
                    {usersList.filter((u) => u.isCurrentSession).length || 1}
                  </p>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-[10px] text-emerald-600/80 dark:text-emerald-400/80">Active logged in session</p>
                    {userMetricFilter === 'signed_in' && (
                      <span className="text-[9px] font-black text-emerald-700 dark:text-emerald-300 uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/60 px-1.5 py-0.5 rounded-md">Filter Active</span>
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setUserUniquenessFilter('all');
                    if (userMetricFilter === 'dealers') {
                      setUserMetricFilter('all');
                      setUserRoleFilter('all');
                    } else {
                      setUserMetricFilter('dealers');
                      setUserRoleFilter('dealer');
                    }
                  }}
                  className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md transform hover:-translate-y-0.5 group ${
                    userMetricFilter === 'dealers' || userRoleFilter === 'dealer'
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-500 ring-2 ring-amber-300 dark:ring-amber-800'
                      : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-amber-300'
                  }`}
                  title="Click to filter verified solar shop dealers"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Verified Dealers</p>
                    <Store className={`h-4 w-4 transition-transform group-hover:scale-110 ${userMetricFilter === 'dealers' || userRoleFilter === 'dealer' ? 'text-amber-600 dark:text-amber-400' : 'text-amber-500'}`} />
                  </div>
                  <p className="text-2xl font-black text-gray-900 dark:text-white mt-1.5">
                    {usersList.filter((u) => u.role === 'dealer').length}
                  </p>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-[10px] text-gray-400">Solar shops & stores</p>
                    {(userMetricFilter === 'dealers' || userRoleFilter === 'dealer') && (
                      <span className="text-[9px] font-black text-amber-700 dark:text-amber-300 uppercase tracking-wider bg-amber-100 dark:bg-amber-900/60 px-1.5 py-0.5 rounded-md">Filter Active</span>
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setUserUniquenessFilter('all');
                    if (userMetricFilter === 'admins') {
                      setUserMetricFilter('all');
                      setUserRoleFilter('all');
                    } else {
                      setUserMetricFilter('admins');
                      setUserRoleFilter('admin_all');
                    }
                  }}
                  className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md transform hover:-translate-y-0.5 group ${
                    userMetricFilter === 'admins' || userRoleFilter === 'admin_all' || userRoleFilter === 'super_admin' || userRoleFilter === 'admin'
                      ? 'bg-blue-50 dark:bg-blue-950/40 border-2 border-blue-500 ring-2 ring-blue-300 dark:ring-blue-800'
                      : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-blue-300'
                  }`}
                  title="Click to filter administrators & super admins"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Administrators</p>
                    <ShieldCheck className={`h-4 w-4 transition-transform group-hover:scale-110 ${userMetricFilter === 'admins' || userRoleFilter === 'admin_all' ? 'text-blue-600 dark:text-blue-400' : 'text-blue-500'}`} />
                  </div>
                  <p className="text-2xl font-black text-gray-900 dark:text-white mt-1.5">
                    {usersList.filter((u) => u.role === 'super_admin' || u.role === 'admin').length}
                  </p>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-[10px] text-gray-400">Super Admin & Admin team</p>
                    {(userMetricFilter === 'admins' || userRoleFilter === 'admin_all' || userRoleFilter === 'super_admin' || userRoleFilter === 'admin') && (
                      <span className="text-[9px] font-black text-blue-700 dark:text-blue-300 uppercase tracking-wider bg-blue-100 dark:bg-blue-900/60 px-1.5 py-0.5 rounded-md">Filter Active</span>
                    )}
                  </div>
                </button>
              </div>

              {/* Search, Role, and Uniqueness Filter Bar */}
              <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                    <input
                      type="text"
                      value={userSearchQuery}
                      onChange={(e) => setUserSearchQuery(e.target.value)}
                      placeholder="Search by name, email, phone, city..."
                      className="input-field pl-9 text-xs py-2"
                    />
                    {userSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setUserSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                    {[
                      { id: 'all', label: `All Roles (${usersList.length})` },
                      { id: 'super_admin', label: '👑 Super Admin' },
                      { id: 'admin', label: '🛡️ Admin' },
                      { id: 'dealer', label: '🏬 Dealer' },
                      { id: 'customer', label: '👤 Customer' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setUserRoleFilter(tab.id);
                          if (tab.id === 'all') setUserMetricFilter('all');
                          else if (tab.id === 'dealer') setUserMetricFilter('dealers');
                          else if (tab.id === 'super_admin' || tab.id === 'admin') setUserMetricFilter('admins');
                          else setUserMetricFilter('all');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                          (userRoleFilter === tab.id || (tab.id === 'all' && userRoleFilter === 'all' && userMetricFilter === 'all'))
                            ? 'bg-purple-600 text-white shadow-xs'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Uniqueness & Phone Filters Bar */}
                <div className="flex items-center gap-1.5 overflow-x-auto pt-2.5 border-t border-gray-100 dark:border-gray-800 text-xs">
                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-1">
                    <Filter className="h-3 w-3 text-purple-500" /> Filter:
                  </span>
                  {[
                    { id: 'all', label: `All Accounts (${usersList.length})` },
                    { id: 'unique_numbers', label: `🔢 Unique Numbers (${userStats.uniquePhones})` },
                    { id: 'unique_emails', label: `✉️ Unique Emails (${userStats.uniqueEmails})` },
                    { id: 'duplicate_numbers', label: `⚠️ Duplicate Numbers (${userStats.duplicatePhones})` },
                    { id: 'missing_phone', label: `📵 Missing Phone (${userStats.missingPhones})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setUserUniquenessFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        userUniquenessFilter === tab.id
                          ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs ring-2 ring-purple-300 dark:ring-purple-900'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Roles Table */}
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-[11px] font-black uppercase text-gray-500 tracking-wider">
                      <tr>
                        <th className="p-3.5">User Account</th>
                        <th className="p-3.5">Email & Phone</th>
                        <th className="p-3.5">City & Source</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Current Role</th>
                        <th className="p-3.5">Active Ads</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {filteredUsersList.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center">
                            <p className="font-semibold text-gray-700 dark:text-gray-300">No users found matching your search or filters.</p>
                            <p className="text-xs text-gray-500 mt-1">There are {usersList.length} total registered accounts in the system.</p>
                            <button
                              type="button"
                              onClick={() => {
                                setUserSearchQuery('');
                                setUserRoleFilter('all');
                                setUserMetricFilter('all');
                                setUserUniquenessFilter('all');
                              }}
                              className="mt-3 px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors cursor-pointer"
                            >
                              Reset Filters & Show All {usersList.length} Users
                            </button>
                          </td>
                        </tr>
                      ) : (
                        filteredUsersList.map((u) => {
                          const isOwner = (u.email || '').toLowerCase() === 'mudassir2k6@gmail.com';
                          const isActiveUser = u.isCurrentSession || (u.email && u.email.toLowerCase() === (user?.email || '').toLowerCase());
                          const uEmail = (u.email || '').toLowerCase().trim();
                          const uId = u.id ? String(u.id) : '';
                          const activeAdsCount = (listingsList || []).filter((l) => {
                            if (!l || isListingSoftDeleted(l)) return false;
                            const st = String(l.status || '').toLowerCase();
                            if (l.is_ad_disabled || l.is_sold || st === 'disabled' || st === 'inactive' || st === 'draft' || st === 'rejected') {
                              return false;
                            }
                            const lEmail = (l.seller_email || '').toLowerCase().trim();
                            const lUserId = l.user_id ? String(l.user_id) : '';
                            return (uId && lUserId && lUserId === uId) || (uEmail && lEmail && lEmail === uEmail);
                          }).length;
                          return (
                            <tr key={u.id} className={`hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors ${isOwner ? 'bg-purple-50/40 dark:bg-purple-950/20' : isActiveUser ? 'bg-emerald-50/30 dark:bg-emerald-950/10' : ''}`}>
                              <td className="p-3.5">
                                <div className="flex items-center gap-3">
                                  <div className={`w-9 h-9 rounded-xl font-bold flex items-center justify-center text-xs shadow-xs shrink-0 text-white ${
                                    isOwner
                                      ? 'bg-gradient-to-br from-amber-500 via-purple-600 to-indigo-700 ring-2 ring-amber-400'
                                      : 'bg-gradient-to-br from-purple-500 to-purple-700'
                                  }`}>
                                    {isOwner ? '👑' : (u.name || u.email || 'U').charAt(0).toUpperCase()}
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <p className="font-bold text-gray-900 dark:text-white truncate">{u.name}</p>
                                      {isOwner && (
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700">
                                          👑 Platform Owner
                                        </span>
                                      )}
                                      {isActiveUser && (
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                          Active (You)
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-[10px] font-mono text-gray-400 truncate max-w-xs">{u.id}</p>
                                    {u.created_at && (
                                      <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 mt-0.5">
                                        Joined {new Date(u.created_at).toLocaleDateString('en-PK', { day: '2-digit', month: 'short', year: 'numeric' })}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="p-3.5 text-gray-500">
                                <p className="font-semibold text-gray-800 dark:text-gray-200">{u.email || 'No email'}</p>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                  {u.phone ? (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-700 dark:text-gray-300">
                                      <Phone className="h-3 w-3 text-purple-500 shrink-0" />
                                      <span className="font-mono font-bold text-gray-900 dark:text-gray-100">{u.phone}</span>
                                    </span>
                                  ) : (
                                    <span className="text-[11px] italic text-amber-600 dark:text-amber-400">
                                      No phone listed
                                    </span>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleOpenEditPhone(u)}
                                    className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                                    title={u.phone ? 'Change phone number' : 'Add phone number'}
                                    aria-label="Edit phone number"
                                  >
                                    <Edit3 className="h-3 w-3" />
                                  </button>
                                </div>
                              </td>
                              <td className="p-3.5 text-gray-500">
                                <p className="font-medium text-gray-700 dark:text-gray-300">{u.city || 'Pakistan'}</p>
                                <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase ${
                                  u.account_type === 'admin' || u.role === 'super_admin' || u.role === 'admin'
                                    ? 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300'
                                    : u.account_type === 'dealer'
                                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                                    : 'bg-slate-100 dark:bg-gray-800 text-gray-500'
                                }`}>
                                  {u.account_type === 'admin' || u.role === 'super_admin' ? 'ADMIN' : (u.account_type || 'INDIVIDUAL')}
                                </span>
                              </td>
                              <td className="p-3.5">
                                {u.is_disabled ? (
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                                    Disabled
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                    Active
                                  </span>
                                )}
                              </td>
                              <td className="p-3.5">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                  isOwner
                                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700 shadow-xs'
                                    : u.role === 'super_admin'
                                    ? 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                                    : u.role === 'admin'
                                    ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                                    : u.role === 'dealer'
                                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                                }`}>
                                  {isOwner ? '👑 Super Admin (Owner)' : u.role === 'super_admin' ? '👑 Super Admin' : u.role === 'admin' ? '🛡️ Admin' : u.role === 'dealer' ? '🏬 Dealer' : '👤 Customer'}
                                </span>
                              </td>
                              <td className="p-3.5">
                                {activeAdsCount > 0 ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                                    {activeAdsCount} Active
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                                    0
                                  </span>
                                )}
                              </td>
                              <td className="p-3.5 text-right">
                                <div className="inline-flex items-center gap-2 justify-end flex-wrap">
                                  {isOwner ? (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-black text-xs border border-purple-300 dark:border-purple-800 shadow-xs">
                                      👑 Platform Owner
                                    </span>
                                  ) : (
                                    <>
                                      <select
                                        value={u.role}
                                        onChange={(e) => handleRoleChange(u.id || u.email, e.target.value)}
                                        className="text-xs font-bold py-1.5 px-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 outline-none shadow-xs cursor-pointer"
                                      >
                                        <option value="customer">👤 Customer</option>
                                        <option value="dealer">🏬 Verified Dealer</option>
                                        <option value="admin">🛡️ Admin</option>
                                        <option value="super_admin">👑 Super Admin</option>
                                      </select>

                                      {u.is_disabled ? (
                                        <button
                                          type="button"
                                          onClick={() => handleToggleUserStatus(u, false)}
                                          disabled={isSubmittingUserAction}
                                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-300 dark:border-emerald-700 transition-colors shrink-0 disabled:opacity-50"
                                          title="Enable / Activate this account"
                                        >
                                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                                          <span>Enable</span>
                                        </button>
                                      ) : (
                                        <button
                                          type="button"
                                          onClick={() => handleToggleUserStatus(u, true)}
                                          disabled={isSubmittingUserAction}
                                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-200 text-xs font-bold border border-amber-300 dark:border-amber-700 transition-colors shrink-0 disabled:opacity-50"
                                          title="Disable / Suspend this account"
                                        >
                                          <Ban className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                                          <span>Disable</span>
                                        </button>
                                      )}

                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteUser(u)}
                                        disabled={isSubmittingUserAction}
                                        className="p-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 transition-colors shrink-0 disabled:opacity-50"
                                        title="Permanently Delete Account"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </>
                                  )}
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

              {/* Edit User Phone & Location Modal */}
              {editingPhoneUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
                  <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 max-w-md w-full border border-gray-200 dark:border-gray-800 shadow-2xl animate-in zoom-in-95">
                    <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400">
                          <Phone className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="font-bold text-sm text-gray-900 dark:text-white">Edit Mobile & Location</h3>
                          <p className="text-xs text-gray-500 truncate max-w-[240px]">{editingPhoneUser.name || editingPhoneUser.email}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingPhoneUser(null)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <form onSubmit={handleSaveUserPhone} className="mt-4 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                          Mobile / WhatsApp Number
                        </label>
                        <input
                          type="tel"
                          value={newPhoneNumber}
                          onChange={(e) => setNewPhoneNumber(e.target.value)}
                          placeholder="03345453761"
                          className="input-field text-sm font-mono"
                          required
                          autoFocus
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                          City / Location
                        </label>
                        <select
                          value={newUserCity}
                          onChange={(e) => setNewUserCity(e.target.value)}
                          className="input-field text-sm"
                        >
                          <option value="Lahore">Lahore</option>
                          <option value="Karachi">Karachi</option>
                          <option value="Islamabad">Islamabad</option>
                          <option value="Rawalpindi">Rawalpindi</option>
                          <option value="Faisalabad">Faisalabad</option>
                          <option value="Multan">Multan</option>
                          <option value="Peshawar">Peshawar</option>
                          <option value="Quetta">Quetta</option>
                          <option value="Gujranwala">Gujranwala</option>
                          <option value="Sialkot">Sialkot</option>
                          <option value="Other">Other</option>
                        </select>
                        <p className="text-[11px] text-gray-400 mt-1">
                          This updates the user&apos;s mobile number and location across the entire platform.
                        </p>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setEditingPhoneUser(null)}
                          className="btn-secondary text-xs px-3 py-2"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmittingUserAction}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Save Changes</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Confirm Delete User Modal */}
              {confirmDeleteUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
                  <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 max-w-md w-full border border-rose-200 dark:border-rose-900 shadow-2xl animate-in zoom-in-95">
                    <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400 mb-3">
                      <div className="p-2.5 rounded-2xl bg-rose-100 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-800">
                        <Trash2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-black text-base text-gray-900 dark:text-white">Delete User Account?</h3>
                        <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold">Permanent & Irreversible Action</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 text-xs space-y-1.5 mb-4">
                      <p className="text-gray-700 dark:text-gray-300">
                        Are you sure you want to permanently delete the account for:
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white">
                        👤 {confirmDeleteUser.name}
                      </p>
                      <p className="font-mono text-[11px] text-gray-500">
                        ✉️ {confirmDeleteUser.email || 'No email'} | 📞 {confirmDeleteUser.phone || 'No phone'}
                      </p>
                      <p className="text-[11px] text-rose-600 dark:text-rose-400 mt-2 font-medium">
                        ⚠️ This will erase the profile, invalidate active sessions, and block subsequent logins.
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteUser(null)}
                        className="btn-secondary text-xs px-3.5 py-2"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmDeleteUser}
                        disabled={isSubmittingUserAction}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Permanently Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Add User Modal */}
              {isAddingUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                  <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
                      <div className="flex items-center gap-2">
                        <UserPlus className="h-5 w-5 text-purple-600" />
                        <h3 className="text-base font-bold text-gray-900 dark:text-white">Add User & Assign Role</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsAddingUser(false)}
                        className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <form onSubmit={handleCreateNewUser} className="space-y-4 text-xs">
                      <div>
                        <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Full Name / Business Name *</label>
                        <input
                          type="text"
                          required
                          value={newUserForm.name}
                          onChange={(e) => setNewUserForm({ ...newUserForm, name: e.target.value })}
                          placeholder="e.g. Asad Solar Center"
                          className="input-field text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Email Address</label>
                          <input
                            type="email"
                            value={newUserForm.email}
                            onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
                            placeholder="user@example.com"
                            className="input-field text-xs"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Phone Number</label>
                          <input
                            type="tel"
                            value={newUserForm.phone}
                            onChange={(e) => setNewUserForm({ ...newUserForm, phone: e.target.value })}
                            placeholder="03001234567"
                            className="input-field text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">City</label>
                          <input
                            type="text"
                            value={newUserForm.city}
                            onChange={(e) => setNewUserForm({ ...newUserForm, city: e.target.value })}
                            placeholder="Lahore / Karachi"
                            className="input-field text-xs"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Assign Role *</label>
                          <select
                            value={newUserForm.role}
                            onChange={(e) => setNewUserForm({ ...newUserForm, role: e.target.value })}
                            className="input-field text-xs font-bold"
                          >
                            <option value="customer">👤 Customer</option>
                            <option value="dealer">🏬 Verified Dealer</option>
                            <option value="admin">🛡️ Admin</option>
                            <option value="super_admin">👑 Super Admin</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                        <button
                          type="button"
                          onClick={() => setIsAddingUser(false)}
                          className="btn-secondary text-xs px-4 py-2"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="btn-primary text-xs px-4 py-2 bg-purple-600 hover:bg-purple-700"
                        >
                          Save & Assign Role
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'roles' && !effectiveIsAdmin && (
            <div className="p-8 text-center bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 max-w-lg mx-auto space-y-4 my-8 shadow-sm">
              <div className="w-16 h-16 rounded-3xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 mx-auto flex items-center justify-center">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Admin Privileges Required</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                You need Super Admin or Administrator privileges to manage roles & permissions. Please make sure you are logged in with your administrator account (<strong>mudassir2k6@gmail.com</strong>).
              </p>
              <button
                type="button"
                onClick={() => selectTab('dashboard')}
                className="btn-primary text-xs px-4 py-2 bg-purple-600 hover:bg-purple-700"
              >
                Return to Dashboard
              </button>
            </div>
          )}

          {/* TAB 6: WEBSITE SETTINGS & CMS (SUPER ADMIN & ADMIN) */}
          {activeTab === 'settings' && effectiveIsAdmin && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                  <Settings className="h-6 w-6 text-purple-600" />
                  Website Settings & CMS Management
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Change all brand text, logos, social media links, and WhatsApp floating contact button live.
                </p>
              </div>

              {cmsSaved && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  Site settings successfully saved and updated across the platform!
                </div>
              )}

              <form onSubmit={handleSaveCmsSettings} className="space-y-6">
                {/* Section 1: Logo & Visual Media */}
                <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 space-y-4 shadow-xs">
                  <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                    Website Logo, Favicon & Visual Identity
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Logo Image URL (PNG / SVG / WebP)
                      </label>
                      <input
                        type="url"
                        value={cmsForm.logoUrl || ''}
                        onChange={(e) => setCmsForm({ ...cmsForm, logoUrl: e.target.value })}
                        placeholder="https://example.com/logo.png"
                        className="input-field text-xs"
                      />
                      <p className="text-[10px] text-gray-400 mt-1">Leave blank to use default styled text logo.</p>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Logo Preview
                      </label>
                      <div className="h-10 px-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-800/50 flex items-center justify-center">
                        {cmsForm.logoUrl ? (
                          <img src={cmsForm.logoUrl} alt="Logo Preview" className="h-7 max-w-full object-contain" />
                        ) : (
                          <span className="text-base font-black tracking-tight text-gray-900 dark:text-white">
                            Sell<span className="text-amber-500">Solar</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Favicon URL
                      </label>
                      <input
                        type="text"
                        value={cmsForm.faviconUrl || '/favicon.ico'}
                        onChange={(e) => setCmsForm({ ...cmsForm, faviconUrl: e.target.value })}
                        className="input-field text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Social Share Preview Image (OG Image)
                      </label>
                      <input
                        type="text"
                        value={cmsForm.ogImageUrl || '/og-image.jpg'}
                        onChange={(e) => setCmsForm({ ...cmsForm, ogImageUrl: e.target.value })}
                        className="input-field text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Top Announcement Bar */}
                <div className="p-6 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/20 dark:bg-amber-950/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-amber-900 dark:text-amber-200 flex items-center gap-2">
                        <Bell className="h-4 w-4 text-amber-500" />
                        Top Announcement / Alert Banner
                      </h3>
                      <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
                        Displays an announcement notice at the very top of all website pages.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cmsForm.topBannerEnabled}
                        onChange={(e) => setCmsForm({ ...cmsForm, topBannerEnabled: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                      <span className="ml-2 text-xs font-bold text-gray-700 dark:text-gray-300">
                        {cmsForm.topBannerEnabled ? 'Active' : 'Hidden'}
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Announcement Notice Text
                      </label>
                      <input
                        type="text"
                        value={cmsForm.topBannerText || ''}
                        onChange={(e) => setCmsForm({ ...cmsForm, topBannerText: e.target.value })}
                        placeholder="Pakistan's #1 Used Solar Marketplace — Verified Dealers & Daily Price Benchmark"
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Target Link (e.g. /prices)
                      </label>
                      <input
                        type="text"
                        value={cmsForm.topBannerLink || '/prices'}
                        onChange={(e) => setCmsForm({ ...cmsForm, topBannerLink: e.target.value })}
                        className="input-field text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 3: WhatsApp Controller */}
                <div className="p-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/20 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-emerald-600" />
                        WhatsApp Floating Chat & Contact Settings
                      </h3>
                      <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">
                        Controls the floating WhatsApp button and listing enquiry redirects across the entire site.
                      </p>
                    </div>
                    {/* Toggle */}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cmsForm.whatsAppEnabled}
                        onChange={(e) => setCmsForm({ ...cmsForm, whatsAppEnabled: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                      <span className="ml-2 text-xs font-bold text-gray-700 dark:text-gray-300">
                        {cmsForm.whatsAppEnabled ? 'Active' : 'Disabled'}
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        WhatsApp Phone Number (with Country Code) *
                      </label>
                      <input
                        type="text"
                        value={cmsForm.whatsAppNumber}
                        onChange={(e) => setCmsForm({ ...cmsForm, whatsAppNumber: e.target.value })}
                        placeholder="e.g. 923083888043"
                        className="input-field text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Display Number Format
                      </label>
                      <input
                        type="text"
                        value={cmsForm.whatsAppDisplayNumber}
                        onChange={(e) => setCmsForm({ ...cmsForm, whatsAppDisplayNumber: e.target.value })}
                        placeholder="e.g. +92 308 3888043"
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Floating Button Label
                      </label>
                      <input
                        type="text"
                        value={cmsForm.whatsAppLabel || 'WhatsApp Us'}
                        onChange={(e) => setCmsForm({ ...cmsForm, whatsAppLabel: e.target.value })}
                        placeholder="WhatsApp Us"
                        className="input-field text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Floating Widget Position
                      </label>
                      <select
                        value={cmsForm.whatsAppPosition || 'bottom-right'}
                        onChange={(e) => setCmsForm({ ...cmsForm, whatsAppPosition: e.target.value })}
                        className="input-field text-xs"
                      >
                        <option value="bottom-right">Bottom Right Corner</option>
                        <option value="bottom-left">Bottom Left Corner</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Pulse Ping Animation
                      </label>
                      <select
                        value={cmsForm.whatsAppPulse !== false ? 'yes' : 'no'}
                        onChange={(e) => setCmsForm({ ...cmsForm, whatsAppPulse: e.target.value === 'yes' })}
                        className="input-field text-xs"
                      >
                        <option value="yes">Enabled (Attention Pulse)</option>
                        <option value="no">Disabled (Static)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                      Pre-filled WhatsApp Greeting Template
                    </label>
                    <input
                      type="text"
                      value={cmsForm.whatsAppDefaultMessage}
                      onChange={(e) => setCmsForm({ ...cmsForm, whatsAppDefaultMessage: e.target.value })}
                      placeholder="Assalam-o-Alaikum, I am inquiring about solar equipment on SellSolar.pk"
                      className="input-field text-xs"
                    />
                  </div>
                </div>

                {/* Section 4: Brand & Headings */}
                <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 space-y-4 shadow-xs">
                  <h3 className="text-sm font-black text-gray-900 dark:text-white">Brand Names & Homepage Headings</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Website Brand Name
                      </label>
                      <input
                        type="text"
                        value={cmsForm.siteTitle}
                        onChange={(e) => setCmsForm({ ...cmsForm, siteTitle: e.target.value })}
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Brand Tagline
                      </label>
                      <input
                        type="text"
                        value={cmsForm.tagline}
                        onChange={(e) => setCmsForm({ ...cmsForm, tagline: e.target.value })}
                        className="input-field text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                      Website Brand Logo (URL or Upload)
                    </label>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <div className="w-14 h-14 shrink-0 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        {cmsForm.logoUrl ? (
                          <img
                            src={cmsForm.logoUrl}
                            alt="Logo preview"
                            className="w-full h-full object-contain p-1"
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        ) : (
                          <span className="text-[10px] font-bold text-gray-400">No Logo</span>
                        )}
                      </div>
                      <div className="flex-1 w-full space-y-1.5">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={cmsForm.logoUrl || ''}
                            onChange={(e) => setCmsForm({ ...cmsForm, logoUrl: e.target.value })}
                            placeholder="Paste custom logo URL or upload image file..."
                            className="input-field text-xs flex-1"
                          />
                          <label
                            className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors shadow-2xs"
                            title="Upload logo from device"
                          >
                            <Upload className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400" />
                            <span>Upload Logo</span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/svg+xml,image/jpg"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                  setCmsForm({ ...cmsForm, logoUrl: event.target?.result });
                                };
                                reader.readAsDataURL(file);
                                e.target.value = '';
                              }}
                            />
                          </label>
                          {cmsForm.logoUrl && (
                            <button
                              type="button"
                              onClick={() => setCmsForm({ ...cmsForm, logoUrl: '' })}
                              className="px-2.5 py-2 rounded-xl text-xs text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                              title="Clear logo"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <p className="text-[11px] text-gray-400">
                          Recommended: Transparent PNG, WebP or SVG format. Displays in the header navbar and branding areas.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                      Hero Banner Heading
                    </label>
                    <input
                      type="text"
                      value={cmsForm.heroHeading}
                      onChange={(e) => setCmsForm({ ...cmsForm, heroHeading: e.target.value })}
                      className="input-field text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                      Hero Banner Subtitle
                    </label>
                    <input
                      type="text"
                      value={cmsForm.heroSubheading}
                      onChange={(e) => setCmsForm({ ...cmsForm, heroSubheading: e.target.value })}
                      className="input-field text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Footer Description
                      </label>
                      <textarea
                        rows={2}
                        value={cmsForm.footerAboutText || ''}
                        onChange={(e) => setCmsForm({ ...cmsForm, footerAboutText: e.target.value })}
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Copyright Notice
                      </label>
                      <input
                        type="text"
                        value={cmsForm.copyrightText || ''}
                        onChange={(e) => setCmsForm({ ...cmsForm, copyrightText: e.target.value })}
                        className="input-field text-xs"
                      />
                    </div>
                  </div>
                </div>

                <AdminAdvertisementSettings
                  value={cmsForm.advertisementSettings}
                  onChange={(advertisementSettings) =>
                    setCmsForm({ ...cmsForm, advertisementSettings })
                  }
                />

                {/* Section 5: Contact Info & Support Email */}
                <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 space-y-4 shadow-xs">
                  <h3 className="text-sm font-black text-gray-900 dark:text-white">Contact & Support Desk</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Official Support Email *
                      </label>
                      <input
                        type="email"
                        value={cmsForm.supportEmail}
                        onChange={(e) => setCmsForm({ ...cmsForm, supportEmail: e.target.value })}
                        placeholder="info@sellsolar.pk"
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Sales Inquiry Email
                      </label>
                      <input
                        type="email"
                        value={cmsForm.salesEmail || 'sales@sellsolar.pk'}
                        onChange={(e) => setCmsForm({ ...cmsForm, salesEmail: e.target.value })}
                        placeholder="sales@sellsolar.pk"
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Support Phone
                      </label>
                      <input
                        type="text"
                        value={cmsForm.supportPhone}
                        onChange={(e) => setCmsForm({ ...cmsForm, supportPhone: e.target.value })}
                        placeholder="Helpdesk number (Optional)"
                        className="input-field text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                      Head Office Address
                    </label>
                    <input
                      type="text"
                      value={cmsForm.headOfficeAddress}
                      onChange={(e) => setCmsForm({ ...cmsForm, headOfficeAddress: e.target.value })}
                      placeholder="Sector G-7, Blue Area, Islamabad, Pakistan"
                      className="input-field text-xs"
                    />
                  </div>
                </div>

                {/* Section 6: Social Media Links */}
                <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 space-y-4 shadow-xs">
                  <h3 className="text-sm font-black text-gray-900 dark:text-white">Social Media Profiles & Channels</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">Facebook</label>
                      <input
                        type="url"
                        value={cmsForm.socialLinks?.facebook || ''}
                        onChange={(e) =>
                          setCmsForm({
                            ...cmsForm,
                            socialLinks: { ...(cmsForm.socialLinks || {}), facebook: e.target.value },
                          })
                        }
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">Instagram</label>
                      <input
                        type="url"
                        value={cmsForm.socialLinks?.instagram || ''}
                        onChange={(e) =>
                          setCmsForm({
                            ...cmsForm,
                            socialLinks: { ...(cmsForm.socialLinks || {}), instagram: e.target.value },
                          })
                        }
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">YouTube</label>
                      <input
                        type="url"
                        value={cmsForm.socialLinks?.youtube || ''}
                        onChange={(e) =>
                          setCmsForm({
                            ...cmsForm,
                            socialLinks: { ...(cmsForm.socialLinks || {}), youtube: e.target.value },
                          })
                        }
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">Twitter / X</label>
                      <input
                        type="url"
                        value={cmsForm.socialLinks?.twitter || ''}
                        onChange={(e) =>
                          setCmsForm({
                            ...cmsForm,
                            socialLinks: { ...(cmsForm.socialLinks || {}), twitter: e.target.value },
                          })
                        }
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">LinkedIn</label>
                      <input
                        type="url"
                        value={cmsForm.socialLinks?.linkedin || ''}
                        onChange={(e) =>
                          setCmsForm({
                            ...cmsForm,
                            socialLinks: { ...(cmsForm.socialLinks || {}), linkedin: e.target.value },
                          })
                        }
                        className="input-field text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">TikTok</label>
                      <input
                        type="url"
                        value={cmsForm.socialLinks?.tiktok || ''}
                        onChange={(e) =>
                          setCmsForm({
                            ...cmsForm,
                            socialLinks: { ...(cmsForm.socialLinks || {}), tiktok: e.target.value },
                          })
                        }
                        className="input-field text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Save All Website Settings Live
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 7: DAILY PRICE BENCHMARKS & SHEETS */}
          {activeTab === 'daily-rates' && effectiveIsAdmin && (
            <AdminDailyRatesModule />
          )}

          {/* TAB 8: VERIFIED SOLAR DEALERS DIRECTORY */}
          {activeTab === 'dealers-directory' && effectiveIsAdmin && (
            <AdminDealersModule />
          )}

          {/* TAB 9: TURNKEY SOLAR INSTALLATION LEADS */}
          {activeTab === 'installation-leads' && effectiveIsAdmin && (
            <AdminInstallationsModule />
          )}

          {/* TAB 10: CUSTOMER SOLAR QUOTATIONS & LIVE ALERTS */}
          {activeTab === 'quotations' && effectiveIsAdmin && (
            <AdminQuotationsModule
              quotations={quotationDownloads}
              onRefresh={loadQuotes}
              onShowToast={showToast}
              initialSelectedQuoteKey={initialQuoteKey}
              onClearInitialQuoteKey={() => setInitialQuoteKey(null)}
            />
          )}

          {/* TAB: MY SOLAR ADS & PLATFORM EQUIPMENT */}
          {activeTab === 'my-ads' && (() => {
            const currentScope = (effectiveIsAdmin && adsScope === 'all') ? 'all' : 'my';
            const baseList =
              currentScope === 'all'
                ? listingsList.filter((ad) => !isListingSoftDeleted(ad) || myAdsFilter === 'deleted')
                : myAdsFilter === 'deleted'
                  ? myDeletedAds
                  : myAds;
            
            const filteredAds = baseList.filter((ad) => {
              if (myAdsFilter === 'deleted') {
                return isListingSoftDeleted(ad);
              }
              if (isListingSoftDeleted(ad)) return false;
              if (myAdsFilter === 'active') {
                if (!isListingActiveForCount(ad)) return false;
              } else if (myAdsFilter === 'inactive') {
                if (!(ad.is_ad_disabled || ad.status === 'disabled' || ad.status === 'inactive')) return false;
              } else if (myAdsFilter === 'sold') {
                if (!ad.is_sold && ad.status !== 'sold') return false;
              } else if (myAdsFilter === 'pending') {
                if (ad.status !== 'pending') return false;
              } else if (myAdsFilter === 'featured') {
                if (!ad.is_featured && !ad.featured) return false;
              } else if (myAdsFilter === 'hot_sell') {
                if (!ad.is_hot_sell) return false;
              } else if (myAdsFilter === 'disabled') {
                if (!(ad.is_ad_disabled || ad.status === 'disabled' || ad.status === 'inactive')) return false;
              }

              if (adsSearchQuery && adsSearchQuery.trim()) {
                const q = adsSearchQuery.toLowerCase().trim();
                const titleMatch = (ad.title || '').toLowerCase().includes(q);
                const brandMatch = (ad.brand || '').toLowerCase().includes(q);
                const cityMatch = (ad.city || '').toLowerCase().includes(q);
                const sellerNameMatch = (ad.seller_name || '').toLowerCase().includes(q);
                const sellerPhoneMatch = (ad.seller_phone || ad.phone || '').includes(q);
                return titleMatch || brandMatch || cityMatch || sellerNameMatch || sellerPhoneMatch;
              }
              return true;
            });

            const liveScope =
              currentScope === 'all'
                ? listingsList.filter((a) => !isListingSoftDeleted(a))
                : myAds;
            const deletedInScope =
              currentScope === 'all'
                ? listingsList.filter((a) => isListingSoftDeleted(a)).length
                : myDeletedAds.length;
            const totalInScope = liveScope.length;
            const activeInScope = liveScope.filter(isListingActiveForCount).length;
            const soldInScope = liveScope.filter((a) => a.is_sold || a.status === 'sold').length;
            const pendingInScope = liveScope.filter((a) => a.status === 'pending').length;
            const featuredInScope = liveScope.filter((a) => a.is_featured || a.featured).length;
            const disabledInScope = liveScope.filter((a) => a.is_ad_disabled || a.status === 'disabled' || a.status === 'inactive').length;

            return (
              <div className="space-y-6">
                {/* Header & Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                      <Package className="h-6 w-6 text-amber-500" />
                      {effectiveIsAdmin && currentScope === 'all'
                        ? 'All Platform Solar Ads'
                        : 'My Solar Ads'}
                    </h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {effectiveIsAdmin && currentScope === 'all'
                        ? `Super Admin Control: Managing ${activePlatformAdsCount} active solar equipment ads across Pakistan live in Supabase.`
                        : `Manage your personal equipment listings, mark items as sold, or post new solar hardware.`}
                    </p>
                  </div>
                  {onPostAd && (
                    <button
                      type="button"
                      onClick={onPostAd}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all cursor-pointer"
                    >
                      <PlusCircle className="h-4 w-4" />
                      <span>Post New Solar Ad</span>
                    </button>
                  )}
                </div>

                {/* Scope Switcher for Super Admin / Admin */}
                {effectiveIsAdmin && (
                  <div className="flex flex-wrap items-center gap-2 p-1.5 bg-gray-100 dark:bg-gray-800/80 rounded-2xl w-fit">
                    <button
                      type="button"
                      onClick={() => setAdsScope('all')}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                        adsScope === 'all'
                          ? 'bg-amber-500 text-white shadow-xs'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>All Platform Ads</span>
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-600 text-white font-mono">
                        {activePlatformAdsCount}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdsScope('my')}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                        adsScope === 'my'
                          ? 'bg-amber-500 text-white shadow-xs'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>My Personal Ads</span>
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-600 text-white font-mono">
                        {activeMyAdsCount}
                      </span>
                    </button>
                  </div>
                )}

                {/* Search & Filter Toolbar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
                  {/* Search Bar */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={adsSearchQuery}
                      onChange={(e) => setAdsSearchQuery(e.target.value)}
                      placeholder={
                        effectiveIsAdmin && currentScope === 'all'
                          ? 'Search by title, brand, city, seller name or phone...'
                          : 'Search your ads...'
                      }
                      className="w-full pl-10 pr-8 py-2 rounded-xl text-xs bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    {adsSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setAdsSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    <button
                      type="button"
                      onClick={() => setMyAdsFilter('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                        myAdsFilter === 'all'
                          ? 'bg-amber-500 text-white shadow-xs'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      All ({totalInScope})
                    </button>
                    <button
                      type="button"
                      onClick={() => setMyAdsFilter('active')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                        myAdsFilter === 'active'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      Active ({activeInScope})
                    </button>
                    <button
                      type="button"
                      onClick={() => setMyAdsFilter('inactive')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                        myAdsFilter === 'inactive'
                          ? 'bg-orange-600 text-white shadow-xs'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      In-Active ({disabledInScope})
                    </button>
                    <button
                      type="button"
                      onClick={() => setMyAdsFilter('sold')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                        myAdsFilter === 'sold'
                          ? 'bg-gray-700 text-white shadow-xs'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      Sold ({soldInScope})
                    </button>
                    {pendingInScope > 0 && (
                      <button
                        type="button"
                        onClick={() => setMyAdsFilter('pending')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                          myAdsFilter === 'pending'
                            ? 'bg-amber-600 text-white shadow-xs'
                            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        Pending ({pendingInScope})
                      </button>
                    )}
                    {featuredInScope > 0 && (
                      <button
                        type="button"
                        onClick={() => setMyAdsFilter('featured')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                          myAdsFilter === 'featured'
                            ? 'bg-purple-600 text-white shadow-xs'
                            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        Featured ({featuredInScope})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setMyAdsFilter('deleted')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                        myAdsFilter === 'deleted'
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      Deleted Ads ({deletedInScope})
                    </button>
                    {disabledInScope > 0 && (
                      <button
                        type="button"
                        onClick={() => setMyAdsFilter('disabled')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                          myAdsFilter === 'disabled'
                            ? 'bg-orange-600 text-white shadow-xs'
                            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        Disabled ({disabledInScope})
                      </button>
                    )}
                  </div>
                </div>

                {/* Ads Grid */}
                {filteredAds.length === 0 ? (
                  <div className="text-center py-16 px-4 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center mb-3">
                      <Package className="w-7 h-7" />
                    </div>
                    <h3 className="text-base font-black text-gray-900 dark:text-white">
                      {adsSearchQuery ? 'No Ads Match Your Search' : 'No Ads Found'}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
                      {adsSearchQuery
                        ? `No listings matched "${adsSearchQuery}". Try adjusting your search or filters.`
                        : currentScope === 'all'
                        ? 'No listings found on the platform under this filter.'
                        : "You haven't listed any solar panels, inverters, or batteries yet."}
                    </p>
                    {adsSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setAdsSearchQuery('')}
                        className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-200 cursor-pointer"
                      >
                        Clear Search Filter
                      </button>
                    )}
                    {!adsSearchQuery && onPostAd && (
                      <button
                        type="button"
                        onClick={onPostAd}
                        className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs cursor-pointer"
                      >
                        <PlusCircle className="h-4 w-4" />
                        <span>Post New Ad Now</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredAds.map((ad) => {
                      const isSold = ad.is_sold || ad.status === 'sold';
                      const isPending = ad.status === 'pending';
                      const isRejected = ad.status === 'rejected';
                      const isAdDisabled = ad.is_ad_disabled || ad.status === 'disabled';
                      const contactPhone = ad.seller_phone || ad.phone;

                      return (
                        <div
                          key={ad.id}
                          className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 flex flex-col justify-between shadow-xs hover:border-amber-400/50 transition-all"
                        >
                          <div>
                            <div className="flex items-start gap-3 mb-2.5">
                              <div className="w-16 h-16 rounded-xl bg-gray-100 dark:bg-gray-800 shrink-0 overflow-hidden flex items-center justify-center">
                                {ad.image_url ? (
                                  <img
                                    src={ad.image_url}
                                    alt={ad.title}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      e.currentTarget.onerror = null;
                                      e.currentTarget.src = getEquipmentFallbackImage(ad.category, ad.title);
                                    }}
                                  />
                                ) : (
                                  <Package className="w-6 h-6 text-gray-400" />
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1 flex-wrap">
                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                      isAdDisabled
                                        ? 'bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300'
                                        : isSold
                                        ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                                        : isPending
                                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                                        : isRejected
                                        ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                                        : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                                    }`}
                                  >
                                    {isAdDisabled ? '⏸ Disabled' : isSold ? 'Sold' : isPending ? 'Pending' : isRejected ? 'Rejected' : 'Active'}
                                  </span>
                                  {(ad.is_featured || ad.featured) && (
                                    <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                                      ⭐ Featured
                                    </span>
                                  )}
                                  {ad.is_hot_sell && (
                                    <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
                                      🔥 Hot Sell
                                    </span>
                                  )}
                                </div>
                                <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-1 line-clamp-1">
                                  {ad.title}
                                </h4>
                                <p className="text-xs font-black text-amber-600 dark:text-amber-400 mt-0.5">
                                  {formatPrice(ad.price)}
                                </p>
                              </div>
                            </div>

                            {/* Meta: City, Views, Brand */}
                            <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-800">
                              <span>
                                {ad.brand ? `${ad.brand} • ` : ''}{ad.city || 'Pakistan'}
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="w-3.5 h-3.5 text-amber-500" />
                                {getRealisticAdViews(ad).toLocaleString()} views
                              </span>
                            </div>
                            {ad.created_at && (
                              <div
                                className="mt-1 flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400"
                                title={new Date(ad.created_at).toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })}
                              >
                                <CalendarDays className="w-3.5 h-3.5 text-gray-400" />
                                Posted {formatListingDate(ad.created_at)} ({formatListingDateRelative(ad.created_at)})
                              </div>
                            )}

                            {/* Seller Contact Info Card */}
                            <div className="mt-2.5 pt-2 border-t border-gray-100 dark:border-gray-800 text-xs bg-gray-50/70 dark:bg-gray-800/40 p-2 rounded-xl">
                              <div className="flex items-center justify-between gap-1 text-[11px]">
                                <span className="font-semibold text-gray-700 dark:text-gray-300 truncate">
                                  👤 {ad.seller_name || 'Individual Seller'}
                                </span>
                                {ad.condition && (
                                  <span className="px-1.5 py-0.2 rounded text-[10px] font-semibold uppercase bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                                    {ad.condition}
                                  </span>
                                )}
                              </div>
                              {contactPhone && (
                                <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                                  <a
                                    href={`tel:${contactPhone}`}
                                    className="text-amber-600 dark:text-amber-400 font-mono font-bold flex items-center gap-1 hover:underline"
                                    title="Call Seller"
                                  >
                                    <Phone className="w-3 h-3" />
                                    <span>{contactPhone}</span>
                                  </a>
                                  <a
                                    href={`https://wa.me/92${String(contactPhone).replace(/\D/g, '').replace(/^0/, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                                  >
                                    WhatsApp ↗
                                  </a>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Action Controls */}
                          <div className="space-y-2 pt-3 mt-3 border-t border-gray-100 dark:border-gray-800">
                            {/* Primary row */}
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {/* Toggle Active / Inactive Button */}
                              <button
                                type="button"
                                onClick={() => handleToggleActiveInactive(ad.id)}
                                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                                  ad.status === 'inactive' || isSold
                                    ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                                    : 'bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                                }`}
                                title={ad.status === 'inactive' || isSold ? 'Activate this ad' : 'Pause this ad (Make Inactive)'}
                              >
                                {ad.status === 'inactive' || isSold ? '▶ Active' : '⏸ Pause'}
                              </button>

                              {/* Mark Sold Button */}
                              <button
                                type="button"
                                onClick={() => handleToggleAdDisabled(ad.id)}
                                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                                  isAdDisabled
                                    ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                                    : 'bg-orange-50 text-orange-700 hover:bg-orange-100 dark:bg-orange-950/50 dark:text-orange-300 border border-orange-200 dark:border-orange-800'
                                }`}
                                title={isAdDisabled ? 'Re-enable this ad on marketplace' : 'Pause this ad (hide from marketplace)'}
                              >
                                {isAdDisabled ? '▶ Enable Ad' : '⏸ Disable Ad'}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleToggleSold(ad.id)}
                                className={`py-1.5 px-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                  isSold
                                    ? 'bg-gray-700 text-white hover:bg-gray-800'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
                                }`}
                                title={isSold ? 'Mark Product Available' : 'Mark Product Sold'}
                              >
                                {isSold ? 'Sold' : 'Mark Sold'}
                              </button>
                            </div>

                            {/* Secondary row: Edit + View + Delete */}
                            <div className="flex items-center gap-1.5">
                              {/* Edit Ad Button */}
                              <button
                                type="button"
                                onClick={() => setEditingAd(ad)}
                                className="py-1.5 px-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                                title="Edit Ad Details, Price, and Description"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onNavigateToListing?.(ad.id)}
                                className="flex-1 p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer text-xs font-bold flex items-center justify-center gap-1.5"
                                title="View on Marketplace"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>View Ad</span>
                              </button>

                              {isListingSoftDeleted(ad) || myAdsFilter === 'deleted' ? (
                                <button
                                  type="button"
                                  onClick={() => handleRestoreMyAd(ad.id)}
                                  className="flex-1 p-1.5 rounded-lg border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors cursor-pointer text-xs font-bold flex items-center justify-center gap-1.5"
                                  title="Restore Ad to Marketplace"
                                >
                                  <RotateCcw className="w-3.5 h-3.5" />
                                  <span>Restore Ad</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => (effectiveIsAdmin ? handleDeleteListing(ad.id) : handleDeleteMyAd(ad.id))}
                                  className="flex-1 p-1.5 rounded-lg border border-rose-200 dark:border-rose-900 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer text-xs font-bold flex items-center justify-center gap-1.5"
                                  title="Move to Deleted Ads (hidden from buyers, stays in DB)"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Delete Ad</span>
                                </button>
                              )}
                            </div>

                            {/* Admin Quick Badges Row */}
                            {effectiveIsAdmin && (
                              <div className="flex items-center gap-1.5 pt-1 border-t border-gray-100 dark:border-gray-800/60">
                                <button
                                  type="button"
                                  onClick={() => handleToggleFeatured(ad.id)}
                                  className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-black transition-all flex items-center justify-center gap-1 cursor-pointer ${
                                    ad.is_featured || ad.featured
                                      ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                                      : 'bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
                                  }`}
                                  title="Toggle Featured on Marketplace"
                                >
                                  <Star className={`w-3 h-3 ${(ad.is_featured || ad.featured) ? 'fill-current' : ''}`} />
                                  <span>{(ad.is_featured || ad.featured) ? (featuredStatusText(ad) || 'Featured') : '+Feature'}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleToggleHotSell(ad.id)}
                                  className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-black transition-all flex items-center justify-center gap-1 cursor-pointer ${
                                    ad.is_hot_sell
                                      ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-700'
                                      : 'bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
                                  }`}
                                  title="Toggle Hot Sell badge"
                                >
                                  <Flame className={`w-3 h-3 ${ad.is_hot_sell ? 'fill-current' : ''}`} />
                                  <span>{ad.is_hot_sell ? 'Hot Sell' : '+Hot'}</span>
                                </button>

                                {isPending && (
                                  <button
                                    type="button"
                                    onClick={() => handleToggleApproved(ad.id, 'approved')}
                                    className="py-1 px-2 rounded-lg text-[10px] font-black bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center gap-1 cursor-pointer"
                                    title="Quick Approve Listing"
                                  >
                                    <Check className="w-3 h-3 stroke-[3]" />
                                    <span>Approve</span>
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}

          {/* TAB: MY PROFILE & SECURITY */}
          {activeTab === 'profile' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                  <User className="h-6 w-6 text-amber-500" />
                  My Profile & Security
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Manage your personal account details, dealer store information, and security credentials.
                </p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 space-y-4 shadow-xs">
                  <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                    <User className="h-4 w-4 text-amber-500" />
                    Account Information
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Full Name / Seller Name
                      </label>
                      <input
                        type="text"
                        value={profileForm.fullName}
                        onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                        className="input-field text-xs"
                        placeholder="e.g. Solar Solutions"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Registered Email
                      </label>
                      <input
                        type="email"
                        disabled
                        value={user?.email || 'mudassir2k6@gmail.com'}
                        className="input-field text-xs opacity-60 bg-gray-100 dark:bg-gray-800 cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        className="input-field text-xs"
                        placeholder="Phone / WhatsApp Number (Optional)"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                        City
                      </label>
                      <select
                        value={profileForm.city}
                        onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                        className="input-field text-xs"
                      >
                        <option value="">Select City...</option>
                        <option value="Lahore">Lahore</option>
                        <option value="Karachi">Karachi</option>
                        <option value="Islamabad">Islamabad</option>
                        <option value="Rawalpindi">Rawalpindi</option>
                        <option value="Faisalabad">Faisalabad</option>
                        <option value="Multan">Multan</option>
                        <option value="Peshawar">Peshawar</option>
                        <option value="Quetta">Quetta</option>
                        <option value="Gujranwala">Gujranwala</option>
                        <option value="Sialkot">Sialkot</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Dealer Store Details */}
                  {(isDealer || effectiveIsSuperAdmin) && (
                    <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-4">
                      <h4 className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                        <Store className="h-4 w-4" />
                        Commercial Dealer Store Info
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                            Solar Business / Shop Name
                          </label>
                          <input
                            type="text"
                            value={profileForm.businessName}
                            onChange={(e) => setProfileForm({ ...profileForm, businessName: e.target.value })}
                            className="input-field text-xs"
                            placeholder="e.g. Solar City Electronics"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                            Showroom / Warehouse Address
                          </label>
                          <input
                            type="text"
                            value={profileForm.showroomAddress}
                            onChange={(e) => setProfileForm({ ...profileForm, showroomAddress: e.target.value })}
                            className="input-field text-xs"
                            placeholder="e.g. Main Hall Road, Lahore"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs transition-colors"
                    >
                      Save Profile Changes
                    </button>
                  </div>
                </div>
              </form>

              {/* Password & Security Card */}
              <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                    <Lock className="h-4 w-4 text-amber-500" />
                    Password & Security
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Update your account login password or reset via 6-digit email OTP.
                  </p>
                </div>
                {onChangePassword && (
                  <button
                    type="button"
                    onClick={onChangePassword}
                    className="btn-secondary text-xs px-4 py-2 font-bold shrink-0"
                  >
                    Change Password
                  </button>
                )}
              </div>
            </div>
          )}
          </TabErrorBoundary>
        </main>
      </div>

      {/* Comprehensive Drill-Down Modal */}
      {drillDownModalOpen && (
        <AdminDrillDownModal
          isOpen={drillDownModalOpen}
          onClose={() => setDrillDownModalOpen(false)}
          initialMetric={drillDownMetric}
          initialFilter={drillDownFilter}
          usersList={usersList}
          listingsList={listingsList}
          dealersList={zeroDashboardMode ? usersList.filter((u) => u.role === 'dealer' || u.is_verified_dealer) : VERIFIED_DEALERS}
          myAds={myAds}
          inboxMessages={inboxMessages}
          onNavigateToListing={onNavigateToListing}
          onSelectTab={selectTab}
          onRefreshData={loadData}
          onEditListing={handleSaveEditedAd}
          onDeleteListing={effectiveIsAdmin ? handleDeleteListing : handleDeleteMyAd}
          onToggleStatus={handleToggleActiveInactive}
          backendInfo={{
            connected: isSupabaseConfigured(),
            totalUsers: usersList.length,
            totalListings: listingsList.length,
          }}
        />
      )}

      {/* Featured duration dialog (admin sets the number of days) */}
      {featureDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" onClick={() => setFeatureDialog(null)}>
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xl p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="text-sm font-black text-gray-900 dark:text-white">
                {featureDialog.isOn ? 'Change Featured duration' : 'Feature this listing'}
              </h3>
              <p className="mt-0.5 text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2">{featureDialog.title}</p>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300">
                Featured for how many days?
                <input
                  type="number"
                  min={1}
                  max={3650}
                  disabled={featureDialog.noExpiry}
                  value={featureDialog.days}
                  onChange={(e) =>
                    setFeatureDialog({ ...featureDialog, days: Math.max(1, Math.min(3650, parseInt(e.target.value, 10) || 1)) })
                  }
                  className="input-field text-sm mt-1 disabled:opacity-50"
                />
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[7, 14, 30, 60, 90].map((d) => (
                  <button
                    key={d}
                    type="button"
                    disabled={featureDialog.noExpiry}
                    onClick={() => setFeatureDialog({ ...featureDialog, days: d })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors disabled:opacity-40 ${
                      featureDialog.days === d && !featureDialog.noExpiry
                        ? 'bg-amber-500 text-white border-amber-500'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    {d}d
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-[11px] font-bold text-gray-700 dark:text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={featureDialog.noExpiry}
                  onChange={(e) => setFeatureDialog({ ...featureDialog, noExpiry: e.target.checked })}
                />
                No expiry (stay featured until I remove it)
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              {featureDialog.isOn && (
                <button
                  type="button"
                  onClick={() => {
                    const d = featureDialog;
                    setFeatureDialog(null);
                    applyFeatured({ id: d.id, enable: false });
                  }}
                  className="mr-auto px-3 py-1.5 rounded-lg text-[11px] font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                >
                  Remove featured
                </button>
              )}
              <button
                type="button"
                onClick={() => setFeatureDialog(null)}
                className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const d = featureDialog;
                  setFeatureDialog(null);
                  applyFeatured({ id: d.id, enable: true, days: d.days, noExpiry: d.noExpiry });
                }}
                className="px-3 py-1.5 rounded-lg text-[11px] font-black bg-amber-500 text-white hover:bg-amber-600"
              >
                {featureDialog.isOn ? 'Save' : 'Feature it'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Solar Ad Modal for Dashboard */}
      {editingAd && (
        <EditSolarAdModal
          isOpen={Boolean(editingAd)}
          ad={editingAd}
          onClose={() => setEditingAd(null)}
          onSave={handleSaveEditedAd}
          onDelete={effectiveIsAdmin ? handleDeleteListing : handleDeleteMyAd}
        />
      )}
    </div>
  );
}
