"use client"

import Link from "next/link"

export function About() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .about-wrap {
          --navy:         #0e1e40;
          --navy-dark:    #0a1733;
          --teal:         #0cbcdc;
          --teal-dark:    #0a9bb6;
          --teal-light:   #e6f8fc;
          --teal-mid:     #b3edf7;
          --gray-50:      #f8fafc;
          --gray-100:     #f1f5f9;
          --gray-200:     #e2e8f0;
          --gray-400:     #94a3b8;
          --gray-600:     #475569;
          --gray-800:     #1e293b;
          --font-display: 'Bricolage Grotesque', sans-serif;
          --font-body:    'Instrument Sans', sans-serif;
        }

        /* ── SHELL ── */
        .about-wrap {
          font-family: var(--font-body);
          background: #ffffff;
          position: relative;
          width: 100%;
          padding: 120px 0 110px;
          overflow: hidden;
        }

        /* ── SVG BG DECORATIONS ── */
        .about-svg-bg {
          position: absolute; inset: 0;
          pointer-events: none; z-index: 0;
          overflow: hidden;
        }

        /* Dot grid pattern */
        .about-dot-pattern {
          position: absolute; pointer-events: none; z-index: 0;
          background-image: radial-gradient(circle, #cbd5e1 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .about-dot-tl { top: 0; left: 0; width: 220px; height: 280px;
          mask-image: linear-gradient(135deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(135deg, black 20%, transparent 100%); }
        .about-dot-br { bottom: 0; right: 0; width: 220px; height: 280px;
          mask-image: linear-gradient(315deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(315deg, black 20%, transparent 100%); }

        /* ── INNER ── */
        .about-inner {
          position: relative; z-index: 10;
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 64px;
        }

        /* ── SECTION LABEL ── */
        .about-label {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; margin-bottom: 18px;
          opacity: 0;
          animation: aFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .about-label-line {
          flex: 1; max-width: 80px; height: 1px;
          background: linear-gradient(90deg, transparent, var(--teal));
        }
        .about-label-line.r {
          background: linear-gradient(270deg, transparent, var(--teal));
        }
        .about-label-text {
          font-size: 11px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--teal);
        }

        /* ── HEADLINE ── */
        .about-headline {
          font-family: var(--font-display);
          font-size: clamp(34px, 4vw, 54px);
          font-weight: 800;
          line-height: 1.06;
          letter-spacing: -0.03em;
          color: var(--navy);
          text-align: center;
          margin-bottom: 72px;
          opacity: 0;
          animation: aFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s forwards;
        }
        .about-headline .hl { color: var(--teal); }

        /* ── GRID ── */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: start;
        }

        /* ══════════════════════
           LEFT COLUMN
        ══════════════════════ */
        .about-left {
          opacity: 0;
          animation: aSlideL 0.8s cubic-bezier(.22,1,.36,1) 0.28s forwards;
        }
        @keyframes aSlideL {
          from { opacity: 0; transform: translateX(-32px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        /* Brand chip */
        .brand-chip {
          display: inline-flex; align-items: center; gap: 10px;
          background: var(--teal-light);
          border: 1px solid var(--teal-mid);
          border-radius: 14px;
          padding: 10px 16px;
          margin-bottom: 28px;
        }
        .brand-chip-ico {
          width: 34px; height: 34px; border-radius: 9px;
          background: linear-gradient(135deg, var(--teal), var(--teal-dark));
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .brand-chip-ico svg { width: 18px; height: 18px; }
        .brand-chip-name {
          font-family: var(--font-display);
          font-size: 15px; font-weight: 700; color: var(--navy);
          line-height: 1; letter-spacing: -0.01em;
        }
        .brand-chip-tag {
          font-size: 11px; color: var(--gray-400); margin-top: 3px;
        }

        /* Left title */
        .about-left-h {
          font-family: var(--font-display);
          font-size: clamp(24px, 2.6vw, 36px);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.025em;
          color: var(--navy);
          margin-bottom: 32px;
        }
        .about-left-h .hl { color: var(--teal); }

        /* Stats row */
        .about-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-bottom: 36px;
        }
        .stat-card {
          background: var(--gray-50);
          border: 1px solid var(--gray-200);
          border-radius: 14px;
          padding: 16px 12px;
          text-align: center;
          transition: background 0.2s, border-color 0.2s, transform 0.2s, box-shadow 0.2s;
          cursor: default;
          position: relative; overflow: hidden;
        }
        .stat-card::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, var(--teal), var(--teal-dark));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.3s ease;
        }
        .stat-card:hover { background: var(--teal-light); border-color: var(--teal-mid); transform: translateY(-3px); box-shadow: 0 8px 24px rgba(12,188,220,0.12); }
        .stat-card:hover::before { transform: scaleX(1); }
        .stat-num {
          font-family: var(--font-display);
          font-size: 22px; font-weight: 800;
          color: var(--teal); line-height: 1;
          letter-spacing: -0.02em;
        }
        .stat-lbl {
          font-size: 10px; color: var(--gray-400);
          margin-top: 5px; font-weight: 500;
          letter-spacing: 0.06em; text-transform: uppercase;
        }

        /* CTA */
        .about-cta {
          display: inline-flex; align-items: center; gap: 10px;
          background: var(--teal);
          border: 1px solid var(--teal);
          color: #fff;
          padding: 14px 26px;
          border-radius: 14px;
          text-decoration: none;
          font-family: var(--font-display);
          font-size: 14px; font-weight: 700;
          letter-spacing: -0.01em;
          box-shadow: 0 8px 28px rgba(12,188,220,0.25), inset 0 1px 0 rgba(255,255,255,0.2);
          transition: background 0.18s, transform 0.22s cubic-bezier(.34,1.56,.64,1), box-shadow 0.22s;
          position: relative; overflow: hidden;
        }
        .about-cta::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.12), transparent 55%);
          pointer-events: none;
        }
        .about-cta:hover {
          background: var(--teal-dark); border-color: var(--teal-dark);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 20px 48px rgba(12,188,220,0.32), 0 0 0 4px rgba(12,188,220,0.1);
        }
        .about-cta:active { transform: scale(0.97); }
        .about-cta svg { width: 16px; height: 16px; flex-shrink: 0; }

        /* Pill list under CTA */
        .about-trust {
          display: flex; align-items: center; gap: 16px;
          margin-top: 20px; flex-wrap: wrap;
        }
        .trust-item {
          display: flex; align-items: center; gap: 6px;
          font-size: 12px; color: var(--gray-600); font-weight: 400;
        }
        .trust-check {
          width: 16px; height: 16px; border-radius: 50%;
          background: var(--teal-light);
          border: 1px solid var(--teal-mid);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .trust-check svg { width: 9px; height: 9px; }

        /* ══════════════════════
           RIGHT COLUMN
        ══════════════════════ */
        .about-right {
          opacity: 0;
          animation: aSlideR 0.8s cubic-bezier(.22,1,.36,1) 0.38s forwards;
        }
        @keyframes aSlideR {
          from { opacity: 0; transform: translateX(32px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        /* Mission card */
        .mission-card {
          background: #fff;
          border: 1px solid var(--gray-200);
          border-radius: 24px;
          padding: 36px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(14,30,64,0.06), 0 1px 3px rgba(14,30,64,0.04);
        }
        /* Top teal shimmer */
        .mission-card::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, var(--teal), var(--teal-dark), var(--teal));
        }
        /* SVG illustration watermark inside card */
        .mission-card-bg-svg {
          position: absolute; bottom: -20px; right: -20px;
          width: 160px; height: 160px; opacity: 0.04; pointer-events: none;
        }

        .mission-header {
          display: flex; align-items: center; gap: 14px;
          margin-bottom: 24px;
        }
        .mission-ico {
          width: 46px; height: 46px; border-radius: 13px;
          background: var(--teal-light);
          border: 1px solid var(--teal-mid);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .mission-ico svg { width: 22px; height: 22px; }
        .mission-title {
          font-family: var(--font-display);
          font-size: 18px; font-weight: 700; color: var(--navy);
          letter-spacing: -0.02em; line-height: 1;
        }
        .mission-sub {
          font-size: 12px; color: var(--teal); margin-top: 4px;
          font-weight: 600; letter-spacing: 0.05em;
        }

        .mission-text {
          font-size: 15.5px; font-weight: 300; line-height: 1.82;
          color: var(--gray-600);
          margin-bottom: 28px;
        }
        .mission-text strong { color: var(--navy); font-weight: 500; }

        /* Tags */
        .mission-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .m-tag {
          display: inline-flex; align-items: center; gap: 6px;
          background: var(--gray-50);
          border: 1px solid var(--gray-200);
          border-radius: 100px;
          padding: 5px 13px;
          font-size: 12px; font-weight: 500;
          color: var(--gray-600);
          transition: background 0.18s, border-color 0.18s, color 0.18s;
          cursor: default;
        }
        .m-tag:hover {
          background: var(--teal-light);
          border-color: var(--teal-mid);
          color: var(--teal-dark);
        }
        .m-tag-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: var(--teal); flex-shrink: 0;
        }

        /* ── SCROLL BUTTON ── */
        .about-scroll-btn {
          position: absolute; bottom: 28px; left: 50%;
          transform: translateX(-50%);
          z-index: 20;
          width: 44px; height: 44px; border-radius: 50%;
          background: var(--navy);
          border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(14,30,64,0.18);
          transition: background 0.18s, transform 0.22s cubic-bezier(.34,1.56,.64,1), box-shadow 0.22s;
          animation: btnBob 2.4s ease-in-out infinite;
        }
        .about-scroll-btn:hover {
          background: var(--teal);
          transform: translateX(-50%) scale(1.12);
          box-shadow: 0 14px 36px rgba(12,188,220,0.35);
        }
        .about-scroll-btn svg { width: 20px; height: 20px; }

        @keyframes btnBob {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50%      { transform: translateX(-50%) translateY(5px); }
        }

        @keyframes aFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .about-inner { padding: 0 28px; }
          .about-grid { grid-template-columns: 1fr; gap: 44px; }
          .about-headline { margin-bottom: 52px; }
        }
        @media (max-width: 500px) {
          .mission-card { padding: 24px 18px; }
          .about-stats { gap: 8px; }
        }
      `}</style>

      <section id="about" className="about-wrap">

        {/* ── SVG background layer ── */}
        <div className="about-svg-bg">
          {/* Large teal arc top-right */}
          <svg style={{ position:"absolute", top: -60, right: -60, width: 480, height: 480, opacity: 0.04 }} viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="240" cy="240" r="238" stroke="#0cbcdc" strokeWidth="2"/>
            <circle cx="240" cy="240" r="180" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="240" cy="240" r="120" stroke="#0cbcdc" strokeWidth="1"/>
          </svg>

          {/* Cross / plus decoration bottom-left */}
          <svg style={{ position:"absolute", bottom: 60, left: 60, width: 120, height: 120, opacity: 0.06 }} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="60" y1="0" x2="60" y2="120" stroke="#0e1e40" strokeWidth="1.5"/>
            <line x1="0" y1="60" x2="120" y2="60" stroke="#0e1e40" strokeWidth="1.5"/>
            <line x1="17" y1="17" x2="103" y2="103" stroke="#0e1e40" strokeWidth="1"/>
            <line x1="103" y1="17" x2="17" y2="103" stroke="#0e1e40" strokeWidth="1"/>
            <circle cx="60" cy="60" r="40" stroke="#0e1e40" strokeWidth="1"/>
            <circle cx="60" cy="60" r="20" stroke="#0e1e40" strokeWidth="1"/>
          </svg>

          {/* Small scattered plus signs */}
          {[
            { x: "15%", y: "22%", size: 14, op: 0.12 },
            { x: "82%", y: "18%", size: 10, op: 0.09 },
            { x: "90%", y: "72%", size: 16, op: 0.08 },
            { x: "6%",  y: "78%", size: 12, op: 0.11 },
            { x: "50%", y: "8%",  size: 10, op: 0.08 },
          ].map((p, i) => (
            <svg key={i} style={{ position:"absolute", left: p.x, top: p.y, width: p.size, height: p.size, opacity: p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}

          {/* Horizontal dashed line accent */}
          <svg style={{ position:"absolute", top: "50%", left: 0, width: "100%", height: 1, opacity: 0.04 }} viewBox="0 0 1160 1" preserveAspectRatio="none">
            <line x1="0" y1="0" x2="1160" y2="0" stroke="#0cbcdc" strokeWidth="1" strokeDasharray="6 10"/>
          </svg>
        </div>

        {/* Dot grids */}
        <div className="about-dot-pattern about-dot-tl" />
        <div className="about-dot-pattern about-dot-br" />

        <div className="about-inner">

          {/* Section label */}
          <div className="about-label">
            <div className="about-label-line" />
            <span className="about-label-text">About Us</span>
            <div className="about-label-line r" />
          </div>

          {/* Headline */}
          <h2 className="about-headline">
            What to <span className="hl">know</span> about <span className="hl">us</span>
          </h2>

          <div className="about-grid">

            {/* ── LEFT ── */}
            <div className="about-left">

              {/* Brand chip */}
              <div className="brand-chip">
                <div className="brand-chip-ico">
                  {/* Heart-pulse icon */}
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 12h2l2-3 2 6 2-3h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <div className="brand-chip-name">SurVie</div>
                  <div className="brand-chip-tag">Your health, always accessible</div>
                </div>
              </div>

              <h3 className="about-left-h">
                Health records,<br />
                <span className="hl">simplified</span> and<br />
                <span className="hl">secured</span> for you.
              </h3>

              {/* Stats */}
              <div className="about-stats">
                <div className="stat-card">
                  <div className="stat-num">2.4M+</div>
                  <div className="stat-lbl">Records</div>
                </div>
                <div className="stat-card">
                  <div className="stat-num">98K</div>
                  <div className="stat-lbl">Users</div>
                </div>
                <div className="stat-card">
                  <div className="stat-num">99.9%</div>
                  <div className="stat-lbl">Uptime</div>
                </div>
              </div>

              {/* CTA */}
              <Link href="#" className="about-cta">
                <span>Get the app</span>
                <svg viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.13377 11.2223L3.36999 6.77789L4.70384 5.489L7.18101 7.80011V0.555664H9.08652V7.80011L11.5637 5.489L12.8975 6.77789L8.13377 11.2223ZM2.41723 14.7779C1.89321 14.7779 1.44478 14.604 1.07194 14.2561C0.699094 13.9083 0.512354 13.4896 0.511719 13.0001V10.3334H2.41723V13.0001H13.8503V10.3334H15.7558V13.0001C15.7558 13.489 15.5694 13.9077 15.1965 14.2561C14.8237 14.6046 14.375 14.7785 13.8503 14.7779H2.41723Z" fill="white"/>
                </svg>
              </Link>

              {/* Trust items */}
              <div className="about-trust">
                {["Free to download", "No data selling", "HIPAA-ready"].map((t) => (
                  <div key={t} className="trust-item">
                    <div className="trust-check">
                      <svg viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5L8 3" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span>{t}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* ── RIGHT ── */}
            <div className="about-right">
              <div className="mission-card">

                {/* Watermark SVG inside card */}
                <svg className="mission-card-bg-svg" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M80 10 C80 10 40 40 40 80 C40 120 80 150 80 150 C80 150 120 120 120 80 C120 40 80 10 80 10Z" stroke="#0cbcdc" strokeWidth="3"/>
                  <circle cx="80" cy="80" r="50" stroke="#0cbcdc" strokeWidth="2"/>
                  <path d="M55 80 H75 L80 65 L85 95 L90 75 H105" stroke="#0cbcdc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>

                {/* Header */}
                <div className="mission-header">
                  <div className="mission-ico">
                    {/* Shield + cross */}
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
                      <path d="M9 12h6M12 9v6" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="mission-title">Our Mission</div>
                    <div className="mission-sub">Smarter · Safer · Accessible</div>
                  </div>
                </div>

                <p className="mission-text">
                  At SurVie, our mission is to <strong>simplify how you manage and access your health information</strong> by
                  eliminating the chaos of disorganized medical records. We empower you to store all your vital health
                  data — like <strong>vaccinations, doctor visits, surgeries, and allergies</strong> — in one secure, easily
                  accessible place.
                  <br /><br />
                  By seamlessly integrating with <strong>wearable devices</strong> and offering personalized health insights,
                  SurVie helps you stay informed and in control. Whether for daily monitoring or emergencies — where
                  first responders need critical information — <strong>SurVie ensures your health data is always at your
                  fingertips</strong>, making healthcare smarter, safer, and more accessible for everyone.
                </p>

                <div className="mission-tags">
                  {["Vaccinations","Doctor Visits","Surgeries","Allergies","Wearable Sync","Emergency Access","Health Insights"].map((tag) => (
                    <span key={tag} className="m-tag">
                      <span className="m-tag-dot" />
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Scroll button */}
        <button
          className="about-scroll-btn"
          onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
          aria-label="Scroll to Features section"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

      </section>
    </>
  )
}