"use client"

import { useState } from "react"

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [focused, setFocused] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1400)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Instrument+Sans:wght@300;400;500&display=swap');

        .contact-wrap {
          --navy:       #0e1e40;
          --navy-dark:  #0a1733;
          --navy-deep:  #071028;
          --teal:       #0cbcdc;
          --teal-dark:  #0a9bb6;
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
        .contact-wrap {
          font-family: var(--font-b);
          background: linear-gradient(170deg, var(--navy) 0%, var(--navy-dark) 55%, var(--navy-deep) 100%);
          position: relative; width: 100%;
          padding: 120px 0 130px;
          overflow: hidden;
        }

        /* ── BG LAYER ── */
        .contact-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }

        .c-dot { position: absolute; pointer-events: none;
          background-image: radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .c-dot-tl { top:0; left:0; width:220px; height:260px;
          mask-image: linear-gradient(135deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(135deg, black 20%, transparent 100%); }
        .c-dot-br { bottom:0; right:0; width:220px; height:260px;
          mask-image: linear-gradient(315deg, black 20%, transparent 100%);
          -webkit-mask-image: linear-gradient(315deg, black 20%, transparent 100%); }

        /* ── INNER ── */
        .contact-inner {
          position: relative; z-index: 10;
          max-width: 1160px; margin: 0 auto;
          padding: 0 64px;
        }

        /* ── LABEL ── */
        .contact-label {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; margin-bottom: 16px;
          opacity: 0; animation: cFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.05s forwards;
        }
        .c-label-line { flex:1; max-width:80px; height:1px; background: linear-gradient(90deg, transparent, rgba(12,188,220,0.4)); }
        .c-label-line.r { background: linear-gradient(270deg, transparent, rgba(12,188,220,0.4)); }
        .c-label-text { font-size:11px; font-weight:600; letter-spacing:0.14em; text-transform:uppercase; color:var(--teal); }

        /* ── HEADLINE ── */
        .contact-headline {
          font-family: var(--font-d);
          font-size: clamp(34px, 4vw, 54px); font-weight: 800;
          line-height: 1.05; letter-spacing: -0.03em; color: #fff;
          text-align: center; margin-bottom: 12px;
          opacity: 0; animation: cFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s forwards;
        }
        .contact-headline .hl { color: var(--teal); }
        .contact-sub {
          font-size: 17px; font-weight: 300; color: var(--w55);
          text-align: center; margin-bottom: 72px; max-width: 520px;
          margin-left: auto; margin-right: auto;
          opacity: 0; animation: cFadeUp 0.6s cubic-bezier(.22,1,.36,1) 0.25s forwards;
        }

        /* ── LAYOUT ── */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 64px; align-items: start;
          opacity: 0; animation: cFadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.35s forwards;
        }

        /* ════════════
           LEFT PANEL
        ════════════ */
        .contact-left {}

        .contact-left-title {
          font-family: var(--font-d);
          font-size: clamp(24px, 2.6vw, 34px); font-weight: 700;
          line-height: 1.15; letter-spacing: -0.025em; color: #fff;
          margin-bottom: 16px;
        }
        .contact-left-title .hl { color: var(--teal); }

        .contact-left-desc {
          font-size: 15px; font-weight: 300; line-height: 1.8;
          color: var(--w55); margin-bottom: 36px;
        }

        /* Info rows */
        .contact-info-list { display: flex; flex-direction: column; gap: 16px; margin-bottom: 36px; }
        .contact-info-item {
          display: flex; align-items: center; gap: 14px;
          padding: 14px 16px;
          background: var(--w04); border: 1px solid var(--w08);
          border-radius: 14px;
          transition: background 0.2s, border-color 0.2s;
          cursor: default;
        }
        .contact-info-item:hover {
          background: rgba(12,188,220,0.07);
          border-color: rgba(12,188,220,0.2);
        }
        .c-info-icon {
          width: 38px; height: 38px; border-radius: 11px;
          background: rgba(12,188,220,0.12);
          border: 1px solid rgba(12,188,220,0.2);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .c-info-icon svg { width: 17px; height: 17px; }
        .c-info-body { display: flex; flex-direction: column; }
        .c-info-label { font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--w30); line-height: 1; margin-bottom: 4px; }
        .c-info-value { font-size: 14px; font-weight: 400; color: var(--w80); line-height: 1; }

        /* Social links */
        .contact-socials { display: flex; gap: 10px; }
        .c-social {
          width: 40px; height: 40px; border-radius: 11px;
          background: var(--w04); border: 1px solid var(--w08);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .c-social:hover {
          background: rgba(12,188,220,0.12); border-color: rgba(12,188,220,0.25);
          transform: translateY(-2px);
        }
        .c-social svg { width: 16px; height: 16px; }

        /* ════════════
           FORM CARD
        ════════════ */
        .contact-form-card {
          background: var(--w04); border: 1px solid var(--w14);
          border-radius: 28px; padding: 40px;
          position: relative; overflow: hidden;
          box-shadow: 0 32px 64px rgba(0,0,0,0.25), 0 0 0 1px rgba(12,188,220,0.05);
        }
        /* Teal shimmer top */
        .contact-form-card::before {
          content: ''; position: absolute; top:0; left:0; right:0; height:2px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
        }
        /* Watermark SVG */
        .form-watermark {
          position: absolute; bottom: -20px; right: -20px;
          width: 140px; height: 140px; opacity: 0.035; pointer-events: none;
        }

        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        .form-field { display: flex; flex-direction: column; gap: 8px; margin-bottom: 0; }
        .form-field-full { grid-column: 1 / -1; }

        .form-label {
          font-size: 12px; font-weight: 600; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--w55);
        }

        /* Input wrapper */
        .form-input-wrap { position: relative; }
        .form-icon {
          position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
          width: 16px; height: 16px; pointer-events: none;
          transition: color 0.2s;
          color: rgba(255,255,255,0.25);
        }
        .form-icon.top { top: 18px; transform: none; }
        .form-icon svg { width: 16px; height: 16px; }

        .form-input, .form-textarea {
          width: 100%; background: var(--w04);
          border: 1px solid var(--w14); border-radius: 12px;
          padding: 13px 14px 13px 40px;
          font-family: var(--font-b); font-size: 14px; font-weight: 400;
          color: #fff; outline: none;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
          caret-color: var(--teal);
        }
        .form-input::placeholder, .form-textarea::placeholder { color: var(--w30); }
        .form-input:focus, .form-textarea:focus {
          border-color: rgba(12,188,220,0.55);
          background: rgba(12,188,220,0.05);
          box-shadow: 0 0 0 3px rgba(12,188,220,0.12);
        }
        .form-input.active-field { border-color: rgba(12,188,220,0.35); }

        .form-textarea {
          resize: none; height: 130px;
          padding-top: 14px; line-height: 1.6;
        }

        /* Character count */
        .form-char-count {
          font-size: 11px; color: var(--w30); text-align: right;
          margin-top: 4px; transition: color 0.2s;
        }
        .form-char-count.near { color: rgba(245,158,11,0.7); }
        .form-char-count.over { color: rgba(239,68,68,0.8); }

        /* Submit */
        .form-submit {
          width: 100%; padding: 15px;
          background: var(--teal); border: 1px solid var(--teal);
          border-radius: 14px; color: #fff;
          font-family: var(--font-d); font-size: 15px; font-weight: 700;
          letter-spacing: -0.01em; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          box-shadow: 0 8px 28px rgba(12,188,220,0.28), inset 0 1px 0 rgba(255,255,255,0.18);
          transition: background 0.18s, transform 0.22s cubic-bezier(.34,1.56,.64,1), box-shadow 0.22s;
          position: relative; overflow: hidden;
          margin-top: 8px;
        }
        .form-submit::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent 55%);
          pointer-events: none;
        }
        .form-submit:hover:not(:disabled) {
          background: var(--teal-dark); border-color: var(--teal-dark);
          transform: translateY(-2px) scale(1.01);
          box-shadow: 0 16px 40px rgba(12,188,220,0.36);
        }
        .form-submit:active { transform: scale(0.97); }
        .form-submit:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
        .form-submit svg { width: 18px; height: 18px; }

        /* Loading spinner */
        .spinner {
          width: 18px; height: 18px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          animation: spin 0.7s linear infinite;
          flex-shrink: 0;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── SUCCESS STATE ── */
        .contact-success {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center; padding: 24px 0;
          animation: cFadeUp 0.6s cubic-bezier(.22,1,.36,1) forwards;
        }
        .success-icon {
          width: 64px; height: 64px; border-radius: 50%;
          background: rgba(12,188,220,0.12); border: 2px solid rgba(12,188,220,0.3);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 20px;
          animation: successPop 0.6s cubic-bezier(.34,1.56,.64,1) forwards;
        }
        @keyframes successPop {
          from { transform: scale(0.4); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }
        .success-icon svg { width: 28px; height: 28px; }
        .success-title { font-family: var(--font-d); font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 10px; letter-spacing: -0.02em; }
        .success-sub { font-size: 15px; font-weight: 300; color: var(--w55); line-height: 1.7; }

        /* ── KEYFRAMES ── */
        @keyframes cFadeUp {
          from { opacity:0; transform: translateY(22px); }
          to   { opacity:1; transform: translateY(0); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 960px) {
          .contact-inner { padding: 0 28px; }
          .contact-grid { grid-template-columns: 1fr; gap: 48px; }
          .form-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 520px) {
          .contact-form-card { padding: 24px 18px; }
        }
      `}</style>

      <section id="contact" className="contact-wrap">

        {/* BG */}
        <div className="contact-bg">
          <svg style={{ position:"absolute", top:-80, right:-80, width:420, height:420, opacity:0.04 }} viewBox="0 0 420 420" fill="none">
            <circle cx="210" cy="210" r="208" stroke="#0cbcdc" strokeWidth="1.5"/>
            <circle cx="210" cy="210" r="148" stroke="#0cbcdc" strokeWidth="1"/>
            <circle cx="210" cy="210" r="85"  stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          <svg style={{ position:"absolute", bottom:-80, left:-80, width:320, height:320, opacity:0.04 }} viewBox="0 0 320 320" fill="none">
            <circle cx="160" cy="160" r="158" stroke="#0cbcdc" strokeWidth="1.2"/>
            <circle cx="160" cy="160" r="100" stroke="#0cbcdc" strokeWidth="0.8"/>
          </svg>
          <svg style={{ position:"absolute", top:"46%", left:0, width:200, height:56, opacity:0.05 }} viewBox="0 0 200 56" fill="none">
            <path d="M0 28 H30 L44 8 L58 48 L72 18 L86 40 L100 28 H200" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {[
            { left:"9%",  top:"13%", s:13, op:0.11 },
            { left:"91%", top:"9%",  s:10, op:0.09 },
            { left:"5%",  top:"80%", s:14, op:0.08 },
            { left:"93%", top:"80%", s:11, op:0.08 },
            { left:"49%", top:"4%",  s: 9, op:0.07 },
          ].map((p,i) => (
            <svg key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.s, height:p.s, opacity:p.op }} viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="0" y1="8" x2="16" y2="8" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          ))}
        </div>
        <div className="c-dot c-dot-tl" />
        <div className="c-dot c-dot-br" />

        <div className="contact-inner">

          {/* Label */}
          <div className="contact-label">
            <div className="c-label-line" />
            <span className="c-label-text">Contact Us</span>
            <div className="c-label-line r" />
          </div>

          {/* Headline */}
          <h2 className="contact-headline">
            Get in <span className="hl">touch</span> with us
          </h2>
          <p className="contact-sub">
            Have questions or need assistance? We're here to help — reach out to us anytime and we'll get back to you promptly.
          </p>

          <div className="contact-grid">

            {/* ── LEFT ── */}
            <div className="contact-left">
              <h3 className="contact-left-title">
                We'd love to<br />
                <span className="hl">hear from you</span>
              </h3>
              <p className="contact-left-desc">
                Whether you have a question about features, pricing, or anything else, our team is ready to answer.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="c-info-icon">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinejoin="round"/>
                      <path d="M22 6l-10 7L2 6" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="c-info-body">
                    <span className="c-info-label">Email</span>
                    <span className="c-info-value">hello@survie.health</span>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="c-info-icon">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.31h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="c-info-body">
                    <span className="c-info-label">Phone</span>
                    <span className="c-info-value">+1 (800) 555-SURV</span>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="c-info-icon">
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#0cbcdc" strokeWidth="1.8"/>
                      <path d="M12 6v6l4 2" stroke="#0cbcdc" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="c-info-body">
                    <span className="c-info-label">Response Time</span>
                    <span className="c-info-value">Within 24 hours</span>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="contact-socials">
                {/* Twitter/X */}
                <div className="c-social">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 4l16 16M4 20L20 4" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                {/* LinkedIn */}
                <div className="c-social">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="4" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8"/>
                    <path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                </div>
                {/* Instagram */}
                <div className="c-social">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8"/>
                    <circle cx="12" cy="12" r="4" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="rgba(255,255,255,0.5)"/>
                  </svg>
                </div>
                {/* Facebook */}
                <div className="c-social">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* ── FORM CARD ── */}
            <div>
              <div className="contact-form-card">

                {/* Watermark */}
                <svg className="form-watermark" viewBox="0 0 140 140" fill="none">
                  <path d="M70 10 C70 10 30 40 30 70 C30 100 70 130 70 130 C70 130 110 100 110 70 C110 40 70 10 70 10Z" stroke="#0cbcdc" strokeWidth="2"/>
                  <path d="M45 70 H60 L65 52 L70 88 L75 62 H90" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>

                {submitted ? (
                  <div className="contact-success">
                    <div className="success-icon">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17l-5-5" stroke="#0cbcdc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="success-title">Message sent!</div>
                    <div className="success-sub">Thanks for reaching out. We'll get back to you within 24 hours.</div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">

                      {/* Name */}
                      <div className="form-field">
                        <label className="form-label" htmlFor="c-name">Name</label>
                        <div className="form-input-wrap">
                          <div className="form-icon">
                            <svg viewBox="0 0 24 24" fill="none">
                              <circle cx="12" cy="8" r="4" stroke={focused === "name" ? "#0cbcdc" : "rgba(255,255,255,0.25)"} strokeWidth="1.8"/>
                              <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6" stroke={focused === "name" ? "#0cbcdc" : "rgba(255,255,255,0.25)"} strokeWidth="1.8" strokeLinecap="round"/>
                            </svg>
                          </div>
                          <input
                            id="c-name" type="text"
                            className={`form-input${focused === "name" ? " active-field" : ""}`}
                            placeholder="Your full name"
                            value={form.name}
                            onChange={e => setForm({ ...form, name: e.target.value })}
                            onFocus={() => setFocused("name")}
                            onBlur={() => setFocused(null)}
                            required
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="form-field">
                        <label className="form-label" htmlFor="c-email">Email</label>
                        <div className="form-input-wrap">
                          <div className="form-icon">
                            <svg viewBox="0 0 24 24" fill="none">
                              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke={focused === "email" ? "#0cbcdc" : "rgba(255,255,255,0.25)"} strokeWidth="1.8" strokeLinejoin="round"/>
                              <path d="M22 6l-10 7L2 6" stroke={focused === "email" ? "#0cbcdc" : "rgba(255,255,255,0.25)"} strokeWidth="1.8" strokeLinecap="round"/>
                            </svg>
                          </div>
                          <input
                            id="c-email" type="email"
                            className={`form-input${focused === "email" ? " active-field" : ""}`}
                            placeholder="you@email.com"
                            value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                            onFocus={() => setFocused("email")}
                            onBlur={() => setFocused(null)}
                            required
                          />
                        </div>
                      </div>

                    </div>

                    {/* Message */}
                    <div className="form-field" style={{ marginBottom: 24 }}>
                      <label className="form-label" htmlFor="c-message">Message</label>
                      <div className="form-input-wrap">
                        <div className="form-icon top">
                          <svg viewBox="0 0 24 24" fill="none">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke={focused === "message" ? "#0cbcdc" : "rgba(255,255,255,0.25)"} strokeWidth="1.8" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <textarea
                          id="c-message"
                          className={`form-textarea${focused === "message" ? " active-field" : ""}`}
                          placeholder="Tell us how we can help you..."
                          value={form.message}
                          onChange={e => setForm({ ...form, message: e.target.value.slice(0, 500) })}
                          onFocus={() => setFocused("message")}
                          onBlur={() => setFocused(null)}
                          required
                        />
                      </div>
                      <div className={`form-char-count${form.message.length > 450 ? form.message.length >= 500 ? " over" : " near" : ""}`}>
                        {form.message.length} / 500
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="form-submit"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <div className="spinner" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg viewBox="0 0 24 24" fill="none">
                            <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}