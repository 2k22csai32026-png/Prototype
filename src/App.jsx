import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import {
  Routes,
  Route,
  Link,
  useLocation,
  useParams,
} from 'react-router-dom'
import './App.css'
import ChatWidget from './ChatWidget'
import { sound } from './utils/soundEngine'
import ScopeCalculator from './components/ScopeCalculator'
// import PerformanceBadge from './components/PerformanceBadge'
import { useTilt } from './hooks/useTilt'
import InteractivePricingEstimator from './components/InteractivePricingEstimator'
import InstantPrototypeGenerator from './components/InstantPrototypeGenerator'

/* =================================
   SITE CONSTANTS
   TODO: replace the two social URLs with your real pages
================================= */

const CONTACT_EMAIL = 'prototype.tech.webdev@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/prototype-tech-webdev-29599b449/'


/* =================================
   PORTFOLIO DATA (used by /projects/:slug pages)
================================= */

const projects = [
  {
    slug: 'pcp-media',
    titleTop: 'PCP',
    titleBottom: 'MEDIA.',
    category: 'AGENCY DIGITAL INFRASTRUCTURE & AUTOMATED LEAD FUNNEL',
    summary:
      'Agency digital infrastructure with multi-page routing, an interactive chatbot, and WhatsApp lead capture for PCP Media.',
    pageSummary:
      'A multi-page agency platform built for PCP Media, combining service showcases and case studies with an interactive chatbot and WhatsApp lead capture to route inbound B2B enquiries.',
    tags: ['REACT', 'CHATBOT', 'WHATSAPP LEADS', 'CLIENT PRODUCTION'],
    cover: {
      src: '/images/projects/pcp-1.png',
      alt: 'PCP Media agency website interface',
    },
    gallery: [
      { src: '/images/projects/pcp-2.png', alt: 'PCP Media services section' },
      { src: '/images/projects/pcp-3.png', alt: 'PCP Media portfolio grid' },
      { src: '/images/projects/pcp-4.png', alt: 'PCP Media brand storytelling' },
      { src: '/images/projects/pcp-5.png', alt: 'PCP Media responsive mobile view' },
    ],
    overviewTop: 'AGENCY DIGITAL',
    overviewBottom: 'INFRASTRUCTURE.',
    highlights: [
      'React multi-page routing with fast-loading semantic architecture',
      'Interactive chatbot for first-line enquiry handling',
      'WhatsApp lead capture wired into the enquiry flow',
      'Service and case study showcase built for B2B credibility',
      'Responsive adaptation across all breakpoints',
    ],
    ctaText:
      "Need dependable digital infrastructure and an automated lead funnel for your business? Let's scope it together.",
    liveUrl: 'https://www.pcpmedia.in',
  },
  {
    slug: 'landmark',
    demo: true,
    titleTop: 'THE',
    titleBottom: 'LANDMARK.',
    category: 'FINE DINING & WELLNESS CLUB (DEMO CONCEPT)',
    summary:
      'A dark luxury hospitality showcase featuring categorized woodfired menu cards, wellness club suite discovery, table reservation simulation, and private event lead capture.',
    pageSummary:
      'A quiet-luxury digital concept crafted for fine dining establishments and boutique wellness clubs, built to drive covers, private dining buyouts, and high-value club memberships.',
    tags: ['REACT', 'VITE', 'TAILWIND CSS', 'ZERO BACKEND', 'DEMO CONCEPT'],
    cover: {
      src: '/images/projects/landmark-1.png',
      alt: 'The Landmark restaurant hero section',
    },
    gallery: [
      { src: '/images/projects/landmark-3.png', alt: 'The Landmark Wellness Club suites' },
      { src: '/images/projects/landmark-2.png', alt: 'The Landmark seasonal menu showcase' },
      { src: '/images/projects/landmark-4.png', alt: 'The Landmark private event enquiry concierge' },
      { src: '/images/projects/landmark-5.png', alt: 'The Landmark table reservation modal flow' },
    ],
    overviewTop: 'AN ICONIC HOSPITALITY',
    overviewBottom: '& WELLNESS DESTINATION.',
    highlights: [
      'Quiet Luxury Aesthetic with Editorial Typography Hierarchy',
      'Filterable Woodfired Culinary Menu with Dynamic Card Elements',
      'Dual Experience Architecture: Dining & Wellness Suites',
      'Zero-Latency Reservation & Booking Modal Simulator',
      'Private Dining & Corporate Venue Lead Intake',
    ],
    ctaText:
      "Running a bistro, resort, fine dining lounge or private club? Let's build a digital experience that converts discerning guests into booked reservations.",
    liveUrl: 'https://landmark-demo.pages.dev',
  },
  {
    slug: 'apex-academy',
    demo: true,
    titleTop: 'APEX',
    titleBottom: 'ACADEMY.',
    category: 'EDUCATION & COACHING WEBSITE (DEMO CONCEPT)',
    summary:
      'A structured, high-trust digital portal for competitive exam coaching institutes, articulating course curricula, faculty credentials, ranker results, and admission flows.',
    pageSummary:
      'A purpose-built web architecture for coaching academies and educational institutions, engineered to inspire trust in parents and prospective students through verified results and clear course paths.',
    tags: ['REACT', 'RESPONSIVE', 'CLEAN ARCHITECTURE', 'DEMO CONCEPT'],
    cover: { src: '/images/projects/apex-1.png', alt: 'Apex Academy hero banner' },
    gallery: [
      { src: '/images/projects/apex-2.png', alt: 'Apex Academy track record and statistics' },
      { src: '/images/projects/apex-3.png', alt: 'Apex Academy faculty profiles' },
      { src: '/images/projects/apex-4.png', alt: 'Apex Academy admission enquiry flow' },
      { src: '/images/projects/apex-5.png', alt: 'Apex Academy call-to-action block' },
    ],
    overviewTop: 'A PURPOSE-BUILT',
    overviewBottom: 'ACADEMIC SHOWCASE.',
    highlights: [
      'Trust-First Visual Layout with Clear Verification Metrics',
      'Comprehensive Program, Batch, and Faculty Directories',
      'Direct Admission & Counseling Intake Modules',
      'Ultra-Fast Loading Times across Mobile Handsets',
      'Accessible, Professional Contrast and Typography',
    ],
    ctaText:
      "Directing a school, training institute or academy? We develop modern websites that establish academic prestige and drive steady enrolments.",
  },
  {
    slug: 'abc-portal',
    demo: true,
    titleTop: 'ABC',
    titleBottom: 'PORTAL.',
    category: 'CAMPUS ERP & ACADEMIC MANAGEMENT (DEMO CONCEPT)',
    summary:
      'A dense, dark-themed campus dashboard featuring real-time attendance quota tracking, biometric gate-pass syncing, master timetable matrices, and professor evaluation portals.',
    pageSummary:
      'An enterprise academic portal and student information dashboard designed for engineering colleges and universities. Models automated 75% attendance quota simulation, timetable dispatch, and professor grading consoles.',
    tags: ['REACT', 'DASHBOARD UI', 'CAMPUS ERP', 'EDTECH', 'DEMO CONCEPT'],
    cover: {
      src: '/images/projects/abc-1.png',
      alt: 'ABC Portal student academic dashboard overview',
    },
    gallery: [
      { src: '/images/projects/abc-2.png', alt: 'Faculty attendance and assessment terminal' },
      { src: '/images/projects/abc-3.png', alt: 'Weekly schedule timetable matrix' },
      { src: '/images/projects/abc-4.png', alt: 'Interactive 75% attendance quota and safe bunk predictor' },
      { src: '/images/projects/abc-5.png', alt: 'Continuous internal evaluation ledger' },
      { src: '/images/projects/abc-6.png', alt: 'Campus digital gate pass with QR clearance' },
    ],
    overviewTop: 'NEXT-GENERATION',
    overviewBottom: 'CAMPUS INTELLIGENCE.',
    highlights: [
      'Real-Time Quota Monitor with 75% Safe Bunk Prediction Algorithm',
      'Dual-Role Workflow: Student Dashboard & Faculty Grading Console',
      'Dynamic Digital QR Gate Pass & Verification Architecture',
      'High-Density Semester Timetable with Live Slot Indicators',
      'Continuous Assessment & Exam Clearance Ledger',
    ],
    ctaText:
      "Looking to digitize internal workflows for a college or private department? Let's design a high-density, lightning-fast application.",
    liveUrl: '',
  },
]

