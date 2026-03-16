"use client"

import { useState, useEffect, useRef } from "react"

const steps = [
  {
    id: 1,
    title: "Login & Secure Access",
    description:
      "Easily log in using your email or phone number, with options for biometric authentication and password recovery.",
    image: "/images/login-screen.png",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <rect x="3" y="11" width="18" height="11" rx="2" stroke="#0cbcdc" strokeWidth="1.8"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="12" cy="16" r="1.5" fill="#0cbcdc"/>
        <path d="M12 17.5v2" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: "#0cbcdc",
    tag: "Authentication",
  },
  {
    id: 2,
    title: "Home Dashboard",
    description: "View key health stats, upcoming appointments, and personalized health reminders all in one place.",
    image: "/images/home-dashboard.png",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#0cbcdc" strokeWidth="1.8"/>
        <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="#0cbcdc" strokeWidth="1.8"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="#0cbcdc" strokeWidth="1.8"/>
        <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="#0cbcdc" strokeWidth="1.8" opacity="0.45"/>
      </svg>
    ),
    color: "#0cbcdc",
    tag: "Overview",
  },
  {
    id: 3,
    title: "Medical Records",
    description:
      "Access and manage your medical history, search records, and upload important health documents effortlessly.",
    image: "/images/medical-records.png",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M14 2v6h6" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 13h6M9 17h4" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
      </svg>
    ),
    color: "#0cbcdc",
    tag: "Records",
  },
  {
    id: 4,
    title: "AI Health Assistant",
    description:
      "Get instant answers to health-related questions, medication reminders, and hospital recommendations from our AI-powered chatbot.",
    image: "/images/chatbot.png",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M8 10h8M8 14h5" stroke="#0cbcdc" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
      </svg>
    ),
    color: "#0cbcdc",
    tag: "AI Chatbot",
  },
  {
    id: 5,
    title: "Find Hospitals",
    description: "Quickly locate nearby hospitals that match your insurance coverage and get directions in one tap.",
    image: "/images/find-hospitals.png",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" stroke="#0cbcdc" strokeWidth="1.8"/>
        <circle cx="12" cy="10" r="3" stroke="#0cbcdc" strokeWidth="1.8"/>
      </svg>
    ),
    color: "#0cbcdc",
    tag: "Hospitals",
  },
]

