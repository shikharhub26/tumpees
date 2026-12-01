import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { LoopVideo, PhotoFilm, Marquee } from '../components/Media'
import { Arrow, Hand, Leaf, Heart, Sparkle, YarnBall } from '../components/Icons'
import { usePageMotion } from '../motion'

export default function Story() {
  const root = useRef(null)
  usePageMotion(root)
  const values = [
    { i: <Hand size={28} />, t: 'Handmade, always', d: 'No machines on our knits. Every loop is made by a pair of skilled hands, so each piece carries its own character.', c: 'var(--mustard)' },
    { i: <Leaf size={28} />, t: 'Slow & sustainable', d: 'We make in small batches, close to home, and only what we need — less waste, less overstock, more care.', c: 'var(--mint)' },
    { i: <Sparkle size={28} />, t: 'Rooted in India', d: 'Patterns, colours and motifs inspired by Indian homes, festivals and folk art — like our little haathi.', c: 'var(--pink)' },
    { i: <Heart size={28} />, t: 'Made to be passed down', d: 'Sturdy, washable and timeless — designed to move from one little one to the next.', c: 'var(--sky)' },
  ]
  return (
    <div ref={root}>
      <section className="pagehead pagehead--story">
        <div className="blob blob--a" /><div className="blob blob--b" />
        <div className="container">
          <p className="eyebrow" data-reveal>Our story</p>
          <h1 className="display display--xl" data-reveal>Little details.<br /><span className="hl">Lasting memories.</span></h1>
          <p className="pagehead__sub" data-reveal>Tumpees began with a simple belief: the things we wrap our babies in should be made with as much love as we feel for them.</p>
        </div>
        <YarnBall className="pagehead__ball" size={140} color="var(--pink)" />
      </section>

      <section className="container split">
        <div className="split__media" data-reveal="left">
          <PhotoFilm shots={[
            { src: '/img/elephant-detail.webp', caption: 'Hand-stitched details' },
            { src: '/img/throw-closeup.webp', caption: 'Squares joined by hand' },
            { src: '/img/texture-bear.webp', caption: 'Every face is a little different' },
            { src: '/img/blanket-blue-folded.webp', caption: 'Cable & leaf, row by row' },
          ]} />
        </div>
        <div className="split__copy" data-reveal="right">
          <h2 className="display">Craft from the roots of India</h2>
          <p>In so many Indian homes, the first gift a baby receives is something hand-knitted — a tiny sweater, a cap, a blanket made over long winter evenings. Those pieces get worn, washed, loved and passed on.</p>
          <p>Tumpees carries that tradition forward. We work with skilled local hands to create baby clothing, blankets and playful accessories using knitting and crochet techniques that have been perfected over generations — and give them a fresh, joyful, modern spirit.</p>
          <p className="script big">Handmade with heart, from Chandigarh.</p>
        </div>
      </section>

      <Marquee className="marquee--pink" speed={28} reverse>
        {['Knit', 'Purl', 'Crochet', 'Cable', 'Granny square', 'Appliqué', 'Pom-pom', 'Love'].map((t) => (
          <span key={t} className="marquee__item">{t} <YarnBall size={26} color="var(--mustard)" /></span>
        ))}
      </Marquee>

      <section className="section container">
        <div className="section__head" data-reveal><div><p className="eyebrow">What we believe</p><h2 className="display">Four little promises</h2></div></div>
        <div className="values" data-stagger>
          {values.map((v) => (
            <div className="value" key={v.t} style={{ '--c': v.c }}>
              <div className="value__icon">{v.i}</div>
              <h3>{v.t}</h3>
              <p>{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container split split--rev">
        <div className="split__media" data-reveal="right">
          <LoopVideo src="/video/hero.mp4" poster="/video/hero.webp" className="split__video" label="Hands knitting" />
        </div>
        <div className="split__copy" data-reveal="left">
          <h2 className="display">Why slow is better</h2>
          <p>Fast fashion makes baby clothes that are outgrown — and thrown out — in weeks. We take the opposite path: fewer, better pieces made from soft yarns, built to survive many washes and many little ones.</p>
          <p>Because each piece is made by hand in small batches, there’s no mountain of unsold stock and far less waste. And because it’s handmade, you’ll notice tiny variations — that’s the signature of a real person’s work.</p>
          <Link to="/shop" className="btn btn--teal">Shop the collection <Arrow size={18} /></Link>
        </div>
      </section>

      <section className="section container">
        <div className="mosaic" data-stagger>
          {['elephant-kids', 'throw-relax', 'blanket-burgundy-baby', 'bag-green-model', 'newborn-baby', 'throw-closeup2'].map((g) => <img key={g} src={`/img/${g}.webp`} alt="" loading="lazy" />)}
        </div>
      </section>
    </div>
  )
}
