import React, { useState, useEffect } from 'react';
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

const PROGRAMS = [
  {
    title: 'Playgroup',
    age: '1.5 – 2.5 Years',
    desc: 'Focuses on sensory exploration, coordination, and basic social skills through fun play.',
    color: '#0296d8',
    bg: 'rgba(2, 150, 216, 0.08)',
    icon: '🧸',
    syllabus: ['Sensory Activities', 'Motor Skills Development', 'Music & Rhymes', 'Socialization Play']
  },
  {
    title: 'Nursery',
    age: '2.5 – 3.5 Years',
    desc: 'Focuses on language development, numbers, creative art, and emotional expression.',
    color: '#e02222',
    bg: 'rgba(224, 34, 34, 0.08)',
    icon: '🎨',
    syllabus: ['Basic Vocabulary', 'Alphabet & Number Intro', 'Painting & Drawing', 'Interactive Games']
  },
  {
    title: 'Lower KG (LKG)',
    age: '3.5 – 4.5 Years',
    desc: 'Introduces writing, early mathematics concepts, reading readiness, and structured play.',
    color: '#1b1b87',
    bg: 'rgba(27, 27, 135, 0.08)',
    icon: '✍️',
    syllabus: ['Phonics & Pre-Writing', 'Basic Arithmetic', 'Environmental Studies', 'Group Projects']
  },
  {
    title: 'Upper KG (UKG)',
    age: '4.5 – 5.5 Years',
    desc: 'Prepares children for primary education with advanced language, science, and teamwork.',
    color: '#d97706',
    bg: 'rgba(217, 119, 6, 0.08)',
    icon: '🚀',
    syllabus: ['Reading & Creative Writing', 'Elementary Science', 'Advanced Numbers', 'Cognitive Reasoning']
  }
];

const GALLERY = [
  { icon: '🎨', label: 'Art & Craft Room', desc: 'Where little hands create colorful masterpieces.' },
  { icon: '🧩', label: 'Interactive Toy Zone', desc: 'A safe indoor space filled with brain-boosting puzzles.' },
  { icon: '⚽', label: 'Outdoor Playground', desc: 'Equipped with child-friendly slides, swings, and games.' },
  { icon: '📚', label: 'Storytelling Library', desc: 'A magical corner inspiring a lifelong love for reading.' }
];

