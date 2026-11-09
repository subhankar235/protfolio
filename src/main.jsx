import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus, Play, Menu, X, Slash } from 'lucide-react'
import './styles.css'
import FluidDistortionCanvas from './FluidDistortionCanvas'

const PORTFOLIO_CASES = [
  {
    n: '(01)',
    center: 'Zentrix.ai / Autonomous DB Intelligence',
    year: '(c) 2025',
    img: '/portfolio_1.jpg',
    alt: 'Zentrix.ai - Autonomous Agentic Database Intelligence & Optimization Platform',
  },
  {
    n: '(02)',
    center: 'AetherOS.ai / AI Email Assistant',
    year: '(c) 2025',
    img: '/portfolio_2.jpg',
    alt: 'AetherOS.ai - AI-native Executive Email Assistant Platform',
  },
  {
    n: '(03)',
    center: 'AICTE FDR Portal / Document Verification',
    year: '(c) 2025',
    img: '/portfolio_3.jpg',
    alt: 'AICTE FDR Portal - Institutional Deposit & Verification Management',
  },
  {
    n: '(04)',
    center: 'FairLens / Contract Risk Intelligence',
    year: '(c) 2025',
    img: '/portfolio_4.jpg',
    alt: 'FairLens - AI-Powered Legal Contract Intelligence Platform',
  },
  {
    n: '(05)',
    center: 'Real-Time Chat / WebSocket Messaging',
    year: '(c) 2024',
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80',
    alt: 'Real-Time Chat Application with Socket.io',
  },
]

const PREMIUM_SERVICES = [
  {
    num: '01',
    header: 'Agentic AI & RAG',
    category: 'Autonomous Systems',
    body: 'Designing autonomous multi-agent reasoning graphs with LangGraph, deterministic tool calling, production RAG pipelines with pgvector semantic retrieval, and human-in-the-loop decision boundaries.',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
    alt: 'Abstract geometric architecture reflecting intelligent system design',
  },
  {
    num: '02',
    header: 'Full-Stack & Backend',
    category: 'High-Performance Systems',
    body: 'Building high-throughput asynchronous services in FastAPI and Node.js, distributed task execution with Celery and Redis, robust PostgreSQL schema design, and reactive frontend experiences in Next.js.',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    alt: 'Clean minimalist architectural structures representing robust software infrastructure',
  },
]

const ARCHIVE = [
  {
    year: '2025',
    name: 'Zentrix.ai — Autonomous PostgreSQL Intelligence Platform',
    img: '/portfolio_1.jpg',
    alt: 'Zentrix.ai database intelligence platform',
  },
  {
    year: '2025',
    name: 'AetherOS.ai — AI Email Assistant & Inbox Intelligence',
    img: '/portfolio_2.jpg',
    alt: 'AetherOS.ai platform',
  },
  {
    year: '2025',
    name: 'AICTE FDR Portal — Institutional Verification & Maturity Monitoring',
    img: '/portfolio_3.jpg',
    alt: 'AICTE FDR Portal platform',
  },
  {
    year: '2025',
    name: 'FairLens — AI Legal Contract Scanner & Risk Analysis',
    img: '/portfolio_4.jpg',
    alt: 'FairLens platform',
  },
  {
    year: '2024',
    name: 'Winter of Code 5.0 — Selected under WallGodds (IIIT Kalyani)',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
    alt: 'Winter of Code 5.0 IIIT Kalyani',
  },
  {
    year: '2024',
    name: 'Real-Time Chat Application — Socket.io & Bidirectional Messaging',
    img: 'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?w=600&q=80',
    alt: 'Real-time chat platform',
  },
]

