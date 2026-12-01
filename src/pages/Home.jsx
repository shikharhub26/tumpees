import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES, PRODUCTS, BRAND } from '../data/products'
import ProductCard from '../components/ProductCard'
import { LoopVideo, PhotoFilm, Marquee, Magnetic } from '../components/Media'
import { Arrow, Hand, Leaf, Heart, Sparkle, YarnBall, Gift } from '../components/Icons'
import { usePageMotion, gsap, reduced } from '../motion'

const OWN_FIRST = ['cable-leaf-baby-blanket', 'elephant-crochet-set', 'granny-square-throw', 'green-monster-sling-bag', 'newborn-knit-set', 'mustard-monster-sling-bag']

function Hero() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.9 })
      tl.from('.hero__word > span', { yPercent: 120, rotate: 8, duration: 1.1, ease: 'expo.out', stagger: 0.07 })
        .from('.hero__sub, .hero__ctas, .hero__trust', { opacity: 0, y: 30, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, '-=0.7')
        .from('.hero__arch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 40px 40px)', duration: 1.4, ease: 'expo.inOut' }, 0)
        .from('.hero__float', { scale: 0, rotate: -30, duration: 1, ease: 'back.out(1.8)', stagger: 0.12 }, '-=0.8')
      gsap.to('.hero__float--1', { y: -18, rotate: -4, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      gsap.to('.hero__float--2', { y: 16, rotate: 6, duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      gsap.to('.hero__float--3', { y: -12, x: 8, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      gsap.to('.hero__ball', { rotate: 360, duration: 24, repeat: -1, ease: 'none' })
      gsap.to('.hero__arch', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [])
  const words = [['Made', 'by', 'hand.'], ['Rooted', 'in', 'India.']]
  return (
    <section className="hero" ref={ref}>
      <div className="blob blob--a" /><div className="blob blob--b" /><div className="blob blob--c" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow"><Sparkle size={16} /> Handmade baby knits · Chandigarh, India</p>
          <h1 className="display hero__title">
            {words.map((line, li) => (
              <span className="hero__line" key={li}>
                {line.map((w, wi) => (
                  <span className={`hero__word ${li === 1 && wi === 2 ? 'hl' : ''} ${li === 0 && wi === 2 ? 'hl2' : ''}`} key={wi}><span>{w}</span></span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero__sub">Soft knits and joyful crochet for little ones — slow-made in small batches, stitch by stitch, with time-honoured Indian craft and natural yarns.</p>
          <div className="hero__ctas">
            <Magnetic><Link to="/shop" className="btn btn--teal btn--lg">Shop the collection <Arrow size={20} /></Link></Magnetic>
            <Link to="/story" className="btn btn--ghost btn--lg">Our story</Link>
          </div>
          <ul className="hero__trust">
            <li><Hand size={18} /> 100% handmade</li>
            <li><Leaf size={18} /> Small-batch & slow</li>
            <li><Heart size={18} /> Gift-ready</li>
          </ul>
        </div>
        <div className="hero__visual">
          <div className="hero__arch">
            <LoopVideo src="/video/hero.mp4" poster="/video/hero.webp" label="Hands knitting with mustard yarn" className="hero__video" />
          </div>
          <img className="hero__float hero__float--1" src="/img/bag-mustard.webp" alt="" />
          <img className="hero__float hero__float--2" src="/img/blanket-stack.webp" alt="" />
          <div className="hero__float hero__float--3 sticker sticker--big">Handmade<br />with ♥</div>
          <YarnBall className="hero__ball" size={110} color="var(--pink)" />
        </div>
      </div>
    </section>
  )
}

function Statement() {
  const ref = useRef(null)
  const text = 'Every Tumpees piece is knitted or crocheted by hand — one loop at a time, the way it has been done in Indian homes for generations. No fast fashion. Just little things, made to last.'
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.statement__w', { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 55%', scrub: true } })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <section className="statement container" ref={ref}>
      <YarnBall size={64} className="statement__ball" color="var(--mustard)" />
      <p className="statement__text">
        {text.split(' ').map((w, i) => (
          <span key={i} className={`statement__w ${['hand', 'generations.', 'last.'].includes(w) ? 'hl' : ''}`}>{w} </span>
        ))}
      </p>
    </section>
  )
}

function Process() {
  const ref = useRef(null)
  const steps = [
    { n: '01', t: 'Natural, skin-kind yarn', d: 'We start with soft yarns chosen for little skin, in colours inspired by Indian festivals, fields and spice markets.', img: '/img/throw-closeup2.webp', c: 'var(--mustard)' },
    { n: '02', t: 'Made stitch by stitch', d: 'Each piece is knitted or crocheted entirely by hand — a single throw takes days of patient work.', img: '/img/texture-bear.webp', c: 'var(--pink)' },
    { n: '03', t: 'Finished with care', d: 'Appliqués are made separately and sewn on by hand. Every seam, button and pom-pom is checked twice.', img: '/img/elephant-detail.webp', c: 'var(--sky)' },
    { n: '04', t: 'Packed & sent with love', d: 'Folded, tagged and dispatched from our studio in Chandigarh to doorsteps across India.', img: '/img/blanket-stack.webp', c: 'var(--mint)' },
  ]
  useLayoutEffect(() => {
    if (reduced()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      const track = ref.current.querySelector('.process__track')
      const dist = () => track.scrollWidth - window.innerWidth + 80
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
      })
      gsap.to('.process__thread path', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: () => '+=' + dist(), scrub: 1 } })
    })
    return () => mm.revert()
  }, [])
  return (
    <section className="process" ref={ref}>
      <div className="process__track">
        <div className="process__intro">
          <p className="eyebrow">How it’s made</p>
          <h2 className="display">From a ball of yarn to your little one.</h2>
          <p className="muted">Scroll to follow the thread →</p>
        </div>
        <svg className="process__thread" viewBox="0 0 2400 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120 C 200 20, 400 200, 600 100 S 1000 20, 1200 110 S 1600 200, 1800 90 S 2200 20, 2400 120" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
        </svg>
        {steps.map((s) => (
          <div className="pstep" key={s.n} style={{ '--c': s.c }}>
            <div className="pstep__img"><img src={s.img} alt="" loading="lazy" /></div>
            <span className="pstep__n">{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Newsletter() {
  const [done, setDone] = useState(false)
  return (
    <section className="newsletter container" data-reveal="scale">
      <div className="newsletter__card">
        <YarnBall className="newsletter__ball" size={140} color="var(--mustard)" />
        <div>
          <h2 className="display">Join the Tumpees family</h2>
          <p>New designs, restocks and little stories from our studio — a few times a month, never spammy.</p>
        </div>
        {done ? (
          <p className="newsletter__thanks">Thank you! 🧶 You’re on the list.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
            <input type="email" required placeholder="Your email address" aria-label="Email address" />
            <button className="btn btn--pink">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  )
}

export default function Home() {
  const root = useRef(null)
  usePageMotion(root)
  const best = OWN_FIRST.map((id) => PRODUCTS.find((p) => p.id === id))
  const gallery = ['elephant-kids', 'throw-relax', 'bag-green-model', 'blanket-burgundy-baby', 'throw-portrait', 'newborn-baby', 'blanket-burgundy-sleep', 'throw-everyday', 'elephant-detail', 'throw-display']

  return (
    <div ref={root}>
      <Hero />

      <Marquee className="marquee--teal" speed={30}>
        {['Handmade with Heart', 'Rooted in India', 'Small-batch knits', 'Little details. Lasting memories.', 'Natural yarns', 'Made to be passed down'].map((t) => (
          <span key={t} className="marquee__item">{t} <YarnBall size={26} color="var(--mustard)" /></span>
        ))}
      </Marquee>

      <section className="section container">
        <div className="section__head" data-reveal>
          <div>
            <p className="eyebrow">Shop by category</p>
            <h2 className="display">Something soft for everyone</h2>
          </div>
          <Link to="/shop" className="link-arrow">View all <Arrow size={18} /></Link>
        </div>
        <div className="cats" data-stagger>
          {CATEGORIES.map((c, i) => (
            <Link key={c.id} to={`/shop?c=${c.id}`} className={`cat cat--${i}`} style={{ '--c': c.color }} data-cursor>
              <div className="cat__img"><img src={c.image} alt="" loading="lazy" /></div>
              <div className="cat__label"><h3>{c.name}</h3><p>{c.blurb}</p><span className="cat__go"><Arrow size={18} /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="section__head" data-reveal>
            <div>
              <p className="eyebrow">Loved by little ones</p>
              <h2 className="display">Our bestsellers</h2>
            </div>
            <Link to="/shop" className="link-arrow">Shop all <Arrow size={18} /></Link>
          </div>
          <div className="grid grid--products" data-stagger>
            {best.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      <Statement />

      <section className="section container reel">
        <div className="section__head" data-reveal>
          <div>
            <p className="eyebrow">From our hands</p>
            <h2 className="display">Watch it come to life</h2>
          </div>
        </div>
        <div className="reel__grid">
          <div className="reel__item reel__item--big" data-reveal="scale">
            <PhotoFilm shots={[
              { src: '/img/throw-portrait.webp', caption: 'The Granny Square Throw' },
              { src: '/img/throw-closeup2.webp', caption: 'Every square crocheted by hand' },
              { src: '/img/throw-relax.webp', caption: 'Made for slow, cosy days', pos: 'center 30%' },
              { src: '/img/throw-stack.webp', caption: 'Shawl · throw · bed runner', zoomOut: true },
            ]} />
            <span className="reel__tag">Film · Granny Square</span>
          </div>
          <div className="reel__item" data-reveal="scale">
            <LoopVideo src="/video/yarn.mp4" poster="/video/yarn.webp" className="reel__video" label="A ball of teal yarn rolling across cloth" />
            <span className="reel__tag">Film · Follow the thread</span>
          </div>
          <div className="reel__item" data-reveal="scale">
            <PhotoFilm shots={[
              { src: '/img/elephant-kids.webp', caption: 'Little Haathi set', pos: 'center 30%' },
              { src: '/img/elephant-detail.webp', caption: 'Hand-stitched appliqué' },
              { src: '/img/blanket-burgundy-baby.webp', caption: 'Cuddles, wrapped in cable knit', pos: 'center 30%' },
              { src: '/img/bag-green-model.webp', caption: 'Little monsters, big charm', pos: 'center 35%' },
            ]} duration={3.6} />
            <span className="reel__tag">Film · Little ones</span>
          </div>
        </div>
      </section>

      <Process />

      <section className="section container roots">
        <div className="roots__img" data-reveal="left">
          <div className="roots__frame"><img src="/img/throw-display.webp" alt="Colourful crochet shawls on display" data-parallax="0.15" /></div>
          <span className="sticker sticker--big roots__sticker">Made in<br />India</span>
        </div>
        <div className="roots__copy" data-reveal="right">
          <p className="eyebrow">Rooted in India</p>
          <h2 className="display">Old-world craft,<br /><span className="hl">new little stories.</span></h2>
          <p>Knitting and crochet have always lived in Indian homes — in winter evenings, festive preparations and the sweaters handed down between cousins. Tumpees brings that same warmth to modern families, using slow, sustainable methods instead of machines.</p>
          <ul className="ticks">
            <li><Hand size={20} /> Made by hand, never mass-produced</li>
            <li><Leaf size={20} /> Small batches — no overstock, less waste</li>
            <li><Gift size={20} /> Designed to be loved, washed and passed down</li>
          </ul>
          <Link to="/story" className="btn btn--teal">Read our story <Arrow size={18} /></Link>
        </div>
      </section>

      <section className="stats">
        <div className="container stats__grid" data-stagger>
          <div><b><span data-count="100">100</span>%</b><span>handmade, every single piece</span></div>
          <div><b><span data-count={PRODUCTS.length}>{PRODUCTS.length}</span></b><span>joyful designs (and counting)</span></div>
          <div><b>1</b><span>of a kind — no two are identical</span></div>
          <div><b>0</b><span>fast fashion. Just slow, lasting craft</span></div>
        </div>
      </section>

      <section className="gift container">
        <div className="gift__card" data-reveal="scale">
          <img src="/img/throw-everyday.webp" alt="" data-parallax="0.12" />
          <div className="gift__copy">
            <p className="eyebrow eyebrow--light">The gifting edit</p>
            <h2 className="display">The baby-shower gift<br />they’ll actually keep.</h2>
            <p>Handmade blankets, sets and keepsakes — beautifully packed and ready to give.</p>
            <Link to="/shop" className="btn btn--mustard">Find a gift <Arrow size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section gallery">
        <div className="container section__head" data-reveal>
          <div>
            <p className="eyebrow">@tumpees</p>
            <h2 className="display">Little moments</h2>
          </div>
          <a className="link-arrow" href={BRAND.instagram} target="_blank" rel="noreferrer">Follow along <Arrow size={18} /></a>
        </div>
        <Marquee speed={50}>
          {gallery.map((g, i) => <img key={g} className={`gallery__img gallery__img--${i % 3}`} src={`/img/${g}.webp`} alt="" loading="lazy" />)}
        </Marquee>
      </section>

      <Newsletter />
    </div>
  )
}
