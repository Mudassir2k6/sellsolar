import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE, PAGE_SEO, canonicalPage, DEFAULT_KEYWORDS } from './seo';

const SLUG_ALIASES = {
  'today-prices': 'prices',
  'solar-plates-price': 'prices',
  'plates-price': 'prices',
  'solar-rates': 'prices',
  'solar-plate': 'solar-plates',
  'solar-invertor': 'solar-inverter',
  'solar-battery': 'solar-batteries',
  'tier-1-verification': 'verification',
  'panel-verification': 'verification',
  'tier1-verification': 'verification',
  'load-calculator': 'calculator',
  'about-us': 'about',
  'help-center': 'help',
  'contact-us': 'contact',
  'safety-tips': 'safety',
  report: 'report-issue',
  'terms-of-service': 'terms',
  'privacy-policy': 'privacy',
  'cookie-policy': 'cookies',
  installation: 'install',
  'request-installation': 'install',
  'change-password': 'password',
};

export function slugToPageKey(slug) {
  if (!slug || slug.length === 0) return 'home';
  if (slug[0] === 'listing') return 'listing-detail';
  const raw = slug.join('/');
  const first = slug[0];
  return SLUG_ALIASES[first] || SLUG_ALIASES[raw] || first;
}

export function buildMetadataForSlug(slug) {
  const rawKey = slug && slug.length > 0 ? slug[0] : 'home';
  const aliasKey = canonicalPage(slugToPageKey(slug));
  const key = PAGE_SEO[aliasKey] ? aliasKey : (PAGE_SEO[rawKey] ? rawKey : 'home');
  const meta = PAGE_SEO[key] || PAGE_SEO.home;
  const currentPath = slug && slug.length > 0 ? `/${slug.join('/')}` : '/';
  const path = meta.path || currentPath;
  const title = meta.title;
  const description = meta.description;
  const noindex = (meta.robots || '').includes('noindex');

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: meta.keywords || DEFAULT_KEYWORDS,
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    alternates: {
      canonical: path === '/' ? SITE_URL : path,
      languages: {
        'en-PK': path === '/' ? SITE_URL : path,
        'x-default': path === '/' ? SITE_URL : path,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_PK',
      url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@sellsolarpk',
      creator: '@sellsolarpk',
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function getGlobalJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      alternateName: ['SellSolar', 'Sell Solar Pakistan', 'SellSolar.pk', 'Solar Plates Pakistan', 'Solar Marketplace Pakistan'],
      url: SITE_URL,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        url: `${SITE_URL}/contact`,
        availableLanguage: ['English', 'Urdu'],
      },
      sameAs: [
        'https://www.facebook.com/profile.php?id=61595656010103',
        'https://twitter.com/sellsolarpk',
        'https://www.instagram.com/sellsolarpk',
        'https://www.linkedin.com/company/sellsolar',
        'https://www.youtube.com/@sellsolarpk',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Islamabad',
        addressRegion: 'Federal Capital',
        addressCountry: 'PK',
      },
      areaServed: {
        '@type': 'Country',
        name: 'Pakistan',
      },
      slogan: "Pakistan's #1 Solar Marketplace — New & Used Solar Plates & Rates",
      knowsAbout: [
        'Solar plates in Pakistan',
        'Solar plate price in Pakistan today',
        'Tier-1 solar plates (Longi, Jinko, Canadian Solar, JA Solar, Astronergy)',
        'Hybrid solar inverters (Inverex, Growatt, GoodWe, Knox, Solis, Huawei)',
        'Lithium LiFePO4 solar batteries and tubular batteries',
        'Used and second-hand solar plates in Pakistan',
        '5kW and 10kW solar system prices in Pakistan',
        'Home solar load calculation in Pakistan',
        'Solar net metering and NEPRA regulations in Pakistan',
        'Authorized solar equipment distributors in Lahore, Karachi, Islamabad',
      ],
      description:
        "Pakistan's #1 solar marketplace. Check live solar plates price in Pakistan, buy and sell new or used solar panels, hybrid inverters, and lithium solar batteries.",
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'SellSolar.pk - Solar Plates, Inverters & Batteries Pakistan',
      alternateName: ['SellSolar', 'Sell Solar Pakistan'],
      url: SITE_URL,
      about: [
        { '@type': 'Thing', name: 'Solar Panels in Pakistan' },
        { '@type': 'Thing', name: 'Solar Inverters' },
        { '@type': 'Thing', name: 'Solar Energy in Pakistan' },
      ],
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];
}