const FAQS = [
  [
    'What are your primary areas of engineering focus?',
    'I specialize in AI engineering and full-stack development, with a focus on autonomous agent workflows (LangGraph, LangChain), RAG architectures with pgvector, scalable backend APIs (FastAPI, Node.js), and modern reactive frontends with Next.js.',
  ],
  [
    'What is your approach to building AI products?',
    'Rather than treating LLMs as simple prompt wrappers, I design multi-agent systems with deterministic verification, root cause investigation, causal reasoning, grounded document retrieval, and human-in-the-loop safety boundaries.',
  ],
  [
    'What databases and data infrastructure do you work with?',
    'I work extensively with PostgreSQL and pgvector for relational data and semantic embeddings, Redis for low-latency caching and pub/sub message brokering, MongoDB for flexible document storage, and Celery for distributed background queues.',
  ],
  [
    'What is your academic background and availability?',
    'I am a B.Tech Computer Science / IT student with verified track records in competitive hackathons, open source contributions, and product development. I am open to software engineering roles, AI product internships, and technical collaborations.',
  ],
  [
    'How do you approach code quality, testing, and system design?',
    'I prioritize clean modular architectures, strict type safety with TypeScript and Pydantic, reproducible containerization using Docker, clear error handling, and robust database optimization.',
  ],
]