export default function App() {
  const [active, setActive] = useState('Home');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('Enrollment'); // 'Enrollment' or 'Admission'
  const [selectedProgram, setSelectedProgram] = useState('');
  const [formData, setFormData] = useState({ name: '', age: '', parent: '', phone: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeProgramDetails, setActiveProgramDetails] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light'); // 'light' or 'dark'

  // Interactive Program Finder Quiz State
  const [quizMode, setQuizMode] = useState(false);
  const [quizStep, setQuizStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState({ ageGroup: '', activity: '' });
  const [recommendedProg, setRecommendedProg] = useState(null);

  // Web Audio Synth for soft micro-interactions
  const playClickSound = (type = 'click') => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      if (type === 'success') {
        // High double-beep for submission success
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else {
        // Soft synthetic click
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.09);
      }
    } catch (e) {
      // Audio context block protection
    }
  };

  const toggleTheme = () => {
    playClickSound();
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleOpenModal = (type, program = '') => {
    playClickSound();
    setModalType(type);
    setSelectedProgram(program);
    setFormData({ name: '', age: '', parent: '', phone: '' });
    setFormSubmitted(false);
    setShowModal(true);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    playClickSound('success');
    setFormSubmitted(true);
    setTimeout(() => {
      setShowModal(false);
      setFormSubmitted(false);
    }, 2200);
  };

  // Quiz logic
  const startQuiz = () => {
    playClickSound();
    setQuizAnswers({ ageGroup: '', activity: '' });
    setQuizStep(1);
    setQuizMode(true);
    setRecommendedProg(null);
  };

  const handleQuizAge = (ageVal) => {
    playClickSound();
    setQuizAnswers(prev => ({ ...prev, ageGroup: ageVal }));
    setQuizStep(2);
  };

  const handleQuizActivity = (activityVal) => {
    playClickSound();
    const finalAnswers = { ...quizAnswers, activity: activityVal };
    setQuizAnswers(finalAnswers);

    // Dynamic curriculum placement logic
    let recommendation = PROGRAMS[0]; // Default Playgroup
    if (finalAnswers.ageGroup === 'nursery') recommendation = PROGRAMS[1];
    if (finalAnswers.ageGroup === 'lkg') recommendation = PROGRAMS[2];
    if (finalAnswers.ageGroup === 'ukg') recommendation = PROGRAMS[3];

    setRecommendedProg(recommendation);
    setQuizStep(3);
  };

  const resetQuiz = () => {
    playClickSound();
    setQuizMode(false);
    setQuizStep(1);
  };

  return (
    <div className={`shell ${theme === 'dark' ? 'shell--dark' : ''}`}>

      {/* ── NAV ── */}
      <header className="nav">
        <div className="nav-brand" onClick={() => { playClickSound(); setActive('Home'); setMenuOpen(false); }}>
          <img src="/logo.png" alt="logo" className="nav-logo-img" />
          <span className="nav-brand-name">R Play Kids</span>
        </div>

        <button 
          className={`nav-toggle ${menuOpen ? 'nav-toggle--open' : ''}`}
          onClick={() => { playClickSound(); setMenuOpen(!menuOpen); }}
          aria-label="Toggle Menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
          {NAV.map(n => (
            <button
              key={n}
              id={`nav-${n.toLowerCase()}`}
              className={`nav-item ${active === n ? 'nav-item--active' : ''}`}
              onClick={() => {
                playClickSound();
                setActive(n);
                setActiveProgramDetails(null);
                setMenuOpen(false);
              }}
            >
              {n}
            </button>
          ))}
          
          <button className="nav-cta nav-cta-mobile" onClick={() => handleOpenModal('Enrollment')}>
            Enroll Now →
          </button>
        </nav>

        <div className="nav-actions-wrap">
          {/* Day/Night Theme Switcher */}
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            title="Toggle Day/Night Play Theme"
            aria-label="Switch Theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <button className="nav-cta nav-cta-desktop" id="btn-enroll" onClick={() => handleOpenModal('Enrollment')}>
            Enroll Now →
          </button>
        </div>
      </header>

      {/* ── MAIN CONTENT CONTAINER (NO SCROLL VIEWPORTS) ── */}
      <div className="main-viewport">

        {/* ════════════ VIEW: HOME ════════════ */}
        {active === 'Home' && (
          <main className="hero animate-fade-in">
            {/* Left Column */}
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
                <button className="btn-primary" id="btn-admission" onClick={() => handleOpenModal('Admission')}>
                  🏡 &nbsp;Admission Open
                </button>
                <button className="btn-ghost" id="btn-explore" onClick={() => { playClickSound(); setActive('Programs'); }}>
                  Explore Programs →
                </button>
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

            {/* Center Image Column */}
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

            {/* Right Column (Dynamic Quiz / Features list) */}
            <div className="hero-right">
              {quizMode ? (
                /* Child Program Finder Quiz Panel */
                <div className="quiz-card animate-scale-up">
                  <div className="quiz-header">
                    <h4>🔍 Class Finder Quiz</h4>
                    <button className="quiz-reset-btn" onClick={resetQuiz}>✕ Cancel</button>
                  </div>
                  
                  {quizStep === 1 && (
                    <div className="quiz-step-content animate-fade-in">
                      <p className="quiz-question">1. How old is your child?</p>
                      <div className="quiz-options">
                        <button className="quiz-opt-btn" onClick={() => handleQuizAge('playgroup')}>1.5 to 2.5 Years</button>
                        <button className="quiz-opt-btn" onClick={() => handleQuizAge('nursery')}>2.5 to 3.5 Years</button>
                        <button className="quiz-opt-btn" onClick={() => handleQuizAge('lkg')}>3.5 to 4.5 Years</button>
                        <button className="quiz-opt-btn" onClick={() => handleQuizAge('ukg')}>4.5 to 5.5 Years</button>
                      </div>
                    </div>
                  )}

                  {quizStep === 2 && (
                    <div className="quiz-step-content animate-fade-in">
                      <p className="quiz-question">2. What is their favorite play style?</p>
                      <div className="quiz-options">
                        <button className="quiz-opt-btn" onClick={() => handleQuizActivity('sensory')}>🧸 Touching, Mimicry & Toys</button>
                        <button className="quiz-opt-btn" onClick={() => handleQuizActivity('creative')}>🎨 Coloring & Singing Rhymes</button>
                        <button className="quiz-opt-btn" onClick={() => handleQuizActivity('logic')}>🧩 Building Puzzles & Blocks</button>
                        <button className="quiz-opt-btn" onClick={() => handleQuizActivity('pre-academic')}>✍️ Reading Stories & Writing</button>
                      </div>
                    </div>
                  )}

                  {quizStep === 3 && recommendedProg && (
                    <div className="quiz-result-content animate-scale-up">
                      <div className="recommendation-badge" style={{ background: recommendedProg.bg, color: recommendedProg.color }}>
                        {recommendedProg.icon} Recommended Class
                      </div>
                      <h3>{recommendedProg.title}</h3>
                      <p>{recommendedProg.desc}</p>
                      <div className="quiz-result-actions">
                        <button 
                          className="btn-primary quiz-action-btn"
                          style={{ background: recommendedProg.color }}
                          onClick={() => handleOpenModal('Enrollment', recommendedProg.title)}
                        >
                          Quick Enroll
                        </button>
                        <button className="btn-ghost quiz-action-btn-back" onClick={startQuiz}>Try Again</button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Static Features List with trigger for Quiz */
                <div className="features-container">
                  <div className="quiz-cta-banner" onClick={startQuiz}>
                    <span className="q-banner-icon">💡</span>
                    <div>
                      <h5>Not sure which class is best?</h5>
                      <p>Take our 2-step child placement finder quiz →</p>
                    </div>
                  </div>

                  <div className="features-list-wrapper">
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
                </div>
              )}
            </div>
          </main>
        )}

        {/* ════════════ VIEW: ABOUT ════════════ */}
        {active === 'About' && (
          <main className="hero animate-fade-in">
            {/* Left Column */}
            <div className="hero-left">
              <div className="pill-row">
                <span className="pill" style={{ color: '#1b1b87', borderColor: 'rgba(27,27,135,0.2)', background: 'rgba(27,27,135,0.05)' }}>
                  Our Mission
                </span>
              </div>
              <h2 className="hero-heading">
                Safe &amp; Creative<br />
                Childhood <span className="h-blue">Care</span>
              </h2>
              <p className="hero-body-text">
                At R Play Kids, we are dedicated to providing a secure, warm, and creative environment that inspires children to explore and grow.
              </p>
              <p className="hero-body-text" style={{ marginTop: '-10px', fontSize: '0.85rem', color: '#777' }}>
                Our curriculum is designed to spark curiosity, balance academic readiness, and encourage emotional intelligence during critical early developmental stages.
              </p>
              <div className="hero-actions">
                <button className="btn-primary" onClick={() => { playClickSound(); setActive('Contact'); }}>Contact School</button>
              </div>
            </div>

            {/* Center Image Column */}
            <div className="hero-img-wrap">
              <img src="/kids_hero.png" alt="About kids" className="hero-img" />
              <div className="badge badge-top">
                <span>🛡️</span>
                <div>
                  <div className="badge-title">100% Safe</div>
                  <div className="badge-sub">Secure Facility</div>
                </div>
              </div>
              <div className="badge badge-bot">
                <span>🎓</span>
                <div>
                  <div className="badge-title">Certified</div>
                  <div className="badge-sub">Expert Staff</div>
                </div>
              </div>
            </div>

            {/* Right Column (Values List) */}
            <div className="hero-right">
              <div className="feat">
                <span className="feat-icon">🏫</span>
                <div>
                  <div className="feat-title">Smart Infrastructure</div>
                  <div className="feat-desc">Air-conditioned, modern smart classrooms.</div>
                </div>
              </div>
              <div className="feat">
                <span className="feat-icon">🥗</span>
                <div>
                  <div className="feat-title">Healthy Nutrition</div>
                  <div className="feat-desc">Nutritious snacks plan & hygiene checkups.</div>
                </div>
              </div>
              <div className="feat">
                <span className="feat-icon">🚌</span>
                <div>
                  <div className="feat-title">Safe Transport</div>
                  <div className="feat-desc">CCTV enabled secure pick & drop bus routes.</div>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* ════════════ VIEW: PROGRAMS ════════════ */}
        {active === 'Programs' && (
          <main className="programs-view animate-fade-in">
            <div className="programs-layout">
              {/* Left Side: Program Grid */}
              <div className="programs-grid-panel">
                <h2 className="view-title">Our Learning Programs</h2>
                <p className="view-subtitle">Tailored age-appropriate curriculum for comprehensive early development.</p>

                <div className="progs-grid">
                  {PROGRAMS.map(p => (
                    <div
                      key={p.title}
                      className="prog-card"
                      style={{ borderLeft: `5px solid ${p.color}` }}
                      onClick={() => { playClickSound(); setActiveProgramDetails(p); }}
                    >
                      <div className="prog-card-header">
                        <span className="prog-card-icon">{p.icon}</span>
                        <div>
                          <h3 className="prog-card-title">{p.title}</h3>
                          <span className="prog-card-age">{p.age}</span>
                        </div>
                      </div>
                      <p className="prog-card-desc">{p.desc}</p>
                      <div className="prog-card-footer">
                        <button className="prog-btn-link" style={{ color: p.color }}>
                          Syllabus &amp; Details →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Dynamic Program Details Box */}
              <div className="programs-details-panel">
                {activeProgramDetails ? (
                  <div className="details-box animate-scale-up" style={{ borderColor: activeProgramDetails.color }}>
                    <div className="details-header" style={{ background: activeProgramDetails.bg }}>
                      <span className="details-icon">{activeProgramDetails.icon}</span>
                      <div>
                        <h3 className="details-title" style={{ color: activeProgramDetails.color }}>
                          {activeProgramDetails.title}
                        </h3>
                        <span className="details-age">{activeProgramDetails.age}</span>
                      </div>
                    </div>
                    <div className="details-body">
                      <h4>Syllabus Overview:</h4>
                      <ul className="syllabus-list">
                        {activeProgramDetails.syllabus.map((s, idx) => (
                          <li key={idx}>🔹 {s}</li>
                        ))}
                      </ul>
                      <button
                        className="btn-primary details-enroll-btn"
                        style={{ background: activeProgramDetails.color }}
                        onClick={() => handleOpenModal('Enrollment', activeProgramDetails.title)}
                      >
                        Enroll in {activeProgramDetails.title}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="details-placeholder">
                    <span className="placeholder-icon">🧸</span>
                    <h3>Select a Program</h3>
                    <p>Click any learning program on the left to view syllabus outline and enrollment details.</p>
                  </div>
                )}
              </div>
            </div>
          </main>
        )}

        {/* ════════════ VIEW: GALLERY ════════════ */}
        {active === 'Gallery' && (
          <main className="gallery-view animate-fade-in">
            <h2 className="view-title">Life at R Play Kids</h2>
            <p className="view-subtitle">A glimpse into our classrooms, creative activities, and playtime zones.</p>

            <div className="gallery-grid">
              {GALLERY.map((g, idx) => (
                <div className="gallery-card" key={idx}>
                  <div className="gallery-card-icon-wrap">
                    <span className="gallery-card-icon">{g.icon}</span>
                  </div>
                  <h3 className="gallery-card-title">{g.label}</h3>
                  <p className="gallery-card-desc">{g.desc}</p>
                </div>
              ))}
            </div>

            <div className="gallery-banner">
              <span className="banner-txt">📸 Over 15+ safety checkpoints checked every single day!</span>
            </div>
          </main>
        )}

        {/* ════════════ VIEW: CONTACT ════════════ */}
        {active === 'Contact' && (
          <main className="contact-view animate-fade-in">
            <div className="contact-layout">
              {/* Left Side: Info */}
              <div className="contact-info">
                <h2 className="view-title">Connect with Us</h2>
                <p className="view-subtitle">We would love to welcome you and your child for a campus tour.</p>

                <div className="contact-info-list">
                  <div className="info-item">
                    <span className="info-icon">📍</span>
                    <div>
                      <h4>School Location</h4>
                      <p>12, Kids Paradise Campus, Main Branch Road</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">📞</span>
                    <div>
                      <h4>Call Helpline</h4>
                      <p>+91 98765 43210 / +91 12345 67890</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">✉️</span>
                    <div>
                      <h4>Email Admissions</h4>
                      <p>admissions@rplaykids.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="contact-form-panel">
                <form className="contact-form" onSubmit={handleFormSubmit}>
                  <h3>Send a Query</h3>
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" name="parent" required placeholder="Parent's Name" />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" required placeholder="name@email.com" />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea name="message" required placeholder="Write your question..." rows="4"></textarea>
                  </div>
                  <button type="submit" className="btn-primary form-submit-btn">Submit Inquiry</button>
                </form>
              </div>
            </div>
          </main>
        )}

      </div>

      {/* ── FOOTER BAR ── */}
      <footer className="footer">
        <span>🌿</span>
        <span className="footer-text">Safe · Caring · Playful · Inspiring</span>
        <span>🌿</span>
      </footer>

      {/* ════════════ DYNAMIC MODAL (ENROLLMENT & ADMISSIONS) ════════════ */}
      {showModal && (
        <div className="modal-overlay animate-fade-in">
          <div className="modal-card animate-scale-up">
            <button className="modal-close" onClick={() => { playClickSound(); setShowModal(false); }}>✕</button>

            {formSubmitted ? (
              <div className="modal-success animate-fade-in">
                <span className="success-emoji">🎉</span>
                <h3>Submitted Successfully!</h3>
                <p>We will contact you within 24 hours to schedule a visit.</p>
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleFormSubmit}>
                <h3>{modalType === 'Enrollment' ? 'Program Enrollment' : 'School Admission'} Form</h3>
                <p className="modal-subtitle">
                  {modalType === 'Enrollment'
                    ? `Initiating enrollment process${selectedProgram ? ` for ${selectedProgram}` : ''}.`
                    : 'Apply for the new batch starting in July 2026.'}
                </p>

                <div className="form-group">
                  <label>Child's Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Enter full name"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Child's Age</label>
                    <input
                      type="text"
                      name="age"
                      required
                      value={formData.age}
                      onChange={handleFormChange}
                      placeholder="e.g. 3 Years"
                    />
                  </div>
                  <div className="form-group">
                    <label>Program Choice</label>
                    <select
                      name="program"
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                    >
                      <option value="">Select Option</option>
                      <option value="Playgroup">Playgroup (1.5 - 2.5 yrs)</option>
                      <option value="Nursery">Nursery (2.5 - 3.5 yrs)</option>
                      <option value="LKG">LKG (3.5 - 4.5 yrs)</option>
                      <option value="UKG">UKG (4.5 - 5.5 yrs)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Parent's Name</label>
                  <input
                    type="text"
                    name="parent"
                    required
                    value={formData.parent}
                    onChange={handleFormChange}
                    placeholder="Enter parent's full name"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="Enter 10-digit mobile number"
                  />
                </div>

                <button type="submit" className="btn-primary modal-submit-btn">
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
