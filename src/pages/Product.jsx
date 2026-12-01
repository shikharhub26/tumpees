import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct, PRODUCTS, inr, BRAND } from '../data/products'
import { useCart } from '../cart'
import ProductCard from '../components/ProductCard'
import { QtyStepper } from '../components/CartDrawer'
import { Arrow, Bag, Hand, Leaf, Truck, WhatsApp, Plus } from '../components/Icons'
import { gsap, reduced, usePageMotion } from '../motion'

function Accordion({ title, children, open: o = false }) {
  const [open, setOpen] = useState(o)
  return (
    <div className={`acc ${open ? 'is-open' : ''}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>{title}<Plus size={18} /></button>
      <div className="acc__body"><div>{children}</div></div>
    </div>
  )
}

export default function Product() {
  const { id } = useParams()
  const p = getProduct(id)
  const { add } = useCart()
  const [ci, setCi] = useState(0)
  const [ii, setIi] = useState(0)
  const [size, setSize] = useState(p?.sizes?.[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const root = useRef(null)
  const main = useRef(null)
  const buyRef = useRef(null)
  const [sticky, setSticky] = useState(false)
  usePageMotion(root, [id])

  useEffect(() => { setCi(0); setIi(0); setSize(p?.sizes?.[0]); setQty(1) }, [id]) // eslint-disable-line

  useLayoutEffect(() => {
    if (reduced() || !main.current) return
    const t = gsap.fromTo(main.current, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' })
    return () => t.kill()
  }, [ci, ii])

  useEffect(() => {
    const el = buyRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(el)
    return () => io.disconnect()
  }, [id])

  if (!p) return <section className="container notfound"><h1 className="display">Product not found</h1><Link to="/shop" className="btn btn--teal">Back to shop</Link></section>

  const color = p.colors[ci]
  const imgs = color.images
  const off = p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0
  const related = PRODUCTS.filter((x) => x.id !== p.id && (x.category === p.category || x.also?.includes(p.category))).concat(PRODUCTS.filter((x) => x.id !== p.id)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4)

  const onAdd = () => {
    add(p.id, color.name, size, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }
  const waText = encodeURIComponent(`Hi Tumpees! I'd like to know more about the ${p.name}${p.colors.length > 1 ? ` (${color.name})` : ''}.`)

  return (
    <div ref={root}>
      <section className="container pdp">
        <nav className="crumbs"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{p.name}</span></nav>
        <div className="pdp__grid">
          <div className="pdp__gallery">
            <div className={`pdp__main ${p.contain && ii === 0 ? 'is-contain' : ''}`} data-cursor>
              <img ref={main} src={imgs[ii] || imgs[0]} alt={`${p.name} — ${color.name}`} />
              {p.badge && <span className="sticker">{p.badge}</span>}
            </div>
            {imgs.length > 1 && (
              <div className="pdp__thumbs">
                {imgs.map((src, k) => (
                  <button key={src + k} className={k === ii ? 'is-on' : ''} onClick={() => setIi(k)} aria-label={`View image ${k + 1}`}><img src={src} alt="" /></button>
                ))}
              </div>
            )}
          </div>

          <div className="pdp__info">
            <p className="eyebrow">Handmade · {p.sku}</p>
            <h1 className="display pdp__title">{p.name}</h1>
            <p className="pdp__short">{p.short}</p>
            <div className="pdp__price">
              <span className="price price--lg">{inr(p.price)}</span>
              {p.mrp && <><s>{inr(p.mrp)}</s><span className="off">Save {off}%</span></>}
            </div>
            <p className="muted small">Inclusive of all taxes · Free shipping over {inr(BRAND.freeShippingOver)}</p>

            {p.colors.length > 1 && (
              <div className="opt">
                <span className="opt__label">Colour: <b>{color.name}</b></span>
                <div className="swatches">
                  {p.colors.map((c, k) => (
                    <button key={c.name} className={k === ci ? 'is-on' : ''} style={{ background: c.hex }} onClick={() => { setCi(k); setIi(0) }} aria-label={c.name} title={c.name} />
                  ))}
                </div>
              </div>
            )}
            {p.sizes && (
              <div className="opt">
                <span className="opt__label">Size: <b>{size}</b></span>
                <div className="sizes">
                  {p.sizes.map((s) => <button key={s} className={s === size ? 'is-on' : ''} onClick={() => setSize(s)}>{s}</button>)}
                </div>
              </div>
            )}

            <div className="pdp__buy" ref={buyRef}>
              <QtyStepper value={qty} onChange={(q) => setQty(Math.max(1, q))} />
              <button className={`btn btn--teal btn--lg btn--grow ${added ? 'is-added' : ''}`} onClick={onAdd}>
                {added ? 'Added to basket ✓' : <><Bag size={20} /> Add to basket</>}
              </button>
            </div>
            <a className="btn btn--wa btn--block" href={`https://wa.me/${BRAND.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer"><WhatsApp size={20} /> Ask us on WhatsApp</a>

            <ul className="pdp__perks">
              <li><Hand size={20} /><span><b>Handmade</b> Small natural variations make every piece unique</span></li>
              <li><Leaf size={20} /><span><b>Slow & small-batch</b> Made with care, not mass-produced</span></li>
              <li><Truck size={20} /><span><b>Ships in 3–5 days</b> From Chandigarh, across India</span></li>
            </ul>

            <div className="accs">
              <Accordion title="Description" open>
                {p.description.map((d, k) => <p key={k}>{d}</p>)}
                <ul className="dots">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              </Accordion>
              <Accordion title="Size, material & care">
                <dl className="specs">{Object.entries(p.details).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                {p.note && <p className="muted small">{p.note}</p>}
              </Accordion>
              <Accordion title="Shipping & returns">
                <p>Orders are confirmed with you on WhatsApp and dispatched within 3–5 working days from Chandigarh. Free shipping on orders over {inr(BRAND.freeShippingOver)}; otherwise a flat {inr(BRAND.shippingFee)}.</p>
                <p>Unused items in original condition can be exchanged within 7 days of delivery.</p>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section__head" data-reveal>
          <div><p className="eyebrow">You may also love</p><h2 className="display">More handmade joy</h2></div>
          <Link to="/shop" className="link-arrow">Shop all <Arrow size={18} /></Link>
        </div>
        <div className="grid grid--products" data-stagger>{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
      </section>

      <div className={`stickybuy ${sticky ? 'is-on' : ''}`}>
        <img src={imgs[0]} alt="" />
        <div><b>{p.name}</b><span>{inr(p.price)}</span></div>
        <button className="btn btn--teal" onClick={onAdd}>{added ? 'Added ✓' : 'Add to basket'}</button>
      </div>
    </div>
  )
}
