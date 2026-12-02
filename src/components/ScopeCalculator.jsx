import React, { useState } from 'react';
import { sound } from '../utils/soundEngine';

const SYSTEMS = [
  {
    id: 'foundation',
    tier: 'FOUNDATION',
    label: 'B2B Website / Export Catalog',
    timeline: '3–5 Business Days',
    deliverable: 'React + Vite platform, mobile catalog, WhatsApp/Web3Forms routing, technical SEO',
  },
  {
    id: 'systems',
    tier: 'SYSTEMS',
    label: 'Custom Portal / Backend API',
    timeline: '6–10 Business Days',
    deliverable: 'Multi-page React app + Python FastAPI backend + MongoDB Atlas / SQLite database',
  },
  {
    id: 'automation',
    tier: 'AUTOMATION',
    label: 'AI Chatbot / Workflow Automation',
    timeline: '8–14 Business Days',
    deliverable: 'Full-stack portal + structured AI lead assistant or automated scoring pipeline',
  },
];

const EXTRAS = [
  { id: 'whatsapp', label: 'WhatsApp Lead Capture' },
  { id: 'seo', label: 'Technical SEO (sitemap.xml + llms.txt)' },
  { id: 'auth', label: 'Role-Based Admin / Staff Login' },
  { id: 'amc', label: 'Annual Maintenance Contract (AMC)' },
];

export default function ScopeCalculator({ onApplyConfig }) {
  const [systemId, setSystemId] = useState('foundation');
  const [extras, setExtras] = useState(['whatsapp', 'seo']);
  const [applied, setApplied] = useState(false);

  const selectedSystem = SYSTEMS.find((s) => s.id === systemId) || SYSTEMS[0];

  const toggleExtra = (id) => {
    sound?.playTick?.();
    setApplied(false);
    setExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApply = () => {
    sound?.playTick?.();
    const chosenExtras = EXTRAS.filter((e) => extras.includes(e.id)).map(
      (e) => e.label
    );
    const note = `${selectedSystem.tier} (${selectedSystem.label}) | Est. ${selectedSystem.timeline}${
      chosenExtras.length ? ` | Add-ons: ${chosenExtras.join(', ')}` : ''
    } | Client-Owned Infrastructure`;

    onApplyConfig?.({ note });
    setApplied(true);

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="scope-calc-card" data-reveal>
      <div className="scope-calc-head">
        <p className="section-label">SYSTEM SCOPING TOOL</p>
        <h2>
          ESTIMATE YOUR
          <br />
          <span>BUILD SCOPE.</span>
        </h2>
        <p className="scope-calc-intro">
          Pick the architecture tier and operational modules you need, then attach the configuration directly to your technical audit brief below.
        </p>
      </div>

      {/* Step 1: Select System Tier */}
      <div className="scope-calc-group">
        <span className="scope-step-label">01 / SELECT ARCHITECTURE TIER</span>
        <div className="scope-tier-options">
          {SYSTEMS.map((sys) => (
            <button
              key={sys.id}
              type="button"
              className={`scope-option-btn ${systemId === sys.id ? 'is-selected' : ''}`}
              onClick={() => {
                sound?.playTick?.();
                setApplied(false);
                setSystemId(sys.id);
              }}
            >
              <span className="scope-opt-tier">{sys.tier}</span>
              <strong>{sys.label}</strong>
              <small>{sys.timeline}</small>
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Operational Modules */}
      <div className="scope-calc-group">
        <span className="scope-step-label">02 / OPERATIONAL MODULES</span>
        <div className="scope-extras-grid">
          {EXTRAS.map((extra) => {
            const active = extras.includes(extra.id);
            return (
              <button
                key={extra.id}
                type="button"
                className={`scope-extra-chip ${active ? 'is-active' : ''}`}
                onClick={() => toggleExtra(extra.id)}
              >
                <span>{active ? '✓' : '+'}</span> {extra.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary & Apply */}
      <div className="scope-calc-footer">
        <div className="scope-calc-summary">
          <p className="scope-summary-title">
            RECOMMENDED TIER: <strong>{selectedSystem.tier}</strong> ({selectedSystem.timeline})
          </p>
          <p className="scope-summary-desc">{selectedSystem.deliverable}</p>
        </div>

        <button type="button" className="hero-button" onClick={handleApply}>
          {applied ? 'ATTACHED TO SCOPING FORM ✓' : 'ATTACH SCOPE TO AUDIT BRIEF ↗'}
        </button>
      </div>
    </div>
  );
}