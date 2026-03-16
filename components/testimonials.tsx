"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    content:
      "This app has transformed how I manage my health! The health timeline feature provides a comprehensive view of my medical history, and the reminders for medications ensure I never miss a dose. I feel empowered knowing all my information is secure and accessible whenever I need it.",
    name: "Emily Robinson",
    title: "Health Enthusiast & Advocate",
    avatar: "/avatar.png",
    initials: "ER",
    rating: 5,
  },
  {
    id: 2,
    content:
      "As someone with a chronic condition, keeping track of my medical records used to be overwhelming. SurVie has simplified everything! I can easily share my health data with new specialists, and the emergency access feature gives me peace of mind knowing first responders can access critical information.",
    name: "Michael Chen",
    title: "Patient Advocate",
    avatar: "/avatar3.png",
    initials: "MC",
    rating: 5,
  },
  {
    id: 3,
    content:
      "The family account feature is a game-changer for me as a parent. I can manage my children's vaccination records, allergies, and medical history all in one place. The interface is intuitive, and the security measures give me confidence that our sensitive information is protected.",
    name: "Sarah Johnson",
    title: "Parent & Healthcare Professional",
    avatar: "/avatar2.jpg",
    initials: "SJ",
    rating: 5,
  },
  {
    id: 4,
    content:
      "As a frequent traveler, having my medical records accessible anywhere in the world has been invaluable. During an emergency abroad, I was able to provide doctors with my complete medical history instantly. The multilingual support and international insurance integration make this app essential.",
    name: "David Okafor",
    title: "International Business Consultant",
    avatar: "/avatar4.png",
    initials: "DO",
    rating: 5,
  },
]

const SUMMARY =
  "Users consistently highlight how SurVie simplifies managing their health by securely organizing all medical records in one place. Many appreciate the seamless integration with wearable devices, allowing for real-time health monitoring and personalized insights."

