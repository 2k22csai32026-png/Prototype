import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { sound } from '../utils/soundEngine';

const TIER_CONFIG = {
  foundation: {
    name: 'FOUNDATION',
    subtitle: 'B2B Web & Lead Engine',
    timeline: '3–5 Business Days',
    pillar: 'Pillar 01 — Web Engineering & SEO',
    stack: 'React, Vite, Tailwind CSS, Cloudflare Pages',
    summary:
      'High-speed B2B platform or export catalog with WhatsApp/Web3Forms lead routing and technical SEO (sitemap.xml, llms.txt), deployed on your own cloud account.',
  },
  systems: {
    name: 'SYSTEMS',
    subtitle: 'Custom Portal & Backend API',
    timeline: '6–10 Business Days',
    pillar: 'Pillars 01 + 02 — Web + Python / FastAPI',
    stack: 'React, Vite, Python, FastAPI, MongoDB Atlas / SQLite',
    summary:
      'Multi-page operational portal with role-based dashboards, REST APIs, and structured database storage to replace manual spreadsheets.',
  },
  automation: {
    name: 'AUTOMATION',
    subtitle: 'AI Workflows & Full Stack',
    timeline: '8–14 Business Days',
    pillar: 'Pillars 01 + 02 + 03 — Full Stack + AI',
    stack: 'React, Python, FastAPI, Structured LLM / ML Pipelines',
    summary:
      'End-to-end web and backend system plus structured AI lead qualification, FAQ assistants with strict fallbacks, or automated scoring modules.',
  },
};

const ADDONS = [
  {
    id: 'seo',
    label: 'Technical SEO & llms.txt Pack',
    detail: 'Structured sitemap.xml, robots.txt, and AI-crawler indexing setup',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Lead-Routing Pipeline',
    detail: 'Instant structured lead handoff wired directly to your business number',
  },
  {
    id: 'amc',
    label: 'Annual Maintenance Contract (AMC)',
    detail: 'Pillar 04 monthly uptime monitoring, updates, and security patches',
  },
];

export default function InteractivePricingEstimator() {
  const [selectedTier, setSelectedTier] = useState('systems');
  const [selectedAddons, setSelectedAddons] = useState(['seo']);

  const toggleAddon = (id) => {
    sound?.playTick?.();
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const active = TIER_CONFIG[selectedTier];

  return (
    <div className="estimator-box" data-reveal>
      <div className="estimator-header">
        <p className="section-label">INTERACTIVE ARCHITECTURE CONFIGURATOR</p>
        <h3>CONFIGURE YOUR SYSTEM SCOPE</h3>
        <p className="estimator-sub">
          Select a baseline tier and optional modules. All infrastructure (domains, hosting, databases, API keys) is registered directly under your company accounts.
        </p>
      </div>

      {/* Tier Selector */}
      <div className="estimator-tiers" role="tablist" aria-label="Select engagement tier">
        {Object.entries(TIER_CONFIG).map(([key, tier]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={selectedTier === key}
            className={`estimator-tier-btn ${selectedTier === key ? 'is-active' : ''}`}
            onClick={() => {
              sound?.playTick?.();
              setSelectedTier(key);
            }}
          >
            <span className="est-tier-name">{tier.name}</span>
            <span className="est-tier-sub">{tier.subtitle}</span>
          </button>
        ))}
      </div>

      {/* Optional Modules */}
      <div className="estimator-addons">
        <p className="estimator-label">OPTIONAL MODULES &amp; CONTINUITY</p>
        <div className="estimator-addon-grid">
          {ADDONS.map((addon) => {
            const checked = selectedAddons.includes(addon.id);
            return (
              <button
                key={addon.id}
                type="button"
                aria-pressed={checked}
                className={`estimator-addon-card ${checked ? 'is-checked' : ''}`}
                onClick={() => toggleAddon(addon.id)}
              >
                <span className="est-check">{checked ? '✓' : '+'}</span>
                <div>
                  <strong>{addon.label}</strong>
                  <p>{addon.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Output Summary */}
      <div className="estimator-summary">
        <div className="est-summary-grid">
          <div>
            <span>SELECTED ARCHITECTURE</span>
            <strong>
              {active.name} — {active.subtitle}
            </strong>
          </div>
          <div>
            <span>ESTIMATED DELIVERY</span>
            <strong>{active.timeline}</strong>
          </div>
          <div>
            <span>INFRASTRUCTURE MODEL</span>
            <strong>100% Client-Owned (₹0 Lock-In)</strong>
          </div>
        </div>

        <p className="est-summary-text">{active.summary}</p>
        <p className="est-summary-stack">
          <span>CORE STACK:</span> {active.stack}
        </p>

        <div className="est-summary-actions">
          <Link to="/#contact" className="service-cta">
            Request Fixed Quote for {active.name} <span>↗</span>
          </Link>
        </div>
      </div>
    </div>
  );
}