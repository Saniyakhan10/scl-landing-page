import React, { useState } from 'react';
import './App.css';

const NAV = ['Home', 'About', 'Programs', 'Gallery', 'Contact'];

const PILLS = [
  { label: 'Learn', color: '#1b1b87' },
  { label: 'Play',  color: '#e02222' },
  { label: 'Grow',  color: '#0296d8' },
];

const FEATURES = [
  { icon: '📖', title: 'Learn',    desc: 'Curiosity-driven activities for lifelong love of learning.' },
  { icon: '🧩', title: 'Play',     desc: 'Fun play that builds imagination and creativity.' },
  { icon: '🌱', title: 'Grow',     desc: 'Safe, caring environment for every child to thrive.' },
  { icon: '🤝', title: 'Together', desc: 'Parents, teachers & kids building bright futures.' },
];

export default function App() {
  const [active, setActive] = useState('Home');

  return (
    <div className="shell">

      {/* ── NAV ── */}
      <header className="nav">
        <div className="nav-brand">
          <img src="/logo.png" alt="logo" className="nav-logo-img" />
          <span className="nav-brand-name">R Play Kids</span>
        </div>

        <nav className="nav-links">
          {NAV.map(n => (
            <button
              key={n}
              id={`nav-${n.toLowerCase()}`}
              className={`nav-item ${active === n ? 'nav-item--active' : ''}`}
              onClick={() => setActive(n)}
            >
              {n}
            </button>
          ))}
        </nav>

        <button className="nav-cta" id="btn-enroll">Enroll Now →</button>
      </header>

      {/* ── HERO ── */}
      <main className="hero">

        {/* LEFT */}
        <div className="hero-left">

          <div className="pill-row">
            {PILLS.map(p => (
              <span key={p.label} className="pill" style={{ color: p.color, borderColor: p.color + '33', background: p.color + '0d' }}>
                {p.label}
              </span>
            ))}
          </div>

          <h1 className="hero-heading">
            Nurturing young<br />
            minds for a{' '}
            <span className="h-blue">bright</span>{' '}
            <span className="h-pink">future</span>
          </h1>

          <p className="hero-body-text">
            A joyful space where children explore, create and grow through play-based learning and caring support.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" id="btn-admission">🏡 &nbsp;Admission Open</button>
            <button className="btn-ghost"   id="btn-explore">Explore More →</button>
          </div>

          {/* Stats */}
          <div className="stats">
            <div className="stat">
              <span className="stat-n">500+</span>
              <span className="stat-l">Happy Kids</span>
            </div>
            <div className="stat-sep" />
            <div className="stat">
              <span className="stat-n">15+</span>
              <span className="stat-l">Teachers</span>
            </div>
            <div className="stat-sep" />
            <div className="stat">
              <span className="stat-n">10 yrs</span>
              <span className="stat-l">Experience</span>
            </div>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div className="hero-img-wrap">
          <img src="/kids_hero.png" alt="Happy children" className="hero-img" />

          <div className="badge badge-top" id="badge-rated">
            <span>⭐</span>
            <div>
              <div className="badge-title">Top Rated</div>
              <div className="badge-sub">4.9 / 5 Stars</div>
            </div>
          </div>

          <div className="badge badge-bot" id="badge-batch">
            <span>🗓️</span>
            <div>
              <div className="badge-title">New Batch</div>
              <div className="badge-sub">Starting July 2026</div>
            </div>
          </div>
        </div>

        {/* RIGHT FEATURES */}
        <div className="hero-right">
          {FEATURES.map(f => (
            <div className="feat" key={f.title} id={`feat-${f.title.toLowerCase()}`}>
              <span className="feat-icon">{f.icon}</span>
              <div>
                <div className="feat-title">{f.title}</div>
                <div className="feat-desc">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

      </main>

      {/* ── FOOTER BAR ── */}
      <footer className="footer">
        <span>🌿</span>
        <span className="footer-text">Safe · Caring · Playful · Inspiring</span>
        <span>🌿</span>
      </footer>

    </div>
  );
}
