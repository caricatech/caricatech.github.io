import { useEffect, useRef, useState } from 'react'
import content from './content.json'
import './App.css'

// All text is edited from the admin page (/admin) or directly in src/content.json
const { company, products = [], values = [] } = content

const ig = (company.instagram || '').trim().replace(/^@/, '')
const igProfile = ig && `https://www.instagram.com/${ig}/`
const igDm = ig && `https://ig.me/m/${ig}` // opens a DM in the Instagram app

const NAV = [
  { id: 'products', label: 'Products' },
  { id: 'why', label: 'Why Carica' },
  { id: 'contact', label: 'Contact' },
]

function Icon({ name }) {
  const paths = {
    arrow: <path d="M7 17 17 7M8 7h9v9" />,
    right: <path d="M5 12h14M13 6l6 6-6 6" />,
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    github: (
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    // product icons
    pharma: (
      <>
        <rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)" />
        <path d="m8.5 8.5 7 7" />
      </>
    ),
    lab: (
      <>
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
        <path d="M7 15h10" />
      </>
    ),
    tax: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" />
      </>
    ),
    ngo: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <path d="M16 11.5c1.2-1.3 3.5-.6 3.5 1.2 0 1.9-3.5 3.8-3.5 3.8s-3.5-1.9-3.5-3.8" />
      </>
    ),
    spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
    sliders: <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4" />,
    cloud: <path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 17.5 18Z" />,
    shield: <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />,
    device: (
      <>
        <rect x="2" y="4" width="14" height="11" rx="1.5" />
        <rect x="17" y="8" width="5" height="11" rx="1" />
        <path d="M6 19h6" />
      </>
    ),
    chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />,
    heart: (
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
    ),
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const PRODUCT_ICONS = ['pharma', 'lab', 'ngo', 'spark']
const VALUE_ICONS = ['sliders', 'cloud', 'shield', 'chat']

function Logo() {
  return (
    <a href="#top" className="logo" aria-label={`${company.name} — home`}>
      <svg className="logo-mark" viewBox="0 0 512 512" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFB347" />
            <stop offset="1" stopColor="#FF5E3A" />
          </linearGradient>
        </defs>
        <rect width="512" height="512" rx="112" fill="#0F172A" />
        <path
          d="M355.6 172.4 A130 130 0 1 0 355.6 339.6"
          fill="none"
          stroke="url(#logo-g)"
          strokeWidth="56"
          strokeLinecap="round"
        />
        <circle cx="304" cy="256" r="26" fill="#2DD4BF" />
      </svg>
      <span className="wordmark">
        carica<span className="wm-tech">tech</span>
        <span className="wm-io">.io</span>
      </span>
    </a>
  )
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || null
    } catch {
      return null
    }
  })
  useEffect(() => {
    const root = document.documentElement
    if (theme) root.dataset.theme = theme
    else delete root.dataset.theme
    try {
      if (theme) localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])
  const isDark = () =>
    theme ? theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  return [isDark, () => setTheme(isDark() ? 'light' : 'dark')]
}

