import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../cart'
import { BRAND, CATEGORIES } from '../data/products'
import { gsap, ScrollTrigger, getLenis, reduced, stopScroll } from '../motion'
import { Bag, Close, Menu, WhatsApp, Instagram, Mail, Pin, YarnBall, Heart } from './Icons'
import CartDrawer from './CartDrawer'

export function Nav() {
  const { count, setOpen, bump } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const badge = useRef(null)
  const loc = useLocation()

  useEffect(() => {
    let last = 0
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 30)
      setHidden(y > 300 && y > last && !menu)
      last = y
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [menu])

  useEffect(() => setMenu(false), [loc.pathname])
  useEffect(() => stopScroll(menu), [menu])

  useEffect(() => {
    if (bump && badge.current) gsap.fromTo(badge.current, { scale: 1.8, rotate: -20 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' })
  }, [bump])

  return (
    <>
      <div className="announce">
        <div className="announce__track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              ✿ Free shipping across India on orders above ₹{BRAND.freeShippingOver} &nbsp; ✿ Every piece made by hand, in small batches &nbsp; ✿ Order easily on WhatsApp &nbsp; ✿ Dispatched from Chandigarh &nbsp;
            </span>
          ))}
        </div>
      </div>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}>
        <div className="nav__inner">
          <button className="nav__burger" aria-label="Open menu" onClick={() => setMenu(true)}><Menu /></button>
          <nav className="nav__links">
            <NavLink to="/shop">Shop all</NavLink>
            <NavLink to="/shop?c=babywear">Baby wear</NavLink>
            <NavLink to="/shop?c=blankets">Blankets</NavLink>
          </nav>
          <Link to="/" className="nav__logo" aria-label="Tumpees home"><img src="/img/logo.png" alt="Tumpees — Handmade with Heart" /></Link>
          <nav className="nav__links nav__links--right">
            <NavLink to="/story">Our story</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <button className="nav__cart" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
              <Bag />
              <span ref={badge} className={`nav__badge ${count ? '' : 'is-empty'}`}>{count}</span>
            </button>
          </nav>
          <button className="nav__cart nav__cart--mobile" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
            <Bag />
            <span className={`nav__badge ${count ? '' : 'is-empty'}`}>{count}</span>
          </button>
        </div>
      </header>

      <div className={`mmenu ${menu ? 'is-open' : ''}`} aria-hidden={!menu}>
        <button className="mmenu__close" onClick={() => setMenu(false)} aria-label="Close menu"><Close size={28} /></button>
        <nav>
          {[['/', 'Home'], ['/shop', 'Shop all'], ...CATEGORIES.map((c) => [`/shop?c=${c.id}`, c.name]), ['/story', 'Our story'], ['/contact', 'Contact']].map(([to, l], i) => (
            <Link key={to} to={to} style={{ transitionDelay: menu ? `${0.05 * i + 0.15}s` : '0s' }}>{l}</Link>
          ))}
        </nav>
        <YarnBall className="mmenu__ball" size={180} />
      </div>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <svg className="footer__wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v40H0z" fill="currentColor" />
      </svg>
      <div className="footer__inner container">
        <div className="footer__brand">
          <img src="/img/logo.png" alt="Tumpees" className="footer__logo" />
          <p className="script">{BRAND.line}</p>
          <p>Handmade knits & crochet for little ones — slow-made, small-batch and rooted in India.</p>
          <div className="footer__social">
            <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsApp /></a>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href={`mailto:${BRAND.email}`} aria-label="Email"><Mail /></a>
          </div>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop">All products</Link>
          {CATEGORIES.map((c) => <Link key={c.id} to={`/shop?c=${c.id}`}>{c.name}</Link>)}
        </div>
        <div>
          <h4>Tumpees</h4>
          <Link to="/story">Our story</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/contact#faq">Shipping & returns</Link>
          <Link to="/contact#faq">Care guide</Link>
        </div>
        <div>
          <h4>Visit / write to us</h4>
          <p className="footer__addr"><Pin size={18} /> <span>{BRAND.address.map((l) => <span key={l}>{l}<br /></span>)}</span></p>
          <p><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></p>
          <p><a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer">{BRAND.whatsappDisplay}</a></p>
        </div>
      </div>
      <div className="footer__giant" aria-hidden="true">tumpees</div>
      <div className="footer__bottom container">
        <span>© {new Date().getFullYear()} Tumpees. Made with <Heart size={14} /> in Chandigarh, India.</span>
        <span>Prices in INR, inclusive of taxes.</span>
      </div>
    </footer>
  )
}

/** Curtain wipe on every route change + scroll reset */
function Curtain() {
  const ref = useRef(null)
  const loc = useLocation()
  const first = useRef(true)
  useLayoutEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
    if (reduced()) return
    const el = ref.current
    const tl = gsap.timeline({ onComplete: () => ScrollTrigger.refresh() })
    if (first.current) {
      first.current = false
      tl.set(el, { yPercent: 0 })
        .from(el.querySelector('.curtain__ball'), { scale: 0, rotate: -180, duration: 0.6, ease: 'back.out(2)' })
        .to(el.querySelector('.curtain__ball'), { y: -30, duration: 0.25, ease: 'power2.out' })
        .to(el, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.05')
    } else {
      tl.fromTo(el, { yPercent: 0 }, { yPercent: -100, duration: 0.85, ease: 'expo.inOut', delay: 0.05 })
    }
    return () => tl.kill()
  }, [loc.pathname])
  return (
    <div className="curtain" ref={ref} aria-hidden="true">
      <YarnBall className="curtain__ball" size={90} />
      <svg className="curtain__edge" viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 0h1440v20c-120 30-240 30-360 0s-240-30-360 0-240 30-360 0S120-10 0 20z" fill="currentColor" /></svg>
    </div>
  )
}

/** Soft yarn-ball cursor follower (desktop only) */
function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer:fine)').matches) return
    const el = ref.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e) => { xTo(e.clientX); yTo(e.clientY) }
    const over = (e) => el.classList.toggle('is-hover', !!e.target.closest('a,button,[data-cursor]'))
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over) }
  }, [])
  return <div className="cursor" ref={ref} aria-hidden="true" />
}

export default function Layout({ children }) {
  return (
    <>
      <Curtain />
      <Cursor />
      <Nav />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
      <a className="wa-float" href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hi Tumpees! I have a question.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WhatsApp size={28} /></a>
    </>
  )
}