/* =================================
   CAPABILITIES (4 PILLARS)
================================= */

const PILLARS = [
  {
    title: 'B2B Web Engineering & Portals',
    text: 'High-speed React & Vite platforms, B2B export catalogs, and institutional portals engineered for 99+ PageSpeed scores and technical SEO (sitemap.xml, llms.txt).',
  },
  {
    title: 'Custom Backend & Data Systems',
    text: 'Scalable Python & FastAPI architectures, secure authentication, and lightweight databases (MongoDB Atlas / SQLite) built to replace manual spreadsheets.',
  },
  {
    title: 'AI Lead & Workflow Automation',
    text: 'Automated WhatsApp and web lead-routing pipelines, custom AI customer-support assistants, and automated document processing.',
  },
  {
    title: 'Managed Maintenance & AMC',
    text: 'Continuous uptime monitoring, security patching, content updates, and monthly performance audits under predictable Annual Maintenance Contracts.',
  },
]

/* =================================
   CASE STUDIES (Challenge → Architecture → Impact)
================================= */

const CASE_STUDIES = [
  {
    slug: 'pcp-media',
    label: 'AGENCY DIGITAL INFRASTRUCTURE & AUTOMATED LEAD FUNNEL',
    titleTop: 'PCP',
    titleBottom: 'MEDIA.',
    img: '/images/projects/pcp-1.png',
    imgAlt: 'PCP Media agency website interface',
    liveUrl: 'https://www.pcpmedia.in',
    challenge:
      'A digital marketing agency needed a credible, fast web presence and a dependable way to turn inbound interest into qualified conversations.',
    architecture:
      'React multi-page routing, an interactive chatbot for first-line enquiries, and WhatsApp lead capture, deployed on client-owned hosting.',
    impact:
      'One owned platform that presents services and work clearly and routes every enquiry to the team through a single, automated channel.',
    tags: ['REACT', 'CHATBOT', 'WHATSAPP LEAD CAPTURE'],
  },
  {
    label: 'INTERNATIONAL BUYER CATALOG & DIRECT INQUIRY ARCHITECTURE',
    titleTop: 'B2B EXPORT',
    titleBottom: 'SHOWROOM.',
    challenge:
      'Manufacturing and export businesses lose overseas buyers when product information is scattered across PDFs, chats, and slow, desktop-only sites.',
    architecture:
      'A mobile-first digital showroom with a structured product catalog and a direct inquiry flow that lets international buyers reach the business in one step.',
    impact:
      'A single shareable catalog link for buyers worldwide, with enquiries arriving in a consistent format ready for follow-up.',
    tags: ['MOBILE-FIRST', 'PRODUCT CATALOG', 'DIRECT INQUIRY'],
  },
]

const ACCELERATORS = [
  {
    name: 'Academic Management Portal',
    stack: 'PYTHON · FASTAPI',
    text: 'Attendance tracking, timetables, internal marks, and faculty consoles. Customized for colleges and training institutes.',
  },
  {
    name: 'Spam Detection Engine',
    stack: 'PYTHON · ML',
    text: 'A trained classifier that filters spam from enquiry forms, messages, and inbound lead streams.',
  },
  {
    name: 'Deterministic Resume ATS Scorer',
    stack: 'PYTHON · RULE-BASED',
    text: 'Transparent, repeatable resume scoring against a job description. Built for HR teams and recruitment workflows.',
  },
]

const OWNERSHIP = [
  {
    title: '100% Client-Owned Infrastructure',
    text: "Domains, cloud hosting, and API keys are set up directly under the client's company account. Zero agency lock-in or hidden markups.",
  },
  {
    title: 'Fixed-Milestone Delivery',
    text: 'Transparent scope, a 50% kickoff milestone, and live staging previews before final deployment.',
  },
  {
    title: 'Annual Maintenance Contracts (AMC)',
    text: 'Optional low-cost monthly engineering retainers for post-launch updates, uptime monitoring, and SEO maintenance.',
  },
]

const MARQUEE_ITEMS = [
  'REACT + VITE',
  'PYTHON + FASTAPI',
  'AI LEAD AUTOMATION',
  'CLIENT-OWNED INFRASTRUCTURE',
  'ZERO VENDOR LOCK-IN',
  'BUILT TO CONVERT',
]

const TEMPLATES = [
  {
    slug: 'landmark',
    industry: 'FINE DINING & HOSPITALITY',
    name: 'The Landmark',
    text: 'Quiet luxury menu presentation, wellness club suites, instant table booking modal, and private buyout lead concierge.',
    img: '/images/projects/landmark-1.png',
    tags: ['LUXURY EDITORIAL', 'RESERVATIONS', 'HOSPITALITY'],
  },
  {
    slug: 'apex-academy',
    industry: 'EDTECH & COACHING',
    name: 'Apex Academy',
    text: 'Curriculum directories, faculty showcases, verified results counter, and streamlined parent admission enquiries.',
    img: '/images/projects/apex-1.png',
    tags: ['HIGH-TRUST LIGHT', 'ENQUIRY FUNNEL', 'FACULTY PROFILES'],
  },
  {
    slug: 'abc-portal',
    industry: 'ENTERPRISE & ACADEMIC ERP',
    name: 'ABC Academic Portal',
    text: 'Real-time attendance quota monitor, timetable dispatch, internal marks ledger, and faculty grading console.',
    img: '/images/projects/abc-1.png',
    tags: ['ERP DASHBOARD', 'DATA DENSE', 'ACADEMIC MATRIX'],
  },
  {
    soon: true,
    industry: 'PORTFOLIO & ARCHITECTURE STUDIO',
    name: 'Atelier Concept',
    text: 'A minimalist horizontal showcase for architects, industrial designers, and visual production studios.',
    tags: ['MINIMALIST', 'CASE STUDIES', 'COMING SOON'],
  },
]

