"use client"

import { useState } from "react"

const pillars = [
  {
    id: "encryption",
    title: "AES-256 Encryption",
    desc: "Your health data is fully protected with AES-256 encryption, ensuring that both your records and personal details remain secure and private at rest and in transit.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <rect x="5" y="11" width="14" height="10" rx="2" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="12" cy="16" r="1.5" fill="#0cbcdc"/>
        <path d="M12 17.5v1.5" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    badge: "Military-grade",
  },
  {
    id: "compliance",
    title: "HIPAA & GDPR Compliant",
    desc: "SurVie adheres to HIPAA and GDPR standards, so your data is treated with the highest level of legal protection worldwide — no matter where you are.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M14 2v6h6" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 15l2 2 4-4" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    badge: "Certified",
  },
  {
    id: "control",
    title: "Full Data Control",
    desc: "You have complete control over your data — view, update, or delete your records anytime. Only you decide who can access your health information.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <circle cx="12" cy="8" r="4" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M17 14l2 2 3-3" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
      </svg>
    ),
    badge: "You decide",
  },
  {
    id: "2fa",
    title: "Two-Factor Authentication",
    desc: "Add an extra layer of protection with 2FA, including biometric authentication and one-time codes — ensuring only you can access your account.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <rect x="7" y="2" width="10" height="18" rx="3" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M7 7h10M7 17h10" stroke="#0cbcdc" strokeWidth="1.2" strokeLinecap="round" opacity="0.3"/>
        <path d="M10 12h1l.75-2 .75 4 .75-2H14" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    badge: "Biometric ready",
  },
]

const privacySections = [
  {
    title: "1. Introduction",
    content:
      "At SurVie, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our health records platform. Please read this policy carefully. If you do not agree with its terms, please do not access the application.",
  },
  {
    title: "2. Collection of Your Information",
    content:
      "We may collect Personal Data (name, email, telephone) you voluntarily provide during registration; Health Data including medical history, treatments and medications you choose to store; Derivative Data our servers automatically collect such as IP address and access times; and Mobile Device Data including your device ID, model, and location if you access via a mobile device.",
  },
  {
    title: "3. Use of Your Information",
    content:
      "We use collected information to create and manage your account, provide health record services, send account notifications, monitor usage trends to improve your experience, notify you of application updates, resolve disputes, and prevent fraudulent transactions.",
  },
  {
    title: "4. Disclosure of Your Information",
    content:
      "We may share your information when required by law or to protect rights, with third-party service providers who perform services on our behalf (subject to strict confidentiality obligations), or for any other purpose with your explicit prior consent.",
  },
  {
    title: "5. Security of Your Information",
    content:
      "We use administrative, technical, and physical security measures including AES-256 encryption to protect your personal information. While we take reasonable steps to secure your data, no transmission method can be guaranteed 100% secure.",
  },
  {
    title: "6. Policy for Children",
    content:
      "We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us immediately.",
  },
  {
    title: "7. Contact Us",
    content:
      "If you have questions about this Privacy Policy, please contact us at privacy@survie.com or write to SurVie Inc., 123 Health Street, Medical City, MC 12345.",
  },
]

