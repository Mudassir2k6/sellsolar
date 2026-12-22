import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const BLOG_CATEGORIES = [
  'Buying Guides',
  'Technical',
  'Net Metering',
  'Market Rates',
  'Installation',
  'News',
];

export const BLOG_STORAGE_KEY = 'sellsolar_blog_posts';

export const DEFAULT_BLOG_POSTS = [
  {
    id: 'seed-blog-1',
    title: 'Tier-1 Solar Panels in Pakistan: Longi vs Jinko vs Canadian Solar',
    slug: 'tier-1-solar-panels-pakistan-longi-jinko-canadian',
    category: 'Buying Guides',
    read_time: '6 min read',
    published_at: '2026-05-10T00:00:00.000Z',
    author: 'Engr. Haris Tariq',
    summary:
      'A detailed breakdown of efficiency ratings, temperature coefficients, and degradation curves for Pakistan’s hottest summer climates.',
    content: `### Comparing the Top 3 Tier-1 Modules in Pakistan

When purchasing solar panels in Pakistan, choosing a Tier-1 BloombergNEF manufacturer ensures genuine cell quality, verified warranty backing, and superior performance during scorching 45°C+ summer days.

### 1. LONGi Hi-MO X10 (645W Bifacial HPBC 2.0)
- Uses TaiRay wafer technology with back-contact cell architecture and anti-dust glass coating.
- Excellent temperature coefficient (-0.26%/°C), losing less wattage on Lahore, Multan, and Jacobabad rooftops in June–July.
- Best suited for premium residential installs with tight roof space.

### 2. Jinko Tiger Neo N-Type TOPCon (585W – 645W)
- Widely stocked across Hall Road, Regal Chowk, and Islamabad distributors with quick barcode verification.
- Strong bifacial gain (up to 15–20% extra yield over white/reflective roofs and elevated L2/L3 structures).
- Balanced price-per-watt and 30-year linear power warranty.

### 3. Canadian Solar TopBiHiKu / HJT (590W – 710W)
- Heavy-duty dual-glass frame engineered for high wind zones and coastal humidity in Karachi and Gwadar.
- HJT 630W and 710W series deliver ultra-low annual degradation (under 0.35% per year after Year 1).

### Buyer Verification Tip
Always scan the barcode embedded beneath the front glass before paying and verify it on the SellSolar Tier-1 Verification Portal to avoid B-grade or tampered stickers.`,
    is_published: true,
    cover_image_url: '',
  },
  {
    id: 'seed-blog-2',
    title: 'Net Metering in Pakistan: Complete Step-by-Step Guide (2026)',
    slug: 'net-metering-pakistan-complete-guide-2026',
    category: 'Net Metering',
    read_time: '8 min read',
    published_at: '2026-04-15T00:00:00.000Z',
    author: 'SellSolar Policy Desk',
    summary:
      'Everything you need to apply for a green bidirectional meter with LESCO, IESCO, K-Electric, and FESCO.',
    content: `### How to Successfully Get a Net-Metering Connection in Pakistan

Net metering allows you to export excess solar electricity generated during midday back to the national grid and offset evening and night-time WAPDA units.

### Eligibility & Prerequisite Checklist
- Minimum system size: 5 kW (3-phase connection required for residential net metering).
- AEDB-certified solar installer (C1/C2 category) to submit your Technical Feasibility & Application package.
- NEPRA-compliant on-grid or hybrid inverter (Solis, GoodWe, Growatt, Sungrow, Huawei, Inverex Nitrox, SAJ).

### Step-by-Step Green Meter Process
- Step 1: Load & Sanctioned Load Check — Verify your electricity bill shows a 3-phase meter with sanctioned load matching or exceeding your inverter capacity.
- Step 2: Application Filing — Submit CNIC copy, paid electricity bill, single-line diagram (SLD), inverter type-test certificates, and earthing report to your DISCO (IESCO, LESCO, MEPCO, FESCO, or K-Electric).
- Step 3: Technical Inspection & Demand Notice — DISCO sub-divisional officer (SDO) verifies earthing resistance, AC/DC surge protection, and breaker isolation, then issues the green meter demand notice.
- Step 4: Meter Installation & Distributed Generation License — Once paid, the bidirectional AMI meter is installed and net-crediting begins on your next billing cycle.

### Pro Tip for Faster Approval
Keep dedicated DC and AC earthing pits below 2 ohms and ensure your inverter grid-code is pre-set to Pakistan DISCO voltage/frequency limits.`,
    is_published: true,
    cover_image_url: '',
  },
  {
    id: 'seed-blog-3',
    title: 'Lithium (LiFePO4) vs Tubular Batteries for Hybrid Solar in Pakistan (2026 ROI)',
    slug: 'lithium-lifepo4-vs-tubular-batteries-hybrid-solar-pakistan',
    category: 'Technical',
    read_time: '7 min read',
    published_at: '2026-12-20T00:00:00.000Z',
    author: 'Engr. Salman Qureshi',
    summary:
      'Compare 10-year replacement cost, usable kWh, charging speed, and IP65 protection between LiFePO4 lithium packs and tall tubular batteries.',
    content: `### Why Battery Choice Decides Your Hybrid System Payback

Most Pakistani homeowners pair a 6kW–10kW hybrid inverter with either four 12V tall tubular batteries (Rs 150,000–210,000 total) or a single 48V/51.2V 100Ah LiFePO4 lithium battery (Rs 205,000–255,000). On day one, tubular looks slightly cheaper—until you calculate usable energy and 10-year replacement cost.

### Real Usable Capacity & Cycle Life Comparison
- Tall Tubular (4 × 180Ah–230Ah): Safe Depth of Discharge (DoD) is 50%, giving roughly 4.3 kWh usable power per cycle. In Pakistani summer heat and daily cycling, plates typically last 2 to 3 years (600–900 cycles) and need distilled water top-ups every month.
- LiFePO4 Lithium (5.12 kWh – e.g. Dyness DL 5.0C/5.0F, Growatt 5kWh, GoodWe 5kWh, Zetara 5kW IP65): Safe DoD is 85–90%, giving ~4.5 kWh usable power with zero maintenance and 6,000+ cycles (10–15 years lifespan).

### Fast Charging During Short Solar Windows
- Tubular batteries accept lower charge currents (typically 15–20A) and take 6–8 hours to reach 100% absorption charge.
- Lithium batteries with BMS communication charge at 50A–100A (0.5C–1C), refilling completely in 1.5–2 hours between winter fog breaks or grid outages.

### IP20 vs IP65 Enclosure: Which Should You Buy?
- IP20 models (Dyness DL 5.0C Pro, Growatt 05kWh IP20) cost Rs 15,000–35,000 less and work great inside dry, ventilated indoor rooms.
- IP65 models (Dyness 16kWh IP65, Zetara 5kW IP65, GoodWe 16kWh IP65) are dustproof and splash-resistant—essential for covered car porches, basements, or coastal Karachi air.

### 10-Year Cost Verdict
Over 10 years, replacing a set of 4 tubular batteries 3 to 4 times costs Rs 550,000–750,000, whereas a single Tier-1 LiFePO4 pack delivers cleaner backup, closed-loop BMS protection, and roughly 50% lower lifetime cost per kWh stored.`,
    is_published: true,
    cover_image_url: '',
  },
  {
    id: 'seed-blog-4',
    title: 'How to Inspect & Buy Used Solar Panels in Pakistan Without Getting Scammed',
    slug: 'how-to-inspect-buy-used-solar-panels-pakistan',
    category: 'Buying Guides',
    read_time: '6 min read',
    published_at: '2026-12-18T00:00:00.000Z',
    author: 'SellSolar Inspection Desk',
    summary:
      'A practical field checklist covering multimeter Voc testing, hotspot & snail-trail inspection, junction boxes, and barcode checks for second-hand solar plates.',
    content: `### Why Second-Hand Solar Plates Are Booming in Pakistan

With upgrades from 330W/450W panels to 585W–720W N-Type bifacial modules, genuine used Tier-1 solar plates (often Rs 22–28/W) offer fast payback for tube-wells, shops, and budget home setups. However, uninspected lots can hide hail cracks, delamination, or burnt bypass diodes.

### 1. Visual & Structural Inspection (5-Minute Check)
- Glass & Cells: Inspect under direct sunlight at an angle for "snail trails" (brownish silver lines indicating micro-cracks) or chalky white EVA bubbling.
- Backsheet & Frame: Avoid panels with scorched brown burn marks on the rear sheet—this signals severe hotspot damage that permanently reduces string output.
- Junction Box & MC4 Connectors: Ensure the rear potting resin is intact (not melted or pried open) and original MC4 plugs are tight with zero green copper corrosion.

### 2. Live Multimeter Voc & Short-Circuit Test
- Ask the seller to tilt the panel toward midday sun for 2 minutes and measure Open-Circuit Voltage (Voc) with a digital multimeter.
- A healthy 550W panel rated at Voc 49.8V should measure within 5–8% of datasheet Voc (~45.5V–49V depending on heat). If Voc drops by a third (e.g. ~32V instead of 48V), one internal cell string or bypass diode has failed.
- Check Short-Circuit Current (Isc) briefly with a DC clamp meter to confirm strong amp flow.

### 3. Serial Number & Glass Barcode Verification
- Authentic Tier-1 modules carry an identical serial barcode laminated under the front glass AND on the rear specification sticker.
- Run the serial number through the SellSolar Tier-1 Verification Portal before finalizing cash on delivery or loading onto a Suzuki pickup.`,
    is_published: true,
    cover_image_url: '',
  },
  {
    id: 'seed-blog-5',
    title: '5kW, 10kW & 15kW Solar Sizing, Structure & Earthing Guide for Pakistan',
    slug: 'solar-system-sizing-structure-earthing-guide-pakistan',
    category: 'Installation',
    read_time: '7 min read',
    published_at: '2026-12-15T00:00:00.000Z',
    author: 'Engr. Bilal Mahmood',
    summary:
      'Learn real monthly WAPDA units generated by 5kW–15kW systems, 14-gauge elevated L2/L3 structure specs, and mandatory DC/AC earthing protection.',
    content: `### How Many Units Does Solar Actually Generate in Pakistan?

In Pakistan’s climate (Islamabad, Lahore, Multan, Karachi), each 1 kW of properly tilted Tier-1 solar generates an average of 3.8 to 4.4 units (kWh) per day across the year:
- 5 kW System (8–9 × 585W–645W plates): ~570 to 650 units/month. Runs 1× 1.5-ton Inverter AC, fridge, fans, LED lights, and a water motor during daytime.
- 10 kW System (16–18 × 585W–625W plates): ~1,150 to 1,320 units/month. Ideal for 10 Marla to 1 Kanal homes running 2–3 Inverter ACs plus net metering export.
- 15 kW System (22–26 × 615W–710W plates): ~1,750 to 2,000 units/month. Suited for large villas, offices, and commercial plazas.

### Mounting Structure: Don’t Compromise on Gauge Thickness
- For elevated rooftop frames (L2 / L3 Mughal Girder or C-Channel structures), insist on 14-gauge hot-dip galvanized or epoxy-coated iron with M10/M12 power anchor bolts and proper end/mid clamps.
- Maintain a 28°–31° south-facing tilt for Islamabad/Lahore (24°–26° for Karachi) and seal every drill hole with epoxy and waterproofing paint.

### Mandatory Safety: Earthing, Breakers & Surge Protection
- Install two separate 4ft copper earthing rods (DC/inverter body earth and AC/lightning arrestor pit) maintaining less than 2 ohms resistance.
- Always use a dedicated DC SPD (Type 2, 1000V DC), properly rated DC MCBs for each PV string, and a 4mm or 6mm tin-coated UV-resistant DC solar cable. Skipping SPDs or AC/DC breakers is the #1 cause of monsoon inverter damage and voided manufacturer warranties.`,
    is_published: true,
    cover_image_url: '',
  },
];

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80) || `post-${Date.now()}`;
}

