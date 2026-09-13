import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus, Play, Menu, X, Slash } from 'lucide-react'
import './styles.css'
import FluidDistortionCanvas from './FluidDistortionCanvas'

const PORTFOLIO_CASES = [
  {
    n: '(01)',
    center: 'Vollfire Calibration / Art Direction',
    year: '(c) 2025',
    img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80',
    alt: 'Modernist courtyard architectural space with a person standing centered under blue sky',
  },
  {
    n: '(02)',
    center: 'Darnell Lanson / Photography',
    year: '(c) 2024',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&q=80',
    alt: 'Profile shot of male subject in technical sky-blue hooded jacket',
  },
  {
    n: '(03)',
    center: '',
    year: '(c) 2025',
    img: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=1200&q=80',
    alt: 'Black-and-white editorial shot of a woman in high heels on a minimal chair',
  },
  {
    n: '(04)',
    center: 'Nike Studios / Art Direction',
    year: '(c) 2025',
    img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80',
    alt: 'Two runners sprinting outdoors in golden hour lighting',
  },
]

const PREMIUM_SERVICES = [
  {
    num: '01',
    header: 'Art Direction',
    category: 'Creative Oversight',
    body: 'Guiding visual identity through clarity and intentional design. Fuel shapes cohesive narratives that elevate brands beyond aesthetics, creating timeless expressions with edge.',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
    alt: 'Woman standing in calm sea waters at twilight',
  },
  {
    num: '02',
    header: 'Photography',
    category: 'Brand Imaging',
    body: 'Crafting imagery with mood, precision, and emotional depth. Fuel captures moments that feel curated and purposeful, transforming simple visuals into powerful brand stories.',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    alt: 'High-contrast architectural shot on concrete stairs with strong shadows',
  },
]


const ARCHIVE = [
  { year: '2025', name: 'Outside' },
  { year: '—', name: 'Zuric' },
  {
    year: '2024',
    name: 'Wall Out',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
    alt: 'Architectural building exterior',
  },
  {
    year: '2019',
    name: 'Geaton',
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80',
    alt: 'Panoramic landscape frame',
  },
  {
    year: '2020',
    name: 'Skate',
    img: 'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?w=600&q=80',
    alt: 'Action sports photograph',
  },
]

const FAQS = [
  [
    'What distinguishes us from other agencies?',
    'We replace traditional agency overhead and slow turnarounds with senior-led design systems, direct access to makers, transparent fixed monthly pricing, and high-velocity delivery.',
  ],
  [
    'Why not hire an in-house designer or freelancer?',
    'A senior in-house designer now commands $120k+ plus benefits, while freelancers vary in reliability and scope. Fuel provides a multidisciplinary, senior team ready to start within 24 hours without long-term overhead.',
  ],
  [
    'Are creative requests truly unlimited?',
    'Yes. Once subscribed, you can add as many requests to your queue as you like, and they will be delivered one by one with rapid turnarounds and unlimited revisions.',
  ],
  [
    'How fast will I receive my work?',
    'Most design requests are completed within 48 to 72 hours. Complex deliverables like comprehensive design systems or full web builds are broken down into continuous milestone drops.',
  ],
  [
    'What if I have a single project?',
    'You can pause or cancel your subscription anytime once your project is complete, or engage with our Foundation tier for a dedicated, single-scope sprint.',
  ],
]

