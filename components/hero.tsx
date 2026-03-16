"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      hero.style.setProperty("--mx", `${x}%`)
      hero.style.setProperty("--my", `${y}%`)
    }
    hero.addEventListener("mousemove", handleMouseMove)
    return () => hero.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        /* ── TOKENS ── */
        .hero-wrap {
          --navy:       #0e1e40;
          --navy-dark:  #0a1733;
          --navy-deep:  #071028;
          --teal:       #0cbcdc;
          --teal-dark:  #0a9bb6;
          --teal-dim:   rgba(12,188,220,0.12);
          --teal-glow:  rgba(12,188,220,0.22);
          --white-60:   rgba(255,255,255,0.60);
          --white-35:   rgba(255,255,255,0.35);
          --white-10:   rgba(255,255,255,0.10);
          --white-06:   rgba(255,255,255,0.06);
          --white-03:   rgba(255,255,255,0.03);
          --font-display: 'Bricolage Grotesque', sans-serif;
          --font-body:    'Instrument Sans', sans-serif;
        }

        /* ── SHELL ── */
        .hero-wrap {
          font-family: var(--font-body);
          background: linear-gradient(135deg, var(--navy) 0%, var(--navy-dark) 55%, var(--navy-deep) 100%);
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          --mx: 50%;
          --my: 45%;
        }

        /* Mouse spotlight */
        .hero-spotlight {
          position: absolute; inset: 0; z-index: 1;
          background: radial-gradient(
            ellipse 640px 480px at var(--mx) var(--my),
            rgba(12,188,220,0.09) 0%,
            transparent 68%
          );
          pointer-events: none;
          transition: background 0.06s linear;
        }

        /* Subtle grain */
        .hero-grain {
          position: absolute; inset: 0; z-index: 1; opacity: 0.035; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 160px 160px;
        }

        /* Dot pattern */
        .hero-dots {
          position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 28px 28px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
        }

        /* Decorative rings */
        .hero-ring {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(12,188,220,0.08);
          pointer-events: none; z-index: 1;
        }

        /* Teal glow blob */
        .hero-blob {
          position: absolute; z-index: 1; pointer-events: none; border-radius: 50%;
          filter: blur(80px);
          background: rgba(12,188,220,0.08);
        }

        /* ── LAYOUT ── */
        .hero-inner {
          position: relative; z-index: 10;
          width: 100%; max-width: 1280px;
          margin: 0 auto;
          padding: 80px 64px;
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 72px;
          align-items: center;
        }

        /* ────────────────────────────
           LEFT COLUMN
        ──────────────────────────── */
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid rgba(12,188,220,0.28);
          background: rgba(12,188,220,0.07);
          border-radius: 100px;
          padding: 6px 16px 6px 10px;
          margin-bottom: 30px;
          opacity: 0;
          animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .eyebrow-pip {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--teal); flex-shrink: 0;
          box-shadow: 0 0 0 0 rgba(12,188,220,0.5);
          animation: pipPulse 2.2s ease infinite;
        }
        @keyframes pipPulse {
          0%  { box-shadow: 0 0 0 0   rgba(12,188,220,0.55); }
          60% { box-shadow: 0 0 0 7px rgba(12,188,220,0); }
          100%{ box-shadow: 0 0 0 0   rgba(12,188,220,0); }
        }
        .eyebrow-label {
          font-size: 11px; font-weight: 500; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--teal);
        }

        .hero-headline {
          font-family: var(--font-display);
          font-size: clamp(42px, 5.2vw, 72px);
          font-weight: 800;
          line-height: 1.0;
          letter-spacing: -0.03em;
          color: #ffffff;
          margin-bottom: 22px;
          opacity: 0;
          animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.18s forwards;
        }
        .headline-accent {
          color: var(--teal);
          position: relative;
          display: inline-block;
        }
        .headline-accent::after {
          content: '';
          position: absolute; left: 0; right: 0; bottom: -3px; height: 3px;
          background: linear-gradient(90deg, var(--teal), rgba(12,188,220,0.3), transparent);
          border-radius: 2px;
          transform: scaleX(0); transform-origin: left;
          animation: lineReveal 0.9s cubic-bezier(.22,1,.36,1) 0.85s forwards;
        }
        @keyframes lineReveal { to { transform: scaleX(1); } }

        .hero-sub {
          font-size: 18px; font-weight: 300; line-height: 1.72;
          color: var(--white-60);
          max-width: 480px;
          margin-bottom: 44px;
          opacity: 0;
          animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.32s forwards;
        }

        /* ── CTA BUTTONS ── */
        .hero-actions {
          display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
          opacity: 0;
          animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.46s forwards;
        }

        .store-btn {
          display: flex; align-items: center; gap: 12px;
          padding: 14px 24px; border-radius: 14px;
          text-decoration: none;
          position: relative; overflow: hidden;
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1),
                      box-shadow 0.22s ease,
                      background 0.18s ease,
                      border-color 0.18s ease;
        }
        .store-btn::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.08), transparent 60%);
          pointer-events: none;
        }

        .store-btn-primary {
          background: var(--teal);
          border: 1px solid var(--teal);
          box-shadow: 0 8px 28px rgba(12,188,220,0.28), inset 0 1px 0 rgba(255,255,255,0.18);
        }
        .store-btn-primary:hover {
          background: var(--teal-dark);
          border-color: var(--teal-dark);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 20px 48px rgba(12,188,220,0.38), 0 0 0 4px rgba(12,188,220,0.1);
        }
        .store-btn-primary:active { transform: scale(0.97); }

        .store-btn-secondary {
          background: var(--white-06);
          border: 1px solid rgba(255,255,255,0.13);
          backdrop-filter: blur(6px);
        }
        .store-btn-secondary:hover {
          background: var(--white-10);
          border-color: rgba(12,188,220,0.3);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 16px 40px rgba(0,0,0,0.3);
        }
        .store-btn-secondary:active { transform: scale(0.97); }

        .btn-icon { width: 26px; height: 26px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .btn-icon svg { width: 22px; height: 22px; }
        .btn-copy { display: flex; flex-direction: column; }
        .btn-copy-small {
          font-size: 10px; font-weight: 400; letter-spacing: 0.07em;
          text-transform: uppercase; color: rgba(255,255,255,0.55);
          line-height: 1; margin-bottom: 3px;
        }
        .btn-copy-large {
          font-family: var(--font-display);
          font-size: 15px; font-weight: 700; color: #fff;
          line-height: 1; letter-spacing: -0.01em;
        }

        /* ── TRUST ROW ── */
        .hero-trust {
          display: flex; align-items: center; gap: 20px; flex-wrap: wrap;
          margin-top: 40px;
          opacity: 0;
          animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.6s forwards;
        }
        .trust-divider { width: 1px; height: 28px; background: rgba(255,255,255,0.1); }
        .trust-stat { display: flex; flex-direction: column; }
        .trust-num {
          font-family: var(--font-display);
          font-size: 20px; font-weight: 700; color: #fff;
          line-height: 1; letter-spacing: -0.02em;
        }
        .trust-label {
          font-size: 11px; color: var(--white-35);
          margin-top: 3px; font-weight: 400;
        }

        /* ────────────────────────────
           RIGHT COLUMN — App mockup
        ──────────────────────────── */
        .hero-right {
          position: relative;
          opacity: 0;
          animation: slideIn 0.9s cubic-bezier(.22,1,.36,1) 0.38s forwards;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(52px) translateY(8px); }
          to   { opacity: 1; transform: translateX(0)    translateY(0);   }
        }

        .float-chip {
          position: absolute; top: -18px; right: 20px; z-index: 20;
          background: var(--teal);
          border: 2px solid var(--navy-dark);
          border-radius: 100px;
          padding: 6px 14px;
          font-family: var(--font-display);
          font-size: 11px; font-weight: 700; color: #fff;
          white-space: nowrap; letter-spacing: 0.02em;
          box-shadow: 0 8px 28px rgba(12,188,220,0.38);
          opacity: 0;
          animation: chipPop 0.55s cubic-bezier(.34,1.56,.64,1) 1.3s forwards;
        }
        @keyframes chipPop {
          from { opacity: 0; transform: scale(0.5) translateY(10px); }
          to   { opacity: 1; transform: scale(1)   translateY(0);    }
        }

        .mockup-card {
          background: linear-gradient(160deg, rgba(14,30,64,0.98) 0%, rgba(10,23,51,0.98) 100%);
          border: 1px solid rgba(12,188,220,0.16);
          border-radius: 28px;
          padding: 28px 24px 24px;
          box-shadow:
            0 48px 96px rgba(0,0,0,0.55),
            0  0   0 1px rgba(12,188,220,0.05),
            inset 0 1px 0 rgba(255,255,255,0.05);
          position: relative; overflow: hidden;
          animation: mockupFloat 5.5s ease-in-out infinite;
        }
        @keyframes mockupFloat {
          0%,100% { transform: translateY(0px)   rotate(0.2deg);  }
          50%     { transform: translateY(-10px)  rotate(-0.2deg); }
        }
        .mockup-card::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(12,188,220,0.5), transparent);
        }

        /* Notch */
        .mockup-notch {
          width: 72px; height: 5px;
          background: rgba(255,255,255,0.07);
          border-radius: 4px; margin: 0 auto 22px;
        }

        /* App top bar */
        .app-bar {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 20px;
        }
        .app-bar-title {
          font-family: var(--font-display);
          font-size: 16px; font-weight: 700; color: #fff; letter-spacing: -0.01em;
        }
        .app-bar-avatar {
          width: 32px; height: 32px; border-radius: 50%;
          background: linear-gradient(135deg, var(--teal), var(--teal-dark));
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-display);
          font-size: 11px; font-weight: 800; color: var(--navy-dark);
        }

        /* Record rows */
        .rec-item {
          display: flex; align-items: center; gap: 13px;
          background: var(--white-03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 14px; padding: 13px 14px;
          margin-bottom: 10px;
          cursor: default;
          transition: background 0.2s, border-color 0.2s, transform 0.22s;
        }
        .rec-item:hover {
          background: rgba(12,188,220,0.08);
          border-color: rgba(12,188,220,0.22);
          transform: translateX(5px);
        }
        .rec-item:nth-child(1){ animation: recIn 0.4s ease 1.05s both; }
        .rec-item:nth-child(2){ animation: recIn 0.4s ease 1.15s both; }
        .rec-item:nth-child(3){ animation: recIn 0.4s ease 1.25s both; }
        @keyframes recIn {
          from { opacity: 0; transform: translateX(18px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .rec-icon {
          width: 38px; height: 38px; border-radius: 11px;
          display: flex; align-items: center; justify-content: center;
          font-size: 17px; flex-shrink: 0;
        }
        .ri-teal  { background: rgba(12,188,220,0.14); }
        .ri-blue  { background: rgba(96,165,250,0.13); }
        .ri-amber { background: rgba(251,191,36,0.13); }

        .rec-body { flex: 1; min-width: 0; }
        .rec-name {
          font-size: 13px; font-weight: 500;
          color: rgba(255,255,255,0.88);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          line-height: 1; margin-bottom: 4px;
        }
        .rec-meta { font-size: 11px; color: rgba(255,255,255,0.30); }

        .rec-badge {
          font-size: 10px; font-weight: 600;
          padding: 3px 9px; border-radius: 100px; white-space: nowrap;
          letter-spacing: 0.03em;
        }
        .rb-teal  { background: rgba(12,188,220,0.15); color: var(--teal);  border: 1px solid rgba(12,188,220,0.22); }
        .rb-blue  { background: rgba(147,197,253,0.12); color: #93c5fd;     border: 1px solid rgba(147,197,253,0.2); }
        .rb-amber { background: rgba(252,211,77,0.12);  color: #fcd34d;     border: 1px solid rgba(252,211,77,0.2); }

        /* Storage bar */
        .storage-row {
          margin-top: 14px;
          padding: 13px 15px;
          background: var(--white-03);
          border: 1px solid rgba(255,255,255,0.055);
          border-radius: 13px;
        }
        .storage-head {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 9px;
        }
        .storage-lbl { font-size: 11px; color: rgba(255,255,255,0.32); }
        .storage-val {
          font-family: var(--font-display);
          font-size: 12px; font-weight: 700; color: var(--teal);
        }
        .storage-track {
          height: 4px; background: rgba(255,255,255,0.07); border-radius: 3px; overflow: hidden;
        }
        .storage-fill {
          height: 100%; width: 0; border-radius: 3px;
          background: linear-gradient(90deg, var(--teal-dark), var(--teal));
          animation: barFill 1.5s cubic-bezier(.22,1,.36,1) 1.35s forwards;
        }
        @keyframes barFill { to { width: 62%; } }

        /* ── BOTTOM DOT GRID ── */
        .bottom-dots {
          position: absolute; bottom: 28px; left: 52px; z-index: 2;
          pointer-events: none;
          display: grid; grid-template-columns: repeat(10,1fr); gap: 9px;
          opacity: 0.13;
        }
        .bd { width: 3px; height: 3px; background: #fff; border-radius: 50%; }

        /* ── KEYFRAMES ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .hero-inner {
            grid-template-columns: 1fr;
            padding: 64px 28px 80px;
            gap: 52px;
          }
          .hero-right { max-width: 400px; margin: 0 auto; width: 100%; }
          .hero-headline { font-size: clamp(38px, 8vw, 52px); }
        }
        @media (max-width: 500px) {
          .hero-actions { gap: 10px; }
          .store-btn { padding: 12px 16px; }
          .hero-trust { gap: 12px; }
          .trust-divider { display: none; }
        }
      `}</style>

      <section className="hero-wrap" ref={heroRef}>
        {/* Atmosphere layers */}
        <div className="hero-spotlight" />
        <div className="hero-grain" />
        <div className="hero-dots" />

        {/* Decorative rings */}
        <div className="hero-ring" style={{ width: 560, height: 560, top: -140, right: "2%"                    }} />
        <div className="hero-ring" style={{ width: 280, height: 280, bottom: "8%", right: "30%", opacity: 0.5 }} />
        <div className="hero-ring" style={{ width: 160, height: 160, top: "22%",  left:  "40%", opacity: 0.4 }} />

        {/* Teal glow */}
        <div className="hero-blob" style={{ width: 440, height: 440, top: -100, right: -60 }} />

        <div className="hero-inner">

          {/* ── LEFT ── */}
          <div className="hero-left">
            <div className="hero-eyebrow">
              <div className="eyebrow-pip" />
              <span className="eyebrow-label">Smart Health Management</span>
            </div>

            <h1 className="hero-headline">
              All Your Health{" "}
              <span className="headline-accent">Records</span>
              <br />in One Place.
            </h1>

            <p className="hero-sub">
              Manage your medical history with ease and access it anytime, anywhere — securely stored and always within reach.
            </p>

            <div className="hero-actions">
              {/* Google Play — primary */}
              <Link href="#" className="store-btn store-btn-primary">
                <div className="btn-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.63732 3.43396L12.3773 12.005L3.70232 20.655C3.5604 20.4701 3.45022 20.263 3.37632 20.042C3.3381 19.7917 3.3381 19.5372 3.37632 19.287V4.56696C3.35032 4.17196 3.44132 3.77696 3.63632 3.43396M16.1423 8.26696L13.2893 11.093L4.65332 2.59996C4.93332 2.50296 5.23332 2.47596 5.52632 2.52196C5.98632 2.64796 6.42532 2.84196 6.82832 3.09496L14.6443 7.41996C15.1523 7.69296 15.6473 7.97996 16.1423 8.26696ZM13.2903 12.93L16.1293 15.718L14.0713 16.864L7.79232 20.354C7.27232 20.641 6.75032 20.915 6.24232 21.228C6.02495 21.3633 5.78121 21.4507 5.52737 21.4843C5.27353 21.5179 5.01543 21.497 4.77032 21.423L13.2903 12.93ZM20.6503 12.005C20.6576 12.3546 20.5693 12.6997 20.3948 13.0028C20.2203 13.3059 19.9663 13.5556 19.6603 13.725L17.3143 15.027L14.2273 12.005L17.3273 8.93096C18.1223 9.37396 18.9043 9.81696 19.6853 10.234C19.9968 10.408 20.2526 10.6668 20.4232 10.9802C20.5938 11.2936 20.6732 11.6489 20.6503 12.005Z" fill="white" />
                  </svg>
                </div>
                <div className="btn-copy">
                  <span className="btn-copy-small">Get it on</span>
                  <span className="btn-copy-large">Google Play</span>
                </div>
              </Link>

              {/* App Store — secondary */}
              <Link href="#" className="store-btn store-btn-secondary">
                <div className="btn-icon">
                  <svg viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.033 10.6051C15.0641 13.626 17.9679 14.6313 18 14.6441C17.9754 14.715 17.536 16.0767 16.4702 17.4832C15.5489 18.6993 14.5925 19.9109 13.0861 19.9359C11.606 19.9606 11.13 19.1434 9.43771 19.1434C7.74593 19.1434 7.2171 19.9109 5.81592 19.9606C4.36185 20.0103 3.25457 18.6457 2.3256 17.434C0.427167 14.9557 -1.02359 10.4309 0.924417 7.37651C1.89213 5.85968 3.6216 4.89924 5.49867 4.8746C6.9265 4.85003 8.27425 5.74203 9.14711 5.74203C10.0194 5.74203 11.6572 4.66933 13.3789 4.82686C14.0996 4.85397 16.123 5.08971 17.4221 6.80692C17.3174 6.86552 15.0079 8.07956 15.033 10.6051M12.2513 3.18724C13.0233 2.34343 13.5428 1.16883 13.4011 0C12.2883 0.040381 10.9428 0.669587 10.1446 1.51289C9.42935 2.25975 8.80293 3.45505 8.97196 4.6007C10.2123 4.68737 11.4792 4.03156 12.2513 3.18724Z" fill="white" />
                  </svg>
                </div>
                <div className="btn-copy">
                  <span className="btn-copy-small">Download on</span>
                  <span className="btn-copy-large">App Store</span>
                </div>
              </Link>
            </div>

            {/* Trust stats */}
            <div className="hero-trust">
              <div className="trust-stat">
                <span className="trust-num">2.4M+</span>
                <span className="trust-label">Records stored</span>
              </div>
              <div className="trust-divider" />
              <div className="trust-stat">
                <span className="trust-num">98K</span>
                <span className="trust-label">Active users</span>
              </div>
              <div className="trust-divider" />
              <div className="trust-stat">
                <span className="trust-num">99.9%</span>
                <span className="trust-label">Uptime</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT — App Mockup ── */}
          <div className="hero-right">
            <div className="float-chip">✦ End-to-end encrypted</div>

            <div className="mockup-card">
              <div className="mockup-notch" />

              <div className="app-bar">
                <span className="app-bar-title">My Records</span>
                <div className="app-bar-avatar">JD</div>
              </div>

              <div className="rec-item">
                <div className="rec-icon ri-teal">🩺</div>
                <div className="rec-body">
                  <div className="rec-name">Annual Checkup</div>
                  <div className="rec-meta">Mar 12, 2025 · Dr. Amara Osei</div>
                </div>
                <div className="rec-badge rb-teal">Normal</div>
              </div>

              <div className="rec-item">
                <div className="rec-icon ri-blue">💊</div>
                <div className="rec-body">
                  <div className="rec-name">Prescription — Amoxicillin</div>
                  <div className="rec-meta">Feb 28, 2025 · City Clinic</div>
                </div>
                <div className="rec-badge rb-blue">Active</div>
              </div>

              <div className="rec-item">
                <div className="rec-icon ri-amber">🔬</div>
                <div className="rec-body">
                  <div className="rec-name">Blood Panel Results</div>
                  <div className="rec-meta">Jan 15, 2025 · MedLab Plus</div>
                </div>
                <div className="rec-badge rb-amber">Review</div>
              </div>

              <div className="storage-row">
                <div className="storage-head">
                  <span className="storage-lbl">Storage used</span>
                  <span className="storage-val">3.1 GB / 5 GB</span>
                </div>
                <div className="storage-track">
                  <div className="storage-fill" />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom dot decoration */}
        <div className="bottom-dots">
          {Array(50).fill(0).map((_, i) => <div key={i} className="bd" />)}
        </div>
      </section>
    </>
  )
}