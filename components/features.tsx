"use client"

import { useState } from "react"

const FEATURES_MAIN = [
  {
    id: "profiles",
    title: "Personal Profiles",
    desc: "Easily manage your health details with a personalized profile that keeps vital information at your fingertips.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <circle cx="12" cy="8" r="4" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M16 3.5c1.657 0 3 1.343 3 3" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
  },
  {
    id: "timeline",
    title: "Health Timeline",
    desc: "Track your medical history year by year, including visits, vaccinations, and treatments for a comprehensive overview.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <circle cx="12" cy="12" r="9" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M12 7v5l3 3" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 3V1M12 23v-2M3 12H1M23 12h-2" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
  },
  {
    id: "emergency",
    title: "Emergency Access",
    desc: "Quickly access critical health information in emergencies, ensuring first responders have everything they need.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 12h6M12 9v6" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "telehealth",
    title: "Telehealth Integration",
    desc: "Schedule and join virtual consultations seamlessly, bringing healthcare directly to your device.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <rect x="2" y="3" width="14" height="10" rx="2" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M16 8l5-3v9l-5-3" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M2 17h14" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
        <path d="M7 17v3M11 17v3" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
  },
]

const FEATURES_MORE = [
  {
    id: "security",
    title: "Enhanced Security",
    desc: "Your health data is protected with military-grade encryption and multi-factor authentication for complete peace of mind.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <rect x="5" y="11" width="14" height="10" rx="2" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="12" cy="16" r="1.5" fill="#0cbcdc"/>
      </svg>
    ),
  },
  {
    id: "docs",
    title: "Document Storage",
    desc: "Securely store and organize all your medical documents, test results, and imaging scans in one accessible location.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M14 2v6h6" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 13h6M9 17h4" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
      </svg>
    ),
  },
  {
    id: "family",
    title: "Family Accounts",
    desc: "Manage health records for your entire family with specialized profiles for children, elderly parents, and dependents.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <circle cx="9" cy="7" r="3" stroke="#0cbcdc" strokeWidth="1.8"/>
        <circle cx="17" cy="9" r="2.2" stroke="#0cbcdc" strokeWidth="1.5" opacity="0.6"/>
        <path d="M3 19c0-2.761 2.686-5 6-5s6 2.239 6 5" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M17 14c1.657 0 3 1.343 3 3" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      </svg>
    ),
  },
  {
    id: "wearable",
    title: "Wearable Integration",
    desc: "Connect with popular fitness trackers and health monitors to automatically sync vital health metrics and activity data.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="22" height="22">
        <rect x="7" y="2" width="10" height="18" rx="3" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M7 7h10M7 17h10" stroke="#0cbcdc" strokeWidth="1.2" strokeLinecap="round" opacity="0.35"/>
        <path d="M10 12h1l1-2 1 4 1-2h1" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export function Features() {
  const [showMore, setShowMore] = useState(false)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .feat-wrap {
          --navy:       #0e1e40;
          --navy-dark:  #0a1733;
          --navy-deep:  #071028;
          --teal:       #0cbcdc;
          --teal-dark:  #0a9bb6;
          --teal-light: rgba(12,188,220,0.10);
          --teal-border:rgba(12,188,220,0.20);
          --w60:        rgba(255,255,255,0.60);
          --w40:        rgba(255,255,255,0.40);
          --w12:        rgba(255,255,255,0.12);
          --w06:        rgba(255,255,255,0.06);
          --w03:        rgba(255,255,255,0.03);
          --font-d: 'Bricolage Grotesque', sans-serif;
          --font-b: 'Instrument Sans', sans-serif;
        }

        /* ── SHELL ── */
        .feat-wrap {
          font-family: var(--font-b);
          background: linear-gradient(175deg, var(--navy-dark) 0%, var(--navy) 50%, var(--navy-dark) 100%);
          position: relative;
          width: 100%;
          padding: 120px 0 130px;
          overflow: hidden;
        }

        /* ── BG DECORATIONS ── */
        .feat-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }

        .feat-dot-tr, .feat-dot-bl {
          position: absolute; pointer-events: none;
          background-image: radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .feat-dot-tr {
          top: 0; right: 0; width: 220px; height: 260px;
          mask-image: linear-gradient(225deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(225deg, black 20%, transparent 100%);
        }
        .feat-dot-bl {
          bottom: 0; left: 0; width: 220px; height: 260px;
          mask-image: linear-gradient(45deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(45deg, black 20%, transparent 100%);
        }

        /* ── INNER ── */
        .feat-inner {
          position: relative; z-index: 10;
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 64px;
        }

        /* ── LABEL ── */
        .feat-label {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; margin-bottom: 18px;
          opacity: 0; animation: fFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .feat-label-line { flex: 1; max-width: 80px; height: 1px; background: linear-gradient(90deg, transparent, var(--teal-border)); }
        .feat-label-line.r { background: linear-gradient(270deg, transparent, var(--teal-border)); }
        .feat-label-text { font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--teal); }

        /* ── HEADLINE ── */
        .feat-headline {
          font-family: var(--font-d);
          font-size: clamp(34px, 4vw, 54px);
          font-weight: 800; line-height: 1.05;
          letter-spacing: -0.03em; color: #fff;
          text-align: center; margin-bottom: 12px;
          opacity: 0; animation: fFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s forwards;
        }
        .feat-headline .hl { color: var(--teal); }

        .feat-sub {
          font-size: 17px; font-weight: 300; color: var(--w60);
          text-align: center; margin-bottom: 72px;
          opacity: 0; animation: fFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.25s forwards;
        }

        /* ── CARDS GRID ── */
        .feat-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }

        .feat-card {
          background: var(--w03);
          border: 1px solid var(--w12);
          border-radius: 20px;
          padding: 28px 28px 26px;
          display: flex;
          gap: 20px;
          align-items: flex-start;
          position: relative; overflow: hidden;
          transition: background 0.25s, border-color 0.25s, transform 0.25s, box-shadow 0.25s;
          cursor: default;
          opacity: 0;
          animation: fFadeUp 0.55s cubic-bezier(.22,1,.36,1) var(--delay, 0.3s) both;
        }
        .feat-card::before {
          content: '';
          position: absolute; inset: 0; border-radius: 20px;
          background: linear-gradient(135deg, rgba(12,188,220,0.06) 0%, transparent 60%);
          opacity: 0; transition: opacity 0.25s;
          pointer-events: none;
        }
        .feat-card:hover {
          background: rgba(12,188,220,0.07);
          border-color: var(--teal-border);
          transform: translateY(-4px);
          box-shadow: 0 20px 48px rgba(0,0,0,0.28), 0 0 0 1px rgba(12,188,220,0.12);
        }
        .feat-card:hover::before { opacity: 1; }

        /* top shimmer line on hover */
        .feat-card::after {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
          transform: scaleX(0); transform-origin: center;
          transition: transform 0.35s ease;
        }
        .feat-card:hover::after { transform: scaleX(1); }

        /* expanded cards fade in */
        .feat-card-extra {
          animation: fFadeUp 0.5s cubic-bezier(.22,1,.36,1) var(--delay, 0s) both;
        }

        /* Icon box */
        .feat-icon-box {
          width: 48px; height: 48px;
          border-radius: 14px;
          background: rgba(12,188,220,0.10);
          border: 1px solid rgba(12,188,220,0.18);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: background 0.25s, border-color 0.25s, transform 0.25s;
        }
        .feat-card:hover .feat-icon-box {
          background: rgba(12,188,220,0.18);
          border-color: rgba(12,188,220,0.36);
          transform: scale(1.08) rotate(-2deg);
        }

        .feat-card-body {}
        .feat-card-title {
          font-family: var(--font-d);
          font-size: 17px; font-weight: 700;
          color: #fff; line-height: 1;
          letter-spacing: -0.02em; margin-bottom: 10px;
        }
        .feat-card-desc {
          font-size: 14.5px; font-weight: 300;
          color: var(--w60); line-height: 1.72;
        }

        /* ── NUMBER BADGE (corner) ── */
        .feat-num {
          position: absolute; top: 18px; right: 20px;
          font-family: var(--font-d);
          font-size: 11px; font-weight: 700;
          color: rgba(12,188,220,0.25);
          letter-spacing: 0.04em;
          line-height: 1;
          transition: color 0.25s;
        }
        .feat-card:hover .feat-num { color: rgba(12,188,220,0.5); }

        /* ── DIVIDER between main/extra ── */
        .feat-divider {
          display: flex; align-items: center; gap: 14px;
          margin: 8px 0 20px;
          opacity: 0;
          animation: fFadeUp 0.5s cubic-bezier(.22,1,.36,1) 0.1s both;
        }
        .feat-divider-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
        }
        .feat-divider-label {
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: rgba(255,255,255,0.22);
          white-space: nowrap;
        }

        /* ── TOGGLE BUTTON ── */
        .feat-toggle-wrap {
          display: flex; justify-content: center;
          margin-top: 52px;
          opacity: 0; animation: fFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.7s forwards;
        }
        .feat-toggle-btn {
          display: inline-flex; align-items: center; gap: 10px;
          background: var(--teal);
          border: 1px solid var(--teal);
          color: #fff;
          padding: 14px 30px;
          border-radius: 14px;
          font-family: var(--font-d);
          font-size: 14px; font-weight: 700;
          letter-spacing: -0.01em; cursor: pointer;
          box-shadow: 0 8px 28px rgba(12,188,220,0.25), inset 0 1px 0 rgba(255,255,255,0.18);
          transition: background 0.18s, transform 0.22s cubic-bezier(.34,1.56,.64,1), box-shadow 0.22s;
          position: relative; overflow: hidden;
        }
        .feat-toggle-btn::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent 55%);
          pointer-events: none;
        }
        .feat-toggle-btn:hover {
          background: var(--teal-dark); border-color: var(--teal-dark);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 20px 48px rgba(12,188,220,0.34), 0 0 0 4px rgba(12,188,220,0.1);
        }
        .feat-toggle-btn:active { transform: scale(0.97); }
        .feat-toggle-icon {
          display: flex; align-items: center; justify-content: center;
          width: 20px; height: 20px;
          background: rgba(255,255,255,0.18); border-radius: 6px;
          transition: transform 0.3s cubic-bezier(.34,1.56,.64,1);
        }
        .feat-toggle-icon.open { transform: rotate(180deg); }
        .feat-toggle-icon svg { width: 12px; height: 12px; }

        /* ── ANIMATIONS ── */
        @keyframes fFadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .feat-inner { padding: 0 28px; }
          .feat-grid { grid-template-columns: 1fr; gap: 14px; }
          .feat-headline { font-size: clamp(30px, 7vw, 44px); }
        }
        @media (max-width: 500px) {
          .feat-card { padding: 22px 18px; gap: 14px; }
          .feat-icon-box { width: 42px; height: 42px; }
        }
      `}</style>

      <section id="features" className="feat-wrap">

        {/* BG decorations */}
        <div className="feat-bg">
          {/* Large teal ring top-left */}
          <svg style={{ position:"absolute", top:-120, left:-120, width:480, height:480, opacity:0.04 }} viewBox="0 0 480 480" fill="none">
            <circle cx="240" cy="240" r="238" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="240" cy="240" r="170" stroke="#0cbcdc" strokeWidth="1"/>
            <circle cx="240" cy="240" r="100" stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>

          {/* Waveform line mid-right */}
          <svg style={{ position:"absolute", top:"42%", right:0, width:260, height:80, opacity:0.06 }} viewBox="0 0 260 80" fill="none">
            <path d="M0 40 H40 L55 10 L70 70 L85 25 L100 55 L115 40 H260" stroke="#0cbcdc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

          {/* Bottom-right hex grid pattern */}
          <svg style={{ position:"absolute", bottom:-30, right:-30, width:200, height:200, opacity:0.04 }} viewBox="0 0 200 200" fill="none">
            {[0,1,2,3].map(row =>
              [0,1,2,3].map(col => {
                const ox = col * 46 + (row % 2 === 0 ? 0 : 23)
                const oy = row * 40
                const cx2 = ox + 20, cy2 = oy + 20
                return <polygon key={`${row}-${col}`} points={`${cx2},${cy2} ${cx2+18},${cy2+10} ${cx2+18},${cy2+30} ${cx2},${cy2+40} ${cx2-18},${cy2+30} ${cx2-18},${cy2+10}`} stroke="#0cbcdc" strokeWidth="1" fill="none"/>
              })
            )}
          </svg>

          {/* Plus signs scattered */}
          {[
            { left:"12%", top:"15%", size:12, op:0.12 },
            { left:"88%", top:"20%", size:10, op:0.10 },
            { left:"5%",  top:"65%", size:14, op:0.09 },
            { left:"92%", top:"78%", size:11, op:0.08 },
          ].map((p,i) => (
            <svg key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.size, height:p.size, opacity:p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}
        </div>

        {/* Dot corners */}
        <div className="feat-dot-tr" />
        <div className="feat-dot-bl" />

        <div className="feat-inner">

          {/* Label */}
          <div className="feat-label">
            <div className="feat-label-line" />
            <span className="feat-label-text">Features</span>
            <div className="feat-label-line r" />
          </div>

          {/* Headline */}
          <h2 className="feat-headline">
            Our <span className="hl">Features</span>
          </h2>
          <p className="feat-sub">Empowering your health journey, every step of the way.</p>

          {/* Main 4 cards */}
          <div className="feat-grid">
            {FEATURES_MAIN.map((f, i) => (
              <div
                key={f.id}
                className="feat-card"
                style={{ "--delay": `${0.3 + i * 0.09}s` } as React.CSSProperties}
              >
                <span className="feat-num">0{i + 1}</span>
                <div className="feat-icon-box">{f.svg}</div>
                <div className="feat-card-body">
                  <div className="feat-card-title">{f.title}</div>
                  <div className="feat-card-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Expandable extra cards */}
          {showMore && (
            <>
              <div className="feat-divider">
                <div className="feat-divider-line" />
                <span className="feat-divider-label">More features</span>
                <div className="feat-divider-line" />
              </div>

              <div className="feat-grid">
                {FEATURES_MORE.map((f, i) => (
                  <div
                    key={f.id}
                    className="feat-card feat-card-extra"
                    style={{ "--delay": `${i * 0.09}s` } as React.CSSProperties}
                  >
                    <span className="feat-num">0{i + 5}</span>
                    <div className="feat-icon-box">{f.svg}</div>
                    <div className="feat-card-body">
                      <div className="feat-card-title">{f.title}</div>
                      <div className="feat-card-desc">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Toggle button */}
          <div className="feat-toggle-wrap">
            <button className="feat-toggle-btn" onClick={() => setShowMore(!showMore)}>
              <span>{showMore ? "Show fewer features" : "Discover more features"}</span>
              <span className={`feat-toggle-icon${showMore ? " open" : ""}`}>
                <svg viewBox="0 0 12 12" fill="none">
                  <path d="M2 4l4 4 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>
          </div>

        </div>
      </section>
    </>
  )
}