export function getJsonLdForSlug(slug) {
  const globalSchemas = getGlobalJsonLd();
  const rawKey = slug && slug.length > 0 ? slug[0] : 'home';
  const aliasKey = canonicalPage(slugToPageKey(slug));
  const key = PAGE_SEO[rawKey] ? rawKey : aliasKey;
  const meta = PAGE_SEO[key] || PAGE_SEO.home;
  const currentPath = slug && slug.length > 0 ? `/${slug.join('/')}` : '/';
  const path = meta.path || currentPath;
  const url = `${SITE_URL}${path}`;

  const schemas = [...globalSchemas];

  // BreadcrumbList schema for all pages
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];

  if (key !== 'home' && meta.title) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.title.split('|')[0].trim(),
      item: url,
    });
  }

  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  });

  // Page-specific structured data
  if (key === 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: "What is today's solar plate price in Pakistan?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Tier-1 A-grade solar plate wholesale benchmark rates in Pakistan currently range between Rs 34.25 and Rs 42.50 per watt for Canadian Solar, Longi, Jinko, Inverex, and JA Solar.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I buy and sell used solar plates on SellSolar?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes, SellSolar.pk is Pakistan's #1 marketplace for buying and selling new and used solar plates, hybrid inverters, and lithium batteries with zero listing commission.",
          },
        },
        {
          '@type': 'Question',
          name: 'How do I verify Tier-1 solar plates in Pakistan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "You can verify solar plate authenticity by scanning the official QR barcode embedded under the module glass and cross-checking serial numbers via SellSolar's Tier-1 verification portal.",
          },
        },
      ],
    });
  } else if (key === 'calculator') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Calculate Solar Load & System Size in Pakistan - SellSolar',
      url,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'PKR',
      },
      description:
        'Calculate solar load for home in Pakistan. Calculate total appliance wattage, required solar plates count (550W/585W), inverter capacity in kW, and lithium battery backup.',
    });
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do I calculate solar load for my home in Pakistan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Add up the running wattage of all your household appliances (fans 75W–85W, LED lights 10W–18W, 1.5-ton inverter AC 1200W–1800W, refrigerator 250W). Divide total watts by 1,000 to get required continuous kW, and add a 25% safety margin to determine your ideal solar inverter and solar plates system size.',
          },
        },
        {
          '@type': 'Question',
          name: 'How many solar plates are needed for a 5kW or 10kW solar system in Pakistan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For a 5kW solar system, you need approximately 9 to 10 Tier-1 550W/585W solar plates. For a 10kW system, you need 18 to 20 solar plates producing approximately 40 to 45 units (kWh) per sunny day.',
          },
        },
      ],
    });
  } else if (key === 'dealers') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Solar Authorised Dealers & Distributors in Pakistan',
      description: 'Directory of certified and verified solar equipment dealers for Longi, Jinko, Canadian Solar, Inverex, and Growatt across Lahore, Karachi, Islamabad, Rawalpindi, and Multan.',
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: '80',
    });
  } else if (key === 'prices') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: "What is today's solar plate price in Pakistan?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Today's verified wholesale benchmark rates for Tier-1 A-grade solar plates (Canadian Solar, Longi, Jinko, JA Solar, Astronergy, Inverex, Yingli) range between Rs 34.25 and Rs 42.50 per watt in Pakistan. A standard 585W solar plate costs around Rs 20,000 to Rs 23,400.",
          },
        },
        {
          '@type': 'Question',
          name: 'What is the price of hybrid solar inverters in Pakistan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Hybrid solar inverters in Pakistan typically range from Rs 112,000 for 3kW/4kW models to Rs 226,000 for 6kW units, and Rs 374,000+ for 10kW/12kW on-grid and hybrid systems (Inverex, Growatt, GoodWe, Knox, Solis).',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do solar batteries cost in Pakistan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A 5.12kWh 48V/51.2V 100Ah LiFePO4 lithium battery ranges from Rs 240,000 to Rs 275,000, while deep-cycle tall tubular batteries (Phoenix, Osaka, Daewoo) range from Rs 32,000 to Rs 55,000.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where can I buy and sell used solar plates in Pakistan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can buy and sell verified used solar plates, inverters, and batteries directly on SellSolar.pk with zero commission across Lahore, Karachi, Islamabad, Faisalabad, and Rawalpindi.',
          },
        },
      ],
    });
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: "Today's Solar Plates, Inverters and Batteries Market Benchmark Rates in Pakistan",
      description: 'Daily verified wholesale benchmark per-watt rates for Tier-1 solar panels, hybrid inverters, and lithium solar batteries across Pakistan.',
      url,
      license: 'https://creativecommons.org/licenses/by/4.0/',
      creator: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      spatialCoverage: 'Pakistan',
      temporalCoverage: '2026',
      variableMeasured: [
        'Solar plate rate per watt (PKR/W)',
        'Solar panel piece price (PKR)',
        'Hybrid solar inverter rate (PKR)',
        'Lithium LiFePO4 battery rate (PKR)',
      ],
    });
  } else if (key === 'solar-panels') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Tier-1 Solar Plates & Panels in Pakistan',
      description: 'Verified Tier-1 mono PERC and TopCon solar plates for sale in Pakistan: Longi 550W/585W, Jinko 580W, Canadian Solar, and JA Solar.',
      image: `${SITE_URL}/og-image.jpg`,
      category: 'Solar Panels & Plates',
      brand: {
        '@type': 'Brand',
        name: 'Tier-1 Solar Manufacturers',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '142',
        bestRating: '5',
        worstRating: '1',
      },
      review: [
        {
          '@type': 'Review',
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '5',
            bestRating: '5',
          },
          author: {
            '@type': 'Person',
            name: 'Engr. Hamza Khan',
          },
          reviewBody: 'Verified Tier-1 solar panels with authentic barcodes and excellent performance in Lahore.',
          datePublished: '2026-09-15',
        },
      ],
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'PKR',
        lowPrice: '18500',
        highPrice: '25500',
        offerCount: '500',
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
      },
    });
  } else if (key === 'solar-inverter') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Solar Inverters & Invertors in Pakistan (Hybrid & On-Grid)',
      description: 'Find hybrid, off-grid and on-grid solar inverters for sale in Pakistan: Inverex, Growatt, GoodWe, Solis, Knox, and Huawei 3kW, 5kW, 6kW, 10kW.',
      image: `${SITE_URL}/og-image.jpg`,
      category: 'Solar Inverters',
      brand: {
        '@type': 'Brand',
        name: 'Tier-1 Inverter Manufacturers',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        reviewCount: '98',
        bestRating: '5',
        worstRating: '1',
      },
      review: [
        {
          '@type': 'Review',
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '5',
            bestRating: '5',
          },
          author: {
            '@type': 'Person',
            name: 'Usman Ali',
          },
          reviewBody: 'Reliable hybrid solar inverter with net-metering synchronization and smart mobile app monitoring.',
          datePublished: '2026-09-12',
        },
      ],
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'PKR',
        lowPrice: '110000',
        highPrice: '550000',
        offerCount: '250',
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
      },
    });
  } else if (key === 'solar-batteries') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Solar Batteries in Pakistan (Lithium LiFePO4 & Tubular)',
      description: 'Buy solar batteries in Pakistan: 48V/51.2V LiFePO4 lithium wall-mount battery packs and deep-cycle tubular backup batteries.',
      image: `${SITE_URL}/og-image.jpg`,
      category: 'Solar Batteries',
      brand: {
        '@type': 'Brand',
        name: 'LiFePO4 & Tubular Battery Manufacturers',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '76',
        bestRating: '5',
        worstRating: '1',
      },
      review: [
        {
          '@type': 'Review',
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '5',
            bestRating: '5',
          },
          author: {
            '@type': 'Person',
            name: 'Dr. Tariq Mahmood',
          },
          reviewBody: 'Excellent lithium LiFePO4 battery pack with 6000+ cycle life and stable backup during load shedding.',
          datePublished: '2026-09-14',
        },
      ],
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'PKR',
        lowPrice: '32000',
        highPrice: '285000',
        offerCount: '200',
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
      },
    });
  } else if (key === 'verification') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Tier 1 Solar Plates Verification Pakistan',
      serviceType: 'Solar Equipment Authenticity Verification',
      url,
      provider: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Pakistan',
      },
      description:
        'Verify serial numbers and barcode authenticity for Tier-1 solar plates in Pakistan: Canadian Solar, Jinko, LONGi, JA Solar, Astronergy, Trina, and Sunova.',
    });
  } else if (key === 'install') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Professional Solar Installation & Net Metering Pakistan',
      serviceType: 'Solar Energy System Installation',
      url,
      provider: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Pakistan',
      },
      description:
        'Professional site assessment, rooftop mounting, hybrid inverter wiring, earthing, and net-metering assistance across major cities in Pakistan.',
    });
  } else if (key === 'contact') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact SellSolar Pakistan',
      url,
      description:
        'Get in touch with SellSolar customer support, Islamabad head office, or submit an inquiry through our online support desk.',
    });
  }

  return schemas;
}

