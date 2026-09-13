import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus, Play, Menu, X, Slash } from 'lucide-react'
import './styles.css'

const CASES = [
  { n: '01', name: 'Halcyon Outfitters', tag: 'Brand Identity', year: '2026', img: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?w=1200&q=80' },
  { n: '02', name: 'Route & Rail', tag: 'Motion & Film', year: '2025', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&q=80' },
  { n: '03', name: 'Kestrel Analytics', tag: 'Brand Identity', year: '2026', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80' },
]

const SERVICES = [
  { n: '01', title: 'Brand Systems', sub: 'Naming, identity & voice', body: "We build the parts that have to hold together across a border: name, mark, color, type, and the writing rules that keep a brand recognizable as it scales into markets it didn't grow up in.", img: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=80' },
  { n: '02', title: 'Motion & Film', sub: 'Story in motion', body: 'Launch films, product cutdowns, and the small motion systems — transitions, loops, sound cues — that make a brand feel considered in the first three seconds, not just the first meeting.', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80' },
  { n: '03', title: 'Spatial & Environments', sub: 'Wayfinding & retail', body: 'Signage, retail fit-outs, and event environments that translate a digital identity into a physical one — built to read the same way in Lagos as it does in Lisbon.', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80' },
]

const PRICING = [
  { tier: 'Foundation', blurb: 'For a first market entry that needs a real identity, not a placeholder.', price: '$1,200', features: ['Core identity system', 'Brand guidelines document', 'Launch-ready web design'] },
  { tier: 'Studio', blurb: 'For teams entering several markets at once and need the system to flex.', price: '$4,800', features: ['Everything in Foundation', 'Motion & sound system', 'Localization guidelines'] },
  { tier: 'Partner', blurb: 'Ongoing studio time for brands that keep expanding, quarter over quarter.', price: '$9,600', dark: true, features: ['Everything in Studio', 'Dedicated creative team', 'Spatial & retail rollout'] },
]

const ARCHIVE = [
  { year: '2026', name: 'Field Guide', img: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600&q=80' },
  { year: '—', name: 'Northbound' },
  { year: '2024', name: 'Kestrel Rebrand', img: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?w=600&q=80' },
  { year: '2023', name: 'Tideline', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80' },
  { year: '2022', name: 'Boreal', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80' },
]

const FAQS = [
  ['How is FUEL different from an in-house hire or a freelancer?', "You get a full team — strategy, design, motion, and production — that's already worked across a dozen markets, without the overhead of hiring one function at a time."],
  ['What happens after we submit a project brief?', "A strategist reviews it within two business days. If it's a fit, we schedule a scoping call and you'll have a proposal within the week."],
  ["Do you work with brands that haven't launched anywhere yet?", "Yes — about a third of our engagements are first launches. We just build the system with the next market already in mind."],
  ['How long does a typical engagement run?', 'Identity work runs six to ten weeks. Ongoing Partner engagements are ongoing by design, structured in quarterly arcs.'],
  ['Can we start with a single project before committing further?', "That's the Foundation tier — a complete, self-contained engagement with no assumption you'll continue."],
]

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.unobserve(el) }
    }, { threshold: 0.12 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

function Reveal({ children, className = '' }) {
  const [ref, visible] = useReveal()
  return <div ref={ref} className={`reveal ${visible ? 'visible' : ''} ${className}`}>{children}</div>
}

/* Global Micro-Accents: Section Indicator Row */
function SectionIndicatorRow({ index, name }) {
  return (
    <div className="section-indicator-row">
      <span className="indicator-left">( {index} )</span>
      <span className="indicator-center">({name})</span>
      <span className="indicator-right">(c) 2025</span>
    </div>
  )
}

/* Global Micro-Accents: Registration Marks (+ crosshair marks) */
function RegistrationMarks({ showCenter = true }) {
  return (
    <>
      <span className="reg-mark reg-tl" aria-hidden="true">+</span>
      <span className="reg-mark reg-tr" aria-hidden="true">+</span>
      <span className="reg-mark reg-bl" aria-hidden="true">+</span>
      <span className="reg-mark reg-br" aria-hidden="true">+</span>
      {showCenter && (
        <>
          <span className="reg-mark reg-tc" aria-hidden="true">+</span>
          <span className="reg-mark reg-bc" aria-hidden="true">+</span>
        </>
      )}
    </>
  )
}

/* Global Micro-Accents: Anchor Arrow Action Buttons */
function Button({ children = 'Start a project', solid = false, href = '#contact', className = '' }) {
  return (
    <a href={href} className={`anchor-btn ${solid ? 'solid' : ''} ${className}`}>
      <span>{children}</span>
      <ArrowUpRight size={14} className="anchor-arrow" />
    </a>
  )
}

/* Framer Logo SVG Glyph */
function FramerGlyph() {
  return (
    <svg className="framer-glyph" width="10" height="15" viewBox="0 0 10 15" fill="currentColor">
      <path d="M0 0H10V5H5L0 0Z" />
      <path d="M0 5H10V10H0L0 5Z" />
      <path d="M0 10H5V15L0 10Z" />
    </svg>
  )
}

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [caseIndex, setCaseIndex] = useState(0)
  const [faqOpen, setFaqOpen] = useState(0)
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [quickToggled, setQuickToggled] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 80)
    return () => clearTimeout(timer)
  }, [])

  const nextCase = () => setCaseIndex(i => (i + 1) % CASES.length)
  const prevCase = () => setCaseIndex(i => (i - 1 + CASES.length) % CASES.length)

  const handleQuickToggle = () => {
    setQuickToggled(prev => !prev)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={`app ${quickToggled ? 'hud-mode' : ''}`}>
      {/* PERSISTENT CHROME: 1. Floating Header Dock */}
      <header className="floating-header-dock">
        {/* Left Element: Wordmark FUEL® */}
        <a href="#home" className="dock-wordmark">
          FUEL®
        </a>

        {/* Center Element: Pill Nav Container */}
        <nav className={`dock-pill-nav ${navOpen ? 'mobile-open' : ''}`}>
          <a href="#home" className="dock-nav-link" onClick={() => setNavOpen(false)}>
            Home<sup>01</sup>
          </a>
          <a href="#portfolio" className="dock-nav-link" onClick={() => setNavOpen(false)}>
            Portfolio<sup>02</sup>
          </a>
          <a href="#about" className="dock-nav-link" onClick={() => setNavOpen(false)}>
            About<sup>03</sup>
          </a>
          <a href="#contact" className="dock-nav-link" onClick={() => setNavOpen(false)}>
            Contact<sup>04</sup>
          </a>
        </nav>

        {/* Right Element: CEO Card Badge */}
        <div className="dock-ceo-badge">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80"
            alt="Louisiana KD6 avatar"
            className="dock-ceo-avatar"
          />
          <div className="dock-ceo-info">
            <span className="dock-ceo-title">Meet the CEO</span>
            <span className="dock-ceo-name">Louisiana KD6</span>
            <span className="dock-ceo-role">CEO</span>
          </div>
        </div>

        {/* Mobile menu trigger */}
        <button
          className="dock-burger"
          onClick={() => setNavOpen(v => !v)}
          aria-label="Toggle Navigation Menu"
        >
          {navOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* PERSISTENT CHROME: 2. Floating Viewport Widgets */}
      {/* Quick Action Toggle */}
      <button
        type="button"
        className="floating-quick-action"
        onClick={handleQuickToggle}
        title="Quick action toggle / Scroll to top"
        aria-label="Quick Action Toggle"
      >
        <span className="quick-action-icon">
          <Slash size={16} />
        </span>
      </button>

      {/* Attribution Pill */}
      <a
        href="https://www.framer.com"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-attribution-pill"
      >
        <FramerGlyph />
        <span>Made in Framer</span>
      </a>

      {/* SECTION 1: HERO (DARK THEME) */}
      <section className={`hero-container ${heroLoaded ? 'loaded' : ''}`} id="home">
        {/* Subtle Film Grain Overlay across the entire viewport */}
        <div className="film-grain" />

        {/* Full-bleed photographic composition & crimson/orange rim light overlay */}
        <div className="hero-visual" />
        <div className="hero-rim-overlay" />

        {/* Center-Left Pitch Block (~35% down from top, max width 380px) */}
        <div className="hero-pitch-block">
          <p className="hero-pitch-text">
            Pick a plan, submit a job request, and your イメージ will kickoff within 24 hours.
          </p>
          <a href="#portfolio" className="hero-pitch-cta">
            <span>Explore Now</span>
            <ArrowUpRight size={14} className="anchor-arrow" />
          </a>
        </div>

        {/* Crosshair Matrix: Four + registration marks at the 75% height line */}
        <div className="hero-crosshair-matrix" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>

        {/* Lower Stack: Meta Index, Meta Bar, Base Brand Wordmark */}
        <div className="hero-lower-section">
          {/* Lower-Left Angled Meta Index */}
          <div className="hero-meta-index">
            <div>
              01<span className="accent-slash">/</span> Strategy
            </div>
            <div>Videography</div>
            <div>Branding</div>
          </div>

          {/* Bottom Meta Bar */}
          <div className="hero-meta-bar">
            <span className="orange-square" />
            <span>(c) 2025</span>
            <span className="pipe-sep">|</span>
            <span>19°</span>
          </div>

          {/* Base Brand Wordmark: FUEL X */}
          <h1 className="hero-brand-wordmark">FUEL X</h1>
        </div>
      </section>

      {/* SECTION 2: ABOUT US (LIGHT THEME) */}
      <section className="about-section" id="about">
        {/* Section Meta Header */}
        <SectionIndicatorRow index="01" name="About Us" />

        {/* Full-width editorial display headline */}
        <Reveal>
          <h2 className="about-display-statement">
            Design-forward impressive agency crafting bold visuals, structured layouts, and high-impact digital 3D Swiss inspired by modern aesthetics®.
          </h2>
        </Reveal>

        {/* Two-Column Lower Split */}
        <div className="about-two-col">
          {/* Left Column (40%): Editorial Portrait Card */}
          <Reveal>
            <div className="about-portrait-card">
              <img
                className="about-portrait-img"
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=85"
                alt="Editorial portrait of a male model in a white tank top against a saturated dark-red background"
              />
            </div>
          </Reveal>

          {/* Right Column (60%): Stacked Hairline Rows */}
          <Reveal className="about-right-col">
            {/* Row 1 (+Pre) */}
            <div className="about-hairline-row">
              <label className="about-row-tag">(+Pre)</label>
              <p className="about-row-body">
                Igniting ideas with precision and intentional design. Fuel transforms raw creativity into structured visual systems that shape brands and elevate digital experiences.
              </p>
            </div>

            {/* Row 2 (+Post) */}
            <div className="about-hairline-row">
              <label className="about-row-tag">(+Post)</label>
              <p className="about-row-body">
                Driven by bold aesthetics and functional simplicity. Fuel blends modern form with purposeful detail, delivering refined experiences that push brands forward.
              </p>
            </div>

            {/* Row 3 (+Results) */}
            <div className="about-hairline-row">
              <label className="about-row-tag">(+Results)</label>
              <div className="about-metrics-container">
                <div className="about-metric-item">
                  <span>New clients</span>
                  <span className="metric-val">15</span>
                </div>
                <div className="about-metric-item">
                  <span>Success rate</span>
                  <span className="metric-val">100%</span>
                </div>
              </div>
            </div>

            {/* Bottom Action: Explore Now ⤤ anchored to the bottom right */}
            <div className="about-bottom-action">
              <Button href="#portfolio">Explore Now</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee">
        <div>
          {[...Array(2)].flatMap((_, k) =>
            ['NORTH & CO.', 'KESTREL', 'TIDEWORKS', 'ANNEX STUDIO', 'BOREAL LABS'].map(name => (
              <span key={`${name}-${k}`}>{name}</span>
            ))
          )}
        </div>
      </div>

      {/* Portfolio / Work Section */}
      <section className="section" id="portfolio">
        <SectionIndicatorRow index="02" name="Portfolio" />
        <div className="work-grid">
          <div className="work-left">
            <Reveal>
              <h2 className="work-title">W—26</h2>
              <Button href="#contact">Start a project</Button>
            </Reveal>
            <div className="controls">
              <button onClick={prevCase} aria-label="Previous case">
                <ChevronLeft size={17} />
              </button>
              <button onClick={nextCase} aria-label="Next case">
                <ChevronRight size={17} />
              </button>
              <span>{CASES[caseIndex].n} / 0{CASES.length}</span>
            </div>
          </div>
          <Reveal>
            <div className="stage">
              {CASES.map((item, i) => {
                const offset = (i - caseIndex + CASES.length) % CASES.length
                return (
                  <div
                    className="stage-card"
                    key={item.name}
                    style={{
                      transform: `scale(${offset ? 0.92 : 1}) translateY(${offset * 14}px)`,
                      zIndex: CASES.length - offset,
                      opacity: offset < 2 ? 1 : 0,
                      filter: offset ? 'blur(1.5px) brightness(0.75)' : 'none',
                    }}
                  >
                    <img src={item.img} alt={item.name} />
                    <div className="caption">
                      <span>
                        <b>{item.name}</b>
                        <small>{item.tag}</small>
                      </span>
                      <small>({item.year})</small>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Section */}
      <section className="dark section has-reg-marks" id="services">
        <RegistrationMarks />
        <SectionIndicatorRow index="03" name="Services" />
        <Reveal>
          <p className="service-intro">
            A studio-sized team delivering structured brand systems, motion, and spatial work — shaped for founders taking their brand somewhere new.
          </p>
        </Reveal>
        {SERVICES.map(s => (
          <Reveal key={s.n}>
            <div className="service-row">
              <strong>{s.n}</strong>
              <img src={s.img} alt={s.title} />
              <div>
                <h3>{s.title}</h3>
                <label>{s.sub}</label>
                <p>{s.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Pricing / Investment Section */}
      <section className="section" id="pricing">
        <SectionIndicatorRow index="04" name="Investment" />
        <div className="price-grid">
          {PRICING.map((p, i) => (
            <Reveal key={p.tier}>
              <div className={`price-card ${p.dark ? 'dark-card has-reg-marks' : i === 1 ? 'subtle' : ''}`}>
                {p.dark && <RegistrationMarks showCenter={false} />}
                <h3>{p.tier}</h3>
                <p>{p.blurb}</p>
                <strong>{p.price} <small>/ month</small></strong>
                <Button solid={!p.dark} href="#contact">Start a project</Button>
                <div className="features">
                  {p.features.map(f => (
                    <span key={f}>+ {f}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Voices Section */}
      <section className="section" id="voices">
        <SectionIndicatorRow index="05" name="Voices" />
        <div className="testimonial">
          <Reveal>
            <b>Halcyon</b>
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80" alt="Author" />
          </Reveal>
          <Reveal>
            <div className="quote-mark">"</div>
            <blockquote>
              Meridian gave us a system that held up across three launches in three languages. They plan for the market you haven't entered yet.
            </blockquote>
            <small>Priya Narang — Founder, Halcyon Outfitters</small>
          </Reveal>
          <Reveal>
            <div className="metric">
              <b>18</b>
              <small>Active markets</small>
            </div>
            <div className="metric">
              <b>96%</b>
              <small>Project renewal rate</small>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Field Notes Section */}
      <section className="section" id="archive">
        <SectionIndicatorRow index="06" name="Field Notes" />
        <div className="archive">
          {ARCHIVE.map(a => (
            <div className="archive-row" key={a.name}>
              <small>{a.year}</small>
              <b>{a.name}</b>
              {a.img ? <img src={a.img} alt={a.name} /> : <i />}
            </div>
          ))}
        </div>
      </section>

      {/* Reach Section */}
      <section className="section reach" id="reach">
        <SectionIndicatorRow index="07" name="Reach" />
        <div className="reach-image">
          <Button href="#contact">Start a project</Button>
        </div>
        <div className="stats">
          <div>
            <b>3.4M</b>
            <small>Audience reached across launches</small>
          </div>
          <div>
            <b>27</b>
            <small>Countries we've worked in</small>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section" id="faq">
        <SectionIndicatorRow index="08" name="Common Questions" />
        <div className="faq-grid">
          <Reveal>
            <div className="showreel">
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=700&q=80" alt="Showreel" />
              <span><Play size={14} /> Showreel</span>
            </div>
          </Reveal>
          <div>
            {FAQS.map(([q, a], i) => (
              <div className={`faq ${faqOpen === i ? 'open' : ''}`} key={q}>
                <button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}>
                  {q}
                  <Plus size={18} />
                </button>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <footer className="dark section has-reg-marks" id="contact">
        <RegistrationMarks />
        <SectionIndicatorRow index="09" name="Contact" />
        <div className="footer-top">
          <Reveal>
            <small>Let's work together</small>
            <a href="mailto:hello@fuelbrand.co">hello@fuelbrand.co</a>
            <Button href="#contact">Start a project</Button>
          </Reveal>
          <nav>
            <a href="#home">Home <sup>01</sup></a>
            <a href="#portfolio">Portfolio <sup>02</sup></a>
            <a href="#about">About <sup>03</sup></a>
            <a href="#contact">Contact <sup>04</sup></a>
          </nav>
        </div>
        <div className="footer-wordmark">FUEL®</div>
        <div className="footer-bottom">
          <span>© 2025 FUEL® Studio</span>
          <span>Designed &amp; built in-house</span>
        </div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
