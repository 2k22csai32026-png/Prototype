import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/* =================================
   CHATBOT KNOWLEDGE
   Aligned with PROTOTYPE's 4 B2B Pillars & Client-Owned Infrastructure
================================= */

const TOPICS = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'hii', 'namaste', 'yo'],
    answer:
      'Hi! I can help with PROTOTYPE’s 4 engineering pillars, client-owned infrastructure, timelines, or project scoping. What are you looking to build?',
    suggestions: ['What are your 4 pillars?', 'How does ownership work?', 'Book a technical audit'],
  },
  {
    id: 'services',
    weight: 2,
    keywords: ['service', 'services', 'pillar', 'pillars', 'capabilities', 'offer', 'do you do', 'what do you', 'build'],
    answer:
      'PROTOTYPE operates across four core pillars:\n\n1. B2B Web Engineering & Portals (React, Vite, technical SEO)\n2. Custom Backend & Data Systems (Python, FastAPI, MongoDB/SQLite)\n3. AI Lead & Workflow Automation (WhatsApp/web routing, custom assistants)\n4. Managed Maintenance & AMC (uptime monitoring, updates, audits)\n\nEverything is deployed directly on accounts your business owns.',
    link: { label: 'Explore capabilities', href: '/#services' },
    suggestions: ['How does ownership work?', 'Tell me about AI automation', 'How does AMC work?'],
  },
  {
    id: 'ownership',
    weight: 3,
    keywords: ['own', 'ownership', 'infrastructure', 'lock in', 'lockin', 'domain', 'hosting', 'host', 'server', 'source code', 'code', 'account', 'accounts'],
    answer:
      '100% Client-Owned Infrastructure: your domains, cloud hosting (such as Cloudflare Pages or Netlify), databases, and API keys are set up directly under your company’s own accounts.\n\nYou own all source code and credentials from day one—zero agency lock-in or hidden markups.',
    link: { label: 'See engagement model', href: '/#engagement' },
    suggestions: ['What are your 4 pillars?', 'How does payment work?', 'Book a technical audit'],
  },
  {
    id: 'ai',
    weight: 3,
    keywords: ['ai', 'chatbot', 'assistant', 'automation', 'automate', 'whatsapp', 'lead', 'workflow'],
    answer:
      'We build practical AI & workflow automation—like WhatsApp/web lead-routing funnels, structured FAQ assistants, and automated document or spam filtering using Python and FastAPI.\n\nAPI accounts stay under your company’s name so you retain full control over usage and data.',
    link: { label: 'Request an audit', href: '/#contact' },
    suggestions: ['What are your 4 pillars?', 'How does ownership work?'],
  },
  {
    id: 'amc',
    weight: 3,
    keywords: ['amc', 'maintenance', 'retainer', 'support', 'update', 'updates', 'uptime', 'monitoring'],
    answer:
      'Our Annual Maintenance Contracts (AMC) provide optional, predictable monthly engineering support after launch—covering uptime monitoring, security patches, content rollouts, and technical SEO audits.',
    link: { label: 'Scope an AMC plan', href: '/#contact' },
    suggestions: ['How does ownership work?', 'Book a technical audit'],
  },
  {
    id: 'packages',
    weight: 1,
    keywords: ['package', 'packages', 'plan', 'plans', 'tier', 'tiers', 'options', 'pricing', 'price', 'cost', 'quote', 'budget'],
    answer:
      'Every project is scoped transparently with a fixed quote after a free technical audit—based on your exact architecture, integrations, and timeline.\n\nYou can also explore our structured starter tiers on the Pricing page.',
    link: { label: 'View pricing & tiers', href: '/pricing' },
    suggestions: ['How does payment work?', 'How long does it take?', 'Book a technical audit'],
  },
  {
    id: 'time',
    weight: 2,
    keywords: ['time', 'long', 'days', 'delivery', 'deliver', 'deadline', 'fast', 'quick', 'when', 'duration', 'timeline', 'ready'],
    answer:
      'Focused B2B sites and landing platforms typically launch in 3–5 business days. Custom portals, backend APIs, and automation workflows deploy in 8–12 business days depending on scope.',
    suggestions: ['What is the process?', 'Book a technical audit'],
  },
  {
    id: 'payment',
    weight: 2,
    keywords: ['payment', 'pay', 'advance', 'upfront', 'milestone', 'installment', 'balance'],
    answer:
      'We work on fixed-milestone delivery: 50% upfront at kickoff to begin engineering, and the remaining 50% after you review and approve the live staging preview before final handover.',
    suggestions: ['How does ownership work?', 'Book a technical audit'],
  },
  {
    id: 'process',
    weight: 2,
    keywords: ['process', 'steps', 'step', 'workflow', 'how do you work', 'how does it work', 'stages'],
    answer:
      'Four clear steps:\n\n1. Technical Audit & Scoping: define goals, architecture, and fixed quote.\n2. Client Account Setup: register domains and hosting under your company.\n3. Engineering & Staging: build and share a live staging preview.\n4. Launch & Handover: final testing, deployment, and optional AMC.',
    suggestions: ['How does ownership work?', 'Book a technical audit'],
  },
  {
    id: 'work',
    weight: 2,
    keywords: ['portfolio', 'work', 'projects', 'project', 'case study', 'case studies', 'example', 'pcp', 'accelerators'],
    answer:
      'Check out our Case Studies on the home page—including PCP Media’s digital infrastructure and lead funnel, our B2B Export Showroom architecture, and proprietary Python/FastAPI accelerators.',
    link: { label: 'View case studies', href: '/#work' },
    suggestions: ['What are your 4 pillars?', 'Book a technical audit'],
  },
  {
    id: 'contact',
    weight: 2,
    keywords: ['contact', 'email', 'mail', 'reach', 'talk', 'gaurav', 'enquiry', 'inquiry', 'audit', 'start'],
    answer:
      'You can book a free technical audit using the scoping form on the home page or email Gaurav directly at prototype.tech.webdev@gmail.com. We reply within 24 hours.',
    link: { label: 'Open scoping form', href: '/#contact' },
    suggestions: ['What are your 4 pillars?', 'How does ownership work?'],
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank', 'thankyou', 'thx', 'great', 'awesome', 'nice', 'cool', 'ok', 'okay'],
    answer: 'You’re welcome! Let me know if you want to scope a project or explore any capability.',
    suggestions: ['What are your 4 pillars?', 'Book a technical audit'],
  },
  {
    id: 'bye',
    keywords: ['bye', 'goodbye', 'later'],
    answer: 'Goodbye! Whenever you’re ready to build, reach out via the scoping form.',
    link: { label: 'Open scoping form', href: '/#contact' },
  },
]