const SOLUTION_CATEGORIES = [
  'B2B Website / Export Catalog',
  'Custom Portal / Backend API',
  'AI Chatbot / Lead Automation',
  'Annual Maintenance / Speed Audit',
]

/* =================================
   HOOKS & SMALL HELPERS
================================= */

function useScrollReveal() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const items = Array.from(
      document.querySelectorAll('[data-reveal]:not(.is-visible)')
    )

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    )

    items.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [pathname])
}

function useCursorEffects() {
  useEffect(() => {
    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches

    if (!canHover) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const MAGNETS =
      '.hero-button, .service-cta, .contact-button, .project-details-btn, .live-project-btn'

    let frame = 0

    const resetMagnets = () => {
      document.querySelectorAll(MAGNETS).forEach((el) => {
        el.style.translate = ''
      })
    }

    const onMove = (e) => {
      const target = e.target

      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(() => {
        const card = target.closest ? target.closest('.service-card') : null

        if (card) {
          const rect = card.getBoundingClientRect()
          card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
          card.style.setProperty('--my', `${e.clientY - rect.top}px`)
        }

        if (reduceMotion) return

        document.querySelectorAll(MAGNETS).forEach((el) => {
          const r = el.getBoundingClientRect()
          const dx = e.clientX - (r.left + r.width / 2)
          const dy = e.clientY - (r.top + r.height / 2)

          const near =
            Math.abs(dx) < r.width / 2 + 40 &&
            Math.abs(dy) < r.height / 2 + 40

          const next = near ? `${dx * 0.2}px ${dy * 0.3}px` : ''

          if (el.style.translate !== next) el.style.translate = next
        })
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', resetMagnets)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', resetMagnets)
    }
  }, [])
}

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)

  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }

  el.setAttribute('content', value)
}

function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title

    const url = window.location.href
    const image = `${window.location.origin}/og-image.png`

    setMeta('name', 'description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'PROTOTYPE')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)
  }, [title, description])
}

