import React, { useState, useMemo, useEffect } from 'react';
import {
  Sun,
  Zap,
  BatteryCharging,
  Search,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  ChevronDown,
  BarChart3,
  Flame,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  Printer,
  Share2,
  Check,
  Wind,
  Tv,
  Lightbulb,
  Fan,
  Refrigerator,
  Sparkles,
  Info,
  DollarSign,
  Compass,
  Sliders,
  Receipt,
  MapPin,
  HelpCircle,
  Download,
  LocateFixed,
  X,
  ChevronUp,
  FileText,
  Eye,
  Send,
  CircleAlert
} from 'lucide-react';
import { downloadQuotationPdf } from '../lib/quotationPdf';
import { recordQuotationDownload } from '../lib/quotationTracking';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_NUMBER, normalizeWhatsAppNumber } from '../lib/whatsapp';
import { getActiveDailyRates } from '../data/todayPricesData';
import { syncDailyRatesFromSupabase } from '../lib/dailyRatesSync';
import { getPakistanDateDetails } from '../lib/dateUtils';
import { useAuth } from '../context/AuthContext';
import { recordUserActivity } from '../services/analyticsService';
import { trackEvent } from '../lib/analytics';
import {
  APPLIANCE_CATEGORIES,
  DEFAULT_APPLIANCES,
  LOAD_PRESETS,
  PAKISTAN_SOLAR_PARAMS
} from '../data/solarCalculatorData';
import { formatPrice } from '../lib/constants';

const STANDARD_PANEL_TYPES = [
  { id: 'std::550', brand: 'Tier-1 Mono PERC', model: '550W Mono PERC', displayTitle: '550W Mono PERC (Standard)', watt: 550, rate: 34.5, badge: 'Mono PERC', isLive: false },
  { id: 'std::585', brand: 'Tier-1 N-Type TOPCon', model: '585W N-Type TOPCon', displayTitle: '585W N-Type TOPCon (Tier-1)', watt: 585, rate: 37.5, badge: 'N-Type TOPCon', isLive: false },
  { id: 'std::600', brand: 'Tier-1 Bifacial', model: '600W Bifacial', displayTitle: '600W Bifacial (Dual-Glass)', watt: 600, rate: 38.5, badge: 'Bifacial', isLive: false },
  { id: 'std::700', brand: 'Commercial N-Type', model: '700W Commercial', displayTitle: '700W Commercial Bifacial', watt: 700, rate: 39.5, badge: 'Commercial', isLive: false },
];

function formatEquipmentTitle(brand, model) {
  const b = String(brand || '').trim();
  const m = String(model || '').trim();
  if (!b) return m;
  if (!m) return b;
  const bLower = b.toLowerCase();
  const mLower = m.toLowerCase();
  if (mLower.startsWith(bLower)) return m;
  const firstWord = bLower.split(/\s+/)[0];
  if (firstWord && mLower.startsWith(firstWord + ' ')) return `${b} ${m.slice(firstWord.length).trim()}`;
  return `${b} ${m}`;
}

function buildPanelDescription(watt, title) {
  const cleanTitle = String(title || '').trim();
  const wattToken = `${watt}W`;
  if (!cleanTitle) return `High efficiency ${wattToken} Tier-1 Grade-A Solar Panel`;
  if (cleanTitle.toLowerCase().includes(wattToken.toLowerCase())) {
    return `High efficiency ${cleanTitle} Grade-A`;
  }
  return `High efficiency ${wattToken} ${cleanTitle} Grade-A`;
}

// WhatsApp Brand SVG Icon
function WhatsAppIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24h.01zm4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.59.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z" />
    </svg>
  );
}

// Helper icon component
function CategoryIcon({ name, className = "h-5 w-5" }) {
  switch (name) {
    case 'Fan':
      return <Fan className={className} />;
    case 'Lightbulb':
      return <Lightbulb className={className} />;
    case 'Wind':
      return <Wind className={className} />;
    case 'Refrigerator':
      return <Refrigerator className={className} />;
    case 'Tv':
      return <Tv className={className} />;
    case 'Zap':
    default:
      return <Zap className={className} />;
  }
}

// Major Cities in Pakistan with Irradiance data
const PAKISTAN_CITIES = [
  { id: 'lahore', name: 'Lahore & Central Punjab', sunHours: 4.8, disco: 'LESCO' },
  { id: 'karachi', name: 'Karachi & Coastal Sindh', sunHours: 5.4, disco: 'K-Electric' },
  { id: 'islamabad', name: 'Islamabad / Rawalpindi', sunHours: 5.0, disco: 'IESCO' },
  { id: 'multan', name: 'Multan & South Punjab', sunHours: 5.3, disco: 'MEPCO' },
  { id: 'faisalabad', name: 'Faisalabad & Gujranwala', sunHours: 4.9, disco: 'FESCO/GEPCO' },
  { id: 'quetta', name: 'Quetta & Balochistan', sunHours: 5.8, disco: 'QESCO' },
  { id: 'peshawar', name: 'Peshawar & KPK', sunHours: 5.0, disco: 'PESCO' },
];

// Approximate city-centre coordinates, used only to pick the nearest region from the browser location.
const REGION_COORDS = {
  lahore: [31.5204, 74.3587],
  karachi: [24.8607, 67.0011],
  islamabad: [33.6844, 73.0479],
  multan: [30.1575, 71.5249],
  faisalabad: [31.4504, 73.135],
  quetta: [30.1798, 66.975],
  peshawar: [34.0151, 71.5249],
};

function nearestRegionId(lat, lon) {
  let best = 'lahore';
  let bestD = Infinity;
  Object.entries(REGION_COORDS).forEach(([id, [la, lo]]) => {
    const d = (lat - la) ** 2 + ((lon - lo) * Math.cos((lat * Math.PI) / 180)) ** 2;
    if (d < bestD) {
      bestD = d;
      best = id;
    }
  });
  return best;
}

