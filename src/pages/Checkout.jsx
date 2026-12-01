import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../cart'
import { BRAND, inr } from '../data/products'
import { QtyStepper } from '../components/CartDrawer'
import { WhatsApp, YarnBall, Truck } from '../components/Icons'
import { usePageMotion } from '../motion'

const empty = { name: '', phone: '', email: '', address: '', city: '', state: '', pin: '', note: '' }

export default function Checkout() {
  const { lines, subtotal, shipping, total, setQty, clear } = useCart()
  const [f, setF] = useState(empty)
  const [done, setDone] = useState(null)
  const root = useRef(null)
  usePageMotion(root, [done])

  const field = (k, label, { wide, ...rest } = {}) => (
    <label className={wide ? 'wide' : ''}>{label}
      <input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} {...rest} />
    </label>
  )

  const place = (e) => {
    e.preventDefault()
    const id = 'TMP' + Date.now().toString(36).toUpperCase().slice(-6)
    const items = lines.map((l, i) => `${i + 1}. ${l.product.name}${l.product.colors.length > 1 ? ` — ${l.color}` : ''}${l.size ? ` — ${l.size}` : ''} × ${l.qty} = ${inr(l.lineTotal)}`).join('\n')
    const msg = [
      `*New Tumpees order* #${id}`, '',
      items, '',
      `Subtotal: ${inr(subtotal)}`, `Shipping: ${shipping ? inr(shipping) : 'Free'}`, `*Total: ${inr(total)}*`, '',
      `*Deliver to*`, f.name, f.phone, f.email, f.address, `${f.city}, ${f.state} ${f.pin}`,
      f.note && `\nNote: ${f.note}`,
    ].filter((x) => x !== '' && x !== undefined && x !== false).join('\n')
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setDone({ id, total })
    clear()
  }

  if (done) {
    return (
      <section className="container thanks" ref={root}>
        <YarnBall size={120} className="thanks__ball" color="var(--mustard)" />
        <h1 className="display" data-reveal>Thank you, {f.name.split(' ')[0] || 'friend'}! 🧶</h1>
        <p data-reveal>Your order <b>#{done.id}</b> ({inr(done.total)}) has been sent to us on WhatsApp. We’ll confirm availability and share payment details there shortly.</p>
        <p className="muted" data-reveal>Didn’t see WhatsApp open? <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer">Message us directly</a>.</p>
        <Link to="/shop" className="btn btn--teal" data-reveal>Keep browsing</Link>
      </section>
    )
  }

  if (!lines.length) {
    return (
      <section className="container thanks" ref={root}>
        <YarnBall size={110} className="thanks__ball" color="var(--sky)" />
        <h1 className="display">Your basket is empty</h1>
        <p>Find something soft and handmade to fill it.</p>
        <Link to="/shop" className="btn btn--teal">Shop the collection</Link>
      </section>
    )
  }

  return (
    <div ref={root}>
      <section className="container checkout">
        <h1 className="display" data-reveal>Checkout</h1>
        <div className="checkout__grid">
          <form className="form form--grid" onSubmit={place} data-reveal="left">
            <h2>Delivery details</h2>
            {field('name', 'Full name', { required: true, autoComplete: 'name', wide: true })}
            {field('phone', 'Mobile number', { required: true, type: 'tel', autoComplete: 'tel', pattern: '[0-9+ ]{10,14}', title: '10-digit mobile number' })}
            {field('email', 'Email (optional)', { type: 'email', autoComplete: 'email' })}
            {field('address', 'House no., street, area', { required: true, autoComplete: 'street-address', wide: true })}
            {field('city', 'City', { required: true, autoComplete: 'address-level2' })}
            {field('state', 'State', { required: true, autoComplete: 'address-level1' })}
            {field('pin', 'PIN code', { required: true, inputMode: 'numeric', pattern: '[0-9]{6}', title: '6-digit PIN code', autoComplete: 'postal-code' })}
            <label className="wide">Order note (optional)<textarea rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="Gift message, preferred delivery time…" /></label>
            <div className="wide checkout__how">
              <WhatsApp size={22} />
              <p><b>How ordering works:</b> placing your order opens WhatsApp with your order details pre-filled. Hit send, and we’ll confirm and share UPI / payment details. No payment is taken on this site yet.</p>
            </div>
            <button className="btn btn--wa btn--lg wide"><WhatsApp size={20} /> Place order on WhatsApp · {inr(total)}</button>
          </form>

          <aside className="summary" data-reveal="right">
            <h2>Order summary</h2>
            {lines.map((l) => (
              <div className="line" key={l.key}>
                <div className="line__img"><img src={l.image} alt="" /><span className="line__qty">{l.qty}</span></div>
                <div className="line__info">
                  <span className="line__name">{l.product.name}</span>
                  <div className="line__meta">{[l.product.colors.length > 1 && l.color, l.size].filter(Boolean).join(' · ')}</div>
                  <div className="line__row"><QtyStepper small value={l.qty} onChange={(q) => setQty(l.key, q)} /><b>{inr(l.lineTotal)}</b></div>
                </div>
              </div>
            ))}
            <div className="summary__rows">
              <div><span>Subtotal</span><span>{inr(subtotal)}</span></div>
              <div><span>Shipping</span><span>{shipping ? inr(shipping) : 'Free'}</span></div>
              <div className="summary__total"><span>Total</span><b>{inr(total)}</b></div>
            </div>
            <p className="muted small"><Truck size={16} /> Dispatched from Chandigarh in 3–5 working days.</p>
          </aside>
        </div>
      </section>
    </div>
  )
}