export function Security() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .sec-wrap {
          --navy:       #0e1e40;
          --navy-dark:  #0a1733;
          --navy-deep:  #071028;
          --teal:       #0cbcdc;
          --teal-dark:  #0a9bb6;
          --teal-light: #e6f8fc;
          --w80:  rgba(255,255,255,0.80);
          --w55:  rgba(255,255,255,0.55);
          --w30:  rgba(255,255,255,0.30);
          --w14:  rgba(255,255,255,0.14);
          --w08:  rgba(255,255,255,0.08);
          --w04:  rgba(255,255,255,0.04);
          --font-d: 'Bricolage Grotesque', sans-serif;
          --font-b: 'Instrument Sans', sans-serif;
        }

        /* ── SHELL ── */
        .sec-wrap {
          font-family: var(--font-b);
          background: linear-gradient(165deg, var(--navy-dark) 0%, var(--navy) 55%, var(--navy-deep) 100%);
          position: relative; width: 100%;
          padding: 120px 0 130px;
          overflow: hidden;
        }

        /* ── BG ── */
        .sec-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
        .s-dot { position: absolute; pointer-events: none;
          background-image: radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .s-dot-tl { top:0; left:0; width:220px; height:260px;
          mask-image: linear-gradient(135deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(135deg, black 20%, transparent 100%); }
        .s-dot-br { bottom:0; right:0; width:220px; height:260px;
          mask-image: linear-gradient(315deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(315deg, black 20%, transparent 100%); }

        /* ── INNER ── */
        .sec-inner {
          position: relative; z-index: 10;
          max-width: 1160px; margin: 0 auto;
          padding: 0 64px;
        }

        /* ── LABEL ── */
        .sec-label {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; margin-bottom: 16px;
          opacity: 0; animation: sFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .s-label-line { flex:1; max-width:80px; height:1px; background: linear-gradient(90deg, transparent, rgba(12,188,220,0.4)); }
        .s-label-line.r { background: linear-gradient(270deg, transparent, rgba(12,188,220,0.4)); }
        .s-label-text { font-size:11px; font-weight:600; letter-spacing:0.14em; text-transform:uppercase; color:var(--teal); }

        /* ── HEADLINE ── */
        .sec-headline {
          font-family: var(--font-d);
          font-size: clamp(34px, 4vw, 54px); font-weight: 800;
          line-height: 1.05; letter-spacing: -0.03em; color: #fff;
          text-align: center; margin-bottom: 12px;
          opacity: 0; animation: sFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s forwards;
        }
        .sec-headline .hl { color: var(--teal); }
        .sec-sub {
          font-size: 17px; font-weight: 300; color: var(--w55);
          text-align: center; margin-bottom: 72px;
          opacity: 0; animation: sFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.25s forwards;
        }

        /* ── HERO BANNER ── */
        .sec-banner {
          background: var(--w04); border: 1px solid var(--w14);
          border-radius: 24px; padding: 40px 44px;
          display: flex; align-items: center; gap: 40px;
          margin-bottom: 40px; position: relative; overflow: hidden;
          opacity: 0; animation: sFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.3s forwards;
        }
        .sec-banner::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:2px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
        }
        .sec-banner-shield {
          width: 80px; height: 80px; border-radius: 20px; flex-shrink: 0;
          background: rgba(12,188,220,0.1); border: 1px solid rgba(12,188,220,0.22);
          display: flex; align-items: center; justify-content: center;
        }
        .sec-banner-shield svg { width: 38px; height: 38px; }
        .sec-banner-body { flex: 1; }
        .sec-banner-title {
          font-family: var(--font-d); font-size: 22px; font-weight: 700;
          color: #fff; letter-spacing: -0.02em; margin-bottom: 8px;
        }
        .sec-banner-desc { font-size: 15px; font-weight: 300; color: var(--w55); line-height: 1.7; }
        .sec-banner-badges { display: flex; gap: 8px; flex-wrap: wrap; }
        .sec-banner-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(12,188,220,0.1); border: 1px solid rgba(12,188,220,0.22);
          border-radius: 100px; padding: 5px 13px;
          font-size: 11px; font-weight: 600; color: var(--teal);
          letter-spacing: 0.04em;
        }
        .sec-banner-badge-dot { width:5px; height:5px; border-radius:50%; background:var(--teal); }

        /* ── GRID ── */
        .sec-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 16px; margin-bottom: 52px;
          opacity: 0; animation: sFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.4s forwards;
        }

        .sec-card {
          background: var(--w04); border: 1px solid var(--w14);
          border-radius: 20px; padding: 28px;
          display: flex; gap: 18px; align-items: flex-start;
          position: relative; overflow: hidden;
          cursor: default;
          transition: background 0.25s, border-color 0.25s, transform 0.25s, box-shadow 0.25s;
        }
        .sec-card::after {
          content: ''; position: absolute; top:0; left:0; right:0; height:1px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
          transform: scaleX(0); transform-origin: center;
          transition: transform 0.35s ease;
        }
        .sec-card:hover {
          background: rgba(12,188,220,0.07); border-color: rgba(12,188,220,0.22);
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.22), 0 0 0 1px rgba(12,188,220,0.1);
        }
        .sec-card:hover::after { transform: scaleX(1); }
        .sec-card:hover .sec-card-icon { background: rgba(12,188,220,0.18); border-color: rgba(12,188,220,0.35); transform: scale(1.08) rotate(-2deg); }

        .sec-card-icon {
          width: 48px; height: 48px; border-radius: 14px; flex-shrink: 0;
          background: rgba(12,188,220,0.1); border: 1px solid rgba(12,188,220,0.18);
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, border-color 0.2s, transform 0.25s;
        }

        .sec-card-body { flex: 1; }
        .sec-card-top { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
        .sec-card-title {
          font-family: var(--font-d); font-size: 16px; font-weight: 700;
          color: #fff; letter-spacing: -0.01em; line-height: 1;
        }
        .sec-card-badge {
          font-size: 10px; font-weight: 600; letter-spacing: 0.06em;
          padding: 2px 9px; border-radius: 100px; white-space: nowrap;
          background: rgba(12,188,220,0.12); border: 1px solid rgba(12,188,220,0.2);
          color: var(--teal);
        }
        .sec-card-desc { font-size: 14px; font-weight: 300; color: var(--w55); line-height: 1.75; }

        /* ── BOTTOM CTA ── */
        .sec-bottom {
          display: flex; align-items: center; justify-content: center;
          gap: 10px; flex-wrap: wrap;
          opacity: 0; animation: sFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.55s forwards;
        }
        .sec-bottom-text { font-size: 15px; color: var(--w55); font-weight: 300; }
        .sec-policy-btn {
          display: inline-flex; align-items: center; gap: 7px;
          background: var(--teal); border: 1px solid var(--teal);
          color: #fff; padding: 10px 20px; border-radius: 12px;
          font-family: var(--font-d); font-size: 13px; font-weight: 700;
          letter-spacing: -0.01em; cursor: pointer;
          box-shadow: 0 6px 20px rgba(12,188,220,0.25);
          transition: background 0.18s, transform 0.22s cubic-bezier(.34,1.56,.64,1), box-shadow 0.22s;
        }
        .sec-policy-btn:hover { background: var(--teal-dark); border-color: var(--teal-dark); transform: translateY(-2px) scale(1.03); box-shadow: 0 12px 32px rgba(12,188,220,0.35); }
        .sec-policy-btn:active { transform: scale(0.97); }
        .sec-policy-btn svg { width: 14px; height: 14px; }

        /* ══════════════
           MODAL
        ══════════════ */
        .modal-backdrop {
          position: fixed; inset: 0; z-index: 50;
          background: rgba(7,16,40,0.75);
          backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center;
          padding: 20px;
          animation: backdropIn 0.25s ease forwards;
        }
        @keyframes backdropIn { from { opacity:0; } to { opacity:1; } }

        .modal-box {
          background: #fff; border-radius: 24px;
          width: 100%; max-width: 720px; max-height: 82vh;
          display: flex; flex-direction: column;
          overflow: hidden;
          box-shadow: 0 48px 96px rgba(0,0,0,0.4), 0 0 0 1px rgba(12,188,220,0.1);
          animation: modalIn 0.35s cubic-bezier(.22,1,.36,1) forwards;
        }
        @keyframes modalIn {
          from { opacity:0; transform: scale(0.92) translateY(24px); }
          to   { opacity:1; transform: scale(1)    translateY(0); }
        }

        /* Modal header */
        .modal-header {
          display: flex; align-items: center; gap: 14px;
          padding: 20px 24px; border-bottom: 1px solid #e2e8f0;
          flex-shrink: 0; position: relative; overflow: hidden;
        }
        .modal-header::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:3px;
          background: linear-gradient(90deg, #0cbcdc, #0a9bb6, #0cbcdc);
        }
        .modal-header-icon {
          width: 40px; height: 40px; border-radius: 11px;
          background: #e6f8fc; border: 1px solid #b3edf7;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .modal-header-icon svg { width: 18px; height: 18px; }
        .modal-title { font-family: var(--font-d); font-size: 18px; font-weight: 700; color: #0e1e40; letter-spacing: -0.02em; flex: 1; }
        .modal-close {
          width: 34px; height: 34px; border-radius: 9px;
          border: 1px solid #e2e8f0; background: #f8fafc;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; flex-shrink: 0;
          transition: background 0.18s, border-color 0.18s, transform 0.2s;
        }
        .modal-close:hover { background: #fee2e2; border-color: #fca5a5; transform: scale(1.08); }
        .modal-close svg { width: 14px; height: 14px; }

        /* Modal body */
        .modal-body { flex: 1; overflow-y: auto; padding: 28px 24px; scroll-behavior: smooth; }
        .modal-body::-webkit-scrollbar { width: 4px; }
        .modal-body::-webkit-scrollbar-track { background: #f1f5f9; }
        .modal-body::-webkit-scrollbar-thumb { background: #b3edf7; border-radius: 2px; }

        .modal-section { margin-bottom: 28px; }
        .modal-section-title {
          font-family: var(--font-d); font-size: 15px; font-weight: 700;
          color: #0e1e40; letter-spacing: -0.01em;
          margin-bottom: 10px; display: flex; align-items: center; gap: 8px;
        }
        .modal-section-title::before {
          content: ''; display: inline-block; width: 3px; height: 16px;
          background: #0cbcdc; border-radius: 2px; flex-shrink: 0;
        }
        .modal-section-text { font-size: 14px; font-weight: 300; color: #475569; line-height: 1.8; }

        /* Modal footer */
        .modal-footer {
          padding: 16px 24px; border-top: 1px solid #e2e8f0;
          display: flex; justify-content: space-between; align-items: center;
          flex-shrink: 0; background: #f8fafc;
        }
        .modal-footer-note { font-size: 12px; color: #94a3b8; }
        .modal-footer-btn {
          background: #0cbcdc; border: 1px solid #0cbcdc;
          color: #fff; padding: 10px 22px; border-radius: 10px;
          font-family: var(--font-d); font-size: 13px; font-weight: 700;
          cursor: pointer; letter-spacing: -0.01em;
          transition: background 0.18s, transform 0.2s cubic-bezier(.34,1.56,.64,1);
        }
        .modal-footer-btn:hover { background: #0a9bb6; transform: scale(1.03); }

        /* ── KEYFRAMES ── */
        @keyframes sFadeUp {
          from { opacity:0; transform: translateY(22px); }
          to   { opacity:1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .sec-inner { padding: 0 28px; }
          .sec-grid { grid-template-columns: 1fr; }
          .sec-banner { flex-direction: column; gap: 24px; padding: 28px 24px; }
          .sec-banner-shield { width: 60px; height: 60px; }
        }
        @media (max-width: 520px) {
          .sec-card { flex-direction: column; gap: 12px; }
          .modal-box { border-radius: 16px; }
        }
      `}</style>

      <section id="security" className="sec-wrap">

        {/* BG */}
        <div className="sec-bg">
          <svg style={{ position:"absolute", top:-80, right:-80, width:420, height:420, opacity:0.04 }} viewBox="0 0 420 420" fill="none">
            <circle cx="210" cy="210" r="208" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="210" cy="210" r="148" stroke="#0cbcdc" strokeWidth="1"/>
            <circle cx="210" cy="210" r="85"  stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          <svg style={{ position:"absolute", bottom:-60, left:-60, width:320, height:320, opacity:0.04 }} viewBox="0 0 320 320" fill="none">
            <circle cx="160" cy="160" r="158" stroke="#0cbcdc" strokeWidth="1.2"/>
            <circle cx="160" cy="160" r="100" stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          <svg style={{ position:"absolute", top:"46%", left:0, width:200, height:56, opacity:0.05 }} viewBox="0 0 200 56" fill="none">
            <path d="M0 28 H28 L42 8 L56 48 L70 18 L84 40 L98 28 H200" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {[
            { left:"9%",  top:"12%", s:13, op:0.11 },
            { left:"91%", top:"9%",  s:10, op:0.09 },
            { left:"5%",  top:"80%", s:14, op:0.08 },
            { left:"93%", top:"79%", s:11, op:0.08 },
            { left:"49%", top:"4%",  s: 9, op:0.07 },
          ].map((p,i) => (
            <svg key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.s, height:p.s, opacity:p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}
        </div>
        <div className="s-dot s-dot-tl" />
        <div className="s-dot s-dot-br" />

        <div className="sec-inner">

          {/* Label */}
          <div className="sec-label">
            <div className="s-label-line" />
            <span className="s-label-text">Security & Privacy</span>
            <div className="s-label-line r" />
          </div>

          <h2 className="sec-headline">
            Your data is <span className="hl">safe</span> with us
          </h2>
          <p className="sec-sub">
            We built SurVie with privacy and security at the core — not as an afterthought.
          </p>

          {/* Hero banner */}
          <div className="sec-banner">
            <div className="sec-banner-shield">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M9 12l2.5 2.5L15 9" stroke="#0cbcdc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="sec-banner-body">
              <div className="sec-banner-title">Enterprise-grade protection for your health data</div>
              <div className="sec-banner-desc">
                Every record you store is encrypted, every access is authenticated, and every transaction is logged — so you always know your data is safe.
              </div>
            </div>
            <div className="sec-banner-badges">
              {["HIPAA", "GDPR", "AES-256", "SOC 2"].map(b => (
                <div key={b} className="sec-banner-badge">
                  <span className="sec-banner-badge-dot" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* 4 pillars */}
          <div className="sec-grid">
            {pillars.map((p, i) => (
              <div
                key={p.id}
                className="sec-card"
                style={{ animationDelay: `${0.4 + i * 0.08}s` }}
              >
                <div className="sec-card-icon">{p.svg}</div>
                <div className="sec-card-body">
                  <div className="sec-card-top">
                    <div className="sec-card-title">{p.title}</div>
                    <div className="sec-card-badge">{p.badge}</div>
                  </div>
                  <div className="sec-card-desc">{p.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="sec-bottom">
            <span className="sec-bottom-text">Want to learn more about how we protect your data?</span>
            <button className="sec-policy-btn" onClick={() => setShowModal(true)}>
              Read our Privacy Policy
              <svg viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

        </div>
      </section>

      {/* ── MODAL ── */}
      {showModal && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">

            <div className="modal-header">
              <div className="modal-header-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
                  <path d="M9 12l2.5 2.5L15 9" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="modal-title">Privacy Policy</span>
              <button className="modal-close" onClick={() => setShowModal(false)} aria-label="Close">
                <svg viewBox="0 0 14 14" fill="none">
                  <path d="M2 2l10 10M12 2L2 12" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            <div className="modal-body">
              {privacySections.map((s) => (
                <div key={s.title} className="modal-section">
                  <div className="modal-section-title">{s.title}</div>
                  <p className="modal-section-text">{s.content}</p>
                </div>
              ))}
            </div>

            <div className="modal-footer">
              <span className="modal-footer-note">Last updated: January 2025</span>
              <button className="modal-footer-btn" onClick={() => setShowModal(false)}>
                Got it, close
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  )
}