function ScrollProgress() {
  const { pathname } = useLocation()
  const barRef = useRef(null)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const root = document.documentElement
      const max = root.scrollHeight - root.clientHeight
      const progress = max > 0 ? root.scrollTop / max : 0

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(progress, 1)})`
      }

      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  )
}

function ProjectImage({ src, alt, className = '', ...rest }) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true)
  }, [])

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`project-img ${loaded ? 'is-loaded' : 'is-loading'} ${className}`.trim()}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      {...rest}
    />
  )
}

function ServiceNavbar({ to = '/', label = '← BACK TO HOME' }) {
  return (
    <nav className="service-navbar">
      <Link to="/" className="service-brand">
        PROTOTYPE<span>®</span>
      </Link>

      <Link to={to} className="back-home">
        {label}
      </Link>
    </nav>
  )
}

function DetailList({ items }) {
  return (
    <div className="details-list">
      {items.map(([title, text], i) => (
        <div
          className="detail-item"
          key={title}
          data-reveal={Math.min(i, 4)}
        >
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  )
}

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {MARQUEE_ITEMS.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* =================================
   HOME NAVBAR
================================= */

const NAV_ITEMS = [
  ['Home', '#home'],
  ['Capabilities', '#services'],
  ['Case Studies', '#work'],
  ['Demos', '#templates'],
  ['Pricing', '/pricing'],
  ['Contact', '#contact'],
]

function Navbar({ onLogoClick }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [audioActive, setAudioActive] = useState(false)

  const toggleAudio = () => {
    const state = sound.toggle()
    setAudioActive(state)
  }

  const closeMenu = () => {
    document.body.classList.remove('menu-open')
    setOpen(false)
  }

  const handleLogo = () => {
    closeMenu()
    onLogoClick()
  }

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div
        className="brand-name"
        role="button"
        tabIndex={0}
        title="Replay intro"
        onClick={handleLogo}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleLogo()
          }
        }}
      >
        PROTOTYPE<span>®</span>
      </div>

      <button
        type="button"
        className={`audio-toggle-btn ${audioActive ? 'is-active' : ''}`}
        onClick={toggleAudio}
        title="Toggle Interface Sound FX"
      >
        <span className="audio-dot" />
        SOUND FX: {audioActive ? 'ON' : 'OFF'}
      </button>

      <button
        type="button"
        className={`menu-toggle ${open ? 'is-open' : ''}`}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="primary-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        id="primary-menu"
        className={`nav-links ${open ? 'is-open' : ''}`}
      >
        {NAV_ITEMS.map(([label, href], i) =>
          href.startsWith('/') ? (
            <Link
              key={href}
              to={href}
              style={{ '--i': i }}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ) : (
            <a
              key={href}
              href={href}
              style={{ '--i': i }}
              onClick={closeMenu}
            >
              {label}
            </a>
          )
        )}

        <div className="menu-footer">
          <p>HAVE A PROJECT IN MIND?</p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </nav>
  )
}

/* =================================
   FOOTER
================================= */

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main" data-reveal>
        <div className="footer-brand">
          <p className="footer-kicker">SOFTWARE ENGINEERING & AI AUTOMATION</p>
          <div className="footer-logo">
            PROTOTYPE<span>®</span>
          </div>
          <p className="footer-tagline">
            PROTOTYPE — Kanpur, Uttar Pradesh, India. Scalable web platforms, backend systems, and AI automation deployed on infrastructure you own.
          </p>
        </div>

        <div className="footer-connect">
          <p className="footer-kicker">PROJECT ENQUIRIES & PARTNERSHIPS</p>
          <h3>
            LET'S ENGINEER
            <br />
            <span>YOUR NEXT SYSTEM.</span>
          </h3>

          <div className="footer-contact-links">
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} ↗</a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="footer-social-link"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} PROTOTYPE. ALL RIGHTS RESERVED.</p>
        <p className="footer-credit">
          ENGINEERED BY <span>GAURAV</span>
        </p>
        <p className="footer-signature">KANPUR, INDIA.</p>
      </div>
    </footer>
  )
}

function TiltCard({ children, className, ...rest }) {
  const tiltRef = useTilt(10)
  return (
    <div ref={tiltRef} className={className} {...rest}>
      {children}
    </div>
  )
}

/* =================================
   HOME PAGE
================================= */

function Home() {
  usePageMeta(
    'PROTOTYPE — Custom Software Engineering & AI Automation',
    'PROTOTYPE builds scalable web platforms, backend APIs, and automated lead-capture systems deployed on your own cloud infrastructure with zero vendor lock-in.'
  )

  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('prototypeIntroShown')
    } catch {
      return true
    }
  })

  const [introRun, setIntroRun] = useState(0)
  const introTimer = useRef(null)

  const handleApplyScope = ({ note }) => {
    setFormData((prev) => ({
      ...prev,
      message: prev.message
        ? `${prev.message}\n\n[Scope Estimate]: ${note}`
        : `[Scope Estimate]: ${note}`,
    }))
  }

  const handleSkipIntro = () => {
    setShowIntro(false)
    try {
      sessionStorage.setItem('prototypeIntroShown', 'true')
    } catch {}
  }

  const runIntro = () => {
    clearTimeout(introTimer.current)
    setIntroRun((n) => n + 1)
    setShowIntro(true)

    introTimer.current = setTimeout(() => {
      setShowIntro(false)
      try {
        sessionStorage.setItem('prototypeIntroShown', 'true')
      } catch {}
    }, 3400)
  }

  const replayIntro = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    runIntro()
  }

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches && showIntro) {
      handleSkipIntro()
      return
    }

    let introAlreadyShown = false
    try {
      introAlreadyShown = sessionStorage.getItem('prototypeIntroShown')
    } catch {}

    if (!introAlreadyShown) runIntro()

    return () => clearTimeout(introTimer.current)
  }, [])

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    contact: '',
    category: '',
    message: '',
  })

  const [formStatus, setFormStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const requiredFilled = [
    formData.name,
    formData.company,
    formData.contact,
    formData.category,
    formData.message,
  ].filter((v) => v.trim()).length

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Honeypot: a checkbox's .value is always "on", so test .checked
    if (e.target.elements.botcheck?.checked) {
      setFormStatus('Enquiry transmitted successfully. We will respond within 24 hours.')
      return
    }

    setIsSubmitting(true)
    setFormStatus('Transmitting enquiry...')

    const contact = formData.contact.trim()
    const contactIsEmail = contact.includes('@')

    const data = new FormData(e.target)
    data.set('access_key', '0720abdd-5fb9-4159-8184-7b610ce7109f')
    data.set('subject', `New Project Enquiry from ${formData.name.trim()}`)
    data.set('from_name', 'PROTOTYPE')
    data.set('name', formData.name.trim())
    data.set('company', formData.company.trim())
    data.set('contact', contact)
    // Web3Forms uses "email" as the reply-to address, so only set it for real emails
    if (contactIsEmail) {
      data.set('email', contact)
    } else {
      data.delete('email')
      data.set('whatsapp', contact)
    }
    data.set('solution_category', formData.category)
    data.set('message', formData.message.trim())

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const result = await response.json()

      if (result.success) {
        setFormStatus('Enquiry transmitted successfully. We will respond within 24 hours.')
        setFormData({ name: '', company: '', contact: '', category: '', message: '' })
        e.target.reset()
      } else {
        setFormStatus(result.message || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      setFormStatus(`Unable to connect. You can reach us directly at ${CONTACT_EMAIL}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="prototype-app">
      {showIntro && (
        <div className="ix" key={introRun}>
          <div className="ix-stars" />

          <div className="ix-stage">
            <div className="ix-planet" />

            <div className="ix-orbit ix-o1"><i /></div>
            <div className="ix-orbit ix-o2"><i /></div>
            <div className="ix-orbit ix-o3"><i /></div>

            <div className="ix-p">P</div>
          </div>

          <div className="ix-word">PROTOTYPE</div>
          <div className="ix-caption">FROM IDEA TO INTERFACE</div>

          <div className="ix-bar"><span /></div>

          <button className="intro-skip-btn" onClick={handleSkipIntro}>
            SKIP INTRO ↗
          </button>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="hero-screen" id="home">
        <Navbar onLogoClick={replayIntro} />

        <div className="hero-content">
          <p className="availability">
            <span className="availability-dot" />
            ENTERPRISE &amp; B2B SOLUTIONS — Q4 2026
          </p>

          <h1 className="hero-title-long">
            Web Platforms, APIs &amp; Automation{' '}
            <span>Built on Infrastructure You Own.</span>
          </h1>

          <p className="hero-description">
            PROTOTYPE engineers fast web applications, custom backends, and automated lead systems deployed directly on your own accounts—with zero vendor lock-in.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="hero-button">
              Book a Free Technical Audit <span>↗</span>
            </a>
            <a href="#services" className="hero-button hero-button-secondary">
              Explore Capabilities <span>↓</span>
            </a>
          </div>
        </div>

        <div className="hero-footer">
          <span>DESIGN. ENGINEER. DEPLOY.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* PERFORMANCE SCORECARD */}
      {/* <PerformanceBadge /> */}

      {/* SCROLLING MARQUEE */}
      <Marquee />

      {/* CAPABILITIES SECTION */}
      <section className="services-section" id="services">
        <div className="services-heading" data-reveal>
          <p className="section-label">CAPABILITIES</p>

          <h2>
            FOUR PILLARS.
            <br />
            <span>ONE ENGINEERING PARTNER.</span>
          </h2>

          <p className="services-intro">
            From high-speed B2B platforms to backend systems and AI automation, every engagement is built on infrastructure you own and can take anywhere.
          </p>
        </div>

        <div className="services-grid pillars-grid">
          {PILLARS.map((p, i) => (
            <TiltCard className="service-card" data-reveal={i} key={p.title}>
              <div className="service-card-inner">
                <span className="service-number">
                  {String(i + 1).padStart(2, '0')} / {String(PILLARS.length).padStart(2, '0')}
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="work-section" id="work">
        <div className="work-heading" data-reveal>
          <p className="section-label">CASE STUDIES</p>

          <h2>
            CHALLENGE. ARCHITECTURE.
            <br />
            <span>IMPACT.</span>
          </h2>

          <p className="work-intro">
            How PROTOTYPE turns a business problem into a deployed, client-owned system.
          </p>
        </div>

        {CASE_STUDIES.map((cs, index) => (
          <Fragment key={cs.titleTop + cs.titleBottom}>
            <div className="featured-project">
              <div className="project-image" data-reveal>
                {cs.img ? (
                  <ProjectImage src={cs.img} alt={cs.imgAlt} />
                ) : (
                  <div className="case-placeholder">
                    <span>EXPORT SHOWROOM</span>
                  </div>
                )}
                <div className="project-image-overlay">
                  <span>{cs.img ? 'CLIENT RELEASE' : 'B2B CASE STUDY'}</span>
                </div>
              </div>

              <div className="project-info" data-reveal="1">
                <div>
                  <p className="project-number">
                    {String(index + 1).padStart(2, '0')} / CASE STUDY
                  </p>
                  <h3>
                    {cs.titleTop}
                    <br />
                    <span>{cs.titleBottom}</span>
                  </h3>
                </div>

                <div className="project-details">
                  <p className="project-category">{cs.label}</p>

                  <dl className="case-steps">
                    <div>
                      <dt>CHALLENGE</dt>
                      <dd>{cs.challenge}</dd>
                    </div>
                    <div>
                      <dt>ARCHITECTURE</dt>
                      <dd>{cs.architecture}</dd>
                    </div>
                    <div>
                      <dt>IMPACT</dt>
                      <dd>{cs.impact}</dd>
                    </div>
                  </dl>

                  <div className="project-tags">
                    {cs.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {cs.slug && (
                    <div className="project-actions">
                      <Link
                        to={`/projects/${cs.slug}`}
                        className="project-details-btn"
                      >
                        View Case Study <span>→</span>
                      </Link>

                      {cs.liveUrl && (
                        <a
                          href={cs.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="live-project-btn"
                        >
                          Live Website <span>↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Fragment>
        ))}

        {/* PROPRIETARY ACCELERATORS */}
        <div className="accelerators" data-reveal>
          <p className="section-label">PROPRIETARY ACCELERATORS</p>
          <h3 className="accelerators-title">
            READY-TO-DEPLOY MODULES,
            <br />
            <span>CUSTOMIZED FOR YOU.</span>
          </h3>

          <div className="accelerator-grid">
            {ACCELERATORS.map((a, i) => (
              <div className="accelerator-card" key={a.name} data-reveal={i}>
                <p className="accelerator-stack">{a.stack}</p>
                <h4>{a.name}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEMPLATES SECTION */}
      <section className="templates-section" id="templates">
        <div className="work-heading" data-reveal>
          <p className="section-label">DEMO SHOWCASES</p>
          <h2>
            INDUSTRY-SPECIFIC
            <br />
            <span>STARTING POINTS.</span>
          </h2>
          <p className="work-intro">
            Full-featured concept builds illustrating industry workflows. Select a foundation and we customize every layout and component to your brand.
          </p>
        </div>

        <div className="template-grid">
          {TEMPLATES.map((t, i) => {
            const body = (
              <>
                <div className="template-thumb">
                  {t.soon ? (
                    <div className="template-soon-placeholder">
                      <span className="template-soon">UPCOMING ARCHITECTURE</span>
                    </div>
                  ) : (
                    <ProjectImage src={t.img} alt={`${t.name} template preview`} />
                  )}
                </div>
                <div className="template-body">
                  <p className="template-industry">{t.industry}</p>
                  <h3>{t.name}</h3>
                  <p className="template-text">{t.text}</p>
                  {t.tags && (
                    <div className="project-tags">
                      {t.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                  {!t.soon && (
                    <span className="template-link">
                      Explore Concept <span>↗</span>
                    </span>
                  )}
                </div>
              </>
            )

            return t.soon ? (
              <div className="template-card is-soon" key={t.name} data-reveal={i}>
                {body}
              </div>
            ) : (
              <Link
                to={`/projects/${t.slug}`}
                className="template-card"
                key={t.slug}
                data-reveal={i}
              >
                {body}
              </Link>
            )
          })}
        </div>
      </section>

      {/* WHY PROTOTYPE SECTION */}
      <section className="trust-section">
        <div className="trust-heading">
          <p className="section-label">THE STUDIO STANDARD</p>
          <h2>
            BUILT FOR SCALE
            <br />
            <span>AND PERFORMANCE.</span>
          </h2>
          <p className="trust-intro">
            We avoid generic page builders. Every line of code is structured for sub-second speeds, flawless responsive behavior, and clear user conversions.
          </p>
        </div>

        <div className="trust-grid">
          <div className="trust-card">
            <div className="card-top">
              <span>01</span>
              <div className="card-line" />
            </div>
            <div className="trust-icon">◇</div>
            <h3>BESPOKE DESIGN</h3>
            <p>
              Custom visual identity crafted around your specific brand aesthetic rather than recycled templates.
            </p>
          </div>

          <div className="trust-card">
            <div className="card-top">
              <span>02</span>
              <div className="card-line" />
            </div>
            <div className="trust-icon">▣</div>
            <h3>FLUID RESPONSIVE</h3>
            <p>
              Engineered and tested rigorously across smartphones, tablets, high-res monitors, and foldables.
            </p>
          </div>

          <div className="trust-card">
            <div className="card-top">
              <span>03</span>
              <div className="card-line" />
            </div>
            <div className="trust-icon">◌</div>
            <h3>RAPID DELIVERY</h3>
            <p>
              Transparent sprint stages with working preview links and direct founder-level communication.
            </p>
          </div>

          <div className="trust-card">
            <div className="card-top">
              <span>04</span>
              <div className="card-line" />
            </div>
            <div className="trust-icon">{'</>'}</div>
            <h3>CLEAN STACK</h3>
            <p>
              Built with React, Vite, Python, and modern CSS for instant loading, top-tier SEO, and low maintenance overhead.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section">
        <div className="faq-heading" data-reveal>
          <p className="section-label">FREQUENTLY ASKED</p>
          <h2>
            CLARITY
            <br />
            <span>UP FRONT.</span>
          </h2>
        </div>

        <div className="faq-list">
          <details className="faq-item" data-reveal="0">
            <summary>
              <span>How are project budgets determined?</span>
              <b>+</b>
            </summary>
            <div className="faq-answer">
              <div>
                <p>
                  Every engagement is scoped with fixed, genuine pricing based on page volume, interactive features, and integration needs. You receive a complete scope document before any work begins.
                </p>
              </div>
            </div>
          </details>

          <details className="faq-item" data-reveal="1">
            <summary>
              <span>What is the standard turnaround timeline?</span>
              <b>+</b>
            </summary>
            <div className="faq-answer">
              <div>
                <p>
                  Focused landing pages and starter websites are delivered within 3–5 business days. Complex multi-page portals and interactive web apps generally deploy within 8–12 business days.
                </p>
              </div>
            </div>
          </details>

          <details className="faq-item" data-reveal="2">
            <summary>
              <span>Do I retain full ownership of the codebase?</span>
              <b>+</b>
            </summary>
            <div className="faq-answer">
              <div>
                <p>
                  Yes, 100%. Upon final project sign-off and balance completion, complete intellectual property, repository access, and production build files are transferred directly to you.
                </p>
              </div>
            </div>
          </details>

          <details className="faq-item" data-reveal="3">
            <summary>
              <span>How do domain and hosting arrangements work?</span>
              <b>+</b>
            </summary>
            <div className="faq-answer">
              <div>
                <p>
                  Domains, cloud hosting, and API keys are set up directly under your company account for long-term independence. We configure the DNS, SSL, and hosting pipelines (such as Cloudflare Pages or Netlify) with no hidden markups.
                </p>
              </div>
            </div>
          </details>
        </div>
      </section>

      {/* SCOPE CALCULATOR */}
      <section className="scope-calculator-section">
        <ScopeCalculator onApplyConfig={handleApplyScope} />
      </section>

      {/* INSTANT PROTOTYPE GENERATOR SECTION */}
      <section className="py-16 px-4 bg-[#06080c] border-t border-[#172033]">
        <div className="max-w-6xl mx-auto">
          <InstantPrototypeGenerator />
        </div>
      </section>

      {/* ENGAGEMENT & OWNERSHIP MODEL */}
      <section className="ownership-section" id="engagement">
        <div className="work-heading" data-reveal>
          <p className="section-label">ENGAGEMENT & OWNERSHIP MODEL</p>
          <h2>
            ZERO LOCK-IN.
            <br />
            <span>FULL OWNERSHIP.</span>
          </h2>
        </div>

        <div className="ownership-grid">
          {OWNERSHIP.map((o, i) => (
            <div className="ownership-card" key={o.title} data-reveal={i}>
              <span className="ownership-num">0{i + 1}.</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-heading" data-reveal>
          <p className="section-label">PROJECT SCOPING</p>

          <h2>
            BOOK A FREE
            <br />
            <span>TECHNICAL AUDIT.</span>
          </h2>

          <p className="contact-intro">
            Tell us about your business goal and current setup. We review every brief and reply within 24 hours with a clear next step.
          </p>

          <div className="contact-direct">
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>

        <form
          className="enquiry-card"
          onSubmit={handleSubmit}
          data-reveal="1"
        >
          <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />

          <div className="enquiry-top">
            <span className="enquiry-status">
              <i /> ENTERPRISE PROJECT SCOPING
            </span>
            <span className="enquiry-code">PRJ—{new Date().getFullYear()}</span>
          </div>

          <div className="enquiry-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${requiredFilled / 5})` }} />
          </div>

          <div className="enquiry-row">
            <div className="enquiry-field">
              <label htmlFor="enquiry-name"><b>01</b> FULL NAME</label>
              <input
                id="enquiry-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="enquiry-field">
              <label htmlFor="enquiry-company"><b>02</b> COMPANY / ORGANIZATION</label>
              <input
                id="enquiry-company"
                type="text"
                name="company"
                placeholder="Your organization name"
                autoComplete="organization"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="enquiry-field">
            <label htmlFor="enquiry-contact"><b>03</b> BUSINESS EMAIL OR WHATSAPP NUMBER</label>
            <input
              id="enquiry-contact"
              type="text"
              name="contact"
              placeholder="you@company.com or +91 98765 43210"
              autoComplete="email"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>

          <div className="enquiry-field">
            <label htmlFor="enquiry-category"><b>04</b> SOLUTION CATEGORY</label>
            <select
              id="enquiry-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a solution category</option>
              {SOLUTION_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="enquiry-field">
            <label htmlFor="enquiry-message"><b>05</b> PROJECT SCOPE & BUSINESS GOAL</label>
            <textarea
              id="enquiry-message"
              name="message"
              placeholder="Describe your current setup, the problem you want solved, and the outcome you need..."
              maxLength={600}
              value={formData.message}
              onChange={handleChange}
              required
            />
            <small className="enquiry-count">{formData.message.length} / 600</small>
          </div>

          <div className="enquiry-send">
            <button
              type="submit"
              className="contact-button"
              disabled={isSubmitting}
              style={isSubmitting ? { opacity: 0.6, cursor: 'not-allowed' } : undefined}
            >
              {isSubmitting ? 'TRANSMITTING BRIEF...' : 'REQUEST TECHNICAL AUDIT'} <span>↗</span>
            </button>
            <p className="enquiry-note">GUARANTEED RESPONSE WITHIN 24 HOURS</p>
          </div>

          {formStatus && (
            <p className="form-status" role="status">
              {formStatus}
            </p>
          )}
        </form>
      </section>

      <Footer />
    </main>
  )
}

/* =================================
   PRICING PAGE
================================= */

const TIERS = [
  {
    key: 'foundation',
    tier: 'Tier 01',
    name: 'FOUNDATION',
    title: 'B2B Web & Lead Engine',
    days: '3–5',
    speed: 92,
    bestFor:
      'Manufacturers, exporters, and service firms needing a high-speed B2B web presence or product catalog with direct lead capture.',
    features: [
      'Custom React + Vite platform or mobile-first export catalog',
      'Direct WhatsApp & validated Web3Forms lead routing',
      'Technical SEO architecture (sitemap.xml, robots.txt, llms.txt)',
      '99+ PageSpeed performance optimization & SSL setup',
      'Deployed directly on your own Cloudflare Pages / Netlify account',
    ],
    built: 'React, Vite, Tailwind CSS, Cloudflare Pages',
  },
  {
    key: 'systems',
    tier: 'Tier 02',
    name: 'SYSTEMS',
    title: 'Custom Portal & Backend API',
    days: '6–10',
    speed: 74,
    bestFor:
      'Institutes, agencies, and growing operations replacing manual spreadsheets with custom dashboards and structured databases.',
    features: [
      'Multi-page React web application with role-based views',
      'Custom Python + FastAPI REST backend & authentication',
      'Structured database setup (MongoDB Atlas or SQLite)',
      'Automated email alerts and inquiry logging',
      '100% client-owned cloud database & repository handover',
    ],
    built: 'React, Vite, Python, FastAPI, MongoDB Atlas / SQLite',
    featured: true,
  },
  {
    key: 'automation',
    tier: 'Tier 03',
    name: 'AUTOMATION',
    title: 'AI Workflows & Full Stack',
    days: '8–14',
    speed: 56,
    bestFor:
      'High-enquiries businesses needing automated lead qualification, structured AI assistants, and custom workflow pipelines.',
    features: [
      'Everything in SYSTEMS plus custom AI workflow integration',
      'Structured FAQ & lead-qualification assistant with strict fallbacks',
      'Automated spam filtering or document/resume scoring modules',
      'Client-owned LLM/API key configuration with usage caps',
      '30 days of post-launch monitoring & optional AMC transition',
    ],
    built: 'React, Python, FastAPI, Structured LLM / ML Pipelines',
  },
]

const COMPARE_ROWS = [
  ['Engagement Model', 'Fixed-scope milestone (50/50)', 'Fixed-scope milestone (50/50)', 'Fixed-scope milestone (50/50)'],
  ['Delivery Timeline', '3 to 5 business days', '6 to 10 business days', '8 to 14 business days'],
  ['Aligned Pillars', 'Pillar 01 (Web & SEO)', 'Pillars 01 + 02 (Web + Backend)', 'Pillars 01 + 02 + 03 (Full Stack + AI)'],
  ['Core Tech Stack', 'React, Vite, Tailwind CSS', 'React + Python / FastAPI + DB', 'React + FastAPI + AI / ML'],
  ['Lead & Data Handling', 'WhatsApp & email lead routing', 'Database storage + admin dashboard', 'Automated AI triage + API workflows'],
  ['Infrastructure Ownership', '100% Client-Owned Accounts', '100% Client-Owned Accounts', '100% Client-Owned Accounts'],
  ['Post-Launch Support', 'Optional Monthly AMC', 'Optional Monthly AMC', '30-Day Launch Support + Optional AMC'],
]

const INCLUDED = [
  ['100% Client-Owned Setup', 'Domains, hosting, databases, and API keys are registered under your company name from day one.'],
  ['Full Source Code Handover', 'Clean, modular GitHub repository transferred directly to you with zero vendor lock-in.'],
  ['Sub-Second Performance', 'Static asset optimization and lean DOM architecture built for fast load times and strong Core Web Vitals.'],
  ['Technical SEO Ready', 'Semantic HTML, meta tags, sitemap.xml, robots.txt, and llms.txt configured before launch.'],
  ['Live Staging Previews', 'Review and test every milestone on a live preview URL before final balance sign-off.'],
  ['Optional AMC Continuity', 'Seamless transition into a predictable Annual Maintenance Contract for updates and uptime monitoring.'],
]

const NOT_INCLUDED = [
  ['Domain & Cloud Hosting Bills', 'Paid directly by your company to registrars or cloud providers at actual cost—zero agency markups.'],
  ['External LLM / API Usage', 'Connected to your own API keys so you retain full billing control and quota visibility.'],
]

function Pricing() {
  usePageMeta(
    'Engagement Tiers & Pricing — PROTOTYPE',
    'Fixed-scope engineering tiers for B2B web platforms, custom FastAPI backends, and AI workflow automation on client-owned infrastructure.'
  )

  return (
    <main className="service-page pricing-page">
      <ServiceNavbar />

      <section className="service-hero">
        <p className="service-eyebrow" data-reveal>
          ENGAGEMENT TIERS — 2026
        </p>

        <h1 data-reveal="1">
          PREDICTABLE
          <br />
          <span>ENGINEERING TIERS.</span>
        </h1>

        <p className="service-page-description" data-reveal="2">
          Three fixed-scope engagement models mapped directly to our core engineering pillars. Deployed on infrastructure your business owns, with zero agency bloat or vendor lock-in.
        </p>

        <div className="pricing-stats" data-reveal="3">
          <div><strong>3</strong><span>ENGAGEMENT TIERS</span></div>
          <div><strong>100%</strong><span>CLIENT-OWNED INFRA</span></div>
          <div><strong>3 – 14</strong><span>DAYS TO DEPLOY</span></div>
        </div>

        <Link to="/#contact" className="service-cta" data-reveal="3">
          Book a Free Technical Audit <span>↗</span>
        </Link>
      </section>

      <section className="pricing-section" id="packages">
        <div className="work-heading" data-reveal>
          <p className="section-label">01 / ENGAGEMENT TIERS</p>
          <h2>
            CHOOSE YOUR
            <br />
            <span>SYSTEM SCOPE.</span>
          </h2>
          <p className="work-intro">
            Start with a focused B2B platform or deploy a full backend and automation pipeline. Every codebase is modular so you can expand capabilities anytime.
          </p>
        </div>

        <InteractivePricingEstimator />

        <div className="tier-grid">
          {TIERS.map((t, i) => (
            <article
              key={t.key}
              className={`tier-card ${t.featured ? 'is-featured' : ''}`}
              data-reveal={i}
            >
              {t.featured && <span className="tier-badge">MOST SELECTED</span>}

              <p className="tier-label">{t.tier}</p>
              <h3 className="tier-name">{t.name}</h3>
              <p className="tier-title">{t.title}</p>

              <div className="tier-launch">
                <div className="launch-top">
                  <span>ESTIMATED DEPLOYMENT</span>
                  <strong>{t.days} BUSINESS DAYS</strong>
                </div>
                <div className="launch-track">
                  <span style={{ '--fill': `${t.speed}%` }} />
                </div>
              </div>

              <dl className="tier-meta">
                <div>
                  <dt>BEST FOR</dt>
                  <dd>{t.bestFor}</dd>
                </div>
              </dl>

              <p className="tier-label">DELIVERABLES</p>
              <ul className="tier-features">
                {t.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <p className="tier-built">
                <span>TECH STACK:</span> {t.built}
              </p>

              <Link to="/#contact" className="tier-cta">
                Scope {t.name} <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="pricing-section" id="compare">
        <div className="work-heading" data-reveal>
          <p className="section-label">02 / SPECIFICATION MATRIX</p>
          <h2>
            ARCHITECTURE
            <br />
            <span>COMPARISON.</span>
          </h2>
        </div>

        <div className="compare-scroll" data-reveal>
          <table className="compare-table">
            <thead>
              <tr>
                <th />
                <th>FOUNDATION<small>B2B Web &amp; Lead Engine</small></th>
                <th>SYSTEMS<small>Portal &amp; Backend API</small></th>
                <th>AUTOMATION<small>AI Workflows &amp; Full Stack</small></th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(([label, a, b, c]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{a}</td>
                  <td>{b}</td>
                  <td>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pricing-two-col">
          <div data-reveal>
            <p className="section-label">STANDARD ACROSS ALL TIERS</p>
            <div className="details-list pricing-list">
              {INCLUDED.map(([title, text]) => (
                <div className="detail-item" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal="1">
            <p className="section-label">CLIENT-OWNED DIRECT COSTS</p>
            <div className="details-list pricing-list">
              {NOT_INCLUDED.map(([title, text]) => (
                <div className="detail-item" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="service-project-cta">
        <p className="service-eyebrow" data-reveal>
          NEED AN ONGOING RETAINER?
        </p>

        <h2 data-reveal="1">
          ANNUAL MAINTENANCE
          <br />
          <span>&amp; AMC PLANS.</span>
        </h2>

        <p data-reveal="2">
          Already have a live site or portal? Add Pillar 04 managed maintenance for continuous uptime monitoring, security patches, and monthly updates.
        </p>

        <div className="contact-actions" data-reveal="3">
          <Link to="/#contact" className="service-cta">
            Request Technical Audit <span>↗</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

/* =================================
   SERVICE PAGES
================================= */

function BusinessWebsites() {
  usePageMeta(
    'B2B Web Engineering — PROTOTYPE',
    'Modern, responsive business websites that establish market credibility and communicate your services clearly.'
  )
  return (
    <main className="service-page">
      <ServiceNavbar />
      <section className="service-hero">
        <p className="service-eyebrow" data-reveal>01 / 03 — COMMERCIAL WEB PRESENCE</p>
        <h1 data-reveal="1">BUSINESS<br /><span>WEBSITES.</span></h1>
        <p className="service-page-description" data-reveal="2">
          We design and build bespoke, responsive web platforms that help growing businesses stand out, establish authority, and communicate value with crisp visual hierarchy.
        </p>
        <Link to="/#contact" className="service-cta" data-reveal="3">Start a project <span>↗</span></Link>
      </section>
      <section className="service-details">
        <div className="details-label">CORE CAPABILITIES</div>
        <div className="details-content">
          <h2>DIGITAL FOUNDATIONS<br /><span>ENGINEERED TO CONVERT.</span></h2>
          <DetailList items={[
            ['Editorial Visual Design', 'Clean typography, dark or light luxury palettes, and clear information flow structured around your audience.'],
            ['Responsive Precision', 'Pixel-perfect layout behavior across mobile devices, high-DPI tablets, laptops, and ultra-wide screens.'],
            ['Lead Generation Flow', 'Strategically positioned call-to-actions, enquiry modules, and interactive quotation calculators.'],
            ['Zero-Bloat Performance', 'Static build optimizations, modern asset compression, and clean DOM structures engineered for sub-second load speeds.'],
          ]} />
        </div>
      </section>
      <Footer />
    </main>
  )
}

function LandingPages() {
  usePageMeta(
    'Landing Pages — PROTOTYPE',
    'High-impact landing pages engineered to present offers clearly and turn visitors into active clients.'
  )
  return (
    <main className="service-page">
      <ServiceNavbar />
      <section className="service-hero">
        <p className="service-eyebrow" data-reveal>02 / 03 — FOCUSED CONVERSION</p>
        <h1 data-reveal="1">LANDING<br /><span>PAGES.</span></h1>
        <p className="service-page-description" data-reveal="2">
          Single-purpose, high-converting digital landing pages designed to showcase new product launches, digital services, or targeted marketing campaigns without distraction.
        </p>
        <Link to="/#contact" className="service-cta" data-reveal="3">Start a project <span>↗</span></Link>
      </section>
      <section className="service-details">
        <div className="details-label">WHAT WE DELIVER</div>
        <div className="details-content">
          <h2>PAGES CRAFTED TO<br /><span>DRIVE DEFINITIVE ACTION.</span></h2>
          <DetailList items={[
            ['Product Launch Pages', 'Compelling hero sections, feature grids, interactive benefit toggles, and instant order or demo funnels.'],
            ['Service & Lead Funnels', 'Distraction-free layouts that clearly articulate your value proposition and minimize friction in enquiry submissions.'],
            ['Ad-Campaign Optimized', 'Engineered with rapid sub-second initial load speeds to ensure minimal bounce rates from social and search ads.'],
          ]} />
        </div>
      </section>
      <Footer />
    </main>
  )
}

function FrontendDevelopment() {
  usePageMeta(
    'Custom Frontend Development — PROTOTYPE',
    'Custom React interfaces and responsive frontend applications built with clean code and modern component architecture.'
  )
  return (
    <main className="service-page">
      <ServiceNavbar />
      <section className="service-hero">
        <p className="service-eyebrow" data-reveal>03 / 03 — INTERFACE ENGINEERING</p>
        <h1 data-reveal="1">FRONTEND<br /><span>DEVELOPMENT.</span></h1>
        <p className="service-page-description" data-reveal="2">
          Modular, responsive, and maintainable React web applications crafted with modern build tooling, clean component hierarchies, and micro-interactions.
        </p>
        <Link to="/#contact" className="service-cta" data-reveal="3">Start a project <span>↗</span></Link>
      </section>
      <section className="service-details">
        <div className="details-label">TECHNICAL CAPABILITIES</div>
        <div className="details-content">
          <h2>MODERN CODEBASES.<br /><span>BUILT FOR EXTENSIBILITY.</span></h2>
          <DetailList items={[
            ['Modern React Architecture', 'Engineered using Vite, modular component patterns, hooks, and clean state handling.'],
            ['Interactive Dashboards', 'Data visualization, live timetable matrices, interactive calculators, and attendance tracking consoles.'],
            ['API Integration Ready', 'Effortless connection with RESTful APIs, cloud databases, and headless CMS platforms like Sanity or Contentful.'],
          ]} />
        </div>
      </section>
      <Footer />
    </main>
  )
}

function NotFound() {
  usePageMeta('Page Not Found — PROTOTYPE', 'The requested page does not exist.')
  return (
    <main className="service-page">
      <ServiceNavbar />
      <section className="service-hero">
        <p className="service-eyebrow" data-reveal>404 — ERROR</p>
        <h1 data-reveal="1">PAGE NOT<br /><span>FOUND.</span></h1>
        <p className="service-page-description" data-reveal="2">The requested URL does not exist or has been relocated.</p>
        <Link to="/" className="service-cta" data-reveal="3">Back to home <span>↗</span></Link>
      </section>
      <Footer />
    </main>
  )
}

function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  usePageMeta(
    project ? `${project.titleTop} ${project.titleBottom.replace('.', '')} — Case Study | PROTOTYPE` : 'Page Not Found — PROTOTYPE',
    project ? project.pageSummary : 'The requested project case study could not be found.'
  )

  if (!project) return <NotFound />
  const showcaseImages = [project.cover, ...project.gallery]

  return (
    <main className="service-page project-page">
      <ServiceNavbar
        to={project.demo ? '/#templates' : '/#work'}
        label={project.demo ? '← BACK TO DEMOS' : '← BACK TO CASE STUDIES'}
      />
      <section className="service-hero">
        <p className="service-eyebrow" data-reveal>
          {String(projects.indexOf(project) + 1).padStart(2, '0')} / {project.demo ? 'DEMO SHOWCASE' : 'PRODUCTION RELEASE'}
        </p>
        <h1 data-reveal="1">{project.titleTop}<br /><span>{project.titleBottom}</span></h1>
        <p className="service-page-description" data-reveal="2">{project.pageSummary}</p>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="service-cta" data-reveal="3">
            Launch Live Demo <span>↗</span>
          </a>
        )}
      </section>
      <section className="service-details">
        <div className="details-label">ARCHITECTURE & HIGHLIGHTS</div>
        <div className="details-content">
          <h2>{project.overviewTop}<br /><span>{project.overviewBottom}</span></h2>
          <div className="details-list">
            {project.highlights.map((item) => (<span key={item}>{item}</span>))}
          </div>
        </div>
      </section>
      <section className="project-showcase">
        <div className="work-heading" data-reveal>
          <p className="section-label">INTERFACE INTERNALS</p>
          <h2>SCREENSHOT<br /><span>BREAKDOWN.</span></h2>
        </div>
        <div className="project-showcase-grid">
          {showcaseImages.map((image, i) => (
            <ProjectImage key={image.src} src={image.src} alt={image.alt} data-reveal={i % 2} />
          ))}
        </div>
      </section>
      <section className="service-project-cta">
        <p className="service-eyebrow" data-reveal>COMMISSION SIMILAR WORK</p>
        <h2 data-reveal="1">LET'S BUILD<br /><span>YOUR PLATFORM.</span></h2>
        <p data-reveal="2">{project.ctaText}</p>
        <Link to="/#contact" className="service-cta" data-reveal="3">Get in touch <span>↗</span></Link>
      </section>
      <Footer />
    </main>
  )
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView())
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function App() {
  const { pathname } = useLocation()
  useScrollReveal()
  useCursorEffects()

  return (
    <>
      <ScrollProgress />
      <ScrollToTop />
      <ChatWidget />
      <div className="page-fade" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/business-websites" element={<BusinessWebsites />} />
          <Route path="/services/landing-pages" element={<LandingPages />} />
          <Route path="/services/frontend-development" element={<FrontendDevelopment />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}
export default App