function estimateReadTime(content) {
  const words = String(content || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(2, Math.ceil(words / 180));
  return `${mins} min read`;
}

function formatDisplayDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return String(iso).slice(0, 10);
  }
}

export function normalizeBlogPost(row) {
  if (!row) return null;
  const publishedAt = row.published_at || row.created_at || new Date().toISOString();
  return {
    id: row.id,
    title: row.title || 'Untitled',
    slug: row.slug || slugify(row.title),
    category: row.category || 'Buying Guides',
    summary: row.summary || '',
    content: row.content || '',
    author: row.author || 'SellSolar Team',
    cover_image_url: row.cover_image_url || '',
    read_time: row.read_time || estimateReadTime(row.content),
    is_published: row.is_published !== false,
    published_at: publishedAt,
    created_at: row.created_at || publishedAt,
    updated_at: row.updated_at || publishedAt,
    // UI aliases used by BlogContent
    date: formatDisplayDate(publishedAt),
    readTime: row.read_time || estimateReadTime(row.content),
  };
}

function getLocalBlogPosts() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(BLOG_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(normalizeBlogPost).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveLocalBlogPosts(posts) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(posts || []));
    window.dispatchEvent(new Event('sellsolar_blog_updated'));
  } catch (err) {
    console.warn('Failed saving local blog posts:', err);
  }
}

