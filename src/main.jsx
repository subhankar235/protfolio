import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus, Play, Menu, X } from 'lucide-react'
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
  ['How is Meridian different from an in-house hire or a freelancer?', "You get a full team — strategy, design, motion, and production — that's already worked across a dozen markets, without the overhead of hiring one function at a time."],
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

function Meta({ index, name }) {
  return <div className="meta"><span>{index}</span><span>{name}</span><span>Meridian, {new Date().getFullYear()}</span></div>
}

function Button({ children = 'Start a project', solid = false }) {
  return <a href="#contact" className={`cta ${solid ? 'solid' : ''}`}>{children} <ArrowUpRight size={15} /></a>
}

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [caseIndex, setCaseIndex] = useState(0)
  const [faqOpen, setFaqOpen] = useState(0)
  const [heroLoaded, setHeroLoaded] = useState(false)
  useEffect(() => { const timer = setTimeout(() => setHeroLoaded(true), 80); return () => clearTimeout(timer) }, [])
  const nextCase = () => setCaseIndex(i => (i + 1) % CASES.length)
  const prevCase = () => setCaseIndex(i => (i - 1 + CASES.length) % CASES.length)

  return <div className="app">
    <nav className="nav">
      <a className="logo" href="#hero">MERIDIAN<span>°</span></a>
      <div className={`nav-links ${navOpen ? 'open' : ''}`}>
        {['Studio', 'Work', 'Services', 'Contact'].map((item, i) => <a key={item} href={`#${['hero', 'work', 'services', 'contact'][i]}`} onClick={() => setNavOpen(false)}>{item}<sup>0{i + 1}</sup></a>)}
      </div>
      <div className="founder"><img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&q=80" alt="Founder" /><span><b>Meet the founder</b><small>Reiko Asano, Founder</small></span></div>
      <button className="burger" onClick={() => setNavOpen(v => !v)} aria-label="Toggle menu">{navOpen ? <X size={22} /> : <Menu size={22} />}</button>
    </nav>

    <section className={`hero ${heroLoaded ? 'loaded' : ''}`} id="hero">
      <div className="hero-bg" /><div className="hero-scrim" />
      <div className="hero-content section"><div className="hero-intro"><p>Tell us where you're headed. We'll build the <b>brand system</b> to get you there — kickoff within a week of scope sign-off.</p><Button>Explore the work</Button></div>
        <ul className="capabilities"><li>Positioning</li><li>Motion &amp; film</li><li>Spatial design</li></ul>
        <div className="hero-bar"><i /> Est. 2019 <em /> 51.5°N / 0.12°W</div><div className="wordmark">MERIDIAN</div>
      </div>
    </section>

    <section className="section" id="about"><Meta index="( 01 )" name="( Studio )" /><Reveal><h2 className="about-head">A brand studio for companies that are ready to operate beyond the market they started in — considered systems, built to travel.</h2></Reveal>
      <div className="about-grid"><Reveal><img className="about-img" src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80" alt="Studio portrait" /></Reveal><Reveal><div className="about-rows"><div><label>(Signal)</label><p>We start by finding the signal in a founder's story — what's true, ownable, and worth building an entire system around.</p></div><div><label>(Structure)</label><p>Then we build the structure: naming, identity, motion, and the writing rules that keep a brand coherent as it scales into new markets.</p></div><div className="results"><label>(Results)</label><p>New markets entered <b>12</b><br />Client retention <b>94%</b></p></div></div><Button solid>See our approach</Button></Reveal></div>
    </section>

    <div className="marquee"><div>{[...Array(2)].flatMap((_, k) => ['NORTH & CO.', 'KESTREL', 'TIDEWORKS', 'ANNEX STUDIO', 'BOREAL LABS'].map(name => <span key={`${name}-${k}`}>{name}</span>))}</div></div>

    <section className="section" id="work"><Meta index="( 02 )" name="( Work )" /><div className="work-grid"><div className="work-left"><Reveal><h2 className="work-title">W—26</h2><Button>Start a project</Button></Reveal><div className="controls"><button onClick={prevCase} aria-label="Previous case"><ChevronLeft size={17} /></button><button onClick={nextCase} aria-label="Next case"><ChevronRight size={17} /></button><span>{CASES[caseIndex].n} / 0{CASES.length}</span></div></div><Reveal><div className="stage">{CASES.map((item, i) => { const offset = (i - caseIndex + CASES.length) % CASES.length; return <div className="stage-card" key={item.name} style={{ transform: `scale(${offset ? .92 : 1}) translateY(${offset * 14}px)`, zIndex: CASES.length - offset, opacity: offset < 2 ? 1 : 0, filter: offset ? 'blur(1.5px) brightness(.75)' : 'none' }}><img src={item.img} alt={item.name} /><div className="caption"><span><b>{item.name}</b><small>{item.tag}</small></span><small>({item.year})</small></div></div> })}</div></Reveal></div></section>

    <section className="dark section" id="services"><Meta index="( 03 )" name="( Services )" /><Reveal><p className="service-intro">A studio-sized team delivering structured brand systems, motion, and spatial work — shaped for founders taking their brand somewhere new.</p></Reveal>{SERVICES.map(s => <Reveal key={s.n}><div className="service-row"><strong>{s.n}</strong><img src={s.img} alt={s.title} /><div><h3>{s.title}</h3><label>{s.sub}</label><p>{s.body}</p></div></div></Reveal>)}</section>

    <section className="section" id="pricing"><Meta index="( 04 )" name="( Investment )" /><div className="price-grid">{PRICING.map((p, i) => <Reveal key={p.tier}><div className={`price-card ${p.dark ? 'dark-card' : i === 1 ? 'subtle' : ''}`}><h3>{p.tier}</h3><p>{p.blurb}</p><strong>{p.price} <small>/ month</small></strong><Button solid={!p.dark}>Start a project</Button><div className="features">{p.features.map(f => <span key={f}>+ {f}</span>)}</div></div></Reveal>)}</div></section>

    <section className="section" id="voices"><Meta index="( 05 )" name="( Voices )" /><div className="testimonial"><Reveal><b>Halcyon</b><img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80" alt="Author" /></Reveal><Reveal><div className="quote-mark">"</div><blockquote>Meridian gave us a system that held up across three launches in three languages. They plan for the market you haven't entered yet.</blockquote><small>Priya Narang — Founder, Halcyon Outfitters</small></Reveal><Reveal><div className="metric"><b>18</b><small>Active markets</small></div><div className="metric"><b>96%</b><small>Project renewal rate</small></div></Reveal></div></section>

    <section className="section" id="archive"><Meta index="( 06 )" name="( Field Notes )" /><div className="archive">{ARCHIVE.map(a => <div className="archive-row" key={a.name}><small>{a.year}</small><b>{a.name}</b>{a.img ? <img src={a.img} alt={a.name} /> : <i />}</div>)}</div></section>
    <section className="section reach"><Meta index="( 07 )" name="( Reach )" /><div className="reach-image"><Button>Start a project</Button></div><div className="stats"><div><b>3.4M</b><small>Audience reached across launches</small></div><div><b>27</b><small>Countries we've worked in</small></div></div></section>

    <section className="section" id="faq"><Meta index="( 08 )" name="( Common Questions )" /><div className="faq-grid"><Reveal><div className="showreel"><img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=700&q=80" alt="Showreel" /><span><Play size={14} /> Showreel</span></div></Reveal><div>{FAQS.map(([q, a], i) => <div className={`faq ${faqOpen === i ? 'open' : ''}`} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}>{q}<Plus size={18} /></button><p>{a}</p></div>)}</div></div></section>

    <footer className="dark section" id="contact"><div className="footer-top"><Reveal><small>Let's work together</small><a href="mailto:hello@meridianstudio.co">hello@meridianstudio.co</a><Button>Start a project</Button></Reveal><nav><a href="#hero">Studio <sup>01</sup></a><a href="#work">Work <sup>02</sup></a><a href="#services">Services <sup>03</sup></a><a href="#contact">Contact <sup>04</sup></a></nav></div><div className="footer-wordmark">MERIDIAN</div><div className="footer-bottom"><span>© {new Date().getFullYear()} Meridian Studio</span><span>Designed &amp; built in-house</span></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