export function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [dir, setDir] = useState<"left" | "right">("right")
  const [autoplay, setAutoplay] = useState(true)
  const progressRef = useRef<HTMLDivElement>(null)
  const DURATION = 6000

  useEffect(() => {
    if (!autoplay) return
    const t = setInterval(() => slide((current + 1) % testimonials.length, "right"), DURATION)
    return () => clearInterval(t)
  }, [autoplay, current])

  useEffect(() => {
    if (!progressRef.current) return
    progressRef.current.style.transition = "none"
    progressRef.current.style.width = "0%"
    void progressRef.current.offsetWidth
    progressRef.current.style.transition = `width ${DURATION}ms linear`
    progressRef.current.style.width = "100%"
  }, [current])

  const slide = (idx: number, d: "left" | "right") => {
    if (animating) return
    setDir(d)
    setAnimating(true)
    setTimeout(() => { setCurrent(idx); setAnimating(false) }, 340)
  }

  const goTo = (idx: number) => {
    slide(idx, idx > current ? "right" : "left")
    setAutoplay(false)
    setTimeout(() => setAutoplay(true), 12000)
  }
  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length)
  const next = () => goTo((current + 1) % testimonials.length)

  const t = testimonials[current]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .testi-wrap {
          --navy:       #0e1e40;
          --navy-dark:  #0a1733;
          --navy-deep:  #071028;
          --teal:       #0cbcdc;
          --teal-dark:  #0a9bb6;
          --w80:  rgba(255,255,255,0.80);
          --w55:  rgba(255,255,255,0.55);
          --w30:  rgba(255,255,255,0.30);
          --w12:  rgba(255,255,255,0.12);
          --w06:  rgba(255,255,255,0.06);
          --w03:  rgba(255,255,255,0.03);
          --font-d: 'Bricolage Grotesque', sans-serif;
          --font-b: 'Instrument Sans', sans-serif;
        }

        /* ── SHELL ── */
        .testi-wrap {
          font-family: var(--font-b);
          background: linear-gradient(165deg, var(--navy-dark) 0%, var(--navy) 55%, var(--navy-deep) 100%);
          position: relative; width: 100%;
          padding: 120px 0 130px;
          overflow: hidden;
        }

        /* ── BG LAYER ── */
        .testi-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }

        .testi-dot { position: absolute; pointer-events: none;
          background-image: radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .testi-dot-tl { top:0; left:0; width:220px; height:260px;
          mask-image: linear-gradient(135deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(135deg, black 20%, transparent 100%); }
        .testi-dot-br { bottom:0; right:0; width:220px; height:260px;
          mask-image: linear-gradient(315deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(315deg, black 20%, transparent 100%); }

        /* ── INNER ── */
        .testi-inner {
          position: relative; z-index: 10;
          max-width: 1160px; margin: 0 auto;
          padding: 0 64px;
        }

        /* ── LABEL ── */
        .testi-label {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; margin-bottom: 16px;
          opacity: 0; animation: tFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .testi-label-line { flex:1; max-width:80px; height:1px; background: linear-gradient(90deg, transparent, rgba(12,188,220,0.4)); }
        .testi-label-line.r { background: linear-gradient(270deg, transparent, rgba(12,188,220,0.4)); }
        .testi-label-text { font-size:11px; font-weight:600; letter-spacing:0.14em; text-transform:uppercase; color:var(--teal); }

        /* ── HEADLINE ── */
        .testi-headline {
          font-family: var(--font-d);
          font-size: clamp(34px, 4vw, 54px); font-weight: 800;
          line-height: 1.05; letter-spacing: -0.03em; color: #fff;
          text-align: center; margin-bottom: 12px;
          opacity: 0; animation: tFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s forwards;
        }
        .testi-headline .hl { color: var(--teal); }
        .testi-sub {
          font-size: 17px; font-weight: 300; color: var(--w55);
          text-align: center; margin-bottom: 72px;
          opacity: 0; animation: tFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.25s forwards;
        }

        /* ── LAYOUT ── */
        .testi-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px; align-items: center;
          opacity: 0; animation: tFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.35s forwards;
        }

        /* ════════════════════
           LEFT — summary + stats
        ════════════════════ */
        .testi-left {}

        .testi-summary-label {
          font-size: 11px; font-weight: 600; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--teal);
          margin-bottom: 16px; display: flex; align-items: center; gap: 8px;
        }
        .testi-summary-label::before {
          content: ''; width: 20px; height: 1px; background: var(--teal);
          display: inline-block;
        }

        .testi-summary-title {
          font-family: var(--font-d);
          font-size: clamp(26px, 2.8vw, 38px); font-weight: 700;
          line-height: 1.15; letter-spacing: -0.025em; color: #fff;
          margin-bottom: 24px;
        }
        .testi-summary-title .hl { color: var(--teal); }

        .testi-summary-text {
          font-size: 15.5px; font-weight: 300; line-height: 1.8;
          color: var(--w55); margin-bottom: 36px;
        }

        /* Stat row */
        .testi-stats {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 12px; margin-bottom: 36px;
        }
        .testi-stat {
          background: var(--w03); border: 1px solid var(--w12);
          border-radius: 16px; padding: 18px 14px; text-align: center;
          cursor: default; position: relative; overflow: hidden;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .testi-stat::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:2px;
          background: linear-gradient(90deg, var(--teal-dark), var(--teal));
          transform: scaleX(0); transform-origin: left; transition: transform 0.3s ease;
        }
        .testi-stat:hover { background: rgba(12,188,220,0.07); border-color: rgba(12,188,220,0.22); transform: translateY(-2px); }
        .testi-stat:hover::before { transform: scaleX(1); }
        .testi-stat-num { font-family: var(--font-d); font-size: 24px; font-weight: 800; color: var(--teal); line-height:1; letter-spacing:-0.02em; }
        .testi-stat-lbl { font-size: 10px; color: var(--w30); margin-top: 5px; font-weight: 400; letter-spacing:0.06em; text-transform: uppercase; }

        /* Quote icon */
        .testi-quote-icon {
          display: flex; align-items: center; gap: 10px; color: var(--w30); font-size: 13px;
        }
        .testi-quote-icon svg { width: 28px; height: 28px; opacity: 0.4; flex-shrink: 0; }

        /* ════════════════════
           RIGHT — testimonial card
        ════════════════════ */
        .testi-right { position: relative; }

        /* Big quote mark watermark */
        .testi-card-quote {
          position: absolute; top: -10px; left: 24px; z-index: 0;
          font-family: var(--font-d); font-size: 160px; font-weight: 800;
          line-height: 1; color: rgba(12,188,220,0.06);
          pointer-events: none; user-select: none; letter-spacing: -0.05em;
        }

        .testi-card {
          position: relative; z-index: 1;
          background: var(--w03); border: 1px solid var(--w12);
          border-radius: 24px; padding: 36px;
          overflow: hidden;
          box-shadow: 0 32px 64px rgba(0,0,0,0.3), 0 0 0 1px rgba(12,188,220,0.05);
        }
        /* Top shimmer */
        .testi-card::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:2px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
        }

        /* Slide animations */
        .testi-body {
          transition: opacity 0.34s ease, transform 0.34s ease;
        }
        .testi-body.exit-right { opacity:0; transform: translateX(28px); }
        .testi-body.exit-left  { opacity:0; transform: translateX(-28px); }
        .testi-body.enter      { opacity:1; transform: translateX(0); }

        /* Stars */
        .testi-stars { display: flex; gap: 4px; margin-bottom: 20px; }
        .testi-star { color: var(--teal); font-size: 14px; }

        /* Quote text */
        .testi-text {
          font-size: 15.5px; font-weight: 300; line-height: 1.82;
          color: var(--w80); margin-bottom: 28px; font-style: italic;
        }
        .testi-text strong { color: #fff; font-weight: 500; font-style: normal; }

        /* Author row */
        .testi-author { display: flex; align-items: center; gap: 14px; }
        .testi-avatar {
          width: 46px; height: 46px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(135deg, var(--teal), var(--teal-dark));
          border: 2px solid rgba(12,188,220,0.3);
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
          font-family: var(--font-d); font-size: 13px; font-weight: 700; color: var(--navy-dark);
        }
        .testi-author-info {}
        .testi-author-name { font-family: var(--font-d); font-size: 15px; font-weight: 700; color: #fff; line-height:1; letter-spacing:-0.01em; }
        .testi-author-role { font-size: 12px; color: var(--w30); margin-top: 4px; }

        /* Verified badge */
        .testi-verified {
          margin-left: auto; flex-shrink: 0;
          display: flex; align-items: center; gap: 5px;
          background: rgba(12,188,220,0.1); border: 1px solid rgba(12,188,220,0.2);
          border-radius: 100px; padding: 4px 10px;
          font-size: 10px; font-weight: 600; color: var(--teal);
          letter-spacing: 0.06em; text-transform: uppercase;
        }
        .testi-verified-dot { width:5px; height:5px; border-radius:50%; background:var(--teal); }

        /* ── BOTTOM CONTROLS ── */
        .testi-controls {
          display: flex; align-items: center; gap: 16px;
          margin-top: 28px; padding: 0 4px;
        }
        .testi-nav-btn {
          width: 44px; height: 44px; border-radius: 13px;
          border: 1px solid var(--w12); background: var(--w06);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; flex-shrink: 0;
          transition: all 0.22s cubic-bezier(.34,1.56,.64,1);
        }
        .testi-nav-btn:hover {
          background: rgba(12,188,220,0.14); border-color: rgba(12,188,220,0.3);
          transform: scale(1.1);
        }
        .testi-nav-btn svg { width: 18px; height: 18px; }

        /* Dots */
        .testi-pips { display: flex; align-items: center; gap: 7px; }
        .testi-pip {
          height: 7px; border-radius: 100px; cursor: pointer;
          background: var(--w12);
          transition: all 0.35s cubic-bezier(.22,1,.36,1);
        }
        .testi-pip.active { background: var(--teal); width: 26px !important; }
        .testi-pip:not(.active) { width: 7px; }
        .testi-pip:not(.active):hover { background: rgba(12,188,220,0.3); }

        /* Progress bar */
        .testi-progress-track {
          flex:1; height:2px; border-radius:2px;
          background: var(--w06); overflow: hidden;
        }
        .testi-progress-fill {
          height: 100%; width: 0%;
          background: linear-gradient(90deg, var(--teal-dark), var(--teal));
          border-radius: 2px;
        }

        /* Counter */
        .testi-counter {
          font-family: var(--font-d); font-size: 12px; font-weight: 700;
          color: var(--w30); flex-shrink: 0; letter-spacing: 0.04em;
          white-space: nowrap;
        }
        .testi-counter span { color: var(--teal); }

        /* ── KEYFRAMES ── */
        @keyframes tFadeUp {
          from { opacity:0; transform: translateY(22px); }
          to   { opacity:1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .testi-inner { padding: 0 28px; }
          .testi-grid { grid-template-columns: 1fr; gap: 48px; }
          .testi-headline { font-size: clamp(28px, 7vw, 42px); }
        }
        @media (max-width: 520px) {
          .testi-card { padding: 24px 18px; }
          .testi-stats { gap: 8px; }
          .testi-stat-num { font-size: 20px; }
        }
      `}</style>

      <section id="testimonials" className="testi-wrap">

        {/* BG layer */}
        <div className="testi-bg">
          {/* Arc top-right */}
          <svg style={{ position:"absolute", top:-80, right:-80, width:440, height:440, opacity:0.04 }} viewBox="0 0 440 440" fill="none">
            <circle cx="220" cy="220" r="218" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="220" cy="220" r="155" stroke="#0cbcdc" strokeWidth="1"/>
            <circle cx="220" cy="220" r="90"  stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          {/* Half ring bottom-left */}
          <svg style={{ position:"absolute", bottom:-100, left:-100, width:380, height:380, opacity:0.04 }} viewBox="0 0 380 380" fill="none">
            <circle cx="190" cy="190" r="188" stroke="#0cbcdc" strokeWidth="1.2"/>
            <circle cx="190" cy="190" r="130" stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          {/* Waveform mid */}
          <svg style={{ position:"absolute", top:"52%", right:0, width:220, height:60, opacity:0.05 }} viewBox="0 0 220 60" fill="none">
            <path d="M0 30 H35 L50 8 L65 52 L80 22 L95 45 L110 30 H220" stroke="#0cbcdc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {/* Plus signs */}
          {[
            { left:"9%",  top:"14%", s:13, op:0.11 },
            { left:"90%", top:"10%", s:10, op:0.09 },
            { left:"5%",  top:"78%", s:14, op:0.08 },
            { left:"93%", top:"80%", s:11, op:0.09 },
            { left:"50%", top:"5%",  s: 9, op:0.07 },
          ].map((p,i) => (
            <svg key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.s, height:p.s, opacity:p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}
        </div>

        {/* Dot grids */}
        <div className="testi-dot testi-dot-tl" />
        <div className="testi-dot testi-dot-br" />

        <div className="testi-inner">

          {/* Label */}
          <div className="testi-label">
            <div className="testi-label-line" />
            <span className="testi-label-text">Testimonials</span>
            <div className="testi-label-line r" />
          </div>

          {/* Headline */}
          <h2 className="testi-headline">
            What people <span className="hl">think</span> about <span className="hl">us</span>
          </h2>
          <p className="testi-sub">Real stories from real users who trust SurVie with their health.</p>

          <div className="testi-grid">

            {/* ── LEFT ── */}
            <div className="testi-left">
              <div className="testi-summary-label">User Reviews</div>

              <h3 className="testi-summary-title">
                Trusted by thousands<br />
                of <span className="hl">happy users</span>
              </h3>

              <p className="testi-summary-text">{SUMMARY}</p>

              {/* Stats */}
              <div className="testi-stats">
                <div className="testi-stat">
                  <div className="testi-stat-num">4.9★</div>
                  <div className="testi-stat-lbl">App Rating</div>
                </div>
                <div className="testi-stat">
                  <div className="testi-stat-num">98K+</div>
                  <div className="testi-stat-lbl">Active Users</div>
                </div>
                <div className="testi-stat">
                  <div className="testi-stat-num">96%</div>
                  <div className="testi-stat-lbl">Satisfaction</div>
                </div>
              </div>

              {/* Quote mark decoration */}
              <div className="testi-quote-icon">
                <svg viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 32V20C0 14.667 1.333 10.333 4 7C6.667 3.667 10.667 1.333 16 0L17.6 3.2C14.933 4.133 12.833 5.667 11.3 7.8C9.767 9.933 9 12.267 9 14.8H16V32H0ZM24 32V20C24 14.667 25.333 10.333 28 7C30.667 3.667 34.667 1.333 40 0L41.6 3.2C38.933 4.133 36.833 5.667 35.3 7.8C33.767 9.933 33 12.267 33 14.8H40V32H24Z" fill="#0cbcdc" fillOpacity="0.35"/>
                </svg>
                <span>Every review reflects a real health journey.</span>
              </div>
            </div>

            {/* ── RIGHT ── */}
            <div className="testi-right">
              <div className="testi-card-quote">"</div>

              <div className="testi-card">
                <div
                  className={`testi-body ${animating ? (dir === "right" ? "exit-right" : "exit-left") : "enter"}`}
                  key={current}
                  style={!animating ? { animation: "tFadeUp 0.4s cubic-bezier(.22,1,.36,1) forwards" } : {}}
                >
                  {/* Stars */}
                  <div className="testi-stars">
                    {Array(t.rating).fill(0).map((_, i) => (
                      <span key={i} className="testi-star">★</span>
                    ))}
                  </div>

                  {/* Text */}
                  <p className="testi-text">"{t.content}"</p>

                  {/* Author */}
                  <div className="testi-author">
                    <div className="testi-avatar">
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={46}
                        height={46}
                        style={{ width:"100%", height:"100%", objectFit:"cover" }}
                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                      />
                    </div>
                    <div className="testi-author-info">
                      <div className="testi-author-name">{t.name}</div>
                      <div className="testi-author-role">{t.title}</div>
                    </div>
                    <div className="testi-verified">
                      <span className="testi-verified-dot" />
                      Verified
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="testi-controls">
                  <button className="testi-nav-btn" onClick={prev} aria-label="Previous">
                    <svg viewBox="0 0 18 18" fill="none">
                      <path d="M11 4l-5 5 5 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  <div className="testi-pips">
                    {testimonials.map((_, i) => (
                      <div key={i} className={`testi-pip${i === current ? " active" : ""}`} onClick={() => goTo(i)} />
                    ))}
                  </div>

                  <div className="testi-progress-track">
                    <div className="testi-progress-fill" ref={progressRef} />
                  </div>

                  <span className="testi-counter">
                    <span>{String(current + 1).padStart(2, "0")}</span>
                    /{String(testimonials.length).padStart(2, "0")}
                  </span>

                  <button className="testi-nav-btn" onClick={next} aria-label="Next">
                    <svg viewBox="0 0 18 18" fill="none">
                      <path d="M7 4l5 5-5 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}