export async function fetchBlogPosts({ publishedOnly = true, includeSeeds = true } = {}) {
  let remote = [];
  if (isSupabaseConfigured() && supabase) {
    try {
      let q = supabase.from('blog_posts').select('*').order('published_at', { ascending: false });
      if (publishedOnly) q = q.eq('is_published', true);
      const { data, error } = await q.limit(100);
      if (!error && Array.isArray(data)) {
        remote = data.map(normalizeBlogPost).filter(Boolean);
      }
    } catch (err) {
      console.warn('Blog fetch notice:', err?.message);
    }
  }

  const local = getLocalBlogPosts().filter((p) => (publishedOnly ? p.is_published : true));
  const byId = new Map();
  const seenSlugs = new Set();

  [...remote, ...local].forEach((p) => {
    if (p?.id) {
      byId.set(String(p.id), p);
      if (p.slug) seenSlugs.add(String(p.slug).toLowerCase());
    }
  });

  if (includeSeeds) {
    DEFAULT_BLOG_POSTS.map(normalizeBlogPost).forEach((seed) => {
      if (!seed) return;
      const slugKey = String(seed.slug || '').toLowerCase();
      if (!byId.has(String(seed.id)) && !seenSlugs.has(slugKey)) {
        byId.set(String(seed.id), seed);
      }
    });
  }

  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.published_at) - new Date(a.published_at)
  );
}

