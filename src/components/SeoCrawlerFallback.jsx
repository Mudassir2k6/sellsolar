import React from 'react';

const SEO_HIDDEN_STYLE = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  border: 0,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
};

export default function SeoCrawlerFallback({ meta = {} }) {
  const heading =
    meta?.title?.split('|')[0]?.trim() ||
    'Buy & Sell Used Solar Plates, Inverters & Batteries in Pakistan';

  return (
    <div id="seo-static-crawler-snapshot" className="sr-only" aria-hidden="false" style={SEO_HIDDEN_STYLE}>
      <h2>{heading}</h2>
      <p>
        Welcome to <strong>SellSolar.pk</strong> — Pakistan&apos;s #1 solar marketplace and daily solar pricing directory. Buy and sell new or used Tier-1 solar plates (Longi, Jinko, Canadian Solar, JA Solar, Astronergy), hybrid inverters, lithium LiFePO4 batteries, and complete solar systems across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.
      </p>
      <nav aria-label="Solar Marketplace Directory">
        <ul>
          <li><a href="/prices">Today&apos;s Solar Plate Rates in Pakistan</a></li>
          <li><a href="/solar-plates">Buy &amp; Sell Solar Plates (550W–720W)</a></li>
          <li><a href="/used-solar">Used Solar Plates &amp; Inverters</a></li>
          <li><a href="/solar-inverter">Hybrid &amp; On-Grid Solar Inverters</a></li>
          <li><a href="/solar-batteries">Lithium &amp; Tubular Solar Batteries</a></li>
          <li><a href="/calculator">Solar Load Calculator &amp; PDF Quote</a></li>
          <li><a href="/dealers">Verified Solar Authorised Dealers</a></li>
          <li><a href="/verification">Tier-1 Solar Plate Barcode Verification</a></li>
          <li><a href="/install">Turnkey Solar Installation &amp; Net Metering</a></li>
          <li><a href="/social-insights">Pakistan Solar Trends &amp; Social Insights</a></li>
        </ul>
      </nav>
      <ul>
        <li>Tier-1 Solar Plate Prices: Rs 34.25 – Rs 43.90 / Watt (Canadian Solar, Longi, Jinko, JA Solar, Astronergy).</li>
        <li>Grade-A Used Solar Plates: Rs 22.00 – Rs 28.00 / Watt across Lahore, Karachi, Islamabad &amp; Rawalpindi.</li>
        <li>Hybrid Solar Inverters &amp; Batteries: Inverex, Growatt, Solis, GoodWe, SAJ &amp; Dyness 5kWh–16kWh lithium packs.</li>
      </ul>
    </div>
  );
}