export default function LoadCalculatorPage({ onNavigate, onSelectCategory }) {
  // Sizing Mode: 'bill' (Fast 10-Second Calculation) vs 'appliances' (Detailed load audit)
  const [calculationMode, setCalculationMode] = useState('bill');

  // ================= BILL SIZING MODE STATE =================
  const [billInputType, setBillInputType] = useState('amount'); // 'amount' (PKR) | 'units' (kWh)
  const [monthlyBillPkr, setMonthlyBillPkr] = useState(65000);
  const [monthlyUnitsPkr, setMonthlyUnitsPkr] = useState(1050);
  const [solarCoverage, setSolarCoverage] = useState(100); // 100% Net Zero, 75%, 50%, 120%
  const [dayNightSplit, setDayNightSplit] = useState(55); // 55% daytime, 45% nighttime
  const [selectedCity, setSelectedCity] = useState('lahore');

  // ================= APPLIANCES MODE STATE =================
  const [applianceState, setApplianceState] = useState(() => {
    const initialPreset = LOAD_PRESETS.find((p) => p.id === 'medium_home');
    const initial = {};
    DEFAULT_APPLIANCES.forEach((app) => {
      const presetVal = initialPreset?.appliances?.[app.id];
      initial[app.id] = {
        id: app.id,
        name: app.name,
        category: app.category,
        quantity: presetVal ? presetVal.quantity : 0,
        watts: presetVal ? (presetVal.watts ?? app.defaultWatts) : app.defaultWatts,
        dayHours: presetVal ? (presetVal.dayHours ?? app.dayHours) : app.dayHours,
        nightHours: presetVal ? (presetVal.nightHours ?? app.nightHours) : app.nightHours,
        surgeMultiplier: app.surgeMultiplier,
        icon: app.icon,
        hint: app.hint,
      };
    });
    return initial;
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [applianceSearchQuery, setApplianceSearchQuery] = useState('');
  const [activePreset, setActivePreset] = useState('medium_home');
  const [customAppliances, setCustomAppliances] = useState([]);
  const [showAddCustom, setShowAddCustom] = useState(false);
  const [openCategories, setOpenCategories] = useState(() => new Set(['fans', 'lights', 'cooling']));

  // Custom appliance form
  const [newCustomName, setNewCustomName] = useState('');
  const [newCustomWatts, setNewCustomWatts] = useState(500);
  const [newCustomQty, setNewCustomQty] = useState(1);
  const [newCustomDayHours, setNewCustomDayHours] = useState(2);
  const [newCustomNightHours, setNewCustomNightHours] = useState(1);
  const [newCustomCategory, setNewCustomCategory] = useState('motors');

  const { profile, user } = useAuth();
  const isSignedIn = Boolean(user);

  const readSavedAccountPhone = () => {
    try {
      const rawMap = JSON.parse(localStorage.getItem('sellsolar_user_phones') || '{}');
      const email = String(user?.email || profile?.email || '').toLowerCase().trim();
      return (
        profile?.phone ||
        user?.phone ||
        user?.user_metadata?.phone ||
        (user?.id && rawMap[user.id]) ||
        (email && rawMap[email]) ||
        ''
      );
    } catch {
      return profile?.phone || user?.phone || user?.user_metadata?.phone || '';
    }
  };

  const readSessionQuoteContact = () => {
    try {
      const raw = typeof window !== 'undefined' ? sessionStorage.getItem('sellsolar_quote_contact_v1') : '';
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  };

  const resolvedAccountName = String(
    profile?.full_name || user?.user_metadata?.full_name || user?.user_metadata?.name || ''
  ).trim();
  const resolvedAccountPhone = String(readSavedAccountPhone() || '').trim();
  const resolvedAccountAddress = String(
    profile?.business_address || profile?.address || (isSignedIn ? profile?.city || '' : '') || ''
  ).trim();

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteModalStep, setQuoteModalStep] = useState('options'); // 'options' | 'pdf_form' | 'pdf_view'
  const [pendingQuoteAction, setPendingQuoteAction] = useState('pdf'); // 'pdf' | 'copy_summary' | 'print' | 'whatsapp_share' | 'whatsapp_custom' | 'whatsapp_desk' | 'install_team' | 'options'
  const [readyQuoteMeta, setReadyQuoteMeta] = useState({
    ref: '',
    channel: 'PDF Download',
    action: 'pdf',
    waHref: '',
    waLabel: 'Open WhatsApp & Send Quotation',
    copiedNow: false,
    pdfDownloaded: false,
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    createdAt: '',
  });
  const [targetWhatsAppPhone, setTargetWhatsAppPhone] = useState('');
  const [quoteName, setQuoteName] = useState(() => resolvedAccountName || String(readSessionQuoteContact().name || '').trim());
  const [quotePhone, setQuotePhone] = useState(() => resolvedAccountPhone || String(readSessionQuoteContact().phone || '').trim());
  const [quoteAddress, setQuoteAddress] = useState(() => resolvedAccountAddress || String(readSessionQuoteContact().address || '').trim());
  const [quoteError, setQuoteError] = useState('');
  const [quoteHighlight, setQuoteHighlight] = useState(false);

  useEffect(() => {
    if (resolvedAccountName && !quoteName) setQuoteName(resolvedAccountName);
    if (resolvedAccountPhone && !quotePhone) setQuotePhone(resolvedAccountPhone);
    if (resolvedAccountAddress && !quoteAddress) setQuoteAddress(resolvedAccountAddress);
  }, [resolvedAccountName, resolvedAccountPhone, resolvedAccountAddress]);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && sessionStorage.getItem('sellsolar_quote_focus') === 'pdf') {
        sessionStorage.removeItem('sellsolar_quote_focus');
        setQuoteHighlight(true);
        const scrollTimer = setTimeout(() => {
          const btnEl = document.getElementById('download-quotation-pdf-btn') || document.getElementById('sizing-result-card');
          if (btnEl) btnEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 180);
        const clearTimer = setTimeout(() => setQuoteHighlight(false), 4500);
        return () => {
          clearTimeout(scrollTimer);
          clearTimeout(clearTimer);
        };
      }
    } catch {
      /* ignore sessionStorage errors */
    }
  }, []);

  // ================= LIVE RATES & PANEL CATALOG =================
  const [ratesRevision, setRatesRevision] = useState(0);
  useEffect(() => {
    syncDailyRatesFromSupabase().catch(() => {});
    const handleRatesUpdate = () => setRatesRevision((r) => r + 1);
    if (typeof window !== 'undefined') {
      window.addEventListener('sellsolar_daily_rates_updated', handleRatesUpdate);
      window.addEventListener('storage', handleRatesUpdate);
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('sellsolar_daily_rates_updated', handleRatesUpdate);
        window.removeEventListener('storage', handleRatesUpdate);
      }
    };
  }, []);

  const activeLiveSheet = useMemo(() => {
    try {
      const { shortDate } = getPakistanDateDetails();
      return getActiveDailyRates(shortDate) || getActiveDailyRates('today') || {};
    } catch {
      return getActiveDailyRates('today') || {};
    }
  }, [ratesRevision]);

  const panelCatalog = useMemo(() => {
    const rawRates = Array.isArray(activeLiveSheet?.rates) ? activeLiveSheet.rates : [];
    const seen = new Set();
    const liveOptions = [];

    rawRates.forEach((item) => {
      const brand = String(item?.brand || '').trim();
      const model = String(item?.model || '').trim();
      const wattMatch = `${model} ${item?.capacity || ''}`.match(/(\d{3,4})\s*w/i);
      const watt = wattMatch ? Number(wattMatch[1]) : 0;
      const rate = Number(item?.rate);
      if (!brand || !watt || watt < 100 || !Number.isFinite(rate) || rate <= 0) return;

      const id = `live::${brand.toLowerCase()}|${model.toLowerCase()}`;
      if (seen.has(id)) return;
      seen.add(id);

      const brandFirst = brand.split(/\s+/)[0].toLowerCase();
      const cleanModel = model.toLowerCase().startsWith(brandFirst)
        ? model.slice(brandFirst.length).trim()
        : model;
      const displayTitle = cleanModel ? `${brand} ${cleanModel}` : `${brand} ${watt}W`;

      liveOptions.push({
        id,
        brand,
        model: model || `${watt}W`,
        displayTitle,
        watt,
        rate,
        badge: item?.badge || 'Ready Stock',
        isLive: true,
      });
    });

    const pickLiveBucketRate = (minW, maxW, fallbackRate) => {
      const bucket = liveOptions.filter((p) => p.watt >= minW && p.watt <= maxW);
      if (bucket.length === 0) return fallbackRate;
      const sum = bucket.reduce((acc, item) => acc + item.rate, 0);
      return Number((sum / bucket.length).toFixed(2));
    };

    const dynamicStandardOptions = STANDARD_PANEL_TYPES.map((std) => {
      if (std.watt === 550) return { ...std, rate: pickLiveBucketRate(540, 590, 34.5) };
      if (std.watt === 585) return { ...std, rate: pickLiveBucketRate(585, 625, 37.25) };
      if (std.watt === 600) return { ...std, rate: pickLiveBucketRate(600, 650, 39.9) };
      if (std.watt === 700) return { ...std, rate: pickLiveBucketRate(690, 770, 38.5) };
      return std;
    });

    return {
      liveOptions,
      standardOptions: dynamicStandardOptions,
      allOptions: [...liveOptions, ...dynamicStandardOptions],
    };
  }, [activeLiveSheet]);

  // ================= SYSTEM CONFIGURATION OPTIONS =================
  const [systemType, setSystemType] = useState('hybrid'); // 'hybrid', 'ongrid', 'offgrid'
  const [batteryType, setBatteryType] = useState('lithium'); // 'lithium', 'tubular'
  const [batteryBackupFactor, setBatteryBackupFactor] = useState(1.15); // 1.15x = 1 night + 15% reserve, 1.5x, 2.0x
  const [selectedPanelId, setSelectedPanelId] = useState('live::jinko solar|jinko x-20 645w bf');
  const [selectedInverterId, setSelectedInverterId] = useState('auto');
  const [structureMountStyle, setStructureMountStyle] = useState('standard_frame'); // 'standard_frame' | 'elevated_girder'
  const [showBomBreakdown, setShowBomBreakdown] = useState(false);
  const [electricityTariff, setElectricityTariff] = useState(62); // Average PKR / kWh in Pakistan with taxes

  const selectedPanelOption = useMemo(() => {
    return (
      panelCatalog.allOptions.find((p) => p.id === selectedPanelId) ||
      panelCatalog.liveOptions.find((p) => /jinko x-20 645/i.test(p.model)) ||
      panelCatalog.liveOptions[0] ||
      panelCatalog.standardOptions.find((p) => p.id === 'std::585') ||
      panelCatalog.allOptions[0]
    );
  }, [panelCatalog, selectedPanelId]);

  const panelWattage = selectedPanelOption?.watt || 645;
  const activePanelRatePerWatt = selectedPanelOption?.rate || 39.9;
  const safeTariff = Math.max(1, Number(electricityTariff) || 62);

  const [copied, setCopied] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationNote, setLocationNote] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);

  useEffect(() => {
    if (!quoteModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !pdfBusy) setQuoteModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quoteModalOpen, pdfBusy]);

  // Pick the nearest supported region from the browser's location (asks the user for permission).
  const handleUseMyLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationNote('Location is not supported on this device. Please choose your region.');
      return;
    }
    setLocating(true);
    setLocationNote('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const id = nearestRegionId(pos.coords.latitude, pos.coords.longitude);
        setSelectedCity(id);
        const c = PAKISTAN_CITIES.find((x) => x.id === id);
        setLocationNote(`Location detected: ${c ? c.name : id}`);
        setLocating(false);
      },
      (err) => {
        if (err?.code === 1) {
          setLocationNote('Location permission was denied in your browser. Please allow access or select your city manually.');
        } else if (err?.code === 3) {
          setLocationNote('Location request timed out. Please try again or pick your city below.');
        } else {
          setLocationNote('Could not detect GPS location on this network. Please select your region below.');
        }
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
    );
  };

  // Apply Preset (Appliances Mode)
  const handleApplyPreset = (presetId) => {
    setActivePreset(presetId);
    setCustomAppliances([]);
    setActiveCategory('all');
    setApplianceSearchQuery('');
    const preset = LOAD_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;

    const activeCats = new Set(['fans', 'lights', 'cooling']);
    setApplianceState((prev) => {
      const next = {};
      DEFAULT_APPLIANCES.forEach((app) => {
        const presetVal = preset.appliances[app.id];
        if (presetVal) {
          if (presetVal.quantity > 0) activeCats.add(app.category);
          next[app.id] = {
            ...prev[app.id],
            quantity: presetVal.quantity,
            watts: presetVal.watts,
            dayHours: presetVal.dayHours,
            nightHours: presetVal.nightHours,
          };
        } else {
          next[app.id] = {
            ...prev[app.id],
            quantity: 0,
          };
        }
      });
      return next;
    });
    setOpenCategories(activeCats);
  };

  // Update a single standard appliance field
  const handleUpdateAppliance = (id, field, value) => {
    setActivePreset('');
    if (value === '' && (field === 'quantity' || field === 'watts')) {
      setApplianceState((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          [field]: '',
        },
      }));
      return;
    }
    const parsed = Number(value);
    const safeVal = Number.isFinite(parsed) ? parsed : 0;
    const clamped =
      field === 'quantity'
        ? Math.min(99, Math.max(0, Math.round(safeVal)))
        : field === 'watts'
        ? Math.min(25000, Math.max(0, Math.round(safeVal)))
        : Math.min(12, Math.max(0, safeVal));

    setApplianceState((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: clamped,
      },
    }));
  };

  const handleApplianceFieldBlur = (id, field) => {
    setApplianceState((prev) => {
      const cur = prev[id];
      if (!cur) return prev;
      const raw = Number(cur[field]);
      const fixed =
        field === 'watts'
          ? Math.min(25000, Math.max(1, Number.isFinite(raw) && raw > 0 ? Math.round(raw) : 50))
          : Math.min(99, Math.max(0, Number.isFinite(raw) ? Math.round(raw) : 0));
      return {
        ...prev,
        [id]: {
          ...cur,
          [field]: fixed,
        },
      };
    });
  };

  // Update custom appliance
  const handleUpdateCustomAppliance = (index, field, value) => {
    setActivePreset('');
    setCustomAppliances((prev) => {
      const next = [...prev];
      const parsed = Number(value);
      const safeNum = Number.isFinite(parsed) ? parsed : 0;
      next[index] = {
        ...next[index],
        [field]:
          field === 'name'
            ? value
            : field === 'quantity'
            ? Math.min(99, Math.max(0, Math.round(safeNum)))
            : field === 'watts'
            ? Math.min(25000, Math.max(1, Math.round(safeNum)))
            : Math.min(12, Math.max(0, safeNum)),
      };
      return next;
    });
  };

  // Add custom appliance
  const handleAddCustomAppliance = (e) => {
    e.preventDefault();
    if (!newCustomName.trim()) return;
    const customId = `custom_${Date.now()}`;
    const newApp = {
      id: customId,
      name: newCustomName.trim(),
      category: newCustomCategory,
      quantity: Math.min(50, Math.max(1, Math.round(Number(newCustomQty) || 1))),
      watts: Math.min(25000, Math.max(1, Math.round(Number(newCustomWatts) || 100))),
      dayHours: Math.min(12, Math.max(0, Number(newCustomDayHours) || 0)),
      nightHours: Math.min(12, Math.max(0, Number(newCustomNightHours) || 0)),
      surgeMultiplier: 1.5,
      icon: 'Zap',
      hint: 'User added custom equipment',
    };
    setCustomAppliances((prev) => [...prev, newApp]);
    setNewCustomName('');
    setNewCustomWatts(500);
    setNewCustomQty(1);
    setShowAddCustom(false);
    setActivePreset('');
  };

  // Remove custom appliance
  const handleRemoveCustom = (index) => {
    setCustomAppliances((prev) => prev.filter((_, i) => i !== index));
    setActivePreset('');
  };

  // Reset all appliances to zero
  const handleResetAll = () => {
    setActivePreset('');
    setCustomAppliances([]);
    setApplianceState((prev) => {
      const next = {};
      Object.keys(prev).forEach((k) => {
        next[k] = { ...prev[k], quantity: 0 };
      });
      return next;
    });
  };

  // Combined active appliances list
  const allActiveItems = useMemo(() => {
    const list = [];
    Object.values(applianceState).forEach((item) => {
      if (Number(item.quantity) > 0) {
        list.push({
          ...item,
          quantity: Number(item.quantity) || 0,
          watts: Math.max(1, Number(item.watts) || 1),
        });
      }
    });
    customAppliances.forEach((item) => {
      if (Number(item.quantity) > 0) {
        list.push({
          ...item,
          quantity: Number(item.quantity) || 0,
          watts: Math.max(1, Number(item.watts) || 1),
        });
      }
    });
    return list;
  }, [applianceState, customAppliances]);

  // City sun hours
  const activeCityObj = useMemo(() => {
    return PAKISTAN_CITIES.find(c => c.id === selectedCity) || PAKISTAN_CITIES[0];
  }, [selectedCity]);

  // UNIFIED SIZING CALCULATIONS ENGINE (Handles both 'bill' and 'appliances' mode)
  const sizingMetrics = useMemo(() => {
    const citySunHours = activeCityObj.sunHours;
    const derate = PAKISTAN_SOLAR_PARAMS.systemDerateFactor || 0.78;
    const effectiveSunHours = citySunHours * derate;

    let totalConnectedWatts = 0;
    let totalRunningWatts = 0;
    let totalSurgeWatts = 0;
    let totalDailyKwh = 0;
    let dayKwh = 0;
    let nightKwh = 0;
    let monthlyUnits = 0;
    let estimatedMonthlyBillPk = 0;
    let monthlyBillSavedPk = 0;
    let rawTargetKw = 0;

    const categoryBreakdown = {
      cooling: 0,
      fans: 0,
      motors: 0,
      kitchen: 0,
      lights: 0,
      electronics: 0,
    };

    if (calculationMode === 'bill') {
      // BILL MODE SIZING
      if (billInputType === 'amount') {
        estimatedMonthlyBillPk = Math.max(0, Number(monthlyBillPkr) || 0);
        monthlyUnits = Math.round(estimatedMonthlyBillPk / safeTariff);
      } else {
        monthlyUnits = Math.max(0, Number(monthlyUnitsPkr) || 0);
        estimatedMonthlyBillPk = Math.round(monthlyUnits * safeTariff);
      }

      // Coverage adjustment (Off-grid caps strictly at 100% because surplus cannot export to grid)
      const effectiveOffsetPct = systemType === 'offgrid' ? Math.min(100, solarCoverage) : solarCoverage;
      const targetMonthlyUnits = monthlyUnits * (effectiveOffsetPct / 100);
      totalDailyKwh = targetMonthlyUnits > 0 ? targetMonthlyUnits / 30 : 0;
      dayKwh = totalDailyKwh * (dayNightSplit / 100);
      nightKwh = totalDailyKwh * (1 - dayNightSplit / 100);

      rawTargetKw = totalDailyKwh > 0 ? totalDailyKwh / effectiveSunHours : 0;

      // Indicative average load only (Bill Mode cannot see simultaneous heavy ACs / water motors)
      totalRunningWatts = Math.round(rawTargetKw * 650);
      totalConnectedWatts = totalRunningWatts;
      totalSurgeWatts = Math.round(totalRunningWatts * 1.65);
    } else {
      // APPLIANCES MODE SIZING
      let continuousWatts = 0;
      let intermittentWatts = 0;
      let maxIntermittentWatts = 0;
      let totalDayEnergyWh = 0;
      let totalNightEnergyWh = 0;

      allActiveItems.forEach((item) => {
        const itemRunningWatts = item.quantity * item.watts;
        const itemSurgeWatts = item.quantity * item.watts * (item.surgeMultiplier || 1.2);
        const itemTotalHours = (Number(item.dayHours) || 0) + (Number(item.nightHours) || 0);
        const itemDayWh = item.quantity * item.watts * (item.dayHours || 0);
        const itemNightWh = item.quantity * item.watts * (item.nightHours || 0);

        totalConnectedWatts += itemRunningWatts;
        if (itemTotalHours <= 2.5 && itemRunningWatts >= 300) {
          intermittentWatts += itemRunningWatts;
          if (itemRunningWatts > maxIntermittentWatts) maxIntermittentWatts = itemRunningWatts;
        } else {
          continuousWatts += itemRunningWatts;
        }
        totalSurgeWatts += itemSurgeWatts;
        totalDayEnergyWh += itemDayWh;
        totalNightEnergyWh += itemNightWh;

        const cat = item.category || 'motors';
        if (categoryBreakdown[cat] !== undefined) {
          categoryBreakdown[cat] += itemRunningWatts;
        } else {
          categoryBreakdown.motors += itemRunningWatts;
        }
      });

      // Concurrent demand: 100% of continuous appliances + 55% concurrency for short-burst appliances
      totalRunningWatts = Math.round(
        continuousWatts + Math.max(maxIntermittentWatts, intermittentWatts * 0.55)
      );

      totalDailyKwh = (totalDayEnergyWh + totalNightEnergyWh) / 1000;
      dayKwh = totalDayEnergyWh / 1000;
      nightKwh = totalNightEnergyWh / 1000;
      monthlyUnits = Math.round(totalDailyKwh * 30);
      estimatedMonthlyBillPk = Math.round(monthlyUnits * safeTariff);

      const calculatedSystemKw = totalDailyKwh > 0 ? totalDailyKwh / effectiveSunHours : 0;
      const inverterSafetyFactor = 1.25;
      const loadBasedInverterKw = Math.max(
        (totalRunningWatts * inverterSafetyFactor) / 1000,
        totalSurgeWatts / 1900 // Standard inverters handle ~1.9x brief startup surge
      );
      rawTargetKw = Math.max(calculatedSystemKw, loadBasedInverterKw);
    }

    // Standardize to realistic Pakistan Solar Inverter / System Tiers (including 1.6 & 2.2 kW small tiers)
    let recommendedKw = 0;
    if (rawTargetKw === 0) {
      recommendedKw = 0;
    } else if (rawTargetKw <= 1.6) {
      recommendedKw = 1.6;
    } else if (rawTargetKw <= 2.4) {
      recommendedKw = 2.2;
    } else if (rawTargetKw <= 3.2) {
      recommendedKw = 3.2;
    } else if (rawTargetKw <= 4.2) {
      recommendedKw = 4.2;
    } else if (rawTargetKw <= 5.0) {
      recommendedKw = 5.0;
    } else if (rawTargetKw <= 6.0) {
      recommendedKw = 6.0;
    } else if (rawTargetKw <= 8.0) {
      recommendedKw = 8.0;
    } else if (rawTargetKw <= 10.0) {
      recommendedKw = 10.0;
    } else if (rawTargetKw <= 12.0) {
      recommendedKw = 12.0;
    } else if (rawTargetKw <= 15.0) {
      recommendedKw = 15.0;
    } else if (rawTargetKw <= 20.0) {
      recommendedKw = 20.0;
    } else if (rawTargetKw <= 25.0) {
      recommendedKw = 25.0;
    } else if (rawTargetKw <= 30.0) {
      recommendedKw = 30.0;
    } else {
      recommendedKw = Math.ceil(rawTargetKw);
    }

    // Number of solar panels (using user-selected plate wattage)
    const totalSolarCapacityWatts = recommendedKw * 1000;
    const numberOfPanels = recommendedKw > 0 ? Math.ceil(totalSolarCapacityWatts / panelWattage) : 0;
    const totalPanelCapacityActualKw = ((numberOfPanels * panelWattage) / 1000).toFixed(2);
    const rooftopAreaSqFt = numberOfPanels * (PAKISTAN_SOLAR_PARAMS.panelDimensionsSqFt || 28);

    // Unified Solar Generation Output & Value (Units × Tariff ALWAYS matches displayed savings)
    const systemDailyGenKwh = recommendedKw > 0 ? +(recommendedKw * effectiveSunHours).toFixed(1) : 0;
    const systemMonthlyGenUnits = recommendedKw > 0 ? Math.round(recommendedKw * effectiveSunHours * 30) : 0;
    const monthlyGenerationValuePk = Math.round(systemMonthlyGenUnits * safeTariff);
    // Off-Grid cannot export surplus to WAPDA, so actual savings are capped at monthly bill demand
    monthlyBillSavedPk =
      systemType === 'offgrid' && estimatedMonthlyBillPk > 0
        ? Math.min(estimatedMonthlyBillPk, monthlyGenerationValuePk)
        : monthlyGenerationValuePk;
    const billCoveragePct =
      estimatedMonthlyBillPk > 0 ? Math.round((monthlyGenerationValuePk / estimatedMonthlyBillPk) * 100) : 0;

    // Realistic Battery Bank Requirement (factors DoD, 92% inverter DC->AC efficiency, and reserve/cloudy buffer)
    const dodLithium = 0.85; // 85% DoD LiFePO4
    const dodTubular = 0.50; // 50% DoD Tubular Lead-Acid
    const inverterEff = 0.92;
    const safeBuffer = Math.max(1.0, Number(batteryBackupFactor) || 1.15);
    const lithiumKwhRequired =
      nightKwh > 0 ? ((nightKwh / (dodLithium * inverterEff)) * safeBuffer).toFixed(1) : '0';
    const tubularKwhRequired =
      nightKwh > 0 ? ((nightKwh / (dodTubular * inverterEff)) * safeBuffer).toFixed(1) : '0';

    return {
      totalRunningWatts,
      totalConnectedWatts,
      totalRunningKw: (totalRunningWatts / 1000).toFixed(2),
      totalSurgeKva: (totalSurgeWatts / 1000).toFixed(2),
      totalDailyKwh: totalDailyKwh.toFixed(1),
      dayKwh: dayKwh.toFixed(1),
      nightKwh: nightKwh.toFixed(1),
      systemDailyGenKwh,
      systemMonthlyGenUnits,
      monthlyGenerationValuePk,
      monthlyUnits,
      estimatedMonthlyBillPk,
      monthlyBillSavedPk,
      billCoveragePct,
      yearlySavings: monthlyBillSavedPk * 12,
      recommendedKw,
      numberOfPanels,
      totalPanelCapacityActualKw,
      rooftopAreaSqFt,
      lithiumKwhRequired,
      tubularKwhRequired,
      categoryBreakdown,
    };
  }, [
    calculationMode,
    billInputType,
    monthlyBillPkr,
    monthlyUnitsPkr,
    solarCoverage,
    dayNightSplit,
    batteryBackupFactor,
    activeCityObj,
    safeTariff,
    allActiveItems,
    panelWattage,
    systemType,
  ]);

  // Compatible live inverters from daily sheet for selected systemSize & type (prefers 3-Phase above 5kW for Net Metering)
  const compatibleInverters = useMemo(() => {
    const invertersList = Array.isArray(activeLiveSheet?.inverterRates) ? activeLiveSheet.inverterRates : [];
    const targetKw = Math.max(1, Number(sizingMetrics.recommendedKw) || 6);
    const prefersThreePhase = targetKw > 5 && systemType !== 'offgrid';

    const parsed = invertersList
      .map((inv, idx) => {
        const capMatch = String(inv?.capacity || inv?.model || '').match(/(\d+(?:\.\d+)?)\s*k\s*w/i);
        const invKw = capMatch ? parseFloat(capMatch[1]) : NaN;
        const rate = Number(inv?.rate);
        const typeText = `${inv?.type || ''} ${inv?.model || ''}`.toLowerCase();
        const isThreePhase = /3-?phase|three-?phase|\b3p\b/i.test(`${inv?.type || ''} ${inv?.model || ''} ${inv?.capacity || ''}`);
        const title = formatEquipmentTitle(inv?.brand, inv?.model);
        const id = `inv::${String(inv?.brand || '').toLowerCase()}::${String(inv?.model || idx).toLowerCase()}`;
        return { id, inv, invKw, rate, typeText, isThreePhase, title };
      })
      .filter((x) => Number.isFinite(x.invKw) && x.invKw > 0 && Number.isFinite(x.rate) && x.rate > 0);

    const typeFiltered = parsed.filter((x) =>
      systemType === 'ongrid' ? x.typeText.includes('on-grid') || x.typeText.includes('ongrid') : x.typeText.includes('hybrid')
    );
    const pool = typeFiltered.length > 0 ? typeFiltered : parsed;
    const sized = pool
      .filter((x) => x.invKw >= targetKw)
      .sort((a, b) => {
        if (prefersThreePhase && a.isThreePhase !== b.isThreePhase) {
          return a.isThreePhase ? -1 : 1;
        }
        if (a.invKw !== b.invKw) return a.invKw - b.invKw;
        return a.rate - b.rate;
      });
    return sized.length > 0
      ? sized.slice(0, 14)
      : [...pool].sort((a, b) => Math.abs(a.invKw - targetKw) - Math.abs(b.invKw - targetKw)).slice(0, 8);
  }, [activeLiveSheet, sizingMetrics.recommendedKw, systemType]);

  // Unified Live Itemized BOM (exact match across UI Budget, Breakdown, WhatsApp, and PDF)
  const liveBom = useMemo(() => {
    const targetKw = Number(sizingMetrics.recommendedKw) || 0;
    if (targetKw <= 0) {
      return {
        lineItems: [],
        subtotal: 0,
        discount: 0,
        finalTotal: 0,
        matchedInverterTitle: '—',
        matchedBatterySummary: 'None',
      };
    }

    const liveRates = activeLiveSheet || {};
    const batteriesList = Array.isArray(liveRates.batteryRates) ? liveRates.batteryRates : [];
    const cablesList = Array.isArray(liveRates.cableRates) ? liveRates.cableRates : [];
    const structuresList = Array.isArray(liveRates.structureRates) ? liveRates.structureRates : [];

    // 1. Solar Panels
    const perWattRate = activePanelRatePerWatt;
    const panelUnitPrice = Math.round(panelWattage * perWattRate);
    const panelQty = Math.max(1, Number(sizingMetrics.numberOfPanels) || 1);
    const panelTotal = panelUnitPrice * panelQty;
    const panelBrandLabel = selectedPanelOption?.displayTitle || `${panelWattage}W Tier-1 N-Type`;

    // 2. Inverter (user-selected or auto-matched)
    const matchedInvObj =
      (selectedInverterId !== 'auto' && compatibleInverters.find((x) => x.id === selectedInverterId)) ||
      compatibleInverters[0];
    const matchedInverter = matchedInvObj?.inv;
    const inverterUnitPrice = Math.round(
      Number(matchedInverter?.rate) || (systemType === 'ongrid' ? targetKw * 29000 : targetKw * 42000)
    );
    const inverterDesc = matchedInvObj?.title || `${targetKw}kW ${systemType.toUpperCase()} Solar Inverter (5 Years Warranty)`;

    // 3. Smart Battery Bank (Hybrid & Off-Grid only — closest capacity fit without arbitrary jumps)
    const needsBattery = systemType !== 'ongrid';
    const validBatteries = batteriesList.filter((b) => Number(b?.rate) > 0);
    const minVoltKwh = targetKw <= 3.5 ? 2.4 : 4.5;
    const lvLithiumBatteries = validBatteries
      .filter((b) => {
        const text = `${b.brand || ''} ${b.model || ''} ${b.capacity || ''} ${b.type || ''}`;
        if (/tubular/i.test(text)) return false;
        if (targetKw < 25 && /\bHV\b|high\s*voltage|disconnect\s*unit|bdu/i.test(text)) return false;
        return true;
      })
      .map((b) => {
        const kwhMatch = String(b?.capacity || b?.model || '').match(/(\d+(?:\.\d+)?)\s*k\s*wh?/i);
        const kwh = kwhMatch ? parseFloat(kwhMatch[1]) : 0;
        return { ...b, parsedKwh: kwh, title: formatEquipmentTitle(b.brand, b.model) };
      })
      .filter((b) => b.parsedKwh >= minVoltKwh);

    const tubularBatteries = validBatteries
      .filter((b) => /tubular/i.test(`${b.brand || ''} ${b.model || ''} ${b.capacity || ''}`))
      .map((b) => ({ ...b, title: formatEquipmentTitle(b.brand, b.model) }));

    let matchedBat = null;
    let batteryQty = 0;
    let batteryDesc = 'None (Net Metering Only)';

    if (needsBattery) {
      if (batteryType === 'lithium') {
        const reqKwh = Math.max(2.5, Number(sizingMetrics.lithiumKwhRequired) || 5);
        const candidates = [];
        lvLithiumBatteries.forEach((pack) => {
          const maxUnits = pack.parsedKwh <= 6.5 ? 4 : pack.parsedKwh <= 11.5 ? 3 : 4;
          for (let q = 1; q <= maxUnits; q++) {
            const totalKwh = q * pack.parsedKwh;
            if (totalKwh >= reqKwh * 0.94) {
              const overage = Math.max(0, totalKwh - reqKwh);
              candidates.push({
                pack,
                qty: q,
                totalKwh,
                overage,
                totalCost: q * Number(pack.rate),
              });
            }
          }
        });

        candidates.sort((a, b) => {
          const aMeets = a.totalKwh >= reqKwh ? 0 : 1;
          const bMeets = b.totalKwh >= reqKwh ? 0 : 1;
          if (aMeets !== bMeets) return aMeets - bMeets;
          // Group within 1.5 kWh overage bands so closely sized banks don't jump to 16 kWh unnecessarily
          const aBand = Math.floor(a.overage / 1.5);
          const bBand = Math.floor(b.overage / 1.5);
          if (aBand !== bBand) return aBand - bBand;
          return a.totalCost - b.totalCost;
        });

        if (candidates.length > 0) {
          matchedBat = candidates[0].pack;
          batteryQty = candidates[0].qty;
        } else if (lvLithiumBatteries.length > 0) {
          const sortedLargest = [...lvLithiumBatteries].sort((a, b) => b.parsedKwh - a.parsedKwh);
          matchedBat = sortedLargest[0];
          batteryQty = Math.max(1, Math.ceil(reqKwh / matchedBat.parsedKwh));
        }

        const batRate = Math.round(Number(matchedBat?.rate) || 213000);
        const batPackKwh = matchedBat?.parsedKwh || 5.12;
        batteryQty = batteryQty || 1;
        const totalBankKwh = (batteryQty * batPackKwh).toFixed(1);
        batteryDesc = matchedBat
          ? `${matchedBat.title} (${totalBankKwh} kWh bank)`
          : `LiFePO4 51.2V 100Ah Lithium Battery (${totalBankKwh} kWh bank)`;
        matchedBat = { rate: batRate, desc: batteryDesc };
      } else {
        const matchedTub =
          tubularBatteries.find((b) => /185|1800/i.test(`${b.model || ''} ${b.capacity || ''}`)) || tubularBatteries[0];
        const reqTubKwh = Math.max(2.2, Number(sizingMetrics.tubularKwhRequired) || 4.4);
        const tubularPackKwh = 2.22; // 12V 185Ah tall tubular gross unit
        const rawTubQty = Math.max(2, Math.ceil(reqTubKwh / tubularPackKwh));
        // Standard >= 3kW solar inverters operate on 48V battery strings (multiples of 4x 12V units)
        batteryQty = targetKw >= 3.2 ? Math.max(4, Math.ceil(rawTubQty / 4) * 4) : rawTubQty;
        const batRate = Math.round(Number(matchedTub?.rate) || 41500);
        const totalTubKwh = (batteryQty * tubularPackKwh).toFixed(1);
        batteryDesc = `${matchedTub?.title || 'Phoenix TX 1800 Tubular (185Ah)'} (${batteryQty}×12V = ${totalTubKwh} kWh)`;
        matchedBat = { rate: batRate, desc: batteryDesc };
      }
    }

    const batteryUnitPrice = needsBattery ? (matchedBat?.rate || 213000) : 0;
    const batteryTotal = batteryUnitPrice * batteryQty;

    // 4. Live AC & DC Cable Rates from daily sheet (5 Meter base run at actual per-meter rate)
    const acCable = cablesList.find((c) =>
      targetKw >= 8
        ? /6\s*mm/i.test(c.model || '') && /\bAC\b/i.test(`${c.model || ''} ${c.type || ''}`)
        : /4\s*mm/i.test(c.model || '') && /\bAC\b/i.test(`${c.model || ''} ${c.type || ''}`)
    );
    const acCoilRate = Number(acCable?.rate);
    const acWireUnit =
      Number.isFinite(acCoilRate) && acCoilRate > 0
        ? acCoilRate > 5000
          ? Math.round(acCoilRate / 90)
          : Math.round(acCoilRate)
        : targetKw >= 8
          ? 328
          : 217;
    const acWireLabel =
      targetKw >= 8
        ? 'AC Wire 6mm Pure Copper (Base 5m — extra as per site)'
        : 'AC Wire 4mm Pure Copper (Base 5m — extra as per site)';
    const acWireQty = 5;
    const acWireTotal = acWireQty * acWireUnit;

    const dcCable = cablesList.find((c) =>
      /6\s*mm/i.test(c.model || '') && /xlp|dc|fast|jukai|pakistan/i.test(`${c.brand || ''} ${c.model || ''} ${c.type || ''}`)
    );
    const dcRawRate = Number(dcCable?.rate);
    const dcWireUnit =
      Number.isFinite(dcRawRate) && dcRawRate > 0
        ? dcRawRate > 5000
          ? Math.round(dcRawRate / 90)
          : Math.round(dcRawRate)
        : 370;
    const dcWireQty = 5;
    const dcWireTotal = dcWireQty * dcWireUnit;

    const accessoriesList = Array.isArray(liveRates.accessoriesRates) ? liveRates.accessoriesRates : [];

    // 5. Turnkey Structure (from live structureRates), Protection DB, Earthing, Consumables, Logistics & Installation
    const findStructureRate = (regex, fallback) => {
      const match =
        structuresList.find((s) => regex.test(`${s.brand || ''} ${s.model || ''} ${s.type || ''}`)) ||
        accessoriesList.find((s) => regex.test(`${s.brand || ''} ${s.model || ''} ${s.type || ''}`));
      const r = Number(match?.rate);
      return Number.isFinite(r) && r > 0 ? r : fallback;
    };
    const l2StdRate = findStructureRate(/14-gauge l2 solar mounting frame(?!.*700w)/i, 4000);
    const l2HeavyRate = findStructureRate(/14-gauge l2.*700w/i, 5500);
    const l3Rate = findStructureRate(/14-gauge l3 solar mounting frame/i, 7000);
    const girderFtRate = findStructureRate(/mughal girder/i, 435);
    const channel14Rate = findStructureRate(/c-channel 15\.5ft \(14 swg\)/i, 3800);
    const ironPipe16Rate = findStructureRate(/iron pipe.*16 swg/i, 2900);
    const basePlate7Rate = findStructureRate(/base plate 7" x 7"/i, 400);
    const basePlate8Rate = findStructureRate(/base plate 8" x 8"/i, 500);
    const topPlateRate = findStructureRate(/top plate/i, 300);
    const electrodeBoxRate = findStructureRate(/welding electrodes/i, 1100);
    const cuttingDisk14Rate = findStructureRate(/cutting disk - 14"/i, 600);
    const milliDisk5Rate = findStructureRate(/cutting milli disk-5"/i, 100);
    const enamelGallonRate = findStructureRate(/paint enamel -gallen/i, 3400);
    const rollerRate = findStructureRate(/\broller\b/i, 90);
    const sprayPaintRate = findStructureRate(/spray paint/i, 500);
    const keroseneRate = findStructureRate(/kerosene/i, 500);
    const powerAnchor4Rate = findStructureRate(/power anchor bolt 4"/i, 90);
    const powerAnchor6Rate = findStructureRate(/power anchor bolt 6"/i, 100);
    const endClampRate = findStructureRate(/\bend clamp\b(?!.*75mm)/i, 140);
    const midClampRate = findStructureRate(/\bmid clamp\b(?!.*75mm)/i, 170);
    const endClamp75Rate = findStructureRate(/end clamp\(75mm\)/i, 230);
    const midClamp75Rate = findStructureRate(/mid clamp\(75mm\)/i, 230);
    const rawlboltRate = findStructureRate(/rawlbolts m10\b(?!.*power)/i, 65);
    const nutBoltRate = findStructureRate(/nut \+ bolt \+ 2 x washers/i, 23);
    const epoxyRate = findStructureRate(/magic epoxy/i, 1700);

    let structureCost = 0;
    let structureDescription = '';

    if (structureMountStyle === 'elevated_girder') {
      const columns = Math.max(4, Math.ceil(panelQty / 2) + 2);
      const girderFeet = columns * 8;
      const cChannels = Math.max(2, Math.ceil(panelQty / 2));
      const bracingPipes = Math.max(2, Math.ceil(panelQty / 3));
      const activeBasePlate = targetKw >= 10 ? basePlate8Rate : basePlate7Rate;
      const activeAnchorRate = targetKw >= 10 ? powerAnchor6Rate : powerAnchor4Rate;
      const clampQtyEnd = Math.max(4, Math.ceil(panelQty / 3) * 2);
      const clampQtyMid = Math.max(2, panelQty);
      const epoxyPacks = Math.max(1, Math.ceil(columns / 4));
      const fabAndPaintCost =
        Math.max(1, Math.ceil(targetKw / 8)) * electrodeBoxRate +
        Math.max(2, Math.ceil(targetKw / 4)) * cuttingDisk14Rate +
        Math.max(3, Math.ceil(targetKw / 3)) * milliDisk5Rate +
        enamelGallonRate +
        rollerRate +
        sprayPaintRate +
        keroseneRate;

      structureCost =
        girderFeet * girderFtRate +
        cChannels * channel14Rate +
        bracingPipes * ironPipe16Rate +
        columns * (activeBasePlate + topPlateRate + 4 * activeAnchorRate) +
        clampQtyEnd * endClamp75Rate +
        clampQtyMid * midClamp75Rate +
        panelQty * 4 * nutBoltRate +
        epoxyPacks * epoxyRate +
        fabAndPaintCost;

      structureDescription = `Elevated Mughal Girder (${girderFeet}ft @ Rs ${girderFtRate}/ft, ${cChannels}× 14G C-Channel, Pipes, Plates, 75mm Clamps, Epoxy & Paint)`;
    } else {
      let l2Count = 0;
      let l3Count = 0;
      let frameCost = 0;
      let frameLabel = '';
      if (panelWattage >= 680) {
        l2Count = Math.ceil(panelQty / 2);
        frameCost = l2Count * l2HeavyRate;
        frameLabel = `${l2Count}× 14G L2 (700W)`;
      } else {
        l3Count = panelQty >= 3 && panelQty % 2 === 1 ? 1 : 0;
        l2Count = Math.ceil((panelQty - l3Count * 3) / 2);
        frameCost = l2Count * l2StdRate + l3Count * l3Rate;
        frameLabel = [l2Count ? `${l2Count}× 14G L2` : '', l3Count ? `${l3Count}× 14G L3` : '']
          .filter(Boolean)
          .join(' + ');
      }
      const totalStands = Math.max(1, l2Count + l3Count);
      const hardwareCost =
        totalStands * 6 * rawlboltRate +
        panelQty * 4 * nutBoltRate +
        Math.max(4, totalStands * 2) * endClampRate +
        Math.max(2, panelQty) * midClampRate +
        Math.max(1, Math.ceil(totalStands / 6)) * epoxyRate;
      structureCost = frameCost + hardwareCost;
      structureDescription = `14-Gauge GI Structure (${frameLabel}, Clamps, Rawlbolts M10 & Magic Epoxy)`;
    }

    const findAccessoryRate = (regex, fallback) => {
      const match =
        accessoriesList.find((a) => regex.test(`${a.brand || ''} ${a.model || ''} ${a.type || ''}`)) ||
        structuresList.find((a) => regex.test(`${a.brand || ''} ${a.model || ''} ${a.type || ''}`));
      const r = Number(match?.rate);
      return Number.isFinite(r) && r > 0 ? r : fallback;
    };

    // 5. Protection DB (from live Chint / Tomzen / DB rates)
    const isThreePhaseSystem = Boolean(matchedInvObj?.isThreePhase) || (targetKw > 5 && systemType !== 'ongrid');
    const stringCount = Math.min(3, Math.max(1, Math.ceil(targetKw / 5.5)));
    const dbBoxRate = isThreePhaseSystem
      ? findAccessoryRate(/db 18 way/i, 2800)
      : targetKw >= 4
        ? findAccessoryRate(/db 14 way/i, 2200)
        : findAccessoryRate(/db 11 way/i, 1600);
    const dcBreakerRate = findAccessoryRate(/chint.*dc breaker 2p 32a/i, 2700);
    const dcBatBreakerRate = needsBattery ? findAccessoryRate(/dc 2p 125a/i, 2000) : 0;
    const acMainBreakerRate = isThreePhaseSystem
      ? findAccessoryRate(/chint.*ac breaker 4p 63a/i, 2600)
      : findAccessoryRate(/chint.*ac breaker 2p 63a/i, 1300);
    const acLoadBreakerRate = isThreePhaseSystem
      ? findAccessoryRate(/tomzen.*ac 4p 63a/i, 1700)
      : findAccessoryRate(/tomzen.*ac 2p 63a/i, 1000);
    const vaProtectorRate = isThreePhaseSystem
      ? findAccessoryRate(/vol\/amp protector 4p/i, 5500)
      : findAccessoryRate(/vol\/amp protector 2p/i, 2000);
    const changeoverRate = isThreePhaseSystem
      ? findAccessoryRate(/tomzn breaker c\/o 4p|opas breaker c\/o 4p/i, 2500)
      : findAccessoryRate(/mts 2p\+2p/i, 2400);
    const dcSpdRate = findAccessoryRate(/chint dc surge protective/i, 3950);
    const acSpdRate = isThreePhaseSystem
      ? findAccessoryRate(/chint.*ac spd 4p/i, 12500)
      : findAccessoryRate(/tomzen.*ac spd 2p/i, 2000);

    const dbCost =
      dbBoxRate +
      stringCount * dcBreakerRate +
      dcBatBreakerRate +
      acMainBreakerRate +
      acLoadBreakerRate +
      vaProtectorRate +
      changeoverRate +
      stringCount * dcSpdRate +
      acSpdRate;

    // 6. Consumables (from live Accufit PVC conduit, MC4, PV fuses, cable ties, fire breaker)
    const mc4Rate = findAccessoryRate(/mc4 connector/i, 120);
    const dcFuseRate = findAccessoryRate(/dc fuse 20a/i, 900);
    const pvc1InchRate = findAccessoryRate(/pvc pipes accufit 1 inch/i, 350);
    const pvc34InchRate = findAccessoryRate(/pvc pipes accufit 3\/4 inch/i, 260);
    const cableTie10Rate = findAccessoryRate(/cable tie 10/i, 300);
    const cableTie12Rate = findAccessoryRate(/cable tie 12/i, 350);
    const fireBreakerRate = findAccessoryRate(/fire breaker/i, 700);
    const mc4Pairs = Math.max(2, Math.ceil(panelQty / 3));
    const pvc1Lengths = Math.max(3, Math.ceil(targetKw * 1.2));
    const pvc34Lengths = Math.max(2, Math.ceil(targetKw * 0.8));
    const tiePacks = Math.max(1, Math.ceil(targetKw / 5));
    const hardwareAllowance = Math.max(1500, Math.round(targetKw * 550)); // bends, glands, lugs, duct/tray hardware
    const consumablesCost =
      mc4Pairs * mc4Rate +
      stringCount * dcFuseRate +
      pvc1Lengths * pvc1InchRate +
      pvc34Lengths * pvc34InchRate +
      tiePacks * (cableTie10Rate + cableTie12Rate) +
      fireBreakerRate +
      hardwareAllowance;

    // 7. Earthing & Lightning Protection (from live Structure & Earthing Sheet: Copper Rod 5200, Lightning Arrestor 4200, Clamp 200, Earthing Wire)
    const earthRodRate =
      targetKw >= 10
        ? findStructureRate(/pure copper earthing rod 10ft/i, 18500)
        : findStructureRate(/earthing rod \(4ft copper\)|copper rod 4ft/i, 5200);
    const lightningArrestorRate = findStructureRate(/lighte?ning arrestor|lightning arrester/i, 4200);
    const earthWireRollRate =
      targetKw >= 15
        ? findAccessoryRate(/earthing 4mm dc roll/i, 17000)
        : findAccessoryRate(/earthing 2\.5mm dc roll/i, 10500);
    const earthClampRate = findStructureRate(/\bclamp\b(?!.*end|.*mid|.*75mm)/i, 200);
    const earthingCost = earthRodRate + lightningArrestorRate + earthWireRollRate + earthClampRate * 2;

    const installCost = Math.max(25000, Math.round(targetKw * 2500));

    const lineItems = [
      {
        product: 'Panel',
        description: buildPanelDescription(panelWattage, panelBrandLabel),
        qty: `${panelQty} PV`,
        unitPrice: panelUnitPrice,
        total: panelTotal,
      },
      {
        product: 'Inverter',
        description: inverterDesc,
        qty: '1',
        unitPrice: inverterUnitPrice,
        total: inverterUnitPrice,
      },
      ...(needsBattery
        ? [
            {
              product: 'Battery',
              description: batteryDesc,
              qty: String(batteryQty),
              unitPrice: batteryUnitPrice,
              total: batteryTotal,
            },
          ]
        : []),
      {
        product: 'Mounting Structure',
        description: structureDescription,
        qty: '1',
        unitPrice: structureCost,
        total: structureCost,
      },
      {
        product: 'Protection DB',
        description: 'Metal DB, DC Breaker 2P, AC Breaker, Changeover, VA Protector & Surge Arrestor',
        qty: '1',
        unitPrice: dbCost,
        total: dbCost,
      },
      {
        product: 'Consumables',
        description: 'Cable Tray, Flexible Pipe, MC4 Connectors, PVC Conduit, Bends & Hardware',
        qty: '1',
        unitPrice: consumablesCost,
        total: consumablesCost,
      },
      {
        product: 'Earthing',
        description: 'Copper Rod, Copper Wire, Earth Chemical Bag, Clamp & Earth Bore',
        qty: '1',
        unitPrice: earthingCost,
        total: earthingCost,
      },
      {
        product: 'AC Wire',
        description: acWireLabel,
        qty: `${acWireQty} M`,
        unitPrice: acWireUnit,
        total: acWireTotal,
      },
      {
        product: 'DC Wire',
        description: 'DC Cable 6mm CU/XLPE Tin Coated Rated 1000-1500V (Base 5m — extra as per site)',
        qty: `${dcWireQty} M`,
        unitPrice: dcWireUnit,
        total: dcWireTotal,
      },
      {
        product: 'Transportation',
        description: 'Equipment Delivery & Handling (Site Distance Based)',
        qty: '1',
        unitPrice: null,
        total: null,
        displayPrice: 'As per actual',
      },
      {
        product: 'Installation',
        description: 'Complete Turnkey Installation & Commissioning',
        qty: '1',
        unitPrice: installCost,
        total: installCost,
      },
    ];

    const subtotal = lineItems.reduce((sum, it) => sum + (Number(it.total) || 0), 0);
    const discount = 0;
    const finalTotal = subtotal;

    return {
      lineItems,
      subtotal,
      discount,
      finalTotal,
      matchedInverterTitle: inverterDesc,
      matchedInverterIsThreePhase: Boolean(matchedInvObj?.isThreePhase),
      matchedBatterySummary: batteryDesc,
    };
  }, [
    activeLiveSheet,
    activePanelRatePerWatt,
    batteryType,
    compatibleInverters,
    panelWattage,
    selectedInverterId,
    selectedPanelOption,
    sizingMetrics.lithiumKwhRequired,
    sizingMetrics.numberOfPanels,
    sizingMetrics.recommendedKw,
    sizingMetrics.tubularKwhRequired,
    structureMountStyle,
    systemType,
  ]);

  const calculations = useMemo(() => {
    const bomTotal = liveBom.finalTotal;
    const estimatedSystemCostMin = bomTotal > 0 ? Math.round(bomTotal * 0.96) : 0;
    const estimatedSystemCostMax = bomTotal > 0 ? Math.round(bomTotal * 1.04) : 0;
    const paybackYears =
      sizingMetrics.yearlySavings > 0 && bomTotal > 0 ? (bomTotal / sizingMetrics.yearlySavings).toFixed(1) : '0';

    return {
      ...sizingMetrics,
      estimatedSystemCostMin,
      estimatedSystemCostMax,
      bomFinalTotal: bomTotal,
      paybackYears,
    };
  }, [sizingMetrics, liveBom.finalTotal]);

  const quotationSummaryText = useMemo(() => {
    if (calculations.recommendedKw <= 0) return '';
    const panelTitle = selectedPanelOption?.displayTitle || `${panelWattage}W N-Type TOPCon`;
    const bomLines = liveBom.lineItems
      .map((it, idx) => `${idx + 1}. ${it.product} (${it.qty}): ${it.displayPrice ? it.displayPrice : formatPrice(it.total)}`)
      .join('\n');
    return `☀️ *SellSolar.pk - Preliminary Solar Cost Estimate* ☀️
------------------------------------------------
📍 *City / Tariff:* ${activeCityObj?.name || selectedCity} (Rs ${safeTariff}/unit)
🎯 *System:* ${calculations.recommendedKw} kW (${systemType.toUpperCase()})
⚡ *Panels:* ${calculations.numberOfPanels}x (${panelTitle} = ${calculations.totalPanelCapacityActualKw} kW)
🔌 *Inverter:* ${liveBom.matchedInverterTitle}
🔋 *Battery:* ${systemType === 'ongrid' ? 'None (Net Metering Only)' : liveBom.matchedBatterySummary}
🏡 *Rooftop Space:* ~${calculations.rooftopAreaSqFt} Sq. Ft.

📋 *Itemized BOM Breakdown:*
${bomLines}

💵 *Estimated Turnkey Total:* ${formatPrice(calculations.bomFinalTotal)}
💡 *Est. Monthly Savings:* ${formatPrice(calculations.monthlyBillSavedPk)} (~${calculations.systemMonthlyGenUnits} u/mo × Rs ${safeTariff})
⏱️ *Est. Payback Period:* ~${calculations.paybackYears} Years
------------------------------------------------
_Valid 7 days. Disclaimer: This is a preliminary cost estimate only and does not constitute a firm offer. The final cable and structure scope will be confirmed after a physical site survey._
https://sellsolar.pk/calculator`;
  }, [
    activeCityObj,
    calculations.bomFinalTotal,
    calculations.monthlyBillSavedPk,
    calculations.numberOfPanels,
    calculations.paybackYears,
    calculations.recommendedKw,
    calculations.rooftopAreaSqFt,
    calculations.systemMonthlyGenUnits,
    calculations.totalPanelCapacityActualKw,
    liveBom.lineItems,
    liveBom.matchedBatterySummary,
    liveBom.matchedInverterTitle,
    panelWattage,
    safeTariff,
    selectedCity,
    selectedPanelOption,
    systemType,
  ]);

  const normalizedTargetWa = normalizeWhatsAppNumber(targetWhatsAppPhone);
  const customWhatsAppHref =
    normalizedTargetWa.length >= 11
      ? buildWhatsAppUrl(normalizedTargetWa, quotationSummaryText)
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(quotationSummaryText)}`;
  const sellSolarWhatsAppHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_NUMBER, quotationSummaryText);
  const openWhatsAppPickerHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(quotationSummaryText)}`;

  const effectiveQuoteName = String(quoteName || resolvedAccountName || '').trim();
  const effectiveQuotePhone = String(quotePhone || resolvedAccountPhone || '').trim();
  const effectiveQuoteAddress = String(quoteAddress || resolvedAccountAddress || '').trim();
  const hasCompleteQuoteContact =
    effectiveQuoteName.length >= 2 &&
    effectiveQuotePhone.replace(/\D/g, '').length >= 10 &&
    effectiveQuoteAddress.length >= 5;

  const persistContactSnapshot = (nameVal, phoneVal, addressVal) => {
    try {
      sessionStorage.setItem(
        'sellsolar_quote_contact_v1',
        JSON.stringify({ name: nameVal, phone: phoneVal, address: addressVal })
      );
      if (isSignedIn && phoneVal) {
        const rawMap = JSON.parse(localStorage.getItem('sellsolar_user_phones') || '{}');
        const email = String(user?.email || profile?.email || '').toLowerCase().trim();
        if (user?.id) rawMap[user.id] = phoneVal;
        if (email) rawMap[email] = phoneVal;
        localStorage.setItem('sellsolar_user_phones', JSON.stringify(rawMap));
      }
    } catch {
      /* ignore storage errors */
    }
  };

  const openMandatoryContactForm = (actionType) => {
    if (calculations.recommendedKw <= 0) return;
    if (!quoteName && resolvedAccountName) setQuoteName(resolvedAccountName);
    if (!quotePhone && resolvedAccountPhone) setQuotePhone(resolvedAccountPhone);
    if (!quoteAddress && resolvedAccountAddress) setQuoteAddress(resolvedAccountAddress);
    setQuoteError('');
    setPendingQuoteAction(actionType || 'pdf');
    setQuoteModalStep('pdf_form');
    setQuoteModalOpen(true);
  };

  const openQuotationHub = () => {
    if (calculations.recommendedKw <= 0) return;
    setQuoteError('');
    setPendingQuoteAction('options');
    setQuoteModalStep('options');
    setQuoteModalOpen(true);
  };

  const trackQuotationInteraction = async (channel, overrides = {}) => {
    if (calculations.recommendedKw <= 0) return null;
    const panelSummary = `${calculations.numberOfPanels}x ${selectedPanelOption?.displayTitle || `${panelWattage}W`} (${calculations.totalPanelCapacityActualKw} kW)`;
    const batterySummary = systemType === 'ongrid' ? 'None (Net Metering Only)' : liveBom.matchedBatterySummary;
    const cleanName = String(overrides.customerName || effectiveQuoteName || 'Website Visitor').trim();
    const cleanPhone = String(overrides.customerPhone || effectiveQuotePhone || targetWhatsAppPhone || '').trim();
    const cleanAddress = String(overrides.customerAddress || effectiveQuoteAddress || '').trim();

    const systemKw = Math.max(1, Number(calculations.recommendedKw) || 5);
    recordUserActivity('quotation', {
      label: `Generated ${systemKw}kW Quotation (${String(channel || 'pdf').toUpperCase()})`,
      detail: `${cleanName || 'Website Visitor'} · ${activeCityObj?.name || selectedCity} · ${formatPrice(liveBom.finalTotal)}`,
      path: '/calculator',
    });
    trackEvent('generate_quotation', {
      system_kw: systemKw,
      system_type: systemType,
      channel: String(channel || 'pdf'),
      city: activeCityObj?.name || selectedCity,
      value: Number(liveBom.finalTotal) || 0,
      currency: 'PKR',
    });

    return recordQuotationDownload({
      customerName: cleanName || 'Website Visitor',
      customerPhone: cleanPhone,
      customerAddress: cleanAddress,
      city: activeCityObj?.name || selectedCity,
      systemKw,
      systemType,
      panelSummary,
      inverterTitle: liveBom.matchedInverterTitle,
      batterySummary,
      totalAmount: liveBom.finalTotal,
      quotationRef: overrides.quotationRef || `SS-${Date.now().toString().slice(-6)}`,
      channel,
      bomItems: liveBom.lineItems,
    });
  };

  const buildUniqueQuotationRef = () => {
    const now = new Date();
    return `SS-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours() * 60 + now.getMinutes()).padStart(4, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
  };

  const copySummaryToClipboard = (text) => {
    if (!text) return;
    try {
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* ignore clipboard error */
    }
  };

  const saveInstallTeamPayload = (cleanName, cleanPhone, cleanAddress) => {
    try {
      const payload = {
        createdAt: new Date().toISOString(),
        systemKw: calculations.recommendedKw,
        systemType,
        city: activeCityObj?.name || selectedCity,
        cityId: selectedCity,
        tariff: safeTariff,
        panelSummary: `${calculations.numberOfPanels}x ${selectedPanelOption?.displayTitle || `${panelWattage}W`} (${calculations.totalPanelCapacityActualKw} kW)`,
        inverterTitle: liveBom.matchedInverterTitle,
        batterySummary: systemType === 'ongrid' ? 'None (Net Metering Only)' : liveBom.matchedBatterySummary,
        monthlyBillSavedPk: calculations.monthlyBillSavedPk,
        systemMonthlyGenUnits: calculations.systemMonthlyGenUnits,
        paybackYears: calculations.paybackYears,
        bomTotal: calculations.bomFinalTotal,
        lineItems: liveBom.lineItems,
        customerName: cleanName,
        customerPhone: cleanPhone,
        customerAddress: cleanAddress,
      };
      sessionStorage.setItem('sellsolar_pending_install_quote', JSON.stringify(payload));
    } catch {
      /* ignore sessionStorage errors */
    }
  };

  const triggerPdfDownloadFromView = async (overrideMeta = null) => {
    if (pdfBusy || calculations.recommendedKw <= 0) return;
    const meta = overrideMeta || readyQuoteMeta;
    const targetName = meta?.customerName || effectiveQuoteName;
    const targetPhone = meta?.customerPhone || effectiveQuotePhone;
    const targetAddress = meta?.customerAddress || effectiveQuoteAddress || resolvedAccountAddress;
    const targetRef = meta?.ref || buildUniqueQuotationRef();
    const targetKw = Math.max(1, Number(calculations.recommendedKw) || 5);

    setPdfBusy(true);
    try {
      await downloadQuotationPdf({
        quotationRef: targetRef,
        createdAt: meta?.createdAt || new Date().toISOString(),
        location: activeCityObj?.name || selectedCity,
        customerName: targetName,
        customerPhone: targetPhone,
        customerAddress: targetAddress,
        systemSummary: `${targetKw} kW ${systemType.toUpperCase()} System`,
        tariff: safeTariff,
        monthlyGenUnits: calculations.systemMonthlyGenUnits,
        monthlySavings: calculations.monthlyBillSavedPk,
        paybackYears: calculations.paybackYears,
        lineItems: liveBom.lineItems,
        subtotal: liveBom.subtotal,
        discount: liveBom.discount,
      });
      setReadyQuoteMeta((prev) => ({ ...prev, pdfDownloaded: true, ref: prev.ref || targetRef }));
    } catch (err) {
      console.error('[LoadCalculator] PDF download failed, falling back to print:', err);
      if (typeof window !== 'undefined' && typeof window.print === 'function') {
        window.print();
      }
    } finally {
      setPdfBusy(false);
    }
  };

  const completeQuoteAction = async (actionType, cleanName, cleanPhone, cleanAddress) => {
    if (pdfBusy || calculations.recommendedKw <= 0) return;
    setQuoteError('');
    setPdfBusy(true);

    const channelMap = {
      pdf: 'PDF Download',
      copy_summary: 'Copy Summary',
      print: 'Print / PDF',
      whatsapp_share: 'WhatsApp Share',
      whatsapp_custom: 'WhatsApp Quotation',
      whatsapp_desk: 'SellSolar WhatsApp Desk',
      install_team: 'Install Team Request',
    };
    const channelName = channelMap[actionType] || 'PDF Download';
    const ref = buildUniqueQuotationRef();
    const createdAtIso = new Date().toISOString();
    const waHref =
      actionType === 'whatsapp_desk'
        ? sellSolarWhatsAppHref
        : actionType === 'whatsapp_custom'
        ? customWhatsAppHref
        : openWhatsAppPickerHref;
    const waLabel =
      actionType === 'whatsapp_desk'
        ? 'Open SellSolar WhatsApp Desk'
        : 'Open WhatsApp & Send Quotation';

    try {
      let pdfDownloaded = false;

      if (actionType === 'copy_summary') {
        copySummaryToClipboard(quotationSummaryText);
      }

      if (actionType === 'install_team') {
        saveInstallTeamPayload(cleanName, cleanPhone, cleanAddress);
      }

      if (actionType === 'pdf') {
        const targetKw = Math.max(1, Number(calculations.recommendedKw) || 5);
        try {
          await downloadQuotationPdf({
            quotationRef: ref,
            createdAt: createdAtIso,
            location: activeCityObj?.name || selectedCity,
            customerName: cleanName,
            customerPhone: cleanPhone,
            customerAddress: cleanAddress || resolvedAccountAddress,
            systemSummary: `${targetKw} kW ${systemType.toUpperCase()} System`,
            tariff: safeTariff,
            monthlyGenUnits: calculations.systemMonthlyGenUnits,
            monthlySavings: calculations.monthlyBillSavedPk,
            paybackYears: calculations.paybackYears,
            lineItems: liveBom.lineItems,
            subtotal: liveBom.subtotal,
            discount: liveBom.discount,
          });
          pdfDownloaded = true;
        } catch (err) {
          console.error('[LoadCalculator] PDF download failed:', err);
        }
      }

      await trackQuotationInteraction(channelName, {
        customerName: cleanName,
        customerPhone: cleanPhone,
        customerAddress: cleanAddress || resolvedAccountAddress,
        quotationRef: ref,
      }).catch(() => {});

      setReadyQuoteMeta({
        ref,
        channel: channelName,
        action: actionType,
        waHref,
        waLabel,
        copiedNow: actionType === 'copy_summary',
        pdfDownloaded,
        customerName: cleanName,
        customerPhone: cleanPhone,
        customerAddress: cleanAddress || resolvedAccountAddress,
        createdAt: createdAtIso,
      });
      setQuoteModalStep('pdf_view');
      setQuoteModalOpen(true);

      if (actionType === 'print' && typeof window !== 'undefined' && typeof window.print === 'function') {
        setTimeout(() => window.print(), 220);
      }
    } finally {
      setPdfBusy(false);
    }
  };

  // Send full calculated quote + itemized BOM directly to Turnkey Installation Request form
  const handleSendToInstallTeam = () => {
    if (!onNavigate || calculations.recommendedKw <= 0) return;
    if (!hasCompleteQuoteContact) {
      openMandatoryContactForm('install_team');
      return;
    }
    completeQuoteAction('install_team', effectiveQuoteName, effectiveQuotePhone, effectiveQuoteAddress);
  };

  // Copy Summary to Clipboard — enforces mandatory contact details & shows PDF View
  const handleCopySummary = () => {
    if (!quotationSummaryText || calculations.recommendedKw <= 0) return;
    if (!hasCompleteQuoteContact) {
      openMandatoryContactForm('copy_summary');
      return;
    }
    completeQuoteAction('copy_summary', effectiveQuoteName, effectiveQuotePhone, effectiveQuoteAddress);
  };

  // Require Name, Phone, and Address for ALL quotation downloads & sends
  const handleDownloadPdf = () => {
    if (pdfBusy || calculations.recommendedKw <= 0) return;
    if (hasCompleteQuoteContact) {
      completeQuoteAction('pdf', effectiveQuoteName, effectiveQuotePhone, effectiveQuoteAddress);
      return;
    }
    openMandatoryContactForm('pdf');
  };

  const handleWhatsAppAction = (actionType) => {
    if (pdfBusy || calculations.recommendedKw <= 0) return;
    if (hasCompleteQuoteContact) {
      completeQuoteAction(actionType, effectiveQuoteName, effectiveQuotePhone, effectiveQuoteAddress);
      return;
    }
    openMandatoryContactForm(actionType);
  };

  const handleConfirmDownloadPdf = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    if (pdfBusy) return;

    const cleanName = String(quoteName || '').trim();
    const cleanPhone = String(quotePhone || '').trim();
    const cleanAddress = String(quoteAddress || '').trim();
    const phoneDigits = cleanPhone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setQuoteError('Please enter your full name.');
      return;
    }
    if (phoneDigits.length < 10) {
      setQuoteError('Please enter a valid mobile / WhatsApp number (e.g. 0300-1234567).');
      return;
    }
    if (cleanAddress.length < 5) {
      setQuoteError('Please enter your installation address / area (e.g. House 12, Sector F-10, Islamabad).');
      return;
    }

    persistContactSnapshot(cleanName, cleanPhone, cleanAddress);
    setQuoteError('');

    if (pendingQuoteAction === 'options') {
      setQuoteModalStep('options');
      return;
    }

    await completeQuoteAction(pendingQuoteAction, cleanName, cleanPhone, cleanAddress);
  };

  const handlePrint = () => {
    if (calculations.recommendedKw <= 0) return;
    if (!hasCompleteQuoteContact) {
      openMandatoryContactForm('print');
      return;
    }
    completeQuoteAction('print', effectiveQuoteName, effectiveQuotePhone, effectiveQuoteAddress);
  };

  const toggleCategory = (catId) => {
    setOpenCategories(prev => {
      const next = new Set(prev);
      if (next.has(catId)) next.delete(catId);
      else next.add(catId);
      return next;
    });
  };

  // Filter appliances for appliances mode with search
  const filteredAppliances = useMemo(() => {
    const query = applianceSearchQuery.trim().toLowerCase();
    return DEFAULT_APPLIANCES.filter((app) => {
      const matchesCategory = activeCategory === 'all' || app.category === activeCategory;
      const matchesSearch = !query || app.name.toLowerCase().includes(query) || app.hint.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, applianceSearchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-36 pt-20 lg:pt-24 print:bg-white print:p-0 print:pt-0 text-gray-900 dark:text-gray-100 transition-colors">
      
      {/* Top Banner / Hero Header */}
      <section className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs print:hidden">
        <div className="container-page py-5 sm:py-6">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-primary-700 dark:text-primary-300">
                <Sparkles className="h-3.5 w-3.5 text-primary-500 shrink-0" />
                <span>Pakistan Solar Sizing Engine</span>
                <span aria-hidden="true" className="text-gray-400">·</span>
                <span className="text-gray-500 dark:text-gray-400">Live Market Rates</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white text-balance">
                Calculate Solar Load in <span className="text-primary-500">Pakistan</span>
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                Calculate your exact required solar capacity in <strong className="text-gray-900 dark:text-white">kW</strong>, number of solar plates, battery backup, and live itemized turnkey budget.
              </p>
            </div>

            {/* Single Primary CTA */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={openQuotationHub}
                disabled={calculations.recommendedKw <= 0}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm shadow-amber-500/25 transition-all cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Download PDF or send this quotation"
              >
                <FileText className="h-4 w-4" />
                <span>Get Quotation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* DUAL CALCULATION MODE SWITCHER */}
          <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5 text-primary-500" />
                Select How You Want to Calculate:
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
              {/* Option 1: Fast Bill Mode */}
              <button
                type="button"
                onClick={() => setCalculationMode('bill')}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border-2 transition-all cursor-pointer text-left ${
                  calculationMode === 'bill'
                    ? 'border-primary-500 bg-primary-50/70 dark:bg-primary-950/40 shadow-sm'
                    : 'border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-800'
                }`}
              >
                <div className={`p-2 rounded-xl shrink-0 ${
                  calculationMode === 'bill' ? 'bg-primary-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}>
                  <Receipt className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-gray-900 dark:text-white">
                      By Electricity Bill / Units
                    </span>
                    <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                      Fast 10s
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Enter your monthly bill amount or units for instant recommended kW capacity.
                  </p>
                </div>
              </button>

              {/* Option 2: Appliances Mode */}
              <button
                type="button"
                onClick={() => setCalculationMode('appliances')}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border-2 transition-all cursor-pointer text-left ${
                  calculationMode === 'appliances'
                    ? 'border-primary-500 bg-primary-50/70 dark:bg-primary-950/40 shadow-sm'
                    : 'border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-800'
                }`}
              >
                <div className={`p-2 rounded-xl shrink-0 ${
                  calculationMode === 'appliances' ? 'bg-primary-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}>
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-gray-900 dark:text-white">
                      By Household Appliances
                    </span>
                    <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                      Detailed
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Select ACs, fans, lights, and water pumps for a granular energy audit.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="container-page mt-8 print:hidden">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* Left Column (Inputs): 7 Columns on desktop */}
          <div className="space-y-6 lg:col-span-7">
            
            {/* ============================================================ */}
            {/* VIEW A: FAST ELECTRICITY BILL / UNITS MODE                   */}
            {/* ============================================================ */}
            {calculationMode === 'bill' && (
              <div className="space-y-5">
                <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2">
                      <Receipt className="h-5 w-5 text-primary-500" />
                      <h2 className="text-base font-extrabold text-gray-900 dark:text-white">
                        Enter Monthly Electricity Consumption
                      </h2>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      From your WAPDA / K-Electric Bill
                    </span>
                  </div>

                  {/* Toggle: Bill in PKR vs Units in kWh */}
                  <div className="flex rounded-2xl bg-gray-100 dark:bg-gray-800 p-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (billInputType !== 'amount') {
                          setMonthlyBillPkr(Math.round((Number(monthlyUnitsPkr) || 0) * safeTariff));
                          setBillInputType('amount');
                        }
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        billInputType === 'amount'
                          ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xs'
                          : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                      }`}
                    >
                      Monthly Bill Amount (PKR / Rs)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (billInputType !== 'units') {
                          setMonthlyUnitsPkr(Math.round((Number(monthlyBillPkr) || 0) / safeTariff));
                          setBillInputType('units');
                        }
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        billInputType === 'units'
                          ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xs'
                          : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                      }`}
                    >
                      Monthly Units Consumed (kWh)
                    </button>
                  </div>

                  {/* Input Box with quick chips */}
                  {billInputType === 'amount' ? (
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5">
                        Average Monthly Electricity Bill (PKR)
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-extrabold text-gray-400">
                          Rs
                        </span>
                        <input
                          type="number"
                          step="1000"
                          min="0"
                          max="2000000"
                          value={monthlyBillPkr === 0 ? '' : monthlyBillPkr}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => {
                            const val = e.target.value.replace(/^0+(?=\d)/, '');
                            setMonthlyBillPkr(val === '' ? 0 : Number(val));
                          }}
                          placeholder="e.g. 65000"
                          className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-primary-200 dark:border-primary-800/80 bg-gray-50 dark:bg-gray-800/60 focus:bg-white dark:focus:bg-gray-900 text-lg sm:text-xl font-black text-gray-900 dark:text-white focus:border-primary-500 outline-none transition-all"
                        />
                      </div>

                      {/* Quick Bill Chips */}
                      <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-gray-400 font-semibold">Quick select:</span>
                        {[35000, 50000, 65000, 85000, 120000, 175000].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setMonthlyBillPkr(amt)}
                            className={`text-[11px] px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                              monthlyBillPkr === amt
                                ? 'bg-primary-500 text-white shadow-xs'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                            }`}
                          >
                            Rs {amt / 1000}k
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5">
                        Average Monthly Units Consumed (kWh)
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          step="50"
                          min="0"
                          max="25000"
                          value={monthlyUnitsPkr === 0 ? '' : monthlyUnitsPkr}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => {
                            const val = e.target.value.replace(/^0+(?=\d)/, '');
                            setMonthlyUnitsPkr(val === '' ? 0 : Number(val));
                          }}
                          placeholder="e.g. 1000"
                          className="w-full px-4 py-3.5 rounded-2xl border-2 border-primary-200 dark:border-primary-800/80 bg-gray-50 dark:bg-gray-800/60 focus:bg-white dark:focus:bg-gray-900 text-lg sm:text-xl font-black text-gray-900 dark:text-white focus:border-primary-500 outline-none transition-all"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-extrabold text-gray-400">
                          Units / Month
                        </span>
                      </div>

                      {/* Quick Unit Chips */}
                      <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-gray-400 font-semibold">Quick select:</span>
                        {[400, 650, 900, 1200, 1600, 2200].map((units) => (
                          <button
                            key={units}
                            type="button"
                            onClick={() => setMonthlyUnitsPkr(units)}
                            className={`text-[11px] px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                              monthlyUnitsPkr === units
                                ? 'bg-primary-500 text-white shadow-xs'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                            }`}
                          >
                            {units} Units
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* City / Irradiance note inside Bill Mode (Selector synced in System Preferences panel) */}

                  {/* Solar Coverage Goal Slider */}
                  <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-gray-700 dark:text-gray-300">Target Electricity Offset Goal:</span>
                      <span className="text-primary-600 dark:text-primary-400 font-extrabold text-sm tabular-nums">
                        {systemType === 'offgrid' ? Math.min(100, solarCoverage) : solarCoverage}%{' '}
                        {(systemType === 'offgrid' ? Math.min(100, solarCoverage) : solarCoverage) === 100
                          ? systemType === 'offgrid'
                            ? '(Max Off-Grid Demand)'
                            : '(Net Zero Bill)'
                          : solarCoverage > 100
                            ? '(Net Exporter)'
                            : ''}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max={systemType === 'offgrid' ? 100 : 130}
                      step="5"
                      value={systemType === 'offgrid' ? Math.min(100, solarCoverage) : solarCoverage}
                      onChange={(e) => setSolarCoverage(Number(e.target.value))}
                      className="w-full accent-primary-500 h-2 rounded-lg bg-gray-200 dark:bg-gray-700 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400 font-semibold pt-0.5">
                      <span>50% (Day Load)</span>
                      <span>75% (Substantial)</span>
                      <span className="text-primary-600 dark:text-primary-400 font-bold">
                        100% ({systemType === 'offgrid' ? 'Full Demand' : 'Zero Bill'})
                      </span>
                      {systemType !== 'offgrid' && <span>130% (Export Units)</span>}
                    </div>
                    {systemType === 'offgrid' && (
                      <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 pt-1">
                        Off-Grid systems cannot export surplus power to WAPDA, so coverage is capped at 100% of your usage.
                      </p>
                    )}
                  </div>

                  {/* Daytime vs Nighttime Usage Split (drives battery size for Hybrid & Off-Grid) */}
                  {systemType !== 'ongrid' && (
                    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        <span className="text-gray-700 dark:text-gray-300">Daytime vs Nighttime Usage Split:</span>
                        <span className="text-emerald-700 dark:text-emerald-400 font-extrabold tabular-nums">
                          {dayNightSplit}% Day · {100 - dayNightSplit}% Night ({calculations.nightKwh} kWh load)
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { label: 'Day Heavy (75/25)', value: 75 },
                          { label: 'Balanced (55/45)', value: 55 },
                          { label: 'Night Heavy (35/65)', value: 35 },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setDayNightSplit(opt.value)}
                            className={`rounded-xl px-2 py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                              dayNightSplit === opt.value
                                ? 'bg-primary-500 text-white shadow-xs'
                                : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="85"
                        step="5"
                        value={dayNightSplit}
                        onChange={(e) => setDayNightSplit(Number(e.target.value))}
                        className="w-full accent-emerald-500 h-2 rounded-lg bg-gray-200 dark:bg-gray-700 cursor-pointer"
                      />
                    </div>
                  )}

                  {/* Unified Explanation + Peak-Load Warning */}
                  <div className="space-y-2.5">
                    <div className="rounded-2xl p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
                      <Info className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed tabular-nums">
                        At Rs {safeTariff}/unit, a bill of <strong>{formatPrice(calculations.estimatedMonthlyBillPk)}</strong> equals ~<strong>{calculations.monthlyUnits} units/mo</strong>. Recommended <strong>{calculations.recommendedKw} kW</strong> generates ~<strong>{calculations.systemMonthlyGenUnits} units/mo</strong> (worth <strong>{formatPrice(calculations.monthlyGenerationValuePk)}</strong>
                        {systemType === 'offgrid' && calculations.monthlyGenerationValuePk > calculations.estimatedMonthlyBillPk
                          ? `, saving up to your ${formatPrice(calculations.monthlyBillSavedPk)} bill without export`
                          : calculations.billCoveragePct > 100
                            ? ` — ${calculations.billCoveragePct}% of bill incl. surplus export`
                            : ''}).
                      </p>
                    </div>

                    <div className="rounded-2xl p-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="flex items-start gap-2">
                        <CircleAlert className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        <p className="leading-relaxed">
                          <strong>Peak Load Advisory:</strong> Bill Mode sizes strictly from monthly units consumed — it cannot detect simultaneous startup surges (e.g. 2+ ACs or a 1.5 HP water pump).
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCalculationMode('appliances')}
                        className="shrink-0 rounded-xl bg-rose-600 hover:bg-rose-700 px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer whitespace-nowrap"
                      >
                        Verify Peak Load →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* VIEW B: DETAILED APPLIANCES MODE                             */}
            {/* ============================================================ */}
            {calculationMode === 'appliances' && (
              <div className="space-y-6">
                
                {/* 1-Click Quick House Presets */}
                <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      1-Click Household Presets:
                    </span>
                    <span className="text-xs text-gray-400">Auto-fill typical loads</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {LOAD_PRESETS.map((preset) => {
                      const isSelected = activePreset === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleApplyPreset(preset.id)}
                          className={`flex flex-col items-start rounded-2xl p-3.5 text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'border-2 border-primary-500 bg-primary-50/70 dark:bg-primary-950/40 shadow-xs'
                              : 'border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-800'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span className="text-xs font-extrabold uppercase text-primary-600 dark:text-primary-400">
                              {preset.targetSystem}
                            </span>
                            {isSelected && (
                              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-500 text-white">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                            )}
                          </div>
                          <span className="mt-1 text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white">{preset.name}</span>
                          <span className="mt-0.5 line-clamp-1 text-[11px] text-gray-500 dark:text-gray-400">{preset.subtitle}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category Filter Tabs & Appliance Search */}
                <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="text-base font-bold text-gray-900 dark:text-white">Appliance Categories</h2>
                    
                    <div className="flex items-center gap-2">
                      {/* Search Bar */}
                      <div className="relative flex-1 sm:flex-initial">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search appliance..."
                          value={applianceSearchQuery}
                          onChange={(e) => setApplianceSearchQuery(e.target.value)}
                          className="w-full sm:w-44 pl-8 pr-7 py-1.5 text-xs rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:border-primary-500"
                        />
                        {applianceSearchQuery && (
                          <button
                            type="button"
                            onClick={() => setApplianceSearchQuery('')}
                            aria-label="Clear appliance search"
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowAddCustom(!showAddCustom)}
                        className="inline-flex items-center gap-1 rounded-xl bg-primary-50 dark:bg-primary-950/60 px-3 py-1.5 text-xs font-bold text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Custom</span>
                      </button>
                    </div>
                  </div>

                  {/* Category tabs */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveCategory('all')}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        activeCategory === 'all'
                          ? 'bg-primary-500 text-white shadow-xs'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      All Items
                    </button>
                    {APPLIANCE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setOpenCategories((prev) => {
                            const next = new Set(prev);
                            next.add(cat.id);
                            return next;
                          });
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                          activeCategory === cat.id
                            ? 'bg-primary-500 text-white shadow-xs'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" />
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Appliance Form Drawer/Modal */}
                {showAddCustom && (
                  <form
                    onSubmit={handleAddCustomAppliance}
                    className="rounded-3xl border-2 border-primary-300 dark:border-primary-700 bg-primary-50/50 dark:bg-primary-950/20 p-5 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-primary-200 dark:border-primary-800">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary-600" />
                        <h3 className="text-sm font-extrabold text-primary-900 dark:text-primary-200">Add Custom Appliance</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAddCustom(false)}
                        className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">Appliance Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Air Fryer, Treadmill, Coffee Maker"
                          value={newCustomName}
                          onChange={(e) => setNewCustomName(e.target.value)}
                          required
                          className="mt-1 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-xs focus:border-primary-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">Category</label>
                        <select
                          value={newCustomCategory}
                          onChange={(e) => setNewCustomCategory(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2.5 py-2 text-xs font-bold text-gray-800 dark:text-gray-200 focus:border-primary-500 outline-none cursor-pointer"
                        >
                          {APPLIANCE_CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">Wattage (W)</label>
                        <input
                          type="number"
                          min="1"
                          max="25000"
                          value={newCustomWatts}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => setNewCustomWatts(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-xs font-bold focus:border-primary-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">Quantity</label>
                        <input
                          type="number"
                          min="1"
                          max="50"
                          value={newCustomQty}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => setNewCustomQty(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-xs font-bold focus:border-primary-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">Day Hrs</label>
                        <input
                          type="number"
                          min="0"
                          max="12"
                          step="0.5"
                          value={newCustomDayHours}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => setNewCustomDayHours(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-xs font-bold focus:border-primary-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">Night Hrs</label>
                        <input
                          type="number"
                          min="0"
                          max="12"
                          step="0.5"
                          value={newCustomNightHours}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => setNewCustomNightHours(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-xs font-bold focus:border-primary-500 outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 px-4 py-2 text-xs font-bold text-white shadow-xs cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                        Save & Add to Calculation
                      </button>
                    </div>
                  </form>
                )}

                {/* User-Added Custom Appliances List */}
                {customAppliances.length > 0 && (
                  <div className="rounded-2xl border border-primary-200 dark:border-primary-800 bg-white dark:bg-gray-900 p-4 space-y-2.5 shadow-xs">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                      Custom Added Appliances ({customAppliances.length})
                    </div>
                    {customAppliances.map((item, idx) => (
                      <div key={item.id} className="flex items-center justify-between gap-2 rounded-xl border border-primary-100 dark:border-primary-900/60 bg-primary-50/40 dark:bg-primary-950/20 p-3">
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-gray-900 dark:text-white truncate">{item.name}</div>
                          <div className="text-[10px] text-primary-700 dark:text-primary-300 font-semibold">
                            {item.quantity * item.watts}W load ({item.watts}W × {item.quantity}) • {item.dayHours}h Day / {item.nightHours}h Night
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="flex items-center rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-0.5">
                            <button
                              type="button"
                              onClick={() => handleUpdateCustomAppliance(idx, 'quantity', Math.max(0, item.quantity - 1))}
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-extrabold text-gray-900 dark:text-white">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => handleUpdateCustomAppliance(idx, 'quantity', item.quantity + 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveCustom(idx)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                            title="Remove custom appliance"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* ========= CATEGORIZED ACCORDION APPLIANCE LIST ========= */}
                <div className="space-y-3">
                  {APPLIANCE_CATEGORIES.map((cat) => {
                    if (activeCategory !== 'all' && cat.id !== activeCategory) return null;
                    const catAppliances = filteredAppliances.filter(app => app.category === cat.id);
                    if (catAppliances.length === 0) return null;

                    const activeCount = catAppliances.filter(app => (applianceState[app.id]?.quantity || 0) > 0).length;
                    const totalCatWatts = catAppliances.reduce((sum, app) => {
                      return sum + (applianceState[app.id]?.quantity || 0) * (applianceState[app.id]?.watts || app.defaultWatts);
                    }, 0);
                    const isOpen = openCategories.has(cat.id) || Boolean(applianceSearchQuery) || activeCategory !== 'all';

                    return (
                      <div key={cat.id} className={`rounded-2xl border transition-all ${
                        activeCount > 0
                          ? 'border-primary-200 dark:border-primary-800 bg-white dark:bg-gray-900 shadow-sm'
                          : 'border-gray-200/80 dark:border-gray-800 bg-white/70 dark:bg-gray-900/50'
                      }`}>
                        {/* Category accordion header */}
                        <button
                          type="button"
                          onClick={() => toggleCategory(cat.id)}
                          className="w-full flex items-center justify-between p-4 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                              activeCount > 0 ? 'bg-primary-500 text-white shadow-sm' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                            }`}>
                              <CategoryIcon name={cat.icon} className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-extrabold text-gray-900 dark:text-white">{cat.name}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                {activeCount > 0
                                  ? <span className="text-primary-600 dark:text-primary-400 font-bold">{activeCount} item{activeCount !== 1 ? 's' : ''} active • {totalCatWatts}W</span>
                                  : `${catAppliances.length} appliances — click to configure`
                                }
                              </div>
                            </div>
                          </div>
                          <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`} />
                        </button>

                        {/* Category accordion body */}
                        {isOpen && (
                          <div className="border-t border-gray-100 dark:border-gray-800 p-3 space-y-3">
                            {catAppliances.map((app) => {
                              const current = applianceState[app.id] || {
                                quantity: app.defaultQuantity,
                                watts: app.defaultWatts,
                                dayHours: app.dayHours,
                                nightHours: app.nightHours,
                              };
                              const totalItemRunningWatts = current.quantity * current.watts;
                              const isActive = current.quantity > 0;

                              return (
                                <div
                                  key={app.id}
                                  className={`rounded-xl border p-3 transition-all duration-200 ${
                                    isActive
                                      ? 'border-primary-200 dark:border-primary-800 bg-primary-50/40 dark:bg-primary-950/20'
                                      : 'border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-gray-800/40 hover:bg-white dark:hover:bg-gray-800'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="min-w-0 flex-1">
                                      <div className="text-xs font-bold text-gray-900 dark:text-white leading-tight">{app.name}</div>
                                      {isActive ? (
                                        <div className="text-[10px] text-primary-600 dark:text-primary-400 font-semibold">{totalItemRunningWatts}W continuous load</div>
                                      ) : (
                                        <div className="text-[10px] text-gray-400">{app.hint}</div>
                                      )}
                                    </div>

                                    {/* Stepper */}
                                    <div className="flex items-center rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-0.5 shrink-0 shadow-2xs">
                                      <button
                                        type="button"
                                        onClick={() => handleUpdateAppliance(app.id, 'quantity', current.quantity - 1)}
                                        className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                                      >
                                        <Minus className="h-3 w-3" />
                                      </button>
                                      <input
                                        type="number"
                                        min="0"
                                        max="99"
                                        value={current.quantity}
                                        onFocus={(e) => e.target.select()}
                                        onChange={(e) => handleUpdateAppliance(app.id, 'quantity', e.target.value)}
                                        onBlur={() => handleApplianceFieldBlur(app.id, 'quantity')}
                                        className="w-8 bg-transparent text-center text-xs font-extrabold tabular-nums text-gray-900 dark:text-white outline-none"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleUpdateAppliance(app.id, 'quantity', current.quantity + 1)}
                                        className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                                      >
                                        <Plus className="h-3 w-3" />
                                      </button>
                                    </div>
                                  </div>

                                  {/* Expandable controls for active items */}
                                  {isActive && (
                                    <div className="mt-2.5 border-t border-primary-100 dark:border-primary-900/60 pt-2.5">
                                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                        <div>
                                          <div className="flex items-center justify-between text-[10px] font-bold text-gray-600 dark:text-gray-400">
                                            <span>Rating</span>
                                            <span className="text-primary-600 dark:text-primary-400 tabular-nums">{current.watts || 0} W</span>
                                          </div>
                                          <div className="mt-1">
                                            {app.wattOptions ? (
                                              <select
                                                value={current.watts}
                                                onChange={(e) => handleUpdateAppliance(app.id, 'watts', e.target.value)}
                                                className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-[11px] font-semibold text-gray-800 dark:text-gray-200 outline-none"
                                              >
                                                {app.wattOptions.map((opt) => (
                                                  <option key={opt} value={opt}>
                                                    {opt}W {opt === app.defaultWatts ? '(Std)' : ''}
                                                  </option>
                                                ))}
                                              </select>
                                            ) : (
                                              <input
                                                type="number"
                                                min="1"
                                                value={current.watts}
                                                onChange={(e) => handleUpdateAppliance(app.id, 'watts', e.target.value)}
                                                onBlur={() => handleApplianceFieldBlur(app.id, 'watts')}
                                                className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-1 text-[11px] font-semibold tabular-nums text-gray-800 dark:text-gray-200 outline-none"
                                              />
                                            )}
                                          </div>
                                        </div>

                                        <div>
                                          <div className="flex items-center justify-between text-[10px] font-bold text-amber-700 dark:text-amber-400">
                                            <span className="flex items-center gap-1"><Sun className="h-3 w-3" /> Day hrs</span>
                                            <span className="tabular-nums">{current.dayHours}h</span>
                                          </div>
                                          <input
                                            type="range"
                                            min="0" max="12" step="0.5"
                                            value={current.dayHours}
                                            onChange={(e) => handleUpdateAppliance(app.id, 'dayHours', e.target.value)}
                                            className="mt-1.5 w-full accent-amber-500 h-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 cursor-pointer"
                                          />
                                        </div>

                                        <div>
                                          <div className="flex items-center justify-between text-[10px] font-bold text-indigo-700 dark:text-indigo-400">
                                            <span className="flex items-center gap-1"><BatteryCharging className="h-3 w-3" /> Night hrs</span>
                                            <span className="tabular-nums">{current.nightHours}h</span>
                                          </div>
                                          <input
                                            type="range"
                                            min="0" max="12" step="0.5"
                                            value={current.nightHours}
                                            onChange={(e) => handleUpdateAppliance(app.id, 'nightHours', e.target.value)}
                                            className="mt-1.5 w-full accent-indigo-500 h-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 cursor-pointer"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {filteredAppliances.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 text-center space-y-3">
                      <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                        No preset appliance matching &ldquo;{applianceSearchQuery}&rdquo;
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Add it as a custom appliance with exact wattage and running hours, or clear your search.
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setNewCustomName(applianceSearchQuery.trim());
                            setShowAddCustom(true);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-primary-500 hover:bg-primary-600 px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add &ldquo;{applianceSearchQuery.trim()}&rdquo;
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setApplianceSearchQuery('');
                            setActiveCategory('all');
                          }}
                          className="rounded-xl border border-gray-200 dark:border-gray-700 px-3.5 py-2 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                        >
                          Clear Search
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Reset All Button */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Clear All Appliances to Zero</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column (Live Results & System Sizing Dashboard): 5 Columns on desktop */}
          <div id="sizing-result-card" className="space-y-5 lg:col-span-5 lg:sticky lg:top-24">
            
            {/* System Preferences Card */}
            <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-primary-500" />
                  <h3 className="text-sm font-extrabold text-gray-900 dark:text-white">System Architecture & Preferences</h3>
                </div>
                <span className="text-[11px] font-semibold text-gray-400">Pakistan Market</span>
              </div>

              {/* Shared City / Solar Sunshine Selector (Active in both Bill & Appliances Modes) */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    City / Region ({activeCityObj.sunHours}h Peak Sun)
                  </label>
                  <button
                    type="button"
                    onClick={handleUseMyLocation}
                    disabled={locating}
                    className="inline-flex items-center gap-1 rounded-lg border border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-950/40 px-2 py-0.5 text-[10px] font-bold text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <LocateFixed className="h-3 w-3" />
                    {locating ? 'Detecting…' : 'Use my location'}
                  </button>
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary-500" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs font-bold text-gray-900 dark:text-white outline-none cursor-pointer"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} — {c.sunHours}h Sun ({c.disco})
                      </option>
                    ))}
                  </select>
                </div>
                {locationNote ? (
                  <p className="mt-1 text-[10px] font-semibold text-gray-500 dark:text-gray-400">{locationNote}</p>
                ) : null}
              </div>

              {/* System Type Selector */}
              <div>
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Solar Inverter Type</label>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'hybrid', label: 'Hybrid (Net Meter + Battery)' },
                    { id: 'ongrid', label: 'On-Grid (Net Metering Only)' },
                    { id: 'offgrid', label: 'Off-Grid (Pure Battery)' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        setSystemType(st.id);
                        if (st.id === 'offgrid' && solarCoverage > 100) {
                          setSolarCoverage(100);
                        }
                        setSelectedInverterId('auto');
                      }}
                      className={`rounded-xl px-2 py-2 text-center text-[11px] font-bold transition-all cursor-pointer ${
                        systemType === st.id
                          ? 'bg-primary-500 text-white shadow-xs'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Battery Storage Type & Backup Buffer */}
              {systemType !== 'ongrid' && (
                <div className="space-y-2.5">
                  <div>
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Battery Chemistry</label>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setBatteryType('lithium')}
                        className={`rounded-xl p-2.5 text-left border transition-all cursor-pointer ${
                          batteryType === 'lithium'
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/40 text-primary-900 dark:text-primary-200 font-bold'
                            : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        <div className="text-xs font-extrabold">Lithium LiFePO4</div>
                        <div className="text-[10px] text-gray-500 dark:text-gray-400">10-15 yr life, 6000 cycles</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setBatteryType('tubular')}
                        className={`rounded-xl p-2.5 text-left border transition-all cursor-pointer ${
                          batteryType === 'tubular'
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/40 text-primary-900 dark:text-primary-200 font-bold'
                            : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        <div className="text-xs font-extrabold">Tubular Lead Acid</div>
                        <div className="text-[10px] text-gray-500 dark:text-gray-400">2-3 yr life, low initial cost</div>
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1">
                      <span>Backup Reserve &amp; Cloudy Buffer</span>
                      <span className="text-emerald-700 dark:text-emerald-400 tabular-nums">
                        {batteryType === 'lithium' ? calculations.lithiumKwhRequired : calculations.tubularKwhRequired} kWh gross needed
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { label: '1 Night + 15% Loss', value: 1.15 },
                        { label: '1.5× Cloudy Buffer', value: 1.5 },
                        { label: '2× Extended Backup', value: 2.0 },
                      ].map((buf) => (
                        <button
                          key={buf.value}
                          type="button"
                          onClick={() => setBatteryBackupFactor(buf.value)}
                          className={`rounded-xl px-2 py-1.5 text-[10px] font-bold transition-colors cursor-pointer ${
                            batteryBackupFactor === buf.value
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                          }`}
                        >
                          {buf.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Panel Model & WAPDA Tariff */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    Panel Model / Plate Type ({panelCatalog.allOptions.length} options)
                  </label>
                  <select
                    value={selectedPanelOption?.id || ''}
                    onChange={(e) => setSelectedPanelId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-2.5 py-2 text-xs font-bold text-gray-800 dark:text-gray-200 outline-none cursor-pointer"
                  >
                    {panelCatalog.liveOptions.length > 0 && (
                      <optgroup label={`Live Market Solar Plates (${activeLiveSheet?.date || 'Today'})`}>
                        {panelCatalog.liveOptions.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.displayTitle} ({p.watt}W — Rs. {p.rate}/W)
                          </option>
                        ))}
                      </optgroup>
                    )}
                    <optgroup label="Standard Panel Technologies">
                      {panelCatalog.standardOptions.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.displayTitle} (~Rs. {p.rate}/W)
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  <p className="mt-1 text-[10px] font-semibold text-gray-500 dark:text-gray-400 tabular-nums">
                    {selectedPanelOption?.watt}W × Rs. {activePanelRatePerWatt}/W ={' '}
                    <span className="text-primary-600 dark:text-primary-400 font-bold">
                      Rs. {Math.round(panelWattage * activePanelRatePerWatt).toLocaleString()} / plate
                    </span>
                    {activeLiveSheet?.date ? (
                      <span className="ml-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                        • {activeLiveSheet.date} Sheet
                      </span>
                    ) : null}
                  </p>
                </div>
                <div className="sm:col-span-1">
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Tariff (Rs/kWh)</label>
                  <input
                    type="number"
                    min="1"
                    max="200"
                    value={electricityTariff === 0 ? '' : electricityTariff}
                    onChange={(e) => {
                      const val = e.target.value;
                      setElectricityTariff(val === '' ? 0 : Math.max(0, Number(val)));
                    }}
                    onBlur={() => {
                      if (!electricityTariff || electricityTariff < 1) setElectricityTariff(62);
                    }}
                    className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-2.5 py-2 text-xs font-bold tabular-nums text-gray-800 dark:text-gray-200 outline-none"
                  />
                </div>
              </div>

              {/* Preferred Live Inverter Selector */}
              {calculations.recommendedKw > 0 && compatibleInverters.length > 0 && (
                <div>
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    Inverter Brand / Model (Live Rates)
                  </label>
                  <select
                    value={
                      compatibleInverters.some((x) => x.id === selectedInverterId)
                        ? selectedInverterId
                        : 'auto'
                    }
                    onChange={(e) => setSelectedInverterId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-2.5 py-2 text-xs font-bold text-gray-800 dark:text-gray-200 outline-none cursor-pointer"
                  >
                    <option value="auto">
                      Auto Best Match — {compatibleInverters[0]?.title} [{compatibleInverters[0]?.isThreePhase ? '3-Phase' : '1-Phase'}] (Rs. {Math.round(compatibleInverters[0]?.rate || 0).toLocaleString()})
                    </option>
                    {compatibleInverters.map((inv) => (
                      <option key={inv.id} value={inv.id}>
                        {inv.title} — {inv.invKw}kW [{inv.isThreePhase ? '3-Phase' : '1-Phase'}] (Rs. {Math.round(inv.rate).toLocaleString()})
                      </option>
                    ))}
                  </select>
                  {calculations.recommendedKw > 5 && systemType !== 'offgrid' && !liveBom.matchedInverterIsThreePhase && (
                    <p className="mt-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      Note: Selected inverter is Single-Phase. DISCOs require a 3-phase meter &amp; 3-phase inverter for net metering above 5 kW.
                    </p>
                  )}
                </div>
              )}

              {/* Mounting Structure Type (Synced with Daily Structure Sheet) */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-gray-700 dark:text-gray-300">
                  <span>Mounting Structure Style</span>
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Live Structure Rates</span>
                </div>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setStructureMountStyle('standard_frame')}
                    className={`rounded-xl p-2 text-left border transition-all cursor-pointer ${
                      structureMountStyle === 'standard_frame'
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/40 text-primary-900 dark:text-primary-200 font-bold'
                        : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className="text-xs font-extrabold">14-Gauge L2 / L3</div>
                    <div className="text-[10px] text-gray-500 dark:text-gray-400">L2 Rs 4k–5.5k • L3 Rs 7k</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStructureMountStyle('elevated_girder')}
                    className={`rounded-xl p-2 text-left border transition-all cursor-pointer ${
                      structureMountStyle === 'elevated_girder'
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/40 text-primary-900 dark:text-primary-200 font-bold'
                        : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className="text-xs font-extrabold">Elevated Mughal Girder</div>
                    <div className="text-[10px] text-gray-500 dark:text-gray-400">Rs 435/ft + 14G C-Channel</div>
                  </button>
                </div>
              </div>
            </div>

            {/* Sizing & Recommendation Result Card */}
            <div className="rounded-3xl border-2 border-primary-500 bg-gradient-to-b from-primary-950 via-gray-900 to-gray-950 p-6 text-white shadow-xl shadow-primary-950/20">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary-400">
                    Recommended Sizing
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {calculations.recommendedKw > 0
                      ? `${calculations.recommendedKw} kW System`
                      : '0 kW System'}
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/20 border border-primary-400/30 text-primary-400">
                  <Sun className="h-6 w-6" />
                </div>
              </div>

              {/* Load Metrics Grid */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 tabular-nums">
                <div className="rounded-2xl bg-white/5 p-3 border border-white/10">
                  <div className="text-[11px] text-gray-400 flex items-center gap-1">
                    <Zap className="h-3.5 w-3.5 text-amber-400" /> {calculationMode === 'bill' ? 'Est. Avg Load' : 'Continuous Load'}
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-black text-white">
                    {calculations.totalRunningWatts.toLocaleString()} <span className="text-xs font-medium text-gray-400">W</span>
                  </div>
                  <div className="text-[10px] text-gray-400">
                    {calculationMode === 'bill'
                      ? 'Estimated from bill — verify in Appliances'
                      : `(${calculations.totalRunningKw} kW active${calculations.totalConnectedWatts > calculations.totalRunningWatts ? ` · ${(calculations.totalConnectedWatts / 1000).toFixed(1)} kW max` : ''})`}
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 p-3 border border-white/10">
                  <div className="text-[11px] text-gray-400 flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5 text-rose-400" /> Peak Surge Load
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-black text-rose-300">
                    {calculations.totalSurgeKva} <span className="text-xs font-medium text-gray-400">kVA</span>
                  </div>
                  <div className="text-[10px] text-gray-400">
                    {calculationMode === 'bill' ? 'Bill mode estimate (non-binding)' : 'Compressor / motor startup'}
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 p-3 border border-white/10">
                  <div className="text-[11px] text-gray-400 flex items-center gap-1">
                    <BarChart3 className="h-3.5 w-3.5 text-emerald-400" /> Daily Units
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-black text-emerald-300">
                    {calculations.totalDailyKwh} <span className="text-xs font-medium text-gray-400">kWh/day</span>
                  </div>
                  <div className="text-[10px] text-gray-400">
                    System output: ~{calculations.systemDailyGenKwh} kWh/day
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 p-3 border border-white/10">
                  <div className="text-[11px] text-gray-400 flex items-center gap-1">
                    <DollarSign className="h-3.5 w-3.5 text-primary-400" /> Est. Monthly Savings
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-black text-primary-300">
                    {formatPrice(calculations.monthlyBillSavedPk)}
                  </div>
                  <div className="text-[10px] text-gray-400">
                    ~{calculations.systemMonthlyGenUnits} u/mo × Rs {safeTariff}
                    {systemType === 'offgrid' ? ' (capped at bill)' : ''}
                  </div>
                </div>
              </div>

              {/* Category Load Mix (Appliances Mode) */}
              {calculationMode === 'appliances' && calculations.totalConnectedWatts > 0 && (
                <div className="mt-3 px-1 text-[11px] text-gray-400 flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                  <span className="font-bold text-gray-300">Load Mix:</span>
                  {APPLIANCE_CATEGORIES.filter((c) => (calculations.categoryBreakdown[c.id] || 0) > 0)
                    .sort((a, b) => (calculations.categoryBreakdown[b.id] || 0) - (calculations.categoryBreakdown[a.id] || 0))
                    .map((c, idx) => {
                      const pct = Math.round(((calculations.categoryBreakdown[c.id] || 0) / calculations.totalConnectedWatts) * 100);
                      return (
                        <React.Fragment key={c.id}>
                          {idx > 0 && <span aria-hidden="true">·</span>}
                          <span>
                            {c.name.split('&')[0].trim()} <strong className="text-gray-200">{pct}%</strong>
                          </span>
                        </React.Fragment>
                      );
                    })}
                </div>
              )}

              {/* Hardware Bill of Materials (BOM) */}
              <div className="mt-4 space-y-2.5 rounded-2xl bg-white/5 p-4 border border-white/10 text-xs tabular-nums">
                <div className="font-bold text-white uppercase tracking-wider text-[11px] border-b border-white/10 pb-2">
                  System Hardware Requirements:
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-gray-300 flex items-center gap-1.5 truncate">
                    <Sun className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{selectedPanelOption?.displayTitle || `${panelWattage}W Panels`}:</span>
                  </span>
                  <span className="font-extrabold text-white text-sm shrink-0">
                    {calculations.numberOfPanels} Plates ({calculations.totalPanelCapacityActualKw} kW)
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-gray-300 flex items-center gap-1.5 shrink-0">
                    <Zap className="h-3.5 w-3.5 text-primary-400" /> Recommended Inverter:
                  </span>
                  <span className="font-extrabold text-white text-xs sm:text-sm text-right truncate">
                    {calculations.recommendedKw > 0 ? liveBom.matchedInverterTitle : '—'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-300 flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-sky-400" /> Rooftop Space Needed:
                  </span>
                  <span className="font-extrabold text-white text-sm">
                    {calculations.recommendedKw > 0 ? `~${calculations.rooftopAreaSqFt} Sq. Ft.` : '—'}
                  </span>
                </div>

                {systemType !== 'ongrid' && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-300 flex items-center gap-1.5 shrink-0">
                      <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" /> Battery Storage:
                    </span>
                    <span className="font-extrabold text-white text-xs sm:text-sm text-right truncate">
                      {calculations.recommendedKw <= 0 ? '—' : liveBom.matchedBatterySummary}
                    </span>
                  </div>
                )}
              </div>

              {/* Turnkey Estimated Cost & Payback + Expandable Itemized BOM */}
              <div className="mt-4 rounded-2xl bg-gradient-to-r from-primary-600/30 to-emerald-600/30 p-4 border border-primary-400/30 tabular-nums">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-primary-300">
                      Estimated Turnkey Budget (Live BOM)
                    </div>
                    <div className="mt-1 text-lg sm:text-xl font-black text-white">
                      {calculations.recommendedKw > 0
                        ? `${formatPrice(calculations.estimatedSystemCostMin)} - ${formatPrice(calculations.estimatedSystemCostMax)}`
                        : '—'}
                    </div>
                    {calculations.recommendedKw > 0 && (
                      <div className="text-[11px] text-primary-200/90 font-semibold mt-0.5">
                        Preliminary Estimate Total: {formatPrice(calculations.bomFinalTotal)} (Valid 7 Days)
                      </div>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      ROI Payback
                    </div>
                    <div className="mt-1 text-lg sm:text-xl font-black text-emerald-300">
                      {calculations.recommendedKw > 0 ? `~${calculations.paybackYears} Years` : '—'}
                    </div>
                  </div>
                </div>

                {calculations.recommendedKw > 0 && liveBom.lineItems.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-white/15">
                    <button
                      type="button"
                      onClick={() => setShowBomBreakdown((v) => !v)}
                      className="w-full flex items-center justify-between text-xs font-bold text-primary-200 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>View Itemized Cost Breakdown ({liveBom.lineItems.length} items)</span>
                      {showBomBreakdown ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>

                    {showBomBreakdown && (
                      <div className="mt-2.5 space-y-1.5 text-[11px] max-h-64 overflow-y-auto pr-1">
                        {liveBom.lineItems.map((row) => (
                          <div key={row.product} className="flex items-start justify-between gap-2 py-1 border-b border-white/10 last:border-b-0">
                            <div className="min-w-0">
                              <div className="font-bold text-white">
                                {row.product} <span className="text-gray-400 font-normal">({row.qty})</span>
                              </div>
                              <div className="text-[10px] text-gray-300/80 line-clamp-1">{row.description}</div>
                            </div>
                            <div className="font-extrabold text-white shrink-0">
                              {row.displayPrice ? row.displayPrice : `Rs. ${Math.round(row.total).toLocaleString()}`}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* End-of-Card Send & Download Quotation Options */}
              <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-primary-300">
                      Get Quotation — Send or Download
                    </div>
                    <p className="text-[11px] text-gray-400">
                      Choose where to send this quotation or how to download it.
                    </p>
                  </div>
                </div>

                {/* How to Download / Save */}
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3 space-y-2">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                    <Download className="h-3 w-3" /> How to Download &amp; Save
                  </div>
                  <button
                    id="download-quotation-pdf-btn"
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={pdfBusy || calculations.recommendedKw <= 0}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-extrabold text-white transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      quoteHighlight
                        ? 'bg-amber-500 hover:bg-amber-600 ring-4 ring-amber-300/60 shadow-lg animate-pulse'
                        : 'bg-amber-500 hover:bg-amber-600 shadow-md shadow-amber-500/20'
                    }`}
                  >
                    <Download className="h-4 w-4" />
                    <span>{pdfBusy ? 'Preparing PDF…' : 'Download Cost Estimate PDF'}</span>
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      disabled={calculations.recommendedKw <= 0}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 py-2 text-xs font-bold text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handlePrint}
                      disabled={calculations.recommendedKw <= 0}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 py-2 text-xs font-bold text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print / Save PDF</span>
                    </button>
                  </div>
                </div>

                {/* Where to Send */}
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3 space-y-2">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                    <Send className="h-3 w-3" /> Where to Send Quotation
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={calculations.recommendedKw <= 0 || pdfBusy}
                      onClick={() => handleWhatsAppAction('whatsapp_share')}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 px-3 text-xs font-extrabold text-white shadow-sm shadow-emerald-600/20 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Send via WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={openQuotationHub}
                      disabled={calculations.recommendedKw <= 0}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 py-2.5 px-3 text-xs font-bold text-white transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                      <span>Specific Number / Desk</span>
                    </button>
                  </div>

                  {onNavigate && (
                    <button
                      type="button"
                      onClick={handleSendToInstallTeam}
                      disabled={calculations.recommendedKw <= 0}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 py-2.5 text-xs font-bold text-white transition-all cursor-pointer disabled:opacity-50"
                    >
                      <ShieldCheck className="h-4 w-4 text-primary-300" />
                      <span>Send Quote &amp; BOM to Turnkey Installation Team</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onSelectCategory) {
                      onSelectCategory({ query: calculations.recommendedKw > 0 ? `${calculations.recommendedKw}kW` : '' });
                    } else if (onNavigate) {
                      onNavigate('home');
                    }
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 hover:bg-primary-600 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-all cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                  <span>
                    {calculations.recommendedKw > 0
                      ? `Browse ${calculations.recommendedKw}kW Equipment Marketplace`
                      : 'Browse Solar Equipment Marketplace'}
                  </span>
                </button>
              </div>
            </div>

            {/* Advice & Guidelines for Pakistan */}
            <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-xs">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                <Info className="h-4 w-4 text-primary-500" /> Engineering Guidelines for Pakistan
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Net Metering (3-Phase):</strong> DISCOs (LESCO, IESCO, K-Electric) require a 3-phase green meter &amp; 3-phase inverter above 5 kW (&gt;5 kW).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Inverter ACs:</strong> Dual-inverter ACs reduce steady running load from 1,800W down to ~600W-800W after room temperature stabilizes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Water Motors:</strong> Run 1HP/1.5HP motors between 11:00 AM and 2:00 PM to power them directly from free daytime solar.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* CLEAN LIGHT-MODE PRINTABLE COST ESTIMATE (shown only on window.print()) */}
      {calculations.recommendedKw > 0 && (
        <section className="hidden print:block max-w-4xl mx-auto p-4 text-gray-900 bg-white">
          <div className="flex items-start justify-between border-b-2 border-gray-800 pb-3">
            <div>
              <h2 className="text-xl font-black text-gray-900">SellSolar.pk — Solar Cost Estimate</h2>
              <p className="text-xs text-gray-600">Islamabad, Pakistan · Helpline / WhatsApp: 0308-3888043 · info@sellsolar.pk</p>
            </div>
            <div className="text-right text-xs">
              <div className="font-bold text-gray-900">
                {calculations.recommendedKw} kW {systemType.toUpperCase()} System
              </div>
              <div className="text-gray-600">Date: {new Date().toLocaleDateString('en-GB')}</div>
              <div className="font-semibold text-amber-800">Valid for 7 Days</div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2 border border-gray-300 bg-gray-50 p-2.5 text-xs">
            <div>
              <div className="text-[10px] font-bold uppercase text-gray-500">City / Region</div>
              <div className="font-bold text-gray-900">{activeCityObj?.name || selectedCity}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase text-gray-500">Tariff</div>
              <div className="font-bold text-gray-900">Rs. {safeTariff}/kWh</div>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase text-gray-500">Est. Monthly Savings</div>
              <div className="font-bold text-gray-900">
                {formatPrice(calculations.monthlyBillSavedPk)} (~{calculations.systemMonthlyGenUnits} u/mo)
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase text-gray-500">Est. Payback</div>
              <div className="font-bold text-gray-900">~{calculations.paybackYears} Years</div>
            </div>
          </div>

          {(quoteName || quotePhone || quoteAddress) && (
            <div className="mt-2.5 border border-gray-200 p-2 text-xs text-gray-800">
              {quoteName ? <span className="mr-4"><strong>Prepared For:</strong> {quoteName}</span> : null}
              {quotePhone ? <span className="mr-4"><strong>Phone:</strong> {quotePhone}</span> : null}
              {quoteAddress ? <span><strong>Address:</strong> {quoteAddress}</span> : null}
            </div>
          )}

          <table className="mt-3 w-full border-collapse border border-gray-300 text-xs">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border border-gray-300 px-2 py-1.5 text-center w-10">#</th>
                <th className="border border-gray-300 px-2 py-1.5">Product</th>
                <th className="border border-gray-300 px-2 py-1.5">Description</th>
                <th className="border border-gray-300 px-2 py-1.5 text-center">Qty</th>
                <th className="border border-gray-300 px-2 py-1.5 text-right">Unit (Rs.)</th>
                <th className="border border-gray-300 px-2 py-1.5 text-right">Total (Rs.)</th>
              </tr>
            </thead>
            <tbody>
              {liveBom.lineItems.map((row, idx) => (
                <tr key={row.product} className={idx % 2 === 1 ? 'bg-gray-50/70' : 'bg-white'}>
                  <td className="border border-gray-300 px-2 py-1 text-center">{idx + 1}</td>
                  <td className="border border-gray-300 px-2 py-1 font-bold">{row.product}</td>
                  <td className="border border-gray-300 px-2 py-1">{row.description}</td>
                  <td className="border border-gray-300 px-2 py-1 text-center">{row.qty}</td>
                  <td className="border border-gray-300 px-2 py-1 text-right">
                    {row.displayPrice ? row.displayPrice : Math.round(row.unitPrice).toLocaleString()}
                  </td>
                  <td className="border border-gray-300 px-2 py-1 text-right font-bold">
                    {row.displayPrice ? row.displayPrice : Math.round(row.total).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-3 flex items-start justify-between gap-6">
            <div className="flex-1 border border-gray-200 bg-gray-50 p-2.5 text-[11px] text-gray-700 space-y-1">
              <div className="font-bold text-gray-900">Estimate Terms &amp; Disclaimer</div>
              <div>• Validity: 7 days from issue date subject to live USD/PKR &amp; stock availability.</div>
              <div>• Warranty: Tier-1 Panels (12-yr product / 25-yr output); Inverter &amp; Battery per OEM warranty.</div>
              <div>• Disclaimer: This is a preliminary cost estimate only and does not constitute a firm offer. The final cable and structure scope will be confirmed after a physical site survey.</div>
            </div>
            <div className="w-60 border border-gray-300 text-xs">
              <div className="flex justify-between px-3 py-1.5 border-b border-gray-300">
                <span className="font-semibold">Subtotal</span>
                <span>{formatPrice(liveBom.subtotal)}</span>
              </div>
              <div className="flex justify-between px-3 py-2 bg-gray-100 font-black text-sm">
                <span>Estimated Total</span>
                <span>{formatPrice(liveBom.finalTotal)}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MOBILE STICKY BOTTOM SUMMARY BAR */}
      <div className="fixed bottom-14 left-0 right-0 z-40 lg:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 p-3 shadow-lg print:hidden">
        <div className="flex items-center justify-between gap-3 container-page">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="text-[11px] font-bold text-gray-500 uppercase">System:</span>
              <span className="text-base font-black text-primary-600 dark:text-primary-400">
                {calculations.recommendedKw > 0 ? `${calculations.recommendedKw} kW` : '—'}
              </span>
              <span className="text-[10px] font-bold text-gray-500 uppercase">
                ({systemType.toUpperCase()})
              </span>
            </div>
            <div className="text-[11px] font-extrabold text-gray-900 dark:text-white truncate tabular-nums">
              {calculations.recommendedKw > 0 ? (
                <>{formatPrice(calculations.estimatedSystemCostMin)} - {formatPrice(calculations.estimatedSystemCostMax)}</>
              ) : (
                'Select bill or load'
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openQuotationHub}
              disabled={calculations.recommendedKw <= 0}
              className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Get Quotation</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('sizing-result-card');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-3 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-xs font-extrabold shadow-xs flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>Sizing</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {quoteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Get Solar Quotation"
          onClick={() => !pdfBusy && setQuoteModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs print:hidden"
        >
          {quoteModalStep === 'options' ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-gray-900 dark:text-white">Get Your Solar Cost Estimate</h3>
                  <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                    Choose how to download your preliminary estimate or where to send it.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuoteModalOpen(false)}
                  aria-label="Close quotation options"
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Quick System Summary Strip */}
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                <span className="font-extrabold text-amber-950 dark:text-amber-200">
                  {calculations.recommendedKw} kW {systemType.toUpperCase()} · {calculations.numberOfPanels} Plates
                </span>
                <span className="font-black text-amber-700 dark:text-amber-300">
                  {formatPrice(calculations.bomFinalTotal)}
                </span>
              </div>

              {/* Mandatory Contact Details Status Bar */}
              <div
                className={`rounded-xl px-3.5 py-2.5 border flex items-center justify-between gap-3 text-xs ${
                  hasCompleteQuoteContact
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60'
                    : 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/60'
                }`}
              >
                <div className="min-w-0">
                  {hasCompleteQuoteContact ? (
                    <>
                      <div className="font-bold text-emerald-800 dark:text-emerald-300 truncate">
                        {effectiveQuoteName} · {effectiveQuotePhone}
                      </div>
                      <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400/80 truncate">
                        {effectiveQuoteAddress}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="font-bold text-rose-800 dark:text-rose-300">
                        Contact No &amp; Address Required *
                      </div>
                      <div className="text-[11px] text-rose-700/80 dark:text-rose-400/80">
                        Required before viewing PDF estimate, downloading, copying, printing, or sending on WhatsApp.
                      </div>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => openMandatoryContactForm('options')}
                  className="shrink-0 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-2.5 py-1.5 text-[11px] font-bold text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                >
                  {hasCompleteQuoteContact ? 'Edit Info' : 'Add Contact *'}
                </button>
              </div>

              {/* Option Group 1: How to Download / Save */}
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 p-3.5 space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                  <Download className="h-3.5 w-3.5 text-amber-500" />
                  1. How to Download &amp; Save
                </div>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={pdfBusy}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Download className="h-4 w-4" />
                  <span>{pdfBusy ? 'Preparing PDF…' : 'Download Cost Estimate PDF'}</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5 text-gray-500" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-xs font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5 text-gray-500" />
                    <span>Print / Save PDF</span>
                  </button>
                </div>
              </div>

              {/* Option Group 2: Where to Send */}
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 p-3.5 space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                  <Send className="h-3.5 w-3.5 text-emerald-500" />
                  2. Where to Send Quotation
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 mb-1">
                    Recipient WhatsApp Number (optional — your contact no above is required)
                  </label>
                  <input
                    type="tel"
                    value={targetWhatsAppPhone}
                    onChange={(e) => setTargetWhatsAppPhone(e.target.value)}
                    placeholder="e.g. 0300-1234567 (leave blank to pick contact in WhatsApp)"
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-xs font-semibold text-gray-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  disabled={pdfBusy}
                  onClick={() => handleWhatsAppAction('whatsapp_custom')}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>
                    {normalizedTargetWa.length >= 11
                      ? `Send Full BOM on WhatsApp to ${targetWhatsAppPhone.trim()}`
                      : 'Send Full BOM on WhatsApp (Choose Contact)'}
                  </span>
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={pdfBusy}
                    onClick={() => handleWhatsAppAction('whatsapp_desk')}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 text-xs font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>SellSolar WhatsApp Desk</span>
                  </button>
                  {onNavigate && (
                    <button
                      type="button"
                      onClick={handleSendToInstallTeam}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-950/30 px-3 py-2 text-xs font-bold text-primary-800 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>Send Quote &amp; BOM</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : quoteModalStep === 'pdf_view' ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl overflow-hidden"
            >
              {/* PDF View Top Status & Action Header */}
              <div className="p-4 sm:px-5 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/95 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Quotation Saved ({readyQuoteMeta.channel})
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-mono text-[10px] font-bold">
                      {readyQuoteMeta.ref}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-gray-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                    <Eye className="h-4 w-4 text-amber-500 shrink-0" />
                    <span>Official Cost Estimate PDF View</span>
                  </h3>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {(readyQuoteMeta.action === 'whatsapp_share' ||
                    readyQuoteMeta.action === 'whatsapp_custom' ||
                    readyQuoteMeta.action === 'whatsapp_desk') && (
                    <a
                      href={readyQuoteMeta.waHref || openWhatsAppPickerHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>{readyQuoteMeta.waLabel || 'Open WhatsApp & Send'}</span>
                    </a>
                  )}

                  {readyQuoteMeta.action === 'install_team' && onNavigate && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuoteModalOpen(false);
                        onNavigate('install');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer"
                    >
                      <span>Continue to Install Form</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}

                  {readyQuoteMeta.action === 'print' && (
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof window !== 'undefined' && typeof window.print === 'function') {
                          window.print();
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-xs font-bold text-gray-800 dark:text-gray-200 hover:bg-gray-100 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print Now</span>
                    </button>
                  )}

                  {readyQuoteMeta.action === 'copy_summary' && (
                    <button
                      type="button"
                      onClick={() => copySummaryToClipboard(quotationSummaryText)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{copied ? 'Summary Copied!' : 'Copy Summary'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={pdfBusy}
                    onClick={() => triggerPdfDownloadFromView()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>
                      {pdfBusy
                        ? 'Preparing PDF…'
                        : readyQuoteMeta.pdfDownloaded
                        ? 'Download PDF Again'
                        : 'Download PDF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setQuoteModalOpen(false)}
                    aria-label="Close PDF view"
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-800 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* A4-Style Live PDF Preview Document */}
              <div className="flex-1 overflow-y-auto bg-gray-100 dark:bg-gray-950 p-3 sm:p-5">
                <div className="mx-auto max-w-2xl rounded-xl border border-gray-300 bg-white text-gray-900 shadow-sm p-4 sm:p-6 space-y-4">
                  {/* Top Company + Estimate Meta Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="border border-gray-300 p-3 space-y-1">
                      <div><strong className="text-gray-600">Company Name:</strong> SellSolar.pk</div>
                      <div><strong className="text-gray-600">Office Location:</strong> Islamabad, Pakistan</div>
                      <div><strong className="text-gray-600">Helpline / WA:</strong> 0308-3888043</div>
                      <div><strong className="text-gray-600">Email ID:</strong> info@sellsolar.pk</div>
                      <div><strong className="text-gray-600">Website:</strong> https://sellsolar.pk</div>
                    </div>
                    <div className="border border-gray-300 p-3 flex flex-col justify-between space-y-2">
                      <div className="flex items-center gap-2.5 border-b border-gray-200 pb-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-500 text-white font-black text-xs shrink-0">
                          SS
                        </div>
                        <div>
                          <div className="font-black text-sm text-gray-900 leading-tight">SellSolar.pk</div>
                          <div className="text-[10px] text-gray-500">Solar Marketplace &amp; Live Rates</div>
                        </div>
                      </div>
                      <div className="space-y-1 text-[11px]">
                        <div className="flex justify-between">
                          <span className="font-bold text-gray-600">Estimate Ref:</span>
                          <span className="font-mono font-bold text-gray-900">{readyQuoteMeta.ref}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-bold text-gray-600">Issue Date:</span>
                          <span>{new Date(readyQuoteMeta.createdAt || Date.now()).toLocaleDateString('en-GB')}</span>
                        </div>
                        <div className="flex justify-between text-amber-700 font-bold">
                          <span>Valid Until (7 Days):</span>
                          <span>
                            {new Date(
                              (readyQuoteMeta.createdAt ? new Date(readyQuoteMeta.createdAt).getTime() : Date.now()) +
                                7 * 24 * 60 * 60 * 1000
                            ).toLocaleDateString('en-GB')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Plum Banner */}
                  <div className="bg-[#7c5366] text-white px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                    <span>COST ESTIMATE / PRELIMINARY QUOTATION</span>
                    <span>{calculations.recommendedKw} kW {systemType.toUpperCase()} System</span>
                  </div>

                  {/* Prepared For Box */}
                  <div className="border border-gray-200 bg-gray-50 p-3 text-xs space-y-1.5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <span className="font-bold text-gray-600">Prepared For: </span>
                        <span className="font-extrabold text-gray-900">{readyQuoteMeta.customerName || effectiveQuoteName}</span>
                      </div>
                      <div>
                        <span className="font-bold text-gray-600">Phone: </span>
                        <span className="font-mono font-bold text-gray-900">{readyQuoteMeta.customerPhone || effectiveQuotePhone}</span>
                      </div>
                      <div>
                        <span className="font-bold text-gray-600">City: </span>
                        <span className="font-bold text-gray-900">{activeCityObj?.name || selectedCity}</span>
                      </div>
                    </div>
                    <div>
                      <span className="font-bold text-gray-600">Site Address: </span>
                      <span className="text-gray-900">{readyQuoteMeta.customerAddress || effectiveQuoteAddress}</span>
                    </div>
                  </div>

                  {/* Highlights Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 border border-amber-200 bg-amber-50/80 divide-y sm:divide-y-0 sm:divide-x divide-amber-200 text-[11px]">
                    <div className="p-2">
                      <div className="font-bold uppercase text-[9px] text-amber-800">WAPDA / KE Tariff</div>
                      <div className="font-extrabold text-gray-900">Rs. {safeTariff}/kWh</div>
                    </div>
                    <div className="p-2">
                      <div className="font-bold uppercase text-[9px] text-amber-800">Est. Generation</div>
                      <div className="font-extrabold text-gray-900">~{calculations.systemMonthlyGenUnits.toLocaleString()} units/mo</div>
                    </div>
                    <div className="p-2">
                      <div className="font-bold uppercase text-[9px] text-amber-800">Est. Monthly Savings</div>
                      <div className="font-extrabold text-gray-900">{formatPrice(calculations.monthlyBillSavedPk)}/mo</div>
                    </div>
                    <div className="p-2">
                      <div className="font-bold uppercase text-[9px] text-amber-800">Est. Payback Period</div>
                      <div className="font-extrabold text-gray-900">~{calculations.paybackYears} Years</div>
                    </div>
                  </div>

                  {/* Itemized BOM Table */}
                  <div className="overflow-x-auto border border-gray-300">
                    <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                        <tr className="bg-[#7c5366] text-white font-bold">
                          <th className="p-2 text-center w-9">#</th>
                          <th className="p-2">PRODUCT</th>
                          <th className="p-2">DESCRIPTION</th>
                          <th className="p-2 text-center">QTY</th>
                          <th className="p-2 text-right">UNIT PRICE</th>
                          <th className="p-2 text-right">TOTAL</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {liveBom.lineItems.map((item, idx) => (
                          <tr key={`${item.product}-${idx}`} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                            <td className="p-2 text-center text-gray-500">{idx + 1}</td>
                            <td className="p-2 font-bold text-gray-900 whitespace-nowrap">{item.product}</td>
                            <td className="p-2 text-gray-700">{item.description}</td>
                            <td className="p-2 text-center whitespace-nowrap">{item.qty}</td>
                            <td className="p-2 text-right whitespace-nowrap">
                              {item.displayPrice ? item.displayPrice : Math.round(item.unitPrice || 0).toLocaleString()}
                            </td>
                            <td className="p-2 text-right font-bold text-gray-900 whitespace-nowrap">
                              {item.displayPrice ? item.displayPrice : Math.round(item.total || 0).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Bottom Terms + Estimated Total */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                    <div className="sm:col-span-2 border border-gray-200 bg-gray-50 p-3 text-gray-600 space-y-1">
                      <div className="font-bold text-gray-800 text-[10px] uppercase">Estimate Terms, Warranty &amp; Disclaimer</div>
                      <p>• Validity: Estimate valid for 7 days subject to live stock &amp; USD/PKR rate.</p>
                      <p>• Warranty: Tier-1 PV panels (12-yr product / 25-yr linear); Inverter/Battery per brand policy.</p>
                      <p>• Disclaimer: Preliminary cost estimate only; final cable and structure scope confirmed after physical site survey.</p>
                    </div>
                    <div className="border border-gray-300 flex flex-col justify-between">
                      <div className="flex justify-between px-3 py-2 border-b border-gray-200 font-bold text-gray-700">
                        <span>SUBTOTAL</span>
                        <span>{formatPrice(liveBom.subtotal)}</span>
                      </div>
                      <div className="flex justify-between px-3 py-2.5 bg-gray-100 font-black text-gray-900 text-xs">
                        <span>ESTIMATED TOTAL</span>
                        <span>{formatPrice(liveBom.finalTotal)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Back Link */}
              <div className="px-5 py-2.5 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setQuoteModalStep('options')}
                  className="font-bold text-primary-600 dark:text-primary-400 hover:underline cursor-pointer"
                >
                  ← Back to all quotation options
                </button>
                <span className="text-[11px] text-gray-500">
                  Saved in SellSolar Admin Quotations &amp; Alerts
                </span>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleConfirmDownloadPdf}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-2xl space-y-4"
            >
              <div>
                <button
                  type="button"
                  disabled={pdfBusy}
                  onClick={() => {
                    setQuoteError('');
                    setQuoteModalStep('options');
                  }}
                  className="mb-2 text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline cursor-pointer"
                >
                  ← Back to send / download options
                </button>
                <h3 className="text-lg font-black text-gray-900 dark:text-white">
                  {pendingQuoteAction === 'whatsapp_share' ||
                  pendingQuoteAction === 'whatsapp_custom' ||
                  pendingQuoteAction === 'whatsapp_desk'
                    ? 'Enter Contact Details to View PDF & Send Quotation'
                    : pendingQuoteAction === 'copy_summary'
                    ? 'Enter Contact Details to Copy & View PDF'
                    : pendingQuoteAction === 'print'
                    ? 'Enter Contact Details to View & Print PDF'
                    : pendingQuoteAction === 'install_team'
                    ? 'Enter Contact Details to View PDF & Request Install'
                    : pendingQuoteAction === 'options'
                    ? 'Your Contact Details for Quotation'
                    : 'Download Cost Estimate PDF'}
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Name, mobile / WhatsApp number, and installation address are mandatory for every quotation option &amp; PDF view.
                </p>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    autoFocus
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    placeholder="e.g. Muhammad Ali"
                    required
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-primary-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    value={quotePhone}
                    onChange={(e) => setQuotePhone(e.target.value)}
                    placeholder="e.g. 0300-1234567"
                    required
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-primary-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Site Address / Area *
                  </label>
                  <input
                    type="text"
                    value={quoteAddress}
                    onChange={(e) => setQuoteAddress(e.target.value)}
                    placeholder="e.g. House 14, DHA Phase 6, Lahore"
                    required
                    className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-primary-500 focus:outline-none"
                  />
                </div>
                {quoteError ? (
                  <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{quoteError}</p>
                ) : null}
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={pdfBusy}
                  onClick={() => setQuoteModalOpen(false)}
                  className="rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-2 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={pdfBusy}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs cursor-pointer disabled:opacity-60"
                >
                  {pendingQuoteAction === 'whatsapp_share' ||
                  pendingQuoteAction === 'whatsapp_custom' ||
                  pendingQuoteAction === 'whatsapp_desk' ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>View PDF &amp; Continue to WhatsApp</span>
                    </>
                  ) : pendingQuoteAction === 'copy_summary' ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Copy &amp; View PDF</span>
                    </>
                  ) : pendingQuoteAction === 'print' ? (
                    <>
                      <Printer className="h-3.5 w-3.5" />
                      <span>View PDF &amp; Print</span>
                    </>
                  ) : pendingQuoteAction === 'install_team' ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>View PDF &amp; Continue</span>
                    </>
                  ) : pendingQuoteAction === 'options' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Save Contact Details</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      <span>{pdfBusy ? 'Generating...' : 'Download & View PDF'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

    </div>
  );
}
