import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../cart'
import { inr } from '../data/products'
import { gsap, reduced } from '../motion'
import { Plus } from './Icons'

export default function ProductCard({ p, tilt = true }) {
  const { add } = useCart()
  const ref = useRef(null)
  const first = p.colors[0]
  const hover = first.images[1] || p.colors[1]?.images[0]
  const off = p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0

  const onMove = (e) => {
    if (!tilt || reduced()) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    gsap.to(ref.current, { rotateY: x * 8, rotateX: -y * 8, duration: 0.5, ease: 'power3.out' })
  }
  const onLeave = () => gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1,0.5)' })

  return (
    <article className="pcard" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="pcard__wrap">
      <Link to={`/product/${p.id}`} className={`pcard__media ${p.contain ? 'is-contain' : ''}`} data-cursor>
        <img src={first.images[0]} alt={p.name} loading="lazy" />
        {hover && <img className="pcard__hover" src={hover} alt="" loading="lazy" />}
        {p.badge && <span className="sticker">{p.badge}</span>}
      </Link>
      <button
        className="pcard__add"
        aria-label={`Add ${p.name} to basket`}
        onClick={() => add(p.id, first.name, p.sizes?.[0])}
      ><Plus size={20} /></button>
      </div>
      <div className="pcard__body">
        <Link to={`/product/${p.id}`} className="pcard__name">{p.name}</Link>
        <div className="pcard__row">
          <span className="price">{inr(p.price)}</span>
          {p.mrp && <><s>{inr(p.mrp)}</s><span className="off">{off}% off</span></>}
        </div>
        {p.colors.length > 1 && (
          <div className="swatches swatches--sm">
            {p.colors.map((c) => <i key={c.name} style={{ background: c.hex }} title={c.name} />)}
          </div>
        )}
      </div>
    </article>
  )
}
