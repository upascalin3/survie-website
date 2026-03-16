"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

const NAV_LINKS = [
  { label: "Home",         href: "#" },
  { label: "About Us",     href: "#about" },
  { label: "Features",     href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Pricing",      href: "#pricing" },
  { label: "Contact",      href: "#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive]        = useState("#")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 900) setMobileOpen(false) }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const handleNav = (href: string) => {
    setActive(href)
    setMobileOpen(false)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .nav-root {
          --navy:       #0e1e40;
          --navy-dark:  #0a1733;
          --teal:       #0cbcdc;
          --teal-dark:  #0a9bb6;
          --teal-light: rgba(12,188,220,0.12);
          --teal-border:rgba(12,188,220,0.25);
          --w80:  rgba(255,255,255,0.80);
          --w55:  rgba(255,255,255,0.55);
          --w12:  rgba(255,255,255,0.12);
          --w06:  rgba(255,255,255,0.06);
          --font-d: 'Bricolage Grotesque', sans-serif;
          --font-b: 'Instrument Sans', sans-serif;
        }

        /* ── SHELL ── */
        .nav-root {
          position: fixed; top: 0; left: 0; right: 0;
          z-index: 100;
          font-family: var(--font-b);
          transition: background 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease, border-color 0.3s ease;
          border-bottom: 1px solid transparent;
        }
        .nav-root.scrolled {
          background: rgba(10,23,51,0.88);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.28), 0 1px 0 rgba(12,188,220,0.12);
          border-bottom-color: rgba(12,188,220,0.1);
        }

        /* Progress bar */
        .nav-progress {
          position: absolute; bottom: -1px; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.3s ease;
          opacity: 0;
        }
        .nav-root.scrolled .nav-progress { transform: scaleX(1); opacity: 1; }

        /* ── INNER ── */
        .nav-inner {
          max-width: 1280px; margin: 0 auto;
          padding: 16px 64px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 24px;
          transition: padding 0.3s ease;
        }
        .nav-root.scrolled .nav-inner { padding-top: 12px; padding-bottom: 12px; }

        /* ── LOGO ── */
        .nav-logo {
          font-family: var(--font-d);
          font-size: 24px; font-weight: 800;
          letter-spacing: -0.04em; color: #fff;
          text-decoration: none; line-height: 1;
          display: flex; align-items: center; gap: 0;
          flex-shrink: 0;
          transition: opacity 0.2s;
        }
        .nav-logo:hover { opacity: 0.88; }
        .nav-logo .hl { color: var(--teal); }
        .nav-logo-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--teal); margin-left: 1px; margin-bottom: 12px;
          flex-shrink: 0;
          box-shadow: 0 0 8px rgba(12,188,220,0.6);
          animation: dotPulse 2.5s ease-in-out infinite;
        }
        @keyframes dotPulse {
          0%,100% { box-shadow: 0 0 4px rgba(12,188,220,0.5); }
          50%      { box-shadow: 0 0 12px rgba(12,188,220,0.9); }
        }

        /* ── DESKTOP LINKS ── */
        .nav-links {
          display: flex; align-items: center; gap: 4px;
          flex: 1; justify-content: center;
        }
        .nav-link {
          font-size: 14px; font-weight: 400; color: var(--w80);
          text-decoration: none; padding: 7px 13px; border-radius: 10px;
          position: relative; white-space: nowrap;
          transition: color 0.18s, background 0.18s;
        }
        .nav-link::after {
          content: ''; position: absolute; bottom: 4px; left: 50%;
          width: 0; height: 2px; border-radius: 2px;
          background: var(--teal); transform: translateX(-50%);
          transition: width 0.25s cubic-bezier(.22,1,.36,1);
        }
        .nav-link:hover { color: #fff; background: var(--w06); }
        .nav-link:hover::after { width: 16px; }
        .nav-link.active { color: #fff; }
        .nav-link.active::after { width: 16px; }

        /* ── CTA BUTTONS ── */
        .nav-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }

        .nav-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 9px 20px; border-radius: 11px;
          font-family: var(--font-d); font-size: 13px; font-weight: 700;
          letter-spacing: -0.01em; text-decoration: none; cursor: pointer;
          transition: transform 0.22s cubic-bezier(.34,1.56,.64,1), box-shadow 0.22s, background 0.18s, border-color 0.18s;
          position: relative; overflow: hidden;
          white-space: nowrap;
        }
        .nav-btn::before {
          content: ''; position: absolute; inset:0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent 55%);
          pointer-events: none;
        }

        /* Primary — Get App */
        .nav-btn-primary {
          background: var(--teal); border: 1px solid var(--teal); color: #fff;
          box-shadow: 0 4px 16px rgba(12,188,220,0.28), inset 0 1px 0 rgba(255,255,255,0.18);
        }
        .nav-btn-primary:hover {
          background: var(--teal-dark); border-color: var(--teal-dark);
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 10px 28px rgba(12,188,220,0.38);
        }
        .nav-btn-primary:active { transform: scale(0.97); }
        .nav-btn-primary svg { width: 14px; height: 14px; flex-shrink: 0; }

        /* Secondary — Register Hospital */
        .nav-btn-secondary {
          background: var(--w06); border: 1px solid var(--w12); color: #fff;
          backdrop-filter: blur(4px);
        }
        .nav-btn-secondary:hover {
          background: var(--w12); border-color: var(--teal-border);
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
        }
        .nav-btn-secondary:active { transform: scale(0.97); }

        /* ── MOBILE TOGGLE ── */
        .nav-mobile-toggle {
          display: none;
          width: 40px; height: 40px; border-radius: 11px;
          border: 1px solid var(--w12); background: var(--w06);
          align-items: center; justify-content: center;
          cursor: pointer; flex-shrink: 0;
          transition: background 0.18s, border-color 0.18s;
        }
        .nav-mobile-toggle:hover { background: var(--w12); border-color: var(--teal-border); }
        .nav-mobile-toggle svg { width: 18px; height: 18px; }

        /* ── MOBILE MENU ── */
        .nav-mobile-menu {
          position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          z-index: 99;
          display: flex; flex-direction: column;
          pointer-events: none; opacity: 0;
          transition: opacity 0.28s ease;
        }
        .nav-mobile-menu.open { pointer-events: all; opacity: 1; }

        .nav-mobile-backdrop {
          position: absolute; inset: 0;
          background: rgba(7,16,40,0.6);
          backdrop-filter: blur(4px);
        }

        .nav-mobile-panel {
          position: absolute; top: 0; left: 0; right: 0;
          background: linear-gradient(170deg, var(--navy-dark), var(--navy));
          border-bottom: 1px solid rgba(12,188,220,0.15);
          padding: 0 24px 28px;
          box-shadow: 0 24px 48px rgba(0,0,0,0.4);
          transform: translateY(-100%);
          transition: transform 0.35s cubic-bezier(.22,1,.36,1);
        }
        .nav-mobile-menu.open .nav-mobile-panel { transform: translateY(0); }

        /* Mobile top shimmer */
        .nav-mobile-panel::before {
          content: ''; position: absolute; bottom:0; left:0; right:0; height:1px;
          background: linear-gradient(90deg, transparent, rgba(12,188,220,0.4), transparent);
        }

        .nav-mobile-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 0 20px;
          border-bottom: 1px solid var(--w06);
          margin-bottom: 20px;
        }

        .nav-mobile-close {
          width: 36px; height: 36px; border-radius: 10px;
          border: 1px solid var(--w12); background: var(--w06);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.18s, border-color 0.18s;
        }
        .nav-mobile-close:hover { background: rgba(239,68,68,0.15); border-color: rgba(239,68,68,0.3); }
        .nav-mobile-close svg { width: 14px; height: 14px; }

        .nav-mobile-links { display: flex; flex-direction: column; gap: 4px; margin-bottom: 24px; }
        .nav-mobile-link {
          font-size: 16px; font-weight: 500; color: var(--w80);
          text-decoration: none; padding: 12px 14px; border-radius: 12px;
          display: flex; align-items: center; justify-content: space-between;
          transition: background 0.18s, color 0.18s;
        }
        .nav-mobile-link:hover, .nav-mobile-link.active {
          background: var(--teal-light); color: #fff;
        }
        .nav-mobile-link svg { width: 14px; height: 14px; opacity: 0.4; }

        .nav-mobile-actions { display: flex; flex-direction: column; gap: 10px; }
        .nav-mobile-btn {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 13px; border-radius: 13px;
          font-family: var(--font-d); font-size: 14px; font-weight: 700;
          text-decoration: none; letter-spacing: -0.01em;
          transition: background 0.18s, transform 0.2s;
        }
        .nav-mobile-btn:active { transform: scale(0.97); }
        .nav-mobile-btn-primary { background: var(--teal); color: #fff; }
        .nav-mobile-btn-primary:hover { background: var(--teal-dark); }
        .nav-mobile-btn-secondary { background: var(--w06); border: 1px solid var(--w12); color: #fff; }
        .nav-mobile-btn-secondary:hover { background: var(--w12); }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .nav-links { display: none; }
          .nav-actions { display: none; }
          .nav-mobile-toggle { display: flex; }
          .nav-inner { padding: 14px 24px; }
        }
      `}</style>

      <nav className={`nav-root${scrolled ? " scrolled" : ""}`}>
        <div className="nav-progress" />

        <div className="nav-inner">

          {/* Logo */}
          <Link href="/" className="nav-logo" onClick={() => handleNav("#")}>
            Sur<span className="hl">Vie</span>
            <div className="nav-logo-dot" />
          </Link>

          {/* Desktop links */}
          <div className="nav-links">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className={`nav-link${active === l.href ? " active" : ""}`}
                onClick={() => handleNav(l.href)}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="nav-actions">
            <Link href="#" className="nav-btn nav-btn-primary">
              <span>Get App</span>
              <svg viewBox="0 0 16 15" fill="none">
                <path d="M8.13377 11.2223L3.36999 6.77789L4.70384 5.489L7.18101 7.80011V0.555664H9.08652V7.80011L11.5637 5.489L12.8975 6.77789L8.13377 11.2223ZM2.41723 14.7779C1.89321 14.7779 1.44478 14.604 1.07194 14.2561C0.699094 13.9083 0.512354 13.4896 0.511719 13.0001V10.3334H2.41723V13.0001H13.8503V10.3334H15.7558V13.0001C15.7558 13.489 15.5694 13.9077 15.1965 14.2561C14.8237 14.6046 14.375 14.7785 13.8503 14.7779H2.41723Z" fill="white"/>
              </svg>
            </Link>
            <Link href="/register-hospital" className="nav-btn nav-btn-secondary">
              Register Hospital
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg viewBox="0 0 18 18" fill="none">
              <path d="M2 5h14M2 9h14M2 13h10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>

        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div className={`nav-mobile-menu${mobileOpen ? " open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="nav-mobile-backdrop" onClick={() => setMobileOpen(false)} />

        <div className="nav-mobile-panel">
          <div className="nav-mobile-header">
            <Link href="/" className="nav-logo" style={{ fontSize: 22 }} onClick={() => handleNav("#")}>
              Sur<span className="hl">Vie</span>
              <div className="nav-logo-dot" />
            </Link>
            <button
              className="nav-mobile-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg viewBox="0 0 14 14" fill="none">
                <path d="M2 2l10 10M12 2L2 12" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <div className="nav-mobile-links">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className={`nav-mobile-link${active === l.href ? " active" : ""}`}
                onClick={() => handleNav(l.href)}
              >
                {l.label}
                <svg viewBox="0 0 14 14" fill="none">
                  <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            ))}
          </div>

          <div className="nav-mobile-actions">
            <Link href="#" className="nav-mobile-btn nav-mobile-btn-primary" onClick={() => setMobileOpen(false)}>
              <svg viewBox="0 0 16 15" fill="none" width="14" height="14">
                <path d="M8.13377 11.2223L3.36999 6.77789L4.70384 5.489L7.18101 7.80011V0.555664H9.08652V7.80011L11.5637 5.489L12.8975 6.77789L8.13377 11.2223ZM2.41723 14.7779C1.89321 14.7779 1.44478 14.604 1.07194 14.2561C0.699094 13.9083 0.512354 13.4896 0.511719 13.0001V10.3334H2.41723V13.0001H13.8503V10.3334H15.7558V13.0001C15.7558 13.489 15.5694 13.9077 15.1965 14.2561C14.8237 14.6046 14.375 14.7785 13.8503 14.7779H2.41723Z" fill="white"/>
              </svg>
              Get App
            </Link>
            <Link href="/register-hospital" className="nav-mobile-btn nav-mobile-btn-secondary" onClick={() => setMobileOpen(false)}>
              Register Hospital
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}