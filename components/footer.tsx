"use client"

import Link from "next/link"
import { useState } from "react"

const NAV_LINKS = [
  { label: "Home",          href: "#" },
  { label: "About Us",      href: "#about" },
  { label: "Features",      href: "#features" },
  { label: "How it Works",  href: "#how-it-works" },
  { label: "Pricing",       href: "#pricing" },
  { label: "Testimonials",  href: "#testimonials" },
  { label: "FAQs",          href: "#faqs" },
  { label: "Contact",       href: "#contact" },
]

const SOCIALS = [
  {
    label: "Instagram",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
        <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
        <path d="M4 4l16 16M4 20L20 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export function Footer() {
  const [lang, setLang] = useState("English")

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .footer-wrap {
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

        .footer-wrap {
          font-family: var(--font-b);
          background: #ffffff;
          width: 100%;
          border-top: 1px solid var(--gray-200);
          position: relative;
          overflow: hidden;
        }

        /* ── SUBTLE BG DECORATION ── */
        .footer-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }

        /* ── TOP STRIP ── */
        .footer-top-strip {
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--teal), var(--teal-dark), var(--teal), transparent);
        }

        /* ── CTA BAND ── */
        .footer-cta-band {
          background: var(--navy);
          padding: 52px 64px;
          display: flex; align-items: center;
          justify-content: space-between; gap: 32px;
          flex-wrap: wrap;
          position: relative; overflow: hidden;
        }
        .footer-cta-band::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:2px;
          background: linear-gradient(90deg, transparent, rgba(12,188,220,0.5), transparent);
        }
        /* Decorative arcs inside band */
        .footer-cta-band-arc {
          position: absolute; border-radius: 50%; pointer-events: none;
          border: 1px solid rgba(12,188,220,0.07);
        }

        .footer-cta-left {}
        .footer-cta-eyebrow {
          font-size: 11px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--teal);
          margin-bottom: 12px; display: flex; align-items: center; gap: 8px;
        }
        .footer-cta-eyebrow::before { content:''; width:20px; height:1px; background:var(--teal); display:inline-block; }
        .footer-cta-title {
          font-family: var(--font-d);
          font-size: clamp(26px, 2.8vw, 38px); font-weight: 800;
          line-height: 1.1; letter-spacing: -0.03em; color: #fff;
          margin-bottom: 8px;
        }
        .footer-cta-title .hl { color: var(--teal); }
        .footer-cta-sub {
          font-size: 15px; font-weight: 300; color: rgba(255,255,255,0.5);
        }

        .footer-cta-right { display: flex; gap: 12px; flex-wrap: wrap; }

        .footer-store-btn {
          display: flex; align-items: center; gap: 11px;
          padding: 13px 22px; border-radius: 14px;
          text-decoration: none; cursor: pointer;
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1), box-shadow 0.22s, background 0.18s;
          position: relative; overflow: hidden;
        }
        .footer-store-btn::before {
          content: ''; position: absolute; inset:0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent 55%);
          pointer-events: none;
        }
        .footer-store-primary {
          background: var(--teal); border: 1px solid var(--teal); color: #fff;
          box-shadow: 0 8px 24px rgba(12,188,220,0.28), inset 0 1px 0 rgba(255,255,255,0.18);
        }
        .footer-store-primary:hover { background: var(--teal-dark); border-color: var(--teal-dark); transform: translateY(-3px) scale(1.02); box-shadow: 0 16px 40px rgba(12,188,220,0.38); }
        .footer-store-secondary {
          background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.13); color: #fff;
        }
        .footer-store-secondary:hover { background: rgba(255,255,255,0.10); border-color: rgba(12,188,220,0.3); transform: translateY(-3px) scale(1.02); }
        .footer-store-btn:active { transform: scale(0.97) !important; }
        .fs-icon { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .fs-icon svg { width: 20px; height: 20px; }
        .fs-copy { display: flex; flex-direction: column; }
        .fs-copy-small { font-size: 10px; color: rgba(255,255,255,0.5); letter-spacing: 0.07em; text-transform: uppercase; line-height:1; margin-bottom:3px; }
        .fs-copy-large { font-family: var(--font-d); font-size: 14px; font-weight: 700; color: #fff; line-height:1; letter-spacing:-0.01em; }

        /* ── MAIN FOOTER BODY ── */
        .footer-body {
          position: relative; z-index: 10;
          max-width: 1160px; margin: 0 auto;
          padding: 56px 64px 0;
        }

        .footer-cols {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
          gap: 48px;
          margin-bottom: 48px;
        }

        /* ── COL 1 — brand ── */
        .footer-brand {}
        .footer-logo {
          display: inline-flex; align-items: center; gap: 0;
          font-family: var(--font-d); font-size: 26px; font-weight: 800;
          letter-spacing: -0.04em; color: var(--navy);
          text-decoration: none; margin-bottom: 16px;
          line-height: 1;
        }
        .footer-logo .hl { color: var(--teal); }
        .footer-logo-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--teal); margin-left: 2px; margin-bottom: 14px; flex-shrink: 0;
        }

        .footer-brand-desc {
          font-size: 14px; font-weight: 300; line-height: 1.8;
          color: var(--gray-600); margin-bottom: 24px; max-width: 260px;
        }

        /* Language select */
        .footer-lang-wrap { display: flex; align-items: center; gap: 8px; margin-bottom: 24px; }
        .footer-lang-icon { width: 16px; height: 16px; color: var(--gray-400); flex-shrink: 0; }
        .footer-lang-select {
          background: var(--gray-50); border: 1px solid var(--gray-200);
          border-radius: 10px; padding: 7px 12px;
          font-family: var(--font-b); font-size: 13px; font-weight: 400;
          color: var(--gray-800); outline: none; cursor: pointer;
          transition: border-color 0.2s;
          appearance: none; -webkit-appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%2394a3b8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 10px center;
          background-size: 10px;
          padding-right: 28px;
        }
        .footer-lang-select:focus { border-color: var(--teal-mid); }

        /* Socials */
        .footer-socials { display: flex; gap: 8px; }
        .footer-social {
          width: 36px; height: 36px; border-radius: 10px;
          border: 1px solid var(--gray-200); background: var(--gray-50);
          display: flex; align-items: center; justify-content: center;
          color: var(--gray-400); text-decoration: none;
          transition: background 0.18s, border-color 0.18s, color 0.18s, transform 0.2s cubic-bezier(.34,1.56,.64,1);
        }
        .footer-social:hover { background: var(--teal-light); border-color: var(--teal-mid); color: var(--teal-dark); transform: translateY(-3px) scale(1.08); }

        /* ── COL 2 & 3 — nav ── */
        .footer-col-title {
          font-family: var(--font-d); font-size: 13px; font-weight: 700;
          color: var(--navy); letter-spacing: -0.01em;
          margin-bottom: 18px; text-transform: uppercase;
          letter-spacing: 0.08em; font-size: 11px;
        }
        .footer-nav { display: flex; flex-direction: column; gap: 10px; }
        .footer-nav-link {
          font-size: 14px; font-weight: 400; color: var(--gray-600);
          text-decoration: none; display: flex; align-items: center; gap: 6px;
          transition: color 0.18s, gap 0.18s;
        }
        .footer-nav-link::before {
          content: ''; width: 0; height: 1px; background: var(--teal);
          transition: width 0.22s ease; display: inline-block; flex-shrink: 0;
        }
        .footer-nav-link:hover { color: var(--teal-dark); gap: 10px; }
        .footer-nav-link:hover::before { width: 10px; }

        /* ── COL 4 — QR ── */
        .footer-qr-col {}
        .footer-qr-desc {
          font-size: 13px; font-weight: 400; color: var(--gray-600);
          line-height: 1.6; margin-bottom: 16px;
        }
        .footer-qr-box {
          display: inline-block;
          background: #fff; border: 1.5px solid var(--gray-200);
          border-radius: 14px; padding: 10px;
          box-shadow: 0 4px 16px rgba(14,30,64,0.06);
          transition: box-shadow 0.2s, border-color 0.2s, transform 0.22s cubic-bezier(.34,1.56,.64,1);
        }
        .footer-qr-box:hover { border-color: var(--teal-mid); box-shadow: 0 8px 28px rgba(12,188,220,0.12); transform: translateY(-2px); }
        .footer-qr-label {
          font-size: 11px; font-weight: 600; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--gray-400);
          text-align: center; margin-top: 10px;
        }

        /* ── BOTTOM BAR ── */
        .footer-bottom {
          border-top: 1px solid var(--gray-200);
          padding: 20px 64px 28px;
          max-width: 1160px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 12px;
        }
        .footer-copyright {
          font-size: 13px; color: var(--gray-400); font-weight: 400;
        }
        .footer-copyright strong { color: var(--navy); font-weight: 600; }
        .footer-bottom-links { display: flex; gap: 20px; flex-wrap: wrap; }
        .footer-bottom-link {
          font-size: 13px; color: var(--gray-400); text-decoration: none;
          transition: color 0.18s;
        }
        .footer-bottom-link:hover { color: var(--teal-dark); }

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
          .footer-cta-band { padding: 40px 28px; }
          .footer-body { padding: 48px 28px 0; }
          .footer-cols { grid-template-columns: 1fr 1fr; gap: 36px; }
          .footer-bottom { padding: 20px 28px 24px; }
        }
        @media (max-width: 640px) {
          .footer-cols { grid-template-columns: 1fr; gap: 32px; }
          .footer-cta-band { flex-direction: column; }
          .footer-bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <footer className="footer-wrap">

        {/* Subtle BG decorations */}
        <div className="footer-bg">
          <svg style={{ position:"absolute", bottom:-40, right:-40, width:280, height:280, opacity:0.03 }} viewBox="0 0 280 280" fill="none">
            <circle cx="140" cy="140" r="138" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="140" cy="140" r="90"  stroke="#0cbcdc" strokeWidth="1"/>
          </svg>
          {[
            { left:"5%",  top:"10%", s:11, op:0.07 },
            { left:"92%", top:"8%",  s: 9, op:0.06 },
            { left:"50%", top:"3%",  s: 8, op:0.05 },
          ].map((p,i) => (
            <svg key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.s, height:p.s, opacity:p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}
        </div>

        {/* Top color strip */}
        <div className="footer-top-strip" />

       

        {/* ── MAIN BODY ── */}
        <div className="footer-body">
          <div className="footer-cols">

            {/* Brand col */}
            <div className="footer-brand">
              <Link href="/" className="footer-logo">
                Sur<span className="hl">Vie</span><div className="footer-logo-dot" />
              </Link>
              <p className="footer-brand-desc">
                Your complete health records platform — secure, accessible, and always with you. Manage your medical history with confidence.
              </p>

              <div className="footer-lang-wrap">
                <svg className="footer-lang-icon" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="#94a3b8" strokeWidth="1.8"/>
                  <path d="M12 3c0 0-4 3-4 9s4 9 4 9M12 3c0 0 4 3 4 9s-4 9-4 9M3 12h18" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <select
                  className="footer-lang-select"
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>Kinyarwanda</option>
                </select>
              </div>

              <div className="footer-socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} className="footer-social" aria-label={s.label}>
                    {s.svg}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation col 1 */}
            <div>
              <div className="footer-col-title">Navigation</div>
              <nav className="footer-nav">
                {NAV_LINKS.slice(0, 4).map((l) => (
                  <Link key={l.label} href={l.href} className="footer-nav-link">{l.label}</Link>
                ))}
              </nav>
            </div>

            {/* Navigation col 2 */}
            <div>
              <div className="footer-col-title">Company</div>
              <nav className="footer-nav">
                {NAV_LINKS.slice(4).map((l) => (
                  <Link key={l.label} href={l.href} className="footer-nav-link">{l.label}</Link>
                ))}
                <Link href="#" className="footer-nav-link">Privacy Policy</Link>
                <Link href="#" className="footer-nav-link">Terms of Service</Link>
              </nav>
            </div>

            {/* QR col */}
            <div className="footer-qr-col">
              <div className="footer-col-title">Download</div>
              <p className="footer-qr-desc">
                Scan to download SurVie on the App Store or Google Play.
              </p>
              <div className="footer-qr-box">
                <svg width="90" height="90" viewBox="0 0 150 131" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#fc)">
                    <path d="M56.25 0H0V49.125H56.25V0ZM46.875 40.9375H9.375V8.1875H46.875V40.9375Z" fill="#0e1e40"/>
                    <path d="M18.75 16.375H37.5V32.75H18.75V16.375ZM0 131H56.25V81.875H0V131ZM9.375 90.0625H46.875V122.812H9.375V90.0625Z" fill="#0e1e40"/>
                    <path d="M18.75 98.25H37.5V114.625H18.75V98.25ZM93.75 0V49.125H150V0H93.75ZM140.625 40.9375H103.125V8.1875H140.625V40.9375Z" fill="#0e1e40"/>
                    <path d="M112.5 16.375H131.25V32.75H112.5V16.375ZM18.75 57.3125H0V73.6875H28.125V65.5H18.75V57.3125ZM65.625 73.6875H84.375V90.0625H65.625V73.6875ZM28.125 57.3125H46.875V65.5H28.125V57.3125ZM84.375 98.25H65.625V106.438H75V114.625H84.375V106.438V98.25ZM56.25 57.3125V65.5H46.875V73.6875H65.625V57.3125H56.25ZM75 32.75H84.375V49.125H75V32.75ZM84.375 65.5V73.6875H103.125V57.3125H75V65.5H84.375ZM65.625 49.125H75V57.3125H65.625V49.125ZM84.375 114.625H103.125V131H84.375V114.625ZM65.625 114.625H75V131H65.625V114.625ZM84.375 90.0625H93.75V98.25H84.375V90.0625ZM84.375 24.5625V8.1875H75V0H65.625V32.75H75V24.5625H84.375ZM112.5 114.625H121.875V131H112.5V114.625ZM112.5 98.25H131.25V106.438H112.5V98.25ZM103.125 106.438H112.5V114.625H103.125V106.438ZM93.75 98.25H103.125V106.438H93.75V98.25ZM131.25 81.875V90.0625H140.625V98.25H150V81.875H140.625H131.25ZM140.625 106.438H131.25V131H150V114.625H140.625V106.438ZM93.75 81.875V90.0625H121.875V73.6875H103.125V81.875H93.75ZM112.5 57.3125V65.5H131.25V73.6875H150V57.3125H131.25H112.5Z" fill="#0e1e40"/>
                  </g>
                  <defs>
                    <clipPath id="fc"><rect width="150" height="131" fill="white"/></clipPath>
                  </defs>
                </svg>
              </div>
              <div className="footer-qr-label">Scan with your camera</div>
            </div>

          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2024 <strong>SurVie</strong> — All rights reserved.
            Built with care for your health.
          </p>
          <div className="footer-bottom-links">
            <Link href="#" className="footer-bottom-link">Privacy Policy</Link>
            <Link href="#" className="footer-bottom-link">Terms of Service</Link>
            <Link href="#" className="footer-bottom-link">Cookie Policy</Link>
            <Link href="#" className="footer-bottom-link">Accessibility</Link>
          </div>
        </div>

      </footer>
    </>
  )
}