const MARQUEE_LOGOS = [
  { id: 'python', content: <span className="logo-monaco">PYTHON</span> },
  { id: 'langgraph', content: <span className="logo-oslo">LangGraph.</span> },
  { id: 'fastapi', content: <span className="logo-savannah">FASTAPI</span> },
  {
    id: 'postgres',
    content: (
      <span className="logo-basel">
        <span className="basel-checkbox" aria-hidden="true">✔</span>
        <span>PostgreSQL</span>
      </span>
    ),
  },
  { id: 'nextjs', content: <span className="logo-manila">Next.js.</span> },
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
function SectionIndicatorRow({ index, name, year = '2026' }) {
  return (
    <div className="section-indicator-row">
      <span className="indicator-left">( {index} )</span>
      <span className="indicator-center">({name})</span>
      <span className="indicator-right">(c) {year}</span>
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
  const [heroScale, setHeroScale] = useState(1)

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 80)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      if (scrollY <= 800) {
        const factor = Math.min(scrollY / 800, 1)
        setHeroScale(1 - factor * 0.04)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nextCase = () => setCaseIndex(i => (i + 1) % PORTFOLIO_CASES.length)
  const prevCase = () => setCaseIndex(i => (i - 1 + PORTFOLIO_CASES.length) % PORTFOLIO_CASES.length)

  const handleQuickToggle = () => {
    setQuickToggled(prev => !prev)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={`app ${quickToggled ? 'hud-mode' : ''}`}>
      {/* PERSISTENT CHROME: 1. Floating Header Dock */}
      <header className="floating-header-dock">
        {/* Left Element: Wordmark SUBHANKAR® with 2x2 Tile Grid */}
        <a href="#home" className="dock-wordmark">
          <span className="logo-grid-icon" aria-hidden="true">
            <span className="tile tile-orange" />
            <span className="tile tile-white" />
            <span className="tile tile-white" />
            <span className="tile tile-orange" />
          </span>
          <span>SUBHANKAR®</span>
        </a>

        {/* Center Element: Pill Nav Container */}
        <nav className={`dock-pill-nav ${navOpen ? 'mobile-open' : ''}`}>
          <a href="#home" className="dock-nav-link" onClick={() => setNavOpen(false)}>
            Home<sup>01</sup>
          </a>
          <a href="#portfolio" className="dock-nav-link" onClick={() => setNavOpen(false)}>
            Projects<sup>02</sup>
          </a>
          <a href="#about" className="dock-nav-link" onClick={() => setNavOpen(false)}>
            About<sup>03</sup>
          </a>
          <a href="#contact" className="dock-nav-link" onClick={() => setNavOpen(false)}>
            Contact<sup>04</sup>
          </a>
        </nav>

        {/* Right Element: Engineer Profile Badge */}
        <div className="dock-ceo-badge">
          <img
            src="/editorial_man.jpg"
            alt="Subhankar Nath avatar"
            className="dock-ceo-avatar"
          />
          <div className="dock-ceo-info">
            <span className="dock-ceo-title">AI Product Builder</span>
            <span className="dock-ceo-name">Subhankar Nath</span>
            <span className="dock-ceo-role">AI / Full-Stack</span>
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
        href="https://github.com/subhankar235"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-attribution-pill"
      >
        <FramerGlyph />
        <span>subhankar235</span>
      </a>

      {/* SECTION 1: HERO (DARK THEME - PINNED UNDERNEATH) */}
      <section
        className={`hero-container ${heroLoaded ? 'loaded' : ''}`}
        id="home"
        style={{
          transform: `scale(${heroScale})`,
          transformOrigin: 'center 40%',
        }}
      >
        {/* Subtle Film Grain Overlay across the entire viewport */}
        <div className="film-grain" />

        {/* Full-bleed photographic composition & WebGL interactive liquid distortion layer */}
        <div className="hero-visual" />
        <FluidDistortionCanvas
          imageUrl="/editorial_man.jpg"
          className="hero-fluid-canvas"
          strength={0.052}
        />
        <div className="hero-rim-overlay" />

        {/* Center-Left Pitch Block (~35% down from top, max width 380px) */}
        <div className="hero-pitch-block">
          <p className="hero-pitch-text">
            Architecting autonomous AI agents, production RAG pipelines, and scalable full-stack applications with high-performance systems.
          </p>
          <a href="#portfolio" className="hero-pitch-cta">
            <span>Explore Projects</span>
            <span className="bracket-arrow" aria-hidden="true">⌝</span>
          </a>
        </div>

        {/* Crosshair Matrix: Four + registration marks scattered as editorial coordinates */}
        <div className="hero-crosshair-matrix" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>

        {/* Lower Stack: Meta Column on Left alongside Massive SUBHANKAR Wordmark */}
        <div className="hero-lower-section">
          <div className="hero-meta-column">
            {/* Lower-Left Angled Meta Index */}
            <div className="hero-meta-index">
              <div>
                01<span className="accent-slash">/</span> AI Systems
              </div>
              <div>Full-Stack Dev</div>
              <div>Agentic AI &amp; RAG</div>
            </div>

            {/* Bottom Meta Bar: © 2026 followed by audio frequency visualizer bar and B.Tech CSE */}
            <div className="hero-meta-bar">
              <span className="orange-square" />
              <span>© 2026</span>
              <span className="soundwave-visualizer" aria-label="Audio frequency visualizer">
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
              </span>
              <span>B.Tech CSE</span>
            </div>
          </div>

          {/* Base Brand Wordmark: SUBHANKAR */}
          <h1 className="hero-brand-wordmark">SUBHANKAR</h1>
        </div>
      </section>

      {/* SECTION 2: ABOUT US (LIGHT THEME) */}
      <section className="about-section" id="about">
        {/* Section Meta Header */}
        <SectionIndicatorRow index="01" name="About" />

        {/* Full-width editorial display headline */}
        <Reveal>
          <h2 className="about-display-statement">
            AI Engineer and Full-Stack Developer building intelligent software products, autonomous agentic systems, and robust database architectures.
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
                alt="Editorial portrait representing Subhankar Nath, developer and AI product builder"
              />
            </div>
          </Reveal>

          {/* Right Column (60%): Stacked Hairline Rows */}
          <Reveal className="about-right-col">
            {/* Row 1 (+Profile) */}
            <div className="about-hairline-row">
              <label className="about-row-tag">(+Profile)</label>
              <p className="about-row-body">
                B.Tech CSE/IT student focused on generative AI, autonomous agent workflows, and scalable backend engineering. Passionate about translating complex system requirements into production-ready, reliable software.
              </p>
            </div>

            {/* Row 2 (+Engineering) */}
            <div className="about-hairline-row">
              <label className="about-row-tag">(+Engineering)</label>
              <p className="about-row-body">
                Specializing in multi-agent orchestration with LangGraph, semantic vector search with pgvector, PostgreSQL internals, high-concurrency APIs with FastAPI, and reactive frontends with Next.js and TypeScript.
              </p>
            </div>

            {/* Row 3 (+Track Record) */}
            <div className="about-hairline-row">
              <label className="about-row-tag">(+Track Record)</label>
              <div className="about-metrics-container">
                <div className="about-metric-item">
                  <span>Hackathon Wins</span>
                  <span className="metric-val">4</span>
                </div>
                <div className="about-metric-item">
                  <span>DSA Solved</span>
                  <span className="metric-val">300+</span>
                </div>
              </div>
            </div>

            {/* Bottom Action: Explore Projects ⤤ anchored to the bottom right */}
            <div className="about-bottom-action">
              <Button href="#portfolio">Explore Projects</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: TECH STACK MARQUEE (LIGHT THEME) */}
      <section className="marquee-container" aria-label="Core Technologies Marquee">
        <div className="marquee-track">
          {[0, 1].map(stripIndex => (
            <div className="marquee-strip" key={stripIndex} aria-hidden={stripIndex === 1}>
              {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((logo, itemIndex) => (
                <div className="marquee-cell" key={`${logo.id}-${stripIndex}-${itemIndex}`}>
                  {logo.content}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: PORTFOLIO SHOWCASE "SYSTEMS" (LIGHT THEME) */}
      <section className="section portfolio-section" id="portfolio">
        {/* Section Meta Header: ( 02 ) | (Featured Projects) | (c) 2026 */}
        <SectionIndicatorRow index="02" name="Featured Projects" />

        <div className="portfolio-layout">
          {/* Left Sticky Column */}
          <div className="portfolio-left-sticky">
            <Reveal>
              <h2 className="portfolio-display-header">SYSTEMS</h2>
            </Reveal>

            <Reveal>
              <a href="#contact" className="portfolio-join-btn">
                <span>Get in Touch</span>
                <ArrowUpRight size={14} className="anchor-arrow" />
              </a>
            </Reveal>

            <div className="portfolio-controls">
              <button onClick={prevCase} aria-label="Previous case" className="portfolio-control-btn">
                <ChevronLeft size={16} />
              </button>
              <button onClick={nextCase} aria-label="Next case" className="portfolio-control-btn">
                <ChevronRight size={16} />
              </button>
              <span className="portfolio-counter">
                0{caseIndex + 1} / 0{PORTFOLIO_CASES.length}
              </span>
            </div>
          </div>

          {/* Center Stage & Floating Widget */}
          <div className="portfolio-stage-container">
            {/* Floating Widget (Right Side): White rounded capsule card */}
            <div className="portfolio-widget-bar">
              <div className="portfolio-capsule-widget">
                <img
                  src="/editorial_man.jpg"
                  alt="Avatar thumbnail"
                  className="portfolio-capsule-avatar"
                />
                <span>See all (05)</span>
              </div>
            </div>

            {/* Center Stage (Stacked Perspective Depth Carousel) */}
            <Reveal>
              <div className="portfolio-stage">
                {PORTFOLIO_CASES.map((item, i) => {
                  const offset = (i - caseIndex + PORTFOLIO_CASES.length) % PORTFOLIO_CASES.length
                  const scale = Math.pow(0.92, offset)
                  const translateY = -24 * offset
                  const opacity = offset === 0 ? 1 : offset === 1 ? 0.8 : offset === 2 ? 0.5 : 0
                  const blur = offset * 1.5
                  const zIndex = PORTFOLIO_CASES.length - offset

                  return (
                    <div
                      className="portfolio-deck-card"
                      key={item.n}
                      onClick={nextCase}
                      style={{
                        transform: `scale(${scale}) translateY(${translateY}px)`,
                        zIndex,
                        opacity,
                        filter: blur > 0 ? `blur(${blur}px)` : 'none',
                        pointerEvents: offset === 0 ? 'auto' : 'auto',
                      }}
                    >
                      <img src={item.img} alt={item.alt} className="portfolio-card-image" />
                      <div className="portfolio-card-meta-bar">
                        <span>{item.n}</span>
                        <span className="card-meta-center">{item.center}</span>
                        <span>{item.year}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 5: PREMIUM CAPABILITIES (DARK THEME) */}
      <section className="premium-services-section has-reg-marks" id="services">
        <RegistrationMarks />
        {/* Section Meta Header: ( 03 ) | (Engineering Disciplines) | (c) 2026 */}
        <SectionIndicatorRow index="03" name="Engineering Disciplines" />

        {/* Manifesto Headline & Action */}
        <div className="services-manifesto-wrap">
          <Reveal>
            <h2 className="services-manifesto-headline">
              Building autonomous agent workflows, production-ready RAG architectures, and resilient full-stack systems designed for speed, intelligence, and scale.
            </h2>
          </Reveal>
          <Reveal className="services-cta-row">
            <Button href="#contact">Contact Developer</Button>
          </Reveal>
        </div>

        {/* Grid Crosshairs: Equidistant + marks plotted across the dividing boundary */}
        <div className="services-crosshairs-divider" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>

        {/* Numbered Service Rows */}
        <div className="services-rows-container">
          {PREMIUM_SERVICES.map(s => (
            <Reveal key={s.num}>
              <div className="premium-service-row">
                <div className="premium-service-index">{s.num}</div>
                <div className="premium-service-media">
                  <img src={s.img} alt={s.alt} />
                </div>
                <div className="premium-service-content">
                  <h3 className="premium-service-header">{s.header}</h3>
                  <span className="premium-service-category">{s.category}</span>
                  <p className="premium-service-body">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 6: TECHNICAL STACK MATRIX (3-COLUMN SPLIT) */}
      <section className="section pricing-section" id="pricing">
        {/* Section Meta Header: ( 04 ) | (Technical Stack) | (c) 2026 */}
        <SectionIndicatorRow index="04" name="Technical Stack" />

        <div className="pricing-grid-3col">
          {/* Card 1 — Frontend & Core Languages */}
          <Reveal>
            <div className="pricing-card-box card-starter">
              <div>
                <div className="pricing-card-header">
                  <h3 className="pricing-card-title">Frontend &amp; Languages</h3>
                  <p className="pricing-card-desc">
                    Core programming foundation and modern responsive web systems.
                  </p>
                </div>

                <div className="pricing-price-display">
                  <strong>React &amp; Next</strong>
                  <small>/ Architecture</small>
                </div>

                <a href="https://github.com/subhankar235" target="_blank" rel="noopener noreferrer" className="pricing-btn starter-btn">
                  <span>View GitHub</span>
                  <ArrowUpRight size={14} className="anchor-arrow" />
                </a>
              </div>

              <div className="pricing-features-wrap">
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Python, JavaScript, C, C++</span>
                </div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>React.js, Next.js, Redux Toolkit</span>
                </div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Tailwind CSS &amp; Responsive UI Design</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2 — Backend & Databases */}
          <Reveal>
            <div className="pricing-card-box card-professional">
              <div>
                <div className="pricing-card-header">
                  <h3 className="pricing-card-title">Backend &amp; Databases</h3>
                  <p className="pricing-card-desc">
                    High-performance server APIs, message brokers, and persistent storage.
                  </p>
                </div>

                <div className="pricing-price-display">
                  <strong>FastAPI &amp; Node</strong>
                  <small>/ Microservices</small>
                </div>

                <a href="#portfolio" className="pricing-btn professional-btn">
                  <span>Explore Work</span>
                  <ArrowUpRight size={14} className="anchor-arrow" />
                </a>
              </div>

              <div className="pricing-features-wrap">
                <div className="pricing-includes-note">Includes core languages, plus:</div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Node.js, Express.js, FastAPI</span>
                </div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>PostgreSQL, pgvector, Redis, MongoDB</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 3 — AI & Infrastructure */}
          <Reveal>
            <div className="pricing-card-box card-elite has-reg-marks">
              <RegistrationMarks showCenter={false} />
              <div>
                <div className="pricing-card-header">
                  <h3 className="pricing-card-title">AI &amp; Infrastructure</h3>
                  <p className="pricing-card-desc">
                    Autonomous intelligence, RAG orchestration, and cloud infrastructure.
                  </p>
                </div>

                <div className="pricing-price-display">
                  <strong>LangGraph &amp; AI</strong>
                  <small>/ Agentic Systems</small>
                </div>

                <a href="#contact" className="pricing-btn elite-btn">
                  <span>Get in Touch</span>
                  <ArrowUpRight size={14} className="anchor-arrow" />
                </a>
              </div>

              <div className="pricing-features-wrap">
                <div className="pricing-includes-note">Includes backend capabilities, plus:</div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>LLMs, RAG, LangChain, LangGraph, AI Agents, LlamaIndex</span>
                </div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Docker, Git, GitHub, Vercel, Prisma</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS / RECOGNITION (LIGHT THEME) */}
      <section className="section testimonials-section" id="voices">
        {/* Section Meta Header: ( 05 ) | (Recognition) | (c) 2026 */}
        <SectionIndicatorRow index="05" name="Recognition" />

        <div className="testimonials-layout">
          {/* Left Column: Logo, Slider Nav, Author Pill */}
          <Reveal className="test-left-col">
            <div className="test-logo-wrap">
              <span className="logo-oslo">IIIT KALYANI</span>
            </div>

            <div className="test-nav-controls">
              <button className="test-nav-btn" aria-label="Previous testimonial">
                <ChevronLeft size={16} />
              </button>
              <button className="test-nav-btn" aria-label="Next testimonial">
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="test-author-pill">
              <img
                src="/editorial_man.jpg"
                alt="Winter of Code 5.0"
                className="test-author-avatar"
              />
              <div className="test-author-info">
                <span className="test-author-name">Winter of Code 5.0</span>
                <span className="test-author-role">IIIT Kalyani / WallGodds</span>
              </div>
            </div>
          </Reveal>

          {/* Center Column: Giant Quotation Mark & Quote */}
          <Reveal className="test-center-col">
            <div className="test-quote-mark" aria-hidden="true">“</div>
            <p className="test-quote-text">
              "Selected for Winter of Code 5.0 at IIIT Kalyani under WallGodds. Known for tackling complex architectural challenges, architecting agentic workflows, and delivering reliable software systems under demanding conditions."
            </p>
          </Reveal>

          {/* Right Column: Stacked Metric Cards Divided by Hairline Borders */}
          <Reveal className="test-right-col">
            <div className="test-metric-card">
              <div className="test-metric-number">4</div>
              <div className="test-metric-title">Hackathon Tracks Won</div>
              <div className="test-metric-subtitle">Competitive hackathons</div>
            </div>
            <div className="test-metric-card">
              <div className="test-metric-number">8</div>
              <div className="test-metric-title">Hackathon Finalist</div>
              <div className="test-metric-subtitle">Including MLH hackathons</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: PROJECT ARCHIVE / INDEX (LIGHT THEME) */}
      <section className="section project-archive-section" id="archive">
        {/* Section Meta Header: ( 06 ) | (Archive) | (c) 2026 */}
        <SectionIndicatorRow index="06" name="Archive" />

        <div className="archive-interactive-list">
          {ARCHIVE.map(a => (
            <Reveal key={a.name}>
              <div className="archive-table-row">
                <div className="archive-row-meta">
                  <span className="archive-col-year">{a.year}</span>
                  <h3 className="archive-col-name">{a.name}</h3>
                </div>
                <div className="archive-thumb-box">
                  {a.img && (
                    <img
                      src={a.img}
                      alt={a.alt || a.name}
                      className="archive-thumb-image"
                      loading="lazy"
                    />
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 9: MEDIA BANNER & STATS INTERSTITIAL */}
      <section className="section interstitial-section" id="reach">
        {/* Top Visual Interstitial */}
        <div className="interstitial-media-banner">
          <img
            src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1800&q=85"
            alt="Modernist twilight architectural landscape"
            className="interstitial-media-img"
          />
          <div className="interstitial-media-scrim" />
          <div className="interstitial-overlaid-badge">
            <a href="#contact" className="interstitial-contact-btn">
              <span>Contact Now</span>
              <ArrowUpRight size={14} className="anchor-arrow" />
            </a>
          </div>
        </div>

        {/* Bottom Numerical Stats Row */}
        <SectionIndicatorRow index="07" name="Performance Metrics" />

        <div className="stats-split-grid">
          <Reveal className="stats-col left-col">
            <span className="stats-giant-digits">300+</span>
            <span className="stats-descriptor-label">DSA Problems Solved</span>
          </Reveal>
          <Reveal className="stats-col right-col">
            <span className="stats-giant-digits">12+</span>
            <span className="stats-descriptor-label">Hackathon Wins &amp; Finalist Tracks</span>
          </Reveal>
        </div>
      </section>

      {/* SECTION 10: FAQ (LIGHT THEME) */}
      <section className="section faq-section" id="faq">
        {/* Section Meta Header: ( 08 ) | (Frequently Asked Questions) | (c) 2026 */}
        <SectionIndicatorRow index="08" name="Frequently Asked Questions" />

        <div className="faq-split-grid">
          {/* Left Column (Reel Preview) */}
          <Reveal className="faq-reel-col">
            <div className="reel-card">
              <img
                src="https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?w=1000&q=80"
                alt="Engineering showreel overview"
                className="reel-image"
                loading="lazy"
              />
              <div className="reel-overlay-bar">
                <span className="reel-label-left">
                  <Play size={12} fill="currentColor" />
                  <span>Play</span>
                </span>
                <span className="reel-label-right">Engineering Reel</span>
              </div>
            </div>
          </Reveal>

          {/* Right Column (5-Item Accordion) */}
          <Reveal className="faq-accordion">
            {FAQS.map(([q, a], i) => (
              <div className={`faq-row ${faqOpen === i ? 'open' : ''}`} key={q}>
                <button
                  className="faq-question-btn"
                  onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}
                  aria-expanded={faqOpen === i}
                >
                  <span className="faq-question-text">{q}</span>
                  <Plus size={18} className="faq-toggle-icon" />
                </button>
                <div className="faq-answer-collapse">
                  <p className="faq-answer-text">{a}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SECTION 11: MEGA FOOTER (DARK THEME) */}
      <footer className="dark section mega-footer has-reg-marks" id="contact">
        <RegistrationMarks showCenter={false} />
        {/* Section Meta Header: ( 09 ) | (Contact) | (c) 2026 */}
        <SectionIndicatorRow index="09" name="Contact" />

        {/* Top Grid */}
        <div className="footer-mega-top">
          {/* Left Column */}
          <Reveal>
            <h3 className="footer-eyebrow">Let's build something intelligent together</h3>
            <a href="mailto:nathsubhankar57@gmail.com" className="footer-massive-email">
              nathsubhankar57@gmail.com
            </a>
            <a href="mailto:nathsubhankar57@gmail.com" className="footer-contact-btn">
              <span>Get in Touch</span>
              <ArrowUpRight size={14} className="anchor-arrow" />
            </a>
          </Reveal>

          {/* Right Column (Nav Stack) */}
          <Reveal>
            <nav className="footer-nav-stack" aria-label="Footer Navigation">
              <a href="https://github.com/subhankar235" target="_blank" rel="noopener noreferrer" className="footer-nav-row">
                <span className="footer-nav-label">GitHub</span>
                <span className="footer-nav-leader" aria-hidden="true" />
                <span className="footer-nav-num">01</span>
              </a>
              <a href="https://linkedin.com/in/subhankar235" target="_blank" rel="noopener noreferrer" className="footer-nav-row">
                <span className="footer-nav-label">LinkedIn</span>
                <span className="footer-nav-leader" aria-hidden="true" />
                <span className="footer-nav-num">02</span>
              </a>
              <a href="#portfolio" className="footer-nav-row">
                <span className="footer-nav-label">Projects</span>
                <span className="footer-nav-leader" aria-hidden="true" />
                <span className="footer-nav-num">03</span>
              </a>
              <a href="#about" className="footer-nav-row">
                <span className="footer-nav-label">About</span>
                <span className="footer-nav-leader" aria-hidden="true" />
                <span className="footer-nav-num">04</span>
              </a>
            </nav>
          </Reveal>
        </div>

        {/* Mid-Divider Crosshairs */}
        <div className="footer-mid-crosshairs" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>

        {/* Bottom Brand Anchor: Full-bleed massive brutalist lettering across baseline: SUBHANKAR */}
        <div className="footer-bottom-brand-wrap">
          <div className="footer-copyright-dock">
            <span>(c) 2026</span>
          </div>
          <div className="footer-brutalist-wordmark">
            SUBHANKAR
          </div>
        </div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
