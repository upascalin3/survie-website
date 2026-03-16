"use client"

import { useState } from "react"

const faqs = [
  {
    id: "q1",
    question: "Can I receive reminders for vaccinations and checkups?",
    answer:
      "Yes, you can set up personalized reminders for vaccinations, checkups, and medication schedules. The app will notify you based on your preferences, ensuring you never miss an important health milestone.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
        <circle cx="12" cy="12" r="9" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M12 7v5l3 3" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "q2",
    question: "Is my health data secure on the app?",
    answer:
      "Absolutely. We prioritize your data security with military-grade encryption, multi-factor authentication, and granular permission controls. Your health information remains fully confidential — we never sell or share your data.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
        <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 12l2.5 2.5L15 9" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "q3",
    question: "What sets this app apart in terms of health analytics?",
    answer:
      "Our app uses advanced AI to analyze your health data and deliver personalized insights. It identifies patterns, suggests preventive measures, and helps you make informed health decisions tailored specifically to your medical history.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
        <path d="M3 12h3l3-8 4 16 3-8h5" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "q4",
    question: "How does the app ensure accessibility during emergencies?",
    answer:
      "SurVie features a dedicated emergency mode accessible even without unlocking your phone. First responders can immediately view critical information — allergies, current medications, blood type, and emergency contacts — when every second counts.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
        <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M12 8v4M12 14v.01" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "q5",
    question: "Can I integrate wearable devices with the app?",
    answer:
      "Yes — SurVie seamlessly integrates with popular wearables like Apple Watch, Fitbit, and Garmin. This enables real-time health monitoring and feeds live data directly into your health timeline for a comprehensive picture of your well-being.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
        <rect x="7" y="2" width="10" height="18" rx="3" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M10 12h1l1-2 1 4 1-2h1" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 7h10M7 17h10" stroke="#0cbcdc" strokeWidth="1.2" strokeLinecap="round" opacity="0.35"/>
      </svg>
    ),
  },
  {
    id: "q6",
    question: "Can I share records with my doctor?",
    answer:
      "Yes. SurVie lets you generate a secure, time-limited share link for any record or your full medical history. Doctors, specialists, or emergency contacts can access your data without needing to download the app.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
        <circle cx="18" cy="5" r="3" stroke="#0cbcdc" strokeWidth="1.8"/>
        <circle cx="6" cy="12" r="3" stroke="#0cbcdc" strokeWidth="1.8"/>
        <circle cx="18" cy="19" r="3" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M8.59 13.51l6.83 3.98M15.41 6.51L8.59 10.49" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export function Faqs() {
  const [open, setOpen] = useState<string | null>("q1")

  const toggle = (id: string) => setOpen(open === id ? null : id)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .faq-wrap {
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
        .faq-wrap {
          font-family: var(--font-b);
          background: #ffffff;
          position: relative; width: 100%;
          padding: 120px 0 130px;
          overflow: hidden;
        }

        /* ── BG ── */
        .faq-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
        .faq-dot { position: absolute; pointer-events: none;
          background-image: radial-gradient(circle, #cbd5e1 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .faq-dot-tl { top:0; left:0; width:200px; height:260px;
          mask-image: linear-gradient(135deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(135deg, black 20%, transparent 100%); }
        .faq-dot-br { bottom:0; right:0; width:200px; height:260px;
          mask-image: linear-gradient(315deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(315deg, black 20%, transparent 100%); }

        /* ── INNER ── */
        .faq-inner {
          position: relative; z-index: 10;
          max-width: 1160px; margin: 0 auto;
          padding: 0 64px;
        }

        /* ── LABEL ── */
        .faq-label {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; margin-bottom: 16px;
          opacity: 0; animation: qFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .faq-label-line { flex:1; max-width:80px; height:1px; background: linear-gradient(90deg, transparent, var(--teal)); }
        .faq-label-line.r { background: linear-gradient(270deg, transparent, var(--teal)); }
        .faq-label-text { font-size:11px; font-weight:600; letter-spacing:0.14em; text-transform:uppercase; color:var(--teal); }

        /* ── HEADLINE ── */
        .faq-headline {
          font-family: var(--font-d);
          font-size: clamp(34px, 4vw, 54px); font-weight: 800;
          line-height: 1.05; letter-spacing: -0.03em; color: var(--navy);
          text-align: center; margin-bottom: 12px;
          opacity: 0; animation: qFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s forwards;
        }
        .faq-headline .hl { color: var(--teal); }
        .faq-sub {
          font-size: 17px; font-weight: 300; color: var(--gray-400);
          text-align: center; margin-bottom: 72px;
          opacity: 0; animation: qFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.25s forwards;
        }

        /* ── LAYOUT ── */
        .faq-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 72px;
          align-items: start;
          opacity: 0; animation: qFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.35s forwards;
        }

        /* ════════════
           LEFT PANEL
        ════════════ */
        .faq-left {}

        .faq-left-title {
          font-family: var(--font-d);
          font-size: clamp(26px, 2.6vw, 36px); font-weight: 700;
          line-height: 1.15; letter-spacing: -0.025em; color: var(--navy);
          margin-bottom: 18px;
        }
        .faq-left-title .hl { color: var(--teal); }

        .faq-left-desc {
          font-size: 15px; font-weight: 300; line-height: 1.8;
          color: var(--gray-600); margin-bottom: 36px;
        }

        /* Support card */
        .faq-support-card {
          background: var(--navy);
          border-radius: 20px; padding: 28px 24px;
          position: relative; overflow: hidden;
          margin-bottom: 20px;
        }
        .faq-support-card::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:2px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
        }
        .support-card-icon {
          width: 42px; height: 42px; border-radius: 12px;
          background: rgba(12,188,220,0.15);
          border: 1px solid rgba(12,188,220,0.25);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 14px;
        }
        .support-card-icon svg { width: 20px; height: 20px; }
        .support-card-title {
          font-family: var(--font-d);
          font-size: 15px; font-weight: 700; color: #fff;
          margin-bottom: 8px; letter-spacing: -0.01em;
        }
        .support-card-desc {
          font-size: 13px; font-weight: 300; color: rgba(255,255,255,0.5);
          line-height: 1.7; margin-bottom: 16px;
        }
        .support-card-link {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: var(--font-d); font-size: 13px; font-weight: 700;
          color: var(--teal); text-decoration: none; letter-spacing: -0.01em;
          transition: gap 0.2s;
        }
        .support-card-link:hover { gap: 10px; }
        .support-card-link svg { width: 14px; height: 14px; }

        /* Stats row */
        .faq-stats {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .faq-stat {
          background: var(--gray-50); border: 1px solid var(--gray-200);
          border-radius: 14px; padding: 16px 14px;
          position: relative; overflow: hidden;
          cursor: default;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .faq-stat::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:2px;
          background: linear-gradient(90deg, var(--teal-dark), var(--teal));
          transform: scaleX(0); transform-origin: left; transition: transform 0.3s;
        }
        .faq-stat:hover { background: var(--teal-light); border-color: var(--teal-mid); transform: translateY(-2px); }
        .faq-stat:hover::before { transform: scaleX(1); }
        .faq-stat-num {
          font-family: var(--font-d); font-size: 22px; font-weight: 800;
          color: var(--teal); line-height: 1; letter-spacing: -0.02em;
        }
        .faq-stat-lbl {
          font-size: 10px; color: var(--gray-400); margin-top: 5px;
          font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase;
        }

        /* ════════════
           RIGHT — ACCORDION
        ════════════ */
        .faq-list { display: flex; flex-direction: column; gap: 10px; }

        .faq-item {
          background: #fff;
          border: 1.5px solid var(--gray-200);
          border-radius: 16px; overflow: hidden;
          transition: border-color 0.25s, box-shadow 0.25s;
        }
        .faq-item.is-open {
          border-color: var(--teal-mid);
          box-shadow: 0 6px 24px rgba(12,188,220,0.08);
        }

        /* Trigger */
        .faq-trigger {
          width: 100%; display: flex; align-items: center; gap: 14px;
          padding: 18px 20px; cursor: pointer; background: none; border: none;
          text-align: left;
          transition: background 0.2s;
        }
        .faq-trigger:hover { background: var(--gray-50); }
        .faq-item.is-open .faq-trigger { background: var(--teal-light); }

        .faq-trigger-icon {
          width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0;
          background: var(--gray-100); border: 1px solid var(--gray-200);
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, border-color 0.2s;
        }
        .faq-item.is-open .faq-trigger-icon {
          background: var(--teal-light); border-color: var(--teal-mid);
        }

        .faq-trigger-text {
          flex: 1; font-family: var(--font-d);
          font-size: 15px; font-weight: 600; color: var(--navy);
          line-height: 1.3; letter-spacing: -0.01em;
        }
        .faq-item.is-open .faq-trigger-text { color: var(--teal-dark); }

        /* Chevron */
        .faq-chevron {
          width: 28px; height: 28px; border-radius: 8px; flex-shrink: 0;
          background: var(--gray-100); border: 1px solid var(--gray-200);
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, transform 0.35s cubic-bezier(.34,1.56,.64,1);
        }
        .faq-item.is-open .faq-chevron {
          background: var(--teal); border-color: var(--teal);
          transform: rotate(180deg);
        }
        .faq-chevron svg { width: 13px; height: 13px; }
        .faq-item.is-open .faq-chevron svg path { stroke: white; }

        /* Content */
        .faq-body {
          max-height: 0; overflow: hidden;
          transition: max-height 0.42s cubic-bezier(.22,1,.36,1),
                      padding 0.3s ease;
          padding: 0 20px;
        }
        .faq-item.is-open .faq-body {
          max-height: 300px;
          padding: 0 20px 20px;
        }

        .faq-body-inner {
          padding-top: 4px;
          padding-left: 50px; /* align with text after icon */
          border-top: 1px solid var(--teal-mid);
          padding-top: 16px;
        }
        .faq-body-text {
          font-size: 14.5px; font-weight: 300; line-height: 1.8;
          color: var(--gray-600);
        }
        .faq-body-text strong { color: var(--navy); font-weight: 500; }

        /* ── KEYFRAMES ── */
        @keyframes qFadeUp {
          from { opacity:0; transform: translateY(22px); }
          to   { opacity:1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .faq-inner { padding: 0 28px; }
          .faq-grid { grid-template-columns: 1fr; gap: 48px; }
        }
        @media (max-width: 500px) {
          .faq-trigger { padding: 14px 14px; gap: 10px; }
          .faq-trigger-icon { width: 30px; height: 30px; }
          .faq-body-inner { padding-left: 0; }
        }
      `}</style>

      <section id="faqs" className="faq-wrap">

        {/* BG */}
        <div className="faq-bg">
          {/* Arc top-right */}
          <svg style={{ position:"absolute", top:-80, right:-80, width:400, height:400, opacity:0.04 }} viewBox="0 0 400 400" fill="none">
            <circle cx="200" cy="200" r="198" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="200" cy="200" r="138" stroke="#0cbcdc" strokeWidth="1"/>
            <circle cx="200" cy="200" r="78"  stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          {/* Arc bottom-left */}
          <svg style={{ position:"absolute", bottom:-60, left:-60, width:300, height:300, opacity:0.04 }} viewBox="0 0 300 300" fill="none">
            <circle cx="150" cy="150" r="148" stroke="#0cbcdc" strokeWidth="1.2"/>
            <circle cx="150" cy="150" r="94"  stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          {/* Waveform mid-right */}
          <svg style={{ position:"absolute", top:"50%", right:0, width:200, height:56, opacity:0.05 }} viewBox="0 0 200 56" fill="none">
            <path d="M0 28 H28 L42 8 L56 48 L70 18 L84 40 L98 28 H200" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {/* Plus signs */}
          {[
            { left:"8%",  top:"11%", s:13, op:0.1  },
            { left:"91%", top:"9%",  s:10, op:0.09 },
            { left:"4%",  top:"82%", s:14, op:0.08 },
            { left:"93%", top:"79%", s:11, op:0.08 },
            { left:"49%", top:"4%",  s: 9, op:0.07 },
          ].map((p,i) => (
            <svg key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.s, height:p.s, opacity:p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}
        </div>
        <div className="faq-dot faq-dot-tl" />
        <div className="faq-dot faq-dot-br" />

        <div className="faq-inner">

          {/* Label */}
          <div className="faq-label">
            <div className="faq-label-line" />
            <span className="faq-label-text">FAQs</span>
            <div className="faq-label-line r" />
          </div>

          <h2 className="faq-headline">
            Your <span className="hl">Questions</span>, Answered
          </h2>
          <p className="faq-sub">Everything you need to know about SurVie and your health data.</p>

          <div className="faq-grid">

            {/* ── LEFT ── */}
            <div className="faq-left">
              <h3 className="faq-left-title">
                Still have<br />
                <span className="hl">questions?</span>
              </h3>
              <p className="faq-left-desc">
                Can't find the answer you're looking for? Our support team is always ready to help you get the most out of SurVie.
              </p>

              {/* Support card */}
              <div className="faq-support-card">
                <div className="support-card-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
                    <path d="M8 10h8M8 14h5" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
                  </svg>
                </div>
                <div className="support-card-title">Chat with our team</div>
                <div className="support-card-desc">
                  Our friendly support team is available 7 days a week. Average response time is under 2 hours.
                </div>
                <a href="#contact" className="support-card-link">
                  Get in touch
                  <svg viewBox="0 0 14 14" fill="none">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="#0cbcdc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>

              {/* Stats */}
              <div className="faq-stats">
                <div className="faq-stat">
                  <div className="faq-stat-num">2h</div>
                  <div className="faq-stat-lbl">Avg. Response</div>
                </div>
                <div className="faq-stat">
                  <div className="faq-stat-num">96%</div>
                  <div className="faq-stat-lbl">Satisfaction</div>
                </div>
                <div className="faq-stat">
                  <div className="faq-stat-num">24/7</div>
                  <div className="faq-stat-lbl">Availability</div>
                </div>
                <div className="faq-stat">
                  <div className="faq-stat-num">50+</div>
                  <div className="faq-stat-lbl">Help Articles</div>
                </div>
              </div>
            </div>

            {/* ── RIGHT — Accordion ── */}
            <div className="faq-list">
              {faqs.map((faq) => (
                <div key={faq.id} className={`faq-item${open === faq.id ? " is-open" : ""}`}>

                  <button className="faq-trigger" onClick={() => toggle(faq.id)}>
                    <div className="faq-trigger-icon">{faq.icon}</div>
                    <span className="faq-trigger-text">{faq.question}</span>
                    <div className="faq-chevron">
                      <svg viewBox="0 0 14 14" fill="none">
                        <path d="M3 5l4 4 4-4" stroke={open === faq.id ? "white" : "#94a3b8"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </button>

                  <div className="faq-body">
                    <div className="faq-body-inner">
                      <p className="faq-body-text">{faq.answer}</p>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  )
}