export async function upsertBlogPost(input) {
  const title = String(input.title || '').trim();
  if (!title) throw new Error('Blog title is required.');
  const content = String(input.content || '').trim();
  if (!content) throw new Error('Blog content is required.');

  const now = new Date().toISOString();
  const payload = {
    id: input.id && String(input.id).startsWith('seed-') ? undefined : input.id || undefined,
    title,
    slug: String(input.slug || '').trim() || slugify(title),
    category: input.category || 'Buying Guides',
    summary: String(input.summary || '').trim(),
    content,
    author: String(input.author || 'SellSolar Team').trim() || 'SellSolar Team',
    cover_image_url: String(input.cover_image_url || '').trim() || null,
    read_time: input.read_time || estimateReadTime(content),
    is_published: input.is_published !== false,
    published_at: input.published_at || now,
    updated_at: now,
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      let data = null;
      let error = null;
      if (payload.id) {
        ({ data, error } = await supabase
          .from('blog_posts')
          .update(payload)
          .eq('id', payload.id)
          .select('*')
          .maybeSingle());
      } else {
        const insertPayload = { ...payload };
        delete insertPayload.id;
        ({ data, error } = await supabase
          .from('blog_posts')
          .insert(insertPayload)
          .select('*')
          .maybeSingle());
      }
      if (error) throw error;
      const normalized = normalizeBlogPost(data || payload);
      const local = getLocalBlogPosts().filter((p) => p.id !== normalized.id);
      saveLocalBlogPosts([normalized, ...local]);
      return { success: true, post: normalized, synced: true };
    } catch (err) {
      console.warn('Blog upsert DB notice:', err?.message);
    }
  }

  const localId = payload.id || `local-blog-${Date.now()}`;
  const normalized = normalizeBlogPost({ ...payload, id: localId, created_at: now });
  const local = getLocalBlogPosts().filter((p) => p.id !== normalized.id);
  saveLocalBlogPosts([normalized, ...local]);
  return { success: true, post: normalized, synced: false };
}

export async function deleteBlogPost(postId) {
  if (!postId) return { success: false };
  const local = getLocalBlogPosts().filter((p) => p.id !== postId);
  saveLocalBlogPosts(local);

  if (isSupabaseConfigured() && supabase && !String(postId).startsWith('seed-') && !String(postId).startsWith('local-')) {
    try {
      const { error } = await supabase.from('blog_posts').delete().eq('id', postId);
      if (error) console.warn('Blog delete DB notice:', error.message);
    } catch (err) {
      console.warn('Blog delete notice:', err?.message);
    }
  }
  return { success: true };
}

export { slugify, estimateReadTime, formatDisplayDate };