const FALLBACK = {
  answer:
    'I can help with PROTOTYPE’s 4 engineering pillars, client-owned infrastructure, timelines, or scoping. For specific technical questions, email prototype.tech.webdev@gmail.com or submit the scoping form.',
  link: { label: 'Open scoping form', href: '/#contact' },
  suggestions: ['What are your 4 pillars?', 'How does ownership work?', 'Book a technical audit'],
}

const DEFAULT_SUGGESTIONS = [
  'What are your 4 pillars?',
  'How does ownership work?',
  'How does payment work?',
  'Book a technical audit',
]

/* Chips that jump straight to a topic */
const SHORTCUTS = {
  'what are your 4 pillars?': 'services',
  'how does ownership work?': 'ownership',
  'tell me about ai automation': 'ai',
  'how does amc work?': 'amc',
  'how does payment work?': 'payment',
  'how long does it take?': 'time',
  'what is the process?': 'process',
  'book a technical audit': 'contact',
}

const GREETING =
  'Hi, I’m the PROTOTYPE assistant. Ask me about our 4 engineering pillars, client-owned infrastructure, or scoping a project.'

/* =================================
   MATCHING LOGIC
================================= */

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s&]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function matches(words, padded, keyword) {
  if (keyword.includes(' ')) return padded.includes(` ${keyword} `)
  if (keyword.length <= 3) return words.includes(keyword)
  return words.some((w) => w.startsWith(keyword))
}

