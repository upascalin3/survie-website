"use client"

import { useState } from "react"

const PLANS = {
  monthly: [
    {
      name: "Basic",
      price: "$5",
      period: "per month",
      description: "Ideal for personal use",
      features: [
        "Health Timeline",
        "Basic Document Storage",
        "Emergency Access",
        "Mobile App Access",
        "Email Support",
      ],
      cta: "Get Started",
      featured: false,
    },
    {
      name: "Pro",
      price: "$10",
      period: "per month",
      description: "Perfect for families & teams",
      features: [
        "Everything in Basic",
        "Family Accounts (up to 5)",
        "Advanced Health Analytics",
        "Priority Support",
        "Telehealth Integration",
      ],
      cta: "Upgrade Now",
      featured: true,
      badge: "Most Popular",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "tailored pricing",
      description: "Best for organisations",
      features: [
        "Everything in Pro",
        "Unlimited Users",
        "Custom Integrations",
        "Dedicated Account Manager",
        "API Access",
      ],
      cta: "Contact Us",
      featured: false,
    },
  ],
  yearly: [
    {
      name: "Basic",
      price: "$48",
      period: "per year",
      description: "Ideal for personal use",
      save: "Save $12",
      features: [
        "Health Timeline",
        "Basic Document Storage",
        "Emergency Access",
        "Mobile App Access",
        "Email Support",
      ],
      cta: "Get Started",
      featured: false,
    },
    {
      name: "Pro",
      price: "$96",
      period: "per year",
      description: "Perfect for families & teams",
      save: "Save $24",
      features: [
        "Everything in Basic",
        "Family Accounts (up to 5)",
        "Advanced Health Analytics",
        "Priority Support",
        "Telehealth Integration",
      ],
      cta: "Upgrade Now",
      featured: true,
      badge: "Best Value",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "tailored pricing",
      description: "Best for organisations",
      features: [
        "Everything in Pro",
        "Unlimited Users",
        "Custom Integrations",
        "Dedicated Account Manager",
        "API Access",
      ],
      cta: "Contact Us",
      featured: false,
    },
  ],
}

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" width="15" height="15" style={{ flexShrink: 0 }}>
    <circle cx="8" cy="8" r="7.5" stroke="#0cbcdc" strokeWidth="1"/>
    <path d="M4.5 8l2.5 2.5 4.5-5" stroke="#0cbcdc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const CheckIconWhite = () => (
  <svg viewBox="0 0 16 16" fill="none" width="15" height="15" style={{ flexShrink: 0 }}>
    <circle cx="8" cy="8" r="7.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1"/>
    <path d="M4.5 8l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly")
  const plans = PLANS[billing]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .price-wrap {
          --navy:       #0e1e40;
          --navy-dark:  #0a1733;
          --teal:       #0cbcdc;
          --teal-dark:  #0a9bb6;
          --teal-light: #e6f8fc;
          --teal-mid:   #b3edf7;
          --gray-50:    #f8fafc;
          --gray-100:   #f1f5f9;
          --gray-200:   #e2e8f0;
          --gray-400:   #94a3b8;
          --gray-600:   #475569;
          --gray-800:   #1e293b;
          --font-d: 'Bricolage Grotesque', sans-serif;
          --font-b: 'Instrument Sans', sans-serif;
        }

        /* ── SHELL ── */
        .price-wrap {
          font-family: var(--font-b);
          background: #ffffff;
          position: relative; width: 100%;
          padding: 120px 0 130px;
          overflow: hidden;
        }

        /* ── BG LAYER ── */
        .price-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }

        .price-dot { position: absolute; pointer-events: none;
          background-image: radial-gradient(circle, #cbd5e1 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .price-dot-tl { top:0; left:0; width:200px; height:260px;
          mask-image: linear-gradient(135deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(135deg, black 20%, transparent 100%); }
        .price-dot-br { bottom:0; right:0; width:200px; height:260px;
          mask-image: linear-gradient(315deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(315deg, black 20%, transparent 100%); }

        /* ── INNER ── */
        .price-inner {
          position: relative; z-index: 10;
          max-width: 1160px; margin: 0 auto;
          padding: 0 64px;
        }

        /* ── LABEL ── */
        .price-label {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; margin-bottom: 16px;
          opacity: 0; animation: pFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .price-label-line { flex:1; max-width:80px; height:1px; background: linear-gradient(90deg, transparent, var(--teal)); }
        .price-label-line.r { background: linear-gradient(270deg, transparent, var(--teal)); }
        .price-label-text { font-size:11px; font-weight:600; letter-spacing:0.14em; text-transform:uppercase; color:var(--teal); }

        /* ── HEADLINE ── */
        .price-headline {
          font-family: var(--font-d);
          font-size: clamp(34px, 4vw, 54px); font-weight: 800;
          line-height: 1.05; letter-spacing: -0.03em; color: var(--navy);
          text-align: center; margin-bottom: 12px;
          opacity: 0; animation: pFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s forwards;
        }
        .price-headline .hl { color: var(--teal); }
        .price-sub {
          font-size: 17px; font-weight: 300; color: var(--gray-400);
          text-align: center; margin-bottom: 48px;
          opacity: 0; animation: pFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.25s forwards;
        }

        /* ── BILLING TOGGLE ── */
        .price-toggle-wrap {
          display: flex; justify-content: center; align-items: center;
          gap: 14px; margin-bottom: 64px;
          opacity: 0; animation: pFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.35s forwards;
        }
        .toggle-label {
          font-size: 13px; font-weight: 500; color: var(--gray-400);
          transition: color 0.2s;
        }
        .toggle-label.active { color: var(--navy); font-weight: 600; }

        .billing-toggle {
          position: relative; width: 52px; height: 28px;
          background: var(--gray-200); border-radius: 100px;
          cursor: pointer; border: none; padding: 0;
          transition: background 0.25s;
          flex-shrink: 0;
        }
        .billing-toggle.on { background: var(--teal); }
        .billing-toggle-knob {
          position: absolute; top: 3px; left: 3px;
          width: 22px; height: 22px; border-radius: 50%;
          background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.15);
          transition: transform 0.3s cubic-bezier(.34,1.56,.64,1);
        }
        .billing-toggle.on .billing-toggle-knob { transform: translateX(24px); }

        .save-badge {
          background: var(--teal-light); border: 1px solid var(--teal-mid);
          border-radius: 100px; padding: 3px 10px;
          font-size: 11px; font-weight: 600; color: var(--teal-dark);
          letter-spacing: 0.04em;
          transition: opacity 0.3s, transform 0.3s;
        }
        .save-badge.hidden { opacity: 0; pointer-events: none; transform: scale(0.8); }

        /* ── CARDS GRID ── */
        .price-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 24px;
          align-items: end;
          opacity: 0; animation: pFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.45s forwards;
        }

        /* ── BASE CARD ── */
        .price-card {
          background: #fff;
          border: 1.5px solid var(--gray-200);
          border-radius: 24px;
          padding: 32px 28px 28px;
          position: relative; overflow: hidden;
          cursor: pointer;
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
        }
        .price-card::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:3px;
          background: linear-gradient(90deg, transparent, var(--teal-mid), transparent);
          transition: background 0.3s;
        }
        .price-card:hover {
          border-color: var(--teal-mid);
          box-shadow: 0 12px 40px rgba(12,188,220,0.10);
          transform: translateY(-4px);
        }
        .price-card:hover::before {
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
        }

        /* ── FEATURED CARD ── */
        .price-card.featured {
          background: var(--navy);
          border-color: var(--navy);
          transform: translateY(-12px);
          box-shadow: 0 32px 72px rgba(14,30,64,0.22), 0 0 0 1px rgba(12,188,220,0.15);
        }
        .price-card.featured::before {
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
        }
        .price-card.featured:hover {
          transform: translateY(-16px);
          box-shadow: 0 40px 80px rgba(14,30,64,0.3), 0 0 0 1px rgba(12,188,220,0.2);
        }

        /* Badge */
        .plan-badge {
          position: absolute; top: -1px; right: 24px;
          background: var(--teal);
          border-radius: 0 0 10px 10px;
          padding: 4px 14px;
          font-family: var(--font-d);
          font-size: 11px; font-weight: 700; color: #fff;
          letter-spacing: 0.06em; text-transform: uppercase;
          box-shadow: 0 4px 12px rgba(12,188,220,0.3);
        }

        /* Plan name */
        .plan-name {
          font-size: 11px; font-weight: 600; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--gray-400);
          margin-bottom: 18px;
        }
        .price-card.featured .plan-name { color: rgba(255,255,255,0.45); }

        /* Price */
        .plan-price-row { display: flex; align-items: baseline; gap: 4px; margin-bottom: 6px; }
        .plan-price {
          font-family: var(--font-d);
          font-size: 52px; font-weight: 800;
          color: var(--navy); line-height: 1; letter-spacing: -0.04em;
        }
        .price-card.featured .plan-price { color: #fff; }
        .plan-period { font-size: 13px; color: var(--gray-400); font-weight: 400; }
        .price-card.featured .plan-period { color: rgba(255,255,255,0.45); }

        .plan-save {
          display: inline-block; margin-bottom: 6px;
          background: rgba(12,188,220,0.15); border: 1px solid rgba(12,188,220,0.25);
          border-radius: 100px; padding: 2px 10px;
          font-size: 11px; font-weight: 600; color: var(--teal);
          letter-spacing: 0.04em;
        }

        .plan-desc {
          font-size: 13px; color: var(--gray-400); font-weight: 400;
          margin-bottom: 24px; line-height: 1.5;
        }
        .price-card.featured .plan-desc { color: rgba(255,255,255,0.45); }

        /* Divider */
        .plan-divider {
          height: 1px; background: var(--gray-100); margin-bottom: 22px;
          border: none;
        }
        .price-card.featured .plan-divider { background: rgba(255,255,255,0.08); }

        /* Features */
        .plan-features { list-style: none; padding: 0; margin: 0 0 28px; display: flex; flex-direction: column; gap: 12px; }
        .plan-feature {
          display: flex; align-items: center; gap: 10px;
          font-size: 14px; font-weight: 400; color: var(--gray-600);
        }
        .price-card.featured .plan-feature { color: rgba(255,255,255,0.75); }

        /* CTA */
        .plan-cta {
          width: 100%; padding: 14px;
          border-radius: 14px; border: none;
          font-family: var(--font-d);
          font-size: 14px; font-weight: 700;
          cursor: pointer; letter-spacing: -0.01em;
          transition: all 0.22s cubic-bezier(.34,1.56,.64,1);
          position: relative; overflow: hidden;
        }
        .plan-cta::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent 55%);
          pointer-events: none;
        }

        /* Default CTA */
        .plan-cta-default {
          background: var(--gray-50);
          border: 1.5px solid var(--gray-200);
          color: var(--navy);
        }
        .plan-cta-default:hover {
          background: var(--teal-light);
          border-color: var(--teal-mid);
          color: var(--teal-dark);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(12,188,220,0.12);
        }

        /* Featured CTA */
        .plan-cta-featured {
          background: var(--teal);
          border: 1.5px solid var(--teal);
          color: #fff;
          box-shadow: 0 8px 28px rgba(12,188,220,0.3), inset 0 1px 0 rgba(255,255,255,0.2);
        }
        .plan-cta-featured:hover {
          background: var(--teal-dark); border-color: var(--teal-dark);
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 16px 40px rgba(12,188,220,0.38);
        }
        .plan-cta:active { transform: scale(0.97); }

        /* ── BOTTOM NOTE ── */
        .price-note {
          text-align: center; margin-top: 48px;
          font-size: 13px; color: var(--gray-400);
          display: flex; align-items: center; justify-content: center; gap: 20px;
          flex-wrap: wrap;
          opacity: 0; animation: pFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.6s forwards;
        }
        .price-note-item {
          display: flex; align-items: center; gap: 6px;
        }
        .price-note-item svg { width: 14px; height: 14px; }
        .price-note-sep { width: 3px; height: 3px; border-radius: 50%; background: var(--gray-200); }

        /* ── KEYFRAMES ── */
        @keyframes pFadeUp {
          from { opacity:0; transform: translateY(22px); }
          to   { opacity:1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .price-inner { padding: 0 28px; }
          .price-grid { grid-template-columns: 1fr; max-width: 420px; margin: 0 auto; }
          .price-card.featured { transform: none; }
          .price-card.featured:hover { transform: translateY(-4px); }
        }
        @media (max-width: 500px) {
          .price-card { padding: 24px 20px; }
          .plan-price { font-size: 40px; }
        }
      `}</style>

      <section id="pricing" className="price-wrap">

        {/* BG */}
        <div className="price-bg">
          {/* Concentric arcs top-right */}
          <svg style={{ position:"absolute", top:-80, right:-80, width:420, height:420, opacity:0.04 }} viewBox="0 0 420 420" fill="none">
            <circle cx="210" cy="210" r="208" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="210" cy="210" r="148" stroke="#0cbcdc" strokeWidth="1"/>
            <circle cx="210" cy="210" r="85"  stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          {/* Arc bottom-left */}
          <svg style={{ position:"absolute", bottom:-80, left:-80, width:320, height:320, opacity:0.04 }} viewBox="0 0 320 320" fill="none">
            <circle cx="160" cy="160" r="158" stroke="#0cbcdc" strokeWidth="1.2"/>
            <circle cx="160" cy="160" r="100" stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          {/* Waveform */}
          <svg style={{ position:"absolute", top:"48%", left:0, width:200, height:56, opacity:0.05 }} viewBox="0 0 200 56" fill="none">
            <path d="M0 28 H30 L44 8 L58 48 L72 18 L86 40 L100 28 H200" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {/* Plus signs */}
          {[
            { left:"8%",  top:"12%", s:13, op:0.1 },
            { left:"91%", top:"9%",  s:10, op:0.09 },
            { left:"4%",  top:"82%", s:14, op:0.08 },
            { left:"94%", top:"80%", s:11, op:0.08 },
            { left:"48%", top:"4%",  s: 9, op:0.07 },
          ].map((p,i) => (
            <svg key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.s, height:p.s, opacity:p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}
        </div>

        <div className="price-dot price-dot-tl" />
        <div className="price-dot price-dot-br" />

        <div className="price-inner">

          {/* Label */}
          <div className="price-label">
            <div className="price-label-line" />
            <span className="price-label-text">Pricing</span>
            <div className="price-label-line r" />
          </div>

          {/* Headline */}
          <h2 className="price-headline">
            Flexible <span className="hl">Pricing</span> Plans
          </h2>
          <p className="price-sub">Choose the plan that fits your needs best. Upgrade or cancel anytime.</p>

          {/* Billing toggle */}
          <div className="price-toggle-wrap">
            <span className={`toggle-label${billing === "monthly" ? " active" : ""}`}>Monthly</span>
            <button
              className={`billing-toggle${billing === "yearly" ? " on" : ""}`}
              onClick={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
              aria-label="Toggle billing period"
            >
              <div className="billing-toggle-knob" />
            </button>
            <span className={`toggle-label${billing === "yearly" ? " active" : ""}`}>Yearly</span>
            <span className={`save-badge${billing === "yearly" ? "" : " hidden"}`}>Save up to 20%</span>
          </div>

          {/* Cards */}
          <div className="price-grid">
            {plans.map((plan, i) => (
              <div key={`${plan.name}-${billing}`} className={`price-card${plan.featured ? " featured" : ""}`}>
                {plan.badge && <div className="plan-badge">{plan.badge}</div>}

                <div className="plan-name">{plan.name} Plan</div>

                <div className="plan-price-row">
                  <span className="plan-price">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="plan-period">/{billing === "monthly" ? "mo" : "yr"}</span>
                  )}
                </div>

                {(plan as any).save && (
                  <span className="plan-save">{(plan as any).save}</span>
                )}

                <div className="plan-desc">{plan.description}</div>

                <hr className="plan-divider" />

                <ul className="plan-features">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="plan-feature">
                      {plan.featured ? <CheckIconWhite /> : <CheckIcon />}
                      {f}
                    </li>
                  ))}
                </ul>

                <button className={`plan-cta ${plan.featured ? "plan-cta-featured" : "plan-cta-default"}`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Bottom note */}
          <div className="price-note">
            <div className="price-note-item">
              <svg viewBox="0 0 14 14" fill="none">
                <path d="M7 1L2 3.5v4c0 3 2.1 5.8 5 6.5 2.9-.7 5-3.5 5-6.5v-4L7 1z" stroke="#0cbcdc" strokeWidth="1.4" strokeLinejoin="round"/>
                <path d="M4.5 7l2 2 3-3.5" stroke="#0cbcdc" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              No credit card required
            </div>
            <div className="price-note-sep" />
            <div className="price-note-item">
              <svg viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="#0cbcdc" strokeWidth="1.4"/>
                <path d="M4.5 7l2 2 3-3" stroke="#0cbcdc" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Cancel anytime
            </div>
            <div className="price-note-sep" />
            <div className="price-note-item">
              <svg viewBox="0 0 14 14" fill="none">
                <rect x="1" y="3" width="12" height="9" rx="1.5" stroke="#0cbcdc" strokeWidth="1.4"/>
                <path d="M1 6h12" stroke="#0cbcdc" strokeWidth="1.4"/>
                <path d="M4 9h2M9 9h1" stroke="#0cbcdc" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
              Secure payments
            </div>
          </div>

        </div>
      </section>
    </>
  )
}