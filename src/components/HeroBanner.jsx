import React from 'react';

function HeroBanner({ onShopNow }) {
  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <span className="hero__eyebrow">Up to 50% off</span>
        <h1 className="hero__title">
          Great deals.
          <br />
          Everyday prices.
        </h1>
        <p className="hero__subtitle">
          Explore the latest products and grab the best prices across
          electronics, fashion, home &amp; kitchen, sports and beauty.
        </p>
        <button type="button" className="hero__cta" onClick={onShopNow}>
          Shop Now →
        </button>
      </div>

      <div className="hero__art" aria-hidden="true">
        <svg viewBox="0 0 360 300" className="hero__svg">
          <rect x="0" y="0" width="360" height="300" rx="18" fill="#14213d" />
          <g transform="rotate(-18 90 90)">
            <rect x="40" y="60" width="110" height="56" rx="6" fill="#e8a33d" />
            <circle cx="58" cy="88" r="5" fill="#14213d" />
            <text x="70" y="94" fontFamily="IBM Plex Mono, monospace" fontSize="18" fontWeight="600" fill="#14213d">SALE</text>
          </g>
          <g transform="rotate(12 250 70)">
            <rect x="200" y="40" width="110" height="56" rx="6" fill="#2a9d8f" />
            <circle cx="218" cy="68" r="5" fill="#14213d" />
            <text x="230" y="74" fontFamily="IBM Plex Mono, monospace" fontSize="18" fontWeight="600" fill="#14213d">SALE</text>
          </g>
          <g transform="rotate(-8 260 210)">
            <rect x="205" y="180" width="110" height="56" rx="6" fill="#ffffff" />
            <circle cx="223" cy="208" r="5" fill="#14213d" />
            <text x="235" y="214" fontFamily="IBM Plex Mono, monospace" fontSize="18" fontWeight="600" fill="#14213d">SALE</text>
          </g>
          <g transform="rotate(15 90 220)">
            <rect x="35" y="192" width="110" height="56" rx="6" fill="#e8a33d" opacity="0.85" />
            <circle cx="53" cy="220" r="5" fill="#14213d" />
            <text x="65" y="226" fontFamily="IBM Plex Mono, monospace" fontSize="18" fontWeight="600" fill="#14213d">SALE</text>
          </g>
        </svg>
      </div>
    </section>
  );
}

export default HeroBanner;