export function HowItWorks() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [animDir, setAnimDir] = useState<"left"|"right">("right")
  const [isAnimating, setIsAnimating] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const DURATION = 5000

  useEffect(() => {
    if (!autoplay) return
    const interval = setInterval(() => {
      navigate((current + 1) % steps.length, "right")
    }, DURATION)
    return () => clearInterval(interval)
  }, [autoplay, current])

  // Reset progress bar on slide change
  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.transition = "none"
      progressRef.current.style.width = "0%"
      // Force reflow
      void progressRef.current.offsetWidth
      progressRef.current.style.transition = `width ${DURATION}ms linear`
      progressRef.current.style.width = "100%"
    }
  }, [current])

  const navigate = (idx: number, dir: "left"|"right") => {
    if (isAnimating) return
    setAnimDir(dir)
    setIsAnimating(true)
    setTimeout(() => {
      setCurrent(idx)
      setIsAnimating(false)
    }, 320)
  }

  const goTo = (idx: number) => {
    const dir = idx > current ? "right" : "left"
    navigate(idx, dir)
    setAutoplay(false)
    setTimeout(() => setAutoplay(true), 12000)
  }
  const next = () => goTo((current + 1) % steps.length)
  const prev = () => goTo((current - 1 + steps.length) % steps.length)

  const step = steps[current]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .hiw-wrap {
          --navy:        #0e1e40;
          --navy-dark:   #0a1733;
          --teal:        #0cbcdc;
          --teal-dark:   #0a9bb6;
          --teal-light:  #e6f8fc;
          --teal-mid:    #b3edf7;
          --gray-50:     #f8fafc;
          --gray-100:    #f1f5f9;
          --gray-200:    #e2e8f0;
          --gray-400:    #94a3b8;
          --gray-600:    #475569;
          --gray-800:    #1e293b;
          --font-d: 'Bricolage Grotesque', sans-serif;
          --font-b: 'Instrument Sans', sans-serif;
        }

        /* ── SHELL ── */
        .hiw-wrap {
          font-family: var(--font-b);
          background: #ffffff;
          position: relative;
          width: 100%;
          padding: 120px 0 130px;
          overflow: hidden;
        }

        /* ── BG SVG LAYER ── */
        .hiw-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }

        /* Dot grids */
        .hiw-dot { position: absolute; pointer-events: none;
          background-image: radial-gradient(circle, #cbd5e1 1px, transparent 1px);
          background-size: 22px 22px; }
        .hiw-dot-tl { top:0; left:0; width:200px; height:260px;
          mask-image: linear-gradient(135deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(135deg, black 20%, transparent 100%); }
        .hiw-dot-br { bottom:0; right:0; width:200px; height:260px;
          mask-image: linear-gradient(315deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(315deg, black 20%, transparent 100%); }

        /* ── INNER ── */
        .hiw-inner {
          position: relative; z-index: 10;
          max-width: 1160px; margin: 0 auto;
          padding: 0 64px;
        }

        /* ── LABEL ── */
        .hiw-label {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; margin-bottom: 16px;
          opacity: 0; animation: hFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .hiw-label-line { flex:1; max-width:80px; height:1px; background: linear-gradient(90deg, transparent, var(--teal)); }
        .hiw-label-line.r { background: linear-gradient(270deg, transparent, var(--teal)); }
        .hiw-label-text { font-size:11px; font-weight:600; letter-spacing:0.14em; text-transform:uppercase; color:var(--teal); }

        /* ── HEADLINE ── */
        .hiw-headline {
          font-family: var(--font-d);
          font-size: clamp(34px, 4vw, 54px);
          font-weight: 800; line-height: 1.05;
          letter-spacing: -0.03em; color: var(--navy);
          text-align: center; margin-bottom: 12px;
          opacity: 0; animation: hFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s forwards;
        }
        .hiw-headline .hl { color: var(--teal); }
        .hiw-sub {
          font-size: 17px; font-weight: 300; color: var(--gray-400);
          text-align: center; margin-bottom: 72px;
          opacity: 0; animation: hFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.25s forwards;
        }

        /* ── STEP TABS ── */
        .hiw-tabs {
          display: flex; gap: 8px; justify-content: center;
          flex-wrap: wrap; margin-bottom: 64px;
          opacity: 0; animation: hFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.35s forwards;
        }
        .hiw-tab {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 18px; border-radius: 100px;
          font-size: 13px; font-weight: 500;
          cursor: pointer; border: 1.5px solid var(--gray-200);
          background: var(--gray-50); color: var(--gray-400);
          transition: all 0.22s cubic-bezier(.22,1,.36,1);
          white-space: nowrap;
        }
        .hiw-tab:hover { border-color: var(--teal-mid); color: var(--teal-dark); background: var(--teal-light); }
        .hiw-tab.active {
          background: var(--navy); border-color: var(--navy);
          color: #fff;
          box-shadow: 0 8px 24px rgba(14,30,64,0.18);
          transform: translateY(-1px);
        }
        .hiw-tab-num {
          width: 20px; height: 20px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; font-weight: 700; flex-shrink: 0;
          background: rgba(255,255,255,0.15);
        }
        .hiw-tab:not(.active) .hiw-tab-num { background: var(--gray-200); color: var(--gray-600); }

        /* ── MAIN CONTENT GRID ── */
        .hiw-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
          opacity: 0; animation: hFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.45s forwards;
        }

        /* ── LEFT — info panel ── */
        .hiw-info { position: relative; }

        .hiw-step-tag {
          display: inline-flex; align-items: center; gap: 7px;
          background: var(--teal-light);
          border: 1px solid var(--teal-mid);
          border-radius: 100px;
          padding: 5px 14px;
          font-size: 11px; font-weight: 600;
          color: var(--teal-dark);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 22px;
        }
        .step-tag-dot { width:6px; height:6px; border-radius:50%; background:var(--teal); }

        .hiw-step-counter {
          display: flex; align-items: baseline; gap: 6px;
          margin-bottom: 20px;
        }
        .step-big-num {
          font-family: var(--font-d);
          font-size: 80px; font-weight: 800;
          line-height: 1; letter-spacing: -0.05em;
          color: var(--teal-light);
          position: relative;
          -webkit-text-stroke: 2px var(--teal-mid);
        }
        .step-of {
          font-family: var(--font-d);
          font-size: 18px; font-weight: 600;
          color: var(--gray-200);
          margin-bottom: 8px;
        }

        .hiw-step-title {
          font-family: var(--font-d);
          font-size: clamp(24px, 2.8vw, 36px);
          font-weight: 800; line-height: 1.12;
          letter-spacing: -0.03em;
          color: var(--navy);
          margin-bottom: 18px;
        }
        .hiw-step-title .hl { color: var(--teal); }

        .hiw-step-desc {
          font-size: 16px; font-weight: 300; line-height: 1.8;
          color: var(--gray-600);
          margin-bottom: 36px;
          max-width: 440px;
        }

        /* Nav controls */
        .hiw-nav {
          display: flex; align-items: center; gap: 14px;
        }
        .hiw-nav-btn {
          width: 46px; height: 46px; border-radius: 13px;
          border: 1.5px solid var(--gray-200);
          background: #fff;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all 0.22s cubic-bezier(.34,1.56,.64,1);
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        .hiw-nav-btn:hover {
          border-color: var(--teal);
          background: var(--teal-light);
          transform: scale(1.08);
          box-shadow: 0 6px 20px rgba(12,188,220,0.18);
        }
        .hiw-nav-btn svg { width: 18px; height: 18px; }

        /* Progress dots */
        .hiw-dots { display: flex; align-items: center; gap: 8px; }
        .hiw-dot-pip {
          height: 8px; border-radius: 100px;
          cursor: pointer;
          background: var(--gray-200);
          transition: all 0.35s cubic-bezier(.22,1,.36,1);
        }
        .hiw-dot-pip.active { background: var(--teal); width: 28px !important; }
        .hiw-dot-pip:not(.active) { width: 8px; }
        .hiw-dot-pip:not(.active):hover { background: var(--teal-mid); }

        /* Progress bar */
        .hiw-progress-track {
          flex: 1; height: 3px; border-radius: 2px;
          background: var(--gray-100); overflow: hidden;
        }
        .hiw-progress-fill {
          height: 100%; width: 0%;
          background: linear-gradient(90deg, var(--teal-dark), var(--teal));
          border-radius: 2px;
        }

        /* ── RIGHT — Phone mockup ── */
        .hiw-phone-wrap {
          position: relative;
          display: flex; align-items: center; justify-content: center;
        }

        /* Decorative circle behind phone */
        .hiw-phone-circle {
          position: absolute;
          width: 360px; height: 360px;
          border-radius: 50%;
          background: radial-gradient(circle, var(--teal-light) 0%, transparent 70%);
          z-index: 0;
        }

        /* Orbit rings */
        .hiw-orbit {
          position: absolute; border-radius: 50%;
          border: 1px dashed var(--teal-mid);
          pointer-events: none; z-index: 1;
          animation: orbitSpin 20s linear infinite;
        }
        .hiw-orbit-2 { animation-duration: 30s; animation-direction: reverse; border-style: solid; border-color: rgba(12,188,220,0.08); }
        @keyframes orbitSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        /* Orbit dots */
        .hiw-orbit-dot {
          position: absolute;
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--teal);
          top: -4px; left: 50%; transform: translateX(-50%);
          box-shadow: 0 0 8px rgba(12,188,220,0.5);
        }

        /* Phone frame */
        .hiw-phone {
          position: relative; z-index: 10;
          width: 220px;
          background: var(--navy);
          border-radius: 36px;
          border: 6px solid var(--navy-dark);
          box-shadow:
            0 40px 80px rgba(14,30,64,0.22),
            0 0 0 1px rgba(12,188,220,0.12),
            inset 0 1px 0 rgba(255,255,255,0.06);
          overflow: hidden;
          animation: phoneFloat 5s ease-in-out infinite;
        }
        @keyframes phoneFloat {
          0%,100% { transform: translateY(0px) rotate(0.5deg); }
          50%      { transform: translateY(-10px) rotate(-0.5deg); }
        }

        /* Notch */
        .phone-notch {
          width: 60px; height: 20px;
          background: var(--navy-dark);
          border-radius: 0 0 16px 16px;
          margin: 0 auto;
          position: relative; z-index: 5;
        }

        /* Phone screen */
        .phone-screen {
          aspect-ratio: 9/18;
          background: var(--navy-dark);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 16px 12px;
          gap: 10px;
          position: relative; overflow: hidden;
        }

        /* Teal shimmer on screen */
        .phone-screen::before {
          content: '';
          position: absolute; top:0; left:0; right:0; height:2px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
        }

        /* Slide content anim */
        .phone-slide {
          width: 100%; height: 100%;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 10px;
          transition: opacity 0.32s ease, transform 0.32s ease;
        }
        .phone-slide.exit-left  { opacity: 0; transform: translateX(-30px); }
        .phone-slide.exit-right { opacity: 0; transform: translateX(30px); }
        .phone-slide.enter { opacity: 1; transform: translateX(0); }

        .phone-screen-icon {
          width: 52px; height: 52px; border-radius: 16px;
          background: rgba(12,188,220,0.12);
          border: 1px solid rgba(12,188,220,0.22);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 4px;
        }

        .phone-screen-title {
          font-family: var(--font-d);
          font-size: 11px; font-weight: 700; color: #fff;
          letter-spacing: -0.01em; text-align: center; line-height: 1.3;
          padding: 0 8px;
        }

        /* Mini UI elements inside phone */
        .phone-mini-bar {
          width: 100%; height: 6px; border-radius: 3px;
          background: rgba(255,255,255,0.07);
          overflow: hidden;
        }
        .phone-mini-fill {
          height: 100%; border-radius: 3px;
          background: linear-gradient(90deg, var(--teal-dark), var(--teal));
        }
        .phone-mini-row {
          display: flex; gap: 6px; width: 100%;
        }
        .phone-mini-card {
          flex: 1; height: 32px; border-radius: 8px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.07);
          display: flex; align-items: center; justify-content: center;
          font-size: 8px; color: rgba(255,255,255,0.4);
        }
        .phone-mini-list-item {
          width: 100%; height: 22px; border-radius: 6px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
        }

        /* Floating info chips around phone */
        .hiw-chip {
          position: absolute; z-index: 20;
          background: #fff;
          border: 1px solid var(--gray-200);
          border-radius: 12px;
          padding: 8px 12px;
          display: flex; align-items: center; gap: 8px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
          white-space: nowrap;
          animation: chipFloat 4s ease-in-out infinite;
        }
        .hiw-chip-2 { animation-delay: -2s; }
        @keyframes chipFloat {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        .chip-icon {
          width: 28px; height: 28px; border-radius: 8px;
          background: var(--teal-light);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .chip-icon svg { width: 14px; height: 14px; }
        .chip-text { display: flex; flex-direction: column; }
        .chip-label { font-size: 10px; color: var(--gray-400); font-weight: 400; line-height: 1; margin-bottom: 2px; }
        .chip-value { font-family: var(--font-d); font-size: 13px; font-weight: 700; color: var(--navy); line-height: 1; }

        /* ── KEYFRAMES ── */
        @keyframes hFadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .hiw-inner { padding: 0 28px; }
          .hiw-content { grid-template-columns: 1fr; gap: 52px; }
          .hiw-phone-wrap { order: -1; }
          .hiw-tabs { gap: 6px; }
          .hiw-tab { font-size: 12px; padding: 7px 14px; }
        }
        @media (max-width: 520px) {
          .step-big-num { font-size: 56px; }
          .hiw-phone { width: 180px; }
          .hiw-chip { display: none; }
        }
      `}</style>

      <section id="how-it-works" className="hiw-wrap">

        {/* BG layer */}
        <div className="hiw-bg">
          {/* Arc top-right */}
          <svg style={{ position:"absolute", top:-80, right:-80, width:440, height:440, opacity:0.04 }} viewBox="0 0 440 440" fill="none">
            <circle cx="220" cy="220" r="218" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="220" cy="220" r="155" stroke="#0cbcdc" strokeWidth="1"/>
            <circle cx="220" cy="220" r="88"  stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          {/* Waveform mid-left */}
          <svg style={{ position:"absolute", top:"45%", left:0, width:200, height:60, opacity:0.06 }} viewBox="0 0 200 60" fill="none">
            <path d="M0 30 H25 L38 8 L52 52 L65 20 L78 42 L90 30 H200" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {/* Plus signs */}
          {[
            { left:"8%",  top:"12%", s:12, op:0.1 },
            { left:"91%", top:"8%",  s:10, op:0.09 },
            { left:"4%",  top:"80%", s:14, op:0.08 },
            { left:"93%", top:"75%", s:11, op:0.09 },
            { left:"48%", top:"5%",  s:9,  op:0.07 },
          ].map((p,i) => (
            <svg key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.s, height:p.s, opacity:p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}
        </div>

        {/* Dot grids */}
        <div className="hiw-dot hiw-dot-tl" />
        <div className="hiw-dot hiw-dot-br" />

        <div className="hiw-inner">

          {/* Label */}
          <div className="hiw-label">
            <div className="hiw-label-line" />
            <span className="hiw-label-text">How it works</span>
            <div className="hiw-label-line r" />
          </div>

          {/* Headline */}
          <h2 className="hiw-headline">
            How it <span className="hl">works</span>
          </h2>
          <p className="hiw-sub">Five simple steps to take full control of your health.</p>

          {/* Step tabs */}
          <div className="hiw-tabs">
            {steps.map((s, i) => (
              <button key={s.id} className={`hiw-tab${i === current ? " active" : ""}`} onClick={() => goTo(i)}>
                <span className="hiw-tab-num">{i + 1}</span>
                {s.tag}
              </button>
            ))}
          </div>

          {/* Main content */}
          <div className="hiw-content">

            {/* LEFT — info */}
            <div className="hiw-info">

              <div className="hiw-step-tag">
                <span className="step-tag-dot" />
                Step {current + 1} of {steps.length}
              </div>

              <div className="hiw-step-counter">
                <span className="step-big-num">0{current + 1}</span>
                <span className="step-of">/ 0{steps.length}</span>
              </div>

              <h3
                className="hiw-step-title"
                key={`title-${current}`}
                style={{ animation: "hFadeUp 0.45s cubic-bezier(.22,1,.36,1) forwards" }}
              >
                {step.title}
              </h3>

              <p
                className="hiw-step-desc"
                key={`desc-${current}`}
                style={{ animation: "hFadeUp 0.45s cubic-bezier(.22,1,.36,1) 0.07s both" }}
              >
                {step.description}
              </p>

              {/* Nav + dots */}
              <div className="hiw-nav">
                <button className="hiw-nav-btn" onClick={prev} aria-label="Previous">
                  <svg viewBox="0 0 18 18" fill="none">
                    <path d="M11 4l-5 5 5 5" stroke="#0e1e40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <div className="hiw-dots">
                  {steps.map((_, i) => (
                    <div
                      key={i}
                      className={`hiw-dot-pip${i === current ? " active" : ""}`}
                      onClick={() => goTo(i)}
                    />
                  ))}
                </div>

                <div className="hiw-progress-track">
                  <div className="hiw-progress-fill" ref={progressRef} />
                </div>

                <button className="hiw-nav-btn" onClick={next} aria-label="Next">
                  <svg viewBox="0 0 18 18" fill="none">
                    <path d="M7 4l5 5-5 5" stroke="#0e1e40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

            </div>

            {/* RIGHT — phone mockup */}
            <div className="hiw-phone-wrap">

              {/* Glow circle */}
              <div className="hiw-phone-circle" />

              {/* Orbit ring 1 */}
              <div className="hiw-orbit" style={{ width:320, height:320 }}>
                <div className="hiw-orbit-dot" />
              </div>
              {/* Orbit ring 2 */}
              <div className="hiw-orbit hiw-orbit-2" style={{ width:420, height:420, opacity:0.5 }} />

              {/* Floating chips */}
              <div className="hiw-chip" style={{ top:"12%", left:"-2%" }}>
                <div className="chip-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="chip-text">
                  <span className="chip-label">Security</span>
                  <span className="chip-value">Encrypted</span>
                </div>
              </div>

              <div className="hiw-chip hiw-chip-2" style={{ bottom:"18%", right:"-2%" }}>
                <div className="chip-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l7.84 7.84 7.84-7.84a5.5 5.5 0 0 0 0-7.78z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="chip-text">
                  <span className="chip-label">Records</span>
                  <span className="chip-value">2.4M+</span>
                </div>
              </div>

              {/* Phone */}
              <div className="hiw-phone">
                <div className="phone-notch" />
                <div className="phone-screen">
                  <div
                    className="phone-slide enter"
                    key={current}
                    style={{ animation: `hFadeUp 0.4s cubic-bezier(.22,1,.36,1) forwards` }}
                  >
                    <div className="phone-screen-icon">{step.icon}</div>
                    <div className="phone-screen-title">{step.title}</div>
                    <div className="phone-mini-bar" style={{ marginTop: 4 }}>
                      <div className="phone-mini-fill" style={{ width: `${((current + 1) / steps.length) * 100}%`, transition: "width 0.8s ease" }} />
                    </div>
                    <div className="phone-mini-row">
                      <div className="phone-mini-card">Stats</div>
                      <div className="phone-mini-card">History</div>
                    </div>
                    <div className="phone-mini-list-item" />
                    <div className="phone-mini-list-item" style={{ opacity: 0.6 }} />
                    <div className="phone-mini-list-item" style={{ opacity: 0.3 }} />
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  )
}