function Header() {
  const [open, setOpen] = useState(false)
  const [isDark, toggle] = useTheme()
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          {igDm && (
            <a className="btn btn-primary btn-sm header-cta" href={igDm} target="_blank" rel="noreferrer">
              <Icon name="instagram" /> Message us
            </a>
          )}
          <button className="icon-btn" onClick={toggle} aria-label="Toggle colour theme">
            <Icon name={isDark() ? 'sun' : 'moon'} />
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">
            <span className="pill">{company.name}</span>
            {company.location && <span>Built in {company.location.split(',').pop().trim()} 🇳🇬</span>}
          </p>
          <h1>{company.tagline}</h1>
          <p className="lead">{company.intro}</p>
          <div className="cta">
            <a className="btn btn-primary" href="#products">
              Explore our products <Icon name="right" />
            </a>
            {igDm && (
              <a className="btn" href={igDm} target="_blank" rel="noreferrer">
                <Icon name="instagram" /> Talk to us on Instagram
              </a>
            )}
          </div>
        </div>
        <div className="hero-tiles" aria-hidden="true">
          {products.slice(0, 3).map((p, i) => (
            <div className={`hero-tile t${i}`} key={p.name}>
              <Icon name={PRODUCT_ICONS[i % PRODUCT_ICONS.length]} />
              <span>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductDialog({ product, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (product && d && !d.open) d.showModal()
  }, [product])
  return (
    <dialog
      ref={ref}
      className="product-dialog"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="product-dialog-title"
    >
      {product && (
        <div className="dialog-body">
          <div className="dialog-head">
            <div>
              <span className="category">{product.category}</span>
              <h3 id="product-dialog-title">{product.name}</h3>
            </div>
            <button className="icon-btn" onClick={() => ref.current.close()} aria-label="Close">
              <Icon name="close" />
            </button>
          </div>
          <p className="dialog-summary">{product.summary}</p>
          {(product.description || []).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          {product.features?.length > 0 && (
            <>
              <h4>What it does</h4>
              <ul className="feature-list">
                {product.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </>
          )}
          {product.sections?.length > 0 && (
            <div className="dialog-sections">
              {product.sections.map((sec, i) => (
                <details key={sec.title} open={i === 0}>
                  <summary>{sec.title}</summary>
                  <ul className="feature-list">
                    {(sec.items || []).map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}
          {product.faq?.length > 0 && (
            <>
              <h4>Questions</h4>
              <div className="dialog-sections">
                {product.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </>
          )}
          <div className="dialog-note">
            <span>
              <Icon name="sliders" /> Customisable to your operations
            </span>
            {product.offline !== false && (
              <span>
                <Icon name="cloud" /> Runs online, offline or both
              </span>
            )}
          </div>
          <div className="dialog-actions">
            {igDm && (
              <a className="btn btn-primary" href={igDm} target="_blank" rel="noreferrer">
                <Icon name="instagram" /> Ask about {product.name}
              </a>
            )}
            {product.link && (
              <a className="btn" href={product.link} target="_blank" rel="noreferrer">
                Visit <Icon name="arrow" />
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

function Products() {
  const [open, setOpen] = useState(null)
  return (
    <section className="section" id="products">
      <div className="container">
        <p className="kicker">What we've built</p>
        <h2>Real systems for real workplaces — and yours could be next.</h2>
        <div className="products-grid">
          {products.map((p, i) => (
            <article className="card product" key={p.name}>
              <span className="product-icon">
                <Icon name={PRODUCT_ICONS[i % PRODUCT_ICONS.length]} />
              </span>
              <span className="category">{p.category}</span>
              <h3>
                <button className="product-open" onClick={() => setOpen(p)}>
                  {p.name}
                </button>
              </h3>
              <p>{p.summary}</p>
              <span className="more">
                Learn more <Icon name="right" />
              </span>
            </article>
          ))}
          {igDm && (
            <a className="card product product-custom" href={igDm} target="_blank" rel="noreferrer">
              <span className="product-icon">
                <Icon name="spark" />
              </span>
              <span className="category">Custom software</span>
              <h3>Your app</h3>
              <p>
                Booking, inventory, school, church, logistics, a client portal or something new —
                tell us what you need and we'll design and build it with you.
              </p>
              <span className="more">
                Start a conversation <Icon name="right" />
              </span>
            </a>
          )}
        </div>
        <ProductDialog product={open} onClose={() => setOpen(null)} />
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="section alt" id="why">
      <div className="container">
        <p className="kicker">Why Carica</p>
        <h2>Software that understands the work.</h2>
        <div className="values-grid">
          {values.map((v, i) => (
            <div className="value" key={v.title}>
              <span className="value-icon">
                <Icon name={VALUE_ICONS[i % VALUE_ICONS.length]} />
              </span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact">
          <p className="kicker">Contact</p>
          <h2>Want Carica in your business?</h2>
          <p className="lead">
            Tell us about your business or idea and we’ll show you what we can build.
            {ig && ' Send us a message on Instagram.'}
          </p>
          <div className="cta">
            {igDm && (
              <a className="btn btn-light" href={igDm} target="_blank" rel="noreferrer">
                <Icon name="instagram" /> Message @{ig}
              </a>
            )}
            {company.email && (
              <a className="btn btn-outline-light" href={`mailto:${company.email}`}>
                <Icon name="mail" /> Email us
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo />
        <div className="footer-links">
          {igProfile && (
            <a href={igProfile} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Icon name="instagram" /> @{ig}
            </a>
          )}
          {company.github && (
            <a href={company.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon name="github" /> GitHub
            </a>
          )}
        </div>
        <p className="copy">
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#products">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Products />
        <Why />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