const MARQUEE_LOGOS = [
  { id: 'monaco', content: <span className="logo-monaco">monaco</span> },
  { id: 'oslo', content: <span className="logo-oslo">oslo.</span> },
  { id: 'savannah', content: <span className="logo-savannah">SAVANNAH</span> },
  {
    id: 'basel',
    content: (
      <span className="logo-basel">
        <span className="basel-checkbox" aria-hidden="true">✔</span>
        <span>Basel</span>
      </span>
    ),
  },
  { id: 'manila', content: <span className="logo-manila">Manila.</span> },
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
        {/* Left Element: Wordmark FUEL® with 2x2 Tile Grid */}
        <a href="#home" className="dock-wordmark">
          <span className="logo-grid-icon" aria-hidden="true">
            <span className="tile tile-orange" />
            <span className="tile tile-white" />
            <span className="tile tile-white" />
            <span className="tile tile-orange" />
          </span>
          <span>FUEL®</span>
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
          strength={0.045}
        />
        <div className="hero-rim-overlay" />

        {/* Center-Left Pitch Block (~35% down from top, max width 380px) */}
        <div className="hero-pitch-block">
          <p className="hero-pitch-text">
            Pick a plan, submit a job request, and your イメージ will kickoff within 24 hours.
          </p>
          <a href="#portfolio" className="hero-pitch-cta">
            <span>Explore Now</span>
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

        {/* Lower Stack: Meta Column on Left alongside Massive FUEL X Wordmark */}
        <div className="hero-lower-section">
          <div className="hero-meta-column">
            {/* Lower-Left Angled Meta Index */}
            <div className="hero-meta-index">
              <div>
                01<span className="accent-slash">/</span> Strategy
              </div>
              <div>Videography</div>
              <div>Branding</div>
            </div>

            {/* Bottom Meta Bar: © 2025 followed by audio frequency visualizer bar and 19° */}
            <div className="hero-meta-bar">
              <span className="orange-square" />
              <span>© 2025</span>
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
              <span>19°</span>
            </div>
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

      {/* SECTION 3: CLIENT LOGO MARQUEE (LIGHT THEME) */}
      <section className="marquee-container" aria-label="Client Logo Marquee">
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

      {/* SECTION 4: PORTFOLIO SHOWCASE "FX-25'" (LIGHT THEME) */}
      <section className="section portfolio-section" id="portfolio">
        {/* Section Meta Header: ( 02 ) | (Portfolio) | (c) 2025 */}
        <SectionIndicatorRow index="02" name="Portfolio" />

        <div className="portfolio-layout">
          {/* Left Sticky Column */}
          <div className="portfolio-left-sticky">
            <Reveal>
              <h2 className="portfolio-display-header">FX-25'</h2>
            </Reveal>

            <Reveal>
              <a href="#contact" className="portfolio-join-btn">
                <span>Join Us Now</span>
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
                <span>See all (07)</span>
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

      {/* SECTION 5: PREMIUM SERVICES (DARK THEME) */}
      <section className="premium-services-section has-reg-marks" id="services">
        <RegistrationMarks />
        {/* Section Meta Header: ( 03 ) | (Premium Services) | (c) 2025 */}
        <SectionIndicatorRow index="03" name="Premium Services" />

        {/* Manifesto Headline & Explore More Action */}
        <div className="services-manifesto-wrap">
          <Reveal>
            <h2 className="services-manifesto-headline">
              Design-driven studio delivering structured visuals, refined digital system, and high-impact brand experiences shaped by aesthetics &amp; Fuel®.
            </h2>
          </Reveal>
          <Reveal className="services-cta-row">
            <Button href="#contact">Explore More</Button>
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

      {/* SECTION 6: PRICING TIER MATRIX (3-COLUMN SPLIT) */}
      <section className="section pricing-section" id="pricing">
        {/* Section Meta Header: ( 04 ) | (Pricing) | (c) 2025 */}
        <SectionIndicatorRow index="04" name="Pricing" />

        <div className="pricing-grid-3col">
          {/* Card 1 — Starter (White Surface) */}
          <Reveal>
            <div className="pricing-card-box card-starter">
              <div>
                <div className="pricing-card-header">
                  <h3 className="pricing-card-title">Starter</h3>
                  <p className="pricing-card-desc">
                    Essential design support for new brands taking the first step.
                  </p>
                </div>

                <div className="pricing-price-display">
                  <strong>$ 999</strong>
                  <small>/ Month</small>
                </div>

                <a href="#contact" className="pricing-btn starter-btn">
                  <span>Join Us Now</span>
                  <ArrowUpRight size={14} className="anchor-arrow" />
                </a>
              </div>

              <div className="pricing-features-wrap">
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Custom-crafted visual identity</span>
                </div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Responsive, modern website design</span>
                </div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>High-quality imagery and production</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2 — Professional (Off-White Surface) */}
          <Reveal>
            <div className="pricing-card-box card-professional">
              <div>
                <div className="pricing-card-header">
                  <h3 className="pricing-card-title">Professional</h3>
                  <p className="pricing-card-desc">
                    Ideal for brands seeking refined systems and digital presence.
                  </p>
                </div>

                <div className="pricing-price-display">
                  <strong>$ 7299</strong>
                  <small>/ Month</small>
                </div>

                <a href="#contact" className="pricing-btn professional-btn">
                  <span>Join Us Now</span>
                  <ArrowUpRight size={14} className="anchor-arrow" />
                </a>
              </div>

              <div className="pricing-features-wrap">
                <div className="pricing-includes-note">Includes all Starter features, plus:</div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Fast, optimized performance setup</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 3 — Elite (Inverted Black Surface) */}
          <Reveal>
            <div className="pricing-card-box card-elite has-reg-marks">
              <RegistrationMarks showCenter={false} />
              <div>
                <div className="pricing-card-header">
                  <h3 className="pricing-card-title">Elite</h3>
                  <p className="pricing-card-desc">
                    High-touch and fully crafted brand experience by Fuel.
                  </p>
                </div>

                <div className="pricing-price-display">
                  <strong>$ 10999</strong>
                  <small>/ Month</small>
                </div>

                <a href="#contact" className="pricing-btn elite-btn">
                  <span>Join Us Now</span>
                  <ArrowUpRight size={14} className="anchor-arrow" />
                </a>
              </div>

              <div className="pricing-features-wrap">
                <div className="pricing-includes-note">Includes all Professional features, plus:</div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Seamless CMS and organization</span>
                </div>
                <div className="pricing-feature-item">
                  <span className="pricing-feature-plus">+</span>
                  <span>Dedicated support for revisions</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS (LIGHT THEME) */}
      <section className="section testimonials-section" id="voices">
        {/* Section Meta Header: ( 05 ) | (Testimonial) | (c) 2025 */}
        <SectionIndicatorRow index="05" name="Testimonial" />

        <div className="testimonials-layout">
          {/* Left Column: Logo, Slider Nav, Author Pill */}
          <Reveal className="test-left-col">
            <div className="test-logo-wrap">
              <span className="logo-oslo">oslo.</span>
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
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80"
                alt="Adrian Velasco"
                className="test-author-avatar"
              />
              <div className="test-author-info">
                <span className="test-author-name">Adrian Velasco</span>
                <span className="test-author-role">NovaLabs / Creative Lead</span>
              </div>
            </div>
          </Reveal>

          {/* Center Column: Giant Quotation Mark & Quote */}
          <Reveal className="test-center-col">
            <div className="test-quote-mark" aria-hidden="true">“</div>
            <p className="test-quote-text">
              "Fuel delivered with clarity. Their structured workflow and fast turnaround made our redesign launch seamless. They've become our trusted partner for every major creative push."
            </p>
          </Reveal>

          {/* Right Column: Stacked Metric Cards Divided by Hairline Borders */}
          <Reveal className="test-right-col">
            <div className="test-metric-card">
              <div className="test-metric-number">122+</div>
              <div className="test-metric-title">Success Rate</div>
              <div className="test-metric-subtitle">Reliable execution</div>
            </div>
            <div className="test-metric-card">
              <div className="test-metric-number">99%</div>
              <div className="test-metric-title">Client Satisfaction</div>
              <div className="test-metric-subtitle">Seamless delivery</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: PROJECT ARCHIVE / INDEX (LIGHT THEME) */}
      <section className="section project-archive-section" id="archive">
        {/* Section Meta Header: ( 06 ) | (Archive) | (c) 2025 */}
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
        {/* Top Visual Interstitial: Wide panoramic landscape image of an outdoor villa swimming pool illuminated at twilight */}
        <div className="interstitial-media-banner">
          <img
            src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1800&q=85"
            alt="Outdoor villa swimming pool illuminated at twilight"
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
        <SectionIndicatorRow index="07" name="Stats" />

        <div className="stats-split-grid">
          <Reveal className="stats-col left-col">
            <span className="stats-giant-digits">2.06M</span>
            <span className="stats-descriptor-label">Global Impressions</span>
          </Reveal>
          <Reveal className="stats-col right-col">
            <span className="stats-giant-digits">160K</span>
            <span className="stats-descriptor-label">Community Reach</span>
          </Reveal>
        </div>
      </section>

      {/* SECTION 10: FAQ (LIGHT THEME) */}
      <section className="section faq-section" id="faq">
        {/* Section Meta Header: ( 08 ) | (Frequently Asked Questions) | (c) 2025 */}
        <SectionIndicatorRow index="08" name="Frequently Asked Questions" />

        <div className="faq-split-grid">
          {/* Left Column (Reel Preview): Video card with rounded corners (rounded-xl overflow-hidden aspect-[4/3]). Woman with voluminous red curly hair looking toward camera. Bottom Overlay Bar: Label ▶ Play on left, Showreel on right. */}
          <Reveal className="faq-reel-col">
            <div className="reel-card">
              <img
                src="https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?w=1000&q=80"
                alt="Woman with voluminous red curly hair looking toward camera"
                className="reel-image"
                loading="lazy"
              />
              <div className="reel-overlay-bar">
                <span className="reel-label-left">
                  <Play size={12} fill="currentColor" />
                  <span>Play</span>
                </span>
                <span className="reel-label-right">Showreel</span>
              </div>
            </div>
          </Reveal>

          {/* Right Column (5-Item Accordion): Five horizontal rows bounded by 1px solid rgba(0,0,0,0.1). Clicking toggles smooth height expansion (auto), while trailing + icon rotates 45deg to form an × */}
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
        {/* Section Meta Header: ( 09 ) | (Contact) | (c) 2025 */}
        <SectionIndicatorRow index="09" name="Contact" />

        {/* Top Grid */}
        <div className="footer-mega-top">
          {/* Left Column */}
          <Reveal>
            <h3 className="footer-eyebrow">Let's work together</h3>
            <a href="mailto:sayhi@fuelstudio.com" className="footer-massive-email">
              sayhi@fuelstudio.com
            </a>
            <a href="mailto:sayhi@fuelstudio.com" className="footer-contact-btn">
              <span>Contact Now</span>
              <ArrowUpRight size={14} className="anchor-arrow" />
            </a>
          </Reveal>

          {/* Right Column (Nav Stack) */}
          <Reveal>
            <nav className="footer-nav-stack" aria-label="Footer Navigation">
              <a href="#home" className="footer-nav-row">
                <span className="footer-nav-label">Home</span>
                <span className="footer-nav-leader" aria-hidden="true" />
                <span className="footer-nav-num">01</span>
              </a>
              <a href="#portfolio" className="footer-nav-row">
                <span className="footer-nav-label">Portfolio</span>
                <span className="footer-nav-leader" aria-hidden="true" />
                <span className="footer-nav-num">02</span>
              </a>
              <a href="#about" className="footer-nav-row">
                <span className="footer-nav-label">About</span>
                <span className="footer-nav-leader" aria-hidden="true" />
                <span className="footer-nav-num">03</span>
              </a>
              <a href="#contact" className="footer-nav-row">
                <span className="footer-nav-label">Contact</span>
                <span className="footer-nav-leader" aria-hidden="true" />
                <span className="footer-nav-num">04</span>
              </a>
            </nav>
          </Reveal>
        </div>

        {/* Mid-Divider Crosshairs: Horizontal hairline divide punctuated by four equidistant + register crosshairs */}
        <div className="footer-mid-crosshairs" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>

        {/* Bottom Brand Anchor: Full-bleed massive brutalist lettering across baseline: FUEL X, docked directly above on right edge: (c) 2025 */}
        <div className="footer-bottom-brand-wrap">
          <div className="footer-copyright-dock">
            <span>(c) 2025</span>
          </div>
          <div className="footer-brutalist-wordmark">
            FUEL X
          </div>
        </div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