function findAnswer(input) {
  const clean = normalize(input)
  const key = input.trim().toLowerCase()

  if (SHORTCUTS[key]) {
    return TOPICS.find((t) => t.id === SHORTCUTS[key])
  }

  const words = clean.split(' ')
  const padded = ` ${clean} `

  let best = null
  let bestScore = 0

  for (const topic of TOPICS) {
    let hits = 0

    for (const kw of topic.keywords) {
      if (matches(words, padded, kw)) hits += 1
    }

    const score = hits * (topic.weight || 1)

    if (score > bestScore) {
      best = topic
      bestScore = score
    }
  }

  return best || FALLBACK
}

/* =================================
   COMPONENT
================================= */

function BotLink({ link, onNavigate }) {
  if (!link) return null

  if (link.href.startsWith('/#')) {
    return (
      <a className="chat-link" href={link.href} onClick={onNavigate}>
        {link.label} ↗
      </a>
    )
  }

  return (
    <Link className="chat-link" to={link.href} onClick={onNavigate}>
      {link.label} ↗
    </Link>
  )
}

function AstronautIcon() {
  return (
    <svg
      className="astro-icon"
      viewBox="0 0 64 64"
      width="64"
      height="64"
      aria-hidden="true"
    >
      <line x1="32" y1="6" x2="32" y2="1" stroke="#9c9c9c" strokeWidth="2" strokeLinecap="round" />
      <circle className="astro-led" cx="32" cy="3" r="2.5" fill="#4ade80" />
      <rect x="1" y="26" width="7" height="14" rx="3" fill="#bdbdbd" />
      <rect x="56" y="26" width="7" height="14" rx="3" fill="#bdbdbd" />
      <circle cx="32" cy="34" r="27" fill="#f2f2f2" stroke="#9c9c9c" strokeWidth="1.5" />
      <ellipse cx="32" cy="35" rx="20" ry="17" fill="#0a0a0a" stroke="#8f8f8f" strokeWidth="1.5" />
      <circle className="astro-eye" cx="25" cy="33" r="2.6" fill="#e8e8e8" />
      <circle className="astro-eye" cx="39" cy="33" r="2.6" fill="#e8e8e8" />
      <path d="M26 41 Q32 46 38 41" fill="none" stroke="#e8e8e8" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 28 Q20 20 29 19" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [suggestions, setSuggestions] = useState(DEFAULT_SUGGESTIONS)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  const listRef = useRef(null)
  const inputRef = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, typing, open])

  useEffect(() => {
    if (!open) return

    inputRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const send = (text) => {
    const content = text.trim()
    if (!content || typing) return

    setMessages((prev) => [...prev, { role: 'user', content }])
    setInput('')
    setTyping(true)

    const reply = findAnswer(content)

    timer.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: reply.answer, link: reply.link },
      ])
      setSuggestions(reply.suggestions || DEFAULT_SUGGESTIONS)
      setTyping(false)
    }, 600)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    send(input)
  }

  return (
    <div className="chat-widget">
      {open && (
        <div
          className="chat-panel"
          role="dialog"
          aria-label="PROTOTYPE assistant"
        >
          <div className="chat-header">
            <div>
              <p className="chat-title">PROTOTYPE ASSISTANT</p>
              <p className="chat-status">
                <span className="chat-dot" /> ONLINE
              </p>
            </div>

            <button
              type="button"
              className="chat-close"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="chat-messages" ref={listRef} aria-live="polite">
            <div className="chat-msg is-bot">{GREETING}</div>

            {messages.map((m, i) => (
              <div
                key={i}
                className={`chat-msg ${m.role === 'user' ? 'is-user' : 'is-bot'}`}
              >
                {m.content}
                {m.link && (
                  <BotLink link={m.link} onNavigate={() => setOpen(false)} />
                )}
              </div>
            ))}

            {typing && (
              <div className="chat-msg is-bot chat-typing" aria-label="Typing">
                <span />
                <span />
                <span />
              </div>
            )}

            {!typing && (
              <div className="chat-suggestions">
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about capabilities, ownership..."
              maxLength={200}
              aria-label="Your message"
            />

            <button type="submit" disabled={typing || !input.trim()}>
              SEND ↗
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        title="Ask us"
        className={`chat-launcher ${open ? 'is-open' : ''}`}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <span className="chat-launcher-x">✕</span> : <AstronautIcon />}
      </button>
    </div>
  )
}

export default ChatWidget