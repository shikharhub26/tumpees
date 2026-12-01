import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../cart'
import { BRAND, inr } from '../data/products'
import { stopScroll } from '../motion'
import { Close, Plus, Minus, Truck, Arrow } from './Icons'

export function QtyStepper({ value, onChange, small }) {
  return (
    <div className={`qty ${small ? 'qty--sm' : ''}`}>
      <button onClick={() => onChange(value - 1)} aria-label="Decrease quantity"><Minus size={16} /></button>
      <span aria-live="polite">{value}</span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
    </div>
  )
}

export default function CartDrawer() {
  const { lines, open, setOpen, subtotal, setQty, remove } = useCart()
  const nav = useNavigate()
  const left = Math.max(0, BRAND.freeShippingOver - subtotal)
  const pct = Math.min(100, (subtotal / BRAND.freeShippingOver) * 100)

  useEffect(() => stopScroll(open), [open])
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [setOpen])

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="drawer__scrim" onClick={() => setOpen(false)} />
      <aside className="drawer__panel" role="dialog" aria-label="Your cart" data-lenis-prevent>
        <div className="drawer__head">
          <h3>Your basket <span>({lines.reduce((s, l) => s + l.qty, 0)})</span></h3>
          <button onClick={() => setOpen(false)} aria-label="Close cart"><Close /></button>
        </div>

        {lines.length > 0 && (
          <div className="drawer__ship">
            <Truck size={18} />
            <span>{left > 0 ? <>Add <b>{inr(left)}</b> more for free shipping</> : <>Yay! You’ve unlocked <b>free shipping</b></>}</span>
            <div className="drawer__bar"><i style={{ width: pct + '%' }} /></div>
          </div>
        )}

        <div className="drawer__body">
          {lines.length === 0 ? (
            <div className="drawer__empty">
              <div className="drawer__emptyArt">🧶</div>
              <p>Your basket is empty — for now.</p>
              <Link to="/shop" className="btn btn--teal" onClick={() => setOpen(false)}>Browse the collection</Link>
            </div>
          ) : (
            lines.map((l) => (
              <div className="line" key={l.key}>
                <Link to={`/product/${l.id}`} onClick={() => setOpen(false)} className="line__img"><img src={l.image} alt="" /></Link>
                <div className="line__info">
                  <Link to={`/product/${l.id}`} onClick={() => setOpen(false)} className="line__name">{l.product.name}</Link>
                  <div className="line__meta">{[l.product.colors.length > 1 && l.color, l.size].filter(Boolean).join(' · ')}</div>
                  <div className="line__row">
                    <QtyStepper small value={l.qty} onChange={(q) => setQty(l.key, q)} />
                    <b>{inr(l.lineTotal)}</b>
                  </div>
                  <button className="line__remove" onClick={() => remove(l.key)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        {lines.length > 0 && (
          <div className="drawer__foot">
            <div className="drawer__total"><span>Subtotal</span><b>{inr(subtotal)}</b></div>
            <p className="muted small">Shipping calculated at checkout. Orders are confirmed with you on WhatsApp.</p>
            <button className="btn btn--teal btn--block" onClick={() => { setOpen(false); nav('/checkout') }}>Checkout <Arrow size={18} /></button>
          </div>
        )}
      </aside>
    </div>
  )
}
