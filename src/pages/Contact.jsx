import { useRef, useState } from 'react'
import { BRAND } from '../data/products'
import { Mail, Pin, WhatsApp, Plus, YarnBall } from '../components/Icons'
import { usePageMotion } from '../motion'

const FAQ = [
  ['How do I place an order?', 'Add pieces to your basket and check out. We’ll receive your order on WhatsApp, confirm availability and share payment details (UPI / bank transfer). Online card payments are coming soon.'],
  ['How long does delivery take?', 'Most orders are dispatched from Chandigarh within 3–5 working days and arrive 3–7 days later, depending on your city.'],
  ['Do you ship across India?', `Yes! Shipping is free on orders above ₹${BRAND.freeShippingOver}, otherwise a flat ₹${BRAND.shippingFee}.`],
  ['Can I return or exchange?', 'Unused items in original condition can be exchanged within 7 days of delivery. Just message us on WhatsApp.'],
  ['How do I care for handmade knits?', 'Hand wash gently in cold water with a mild detergent, don’t wring, and dry flat in the shade to keep the shape and colour.'],
  ['Do you take custom orders?', 'We love them — custom colours, names and gift sets. Message us with what you have in mind and we’ll share timelines.'],
]

export default function Contact() {
  const root = useRef(null)
  usePageMotion(root)
  const [open, setOpen] = useState(0)
  const [f, setF] = useState({ name: '', msg: '' })

  const send = (e) => {
    e.preventDefault()
    const text = `Hi Tumpees! I'm ${f.name}.\n\n${f.msg}`
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <div ref={root}>
      <section className="pagehead">
        <div className="blob blob--b" /><div className="blob blob--c" />
        <div className="container">
          <p className="eyebrow" data-reveal>Say hello</p>
          <h1 className="display" data-reveal>We’d love to hear from you</h1>
          <p className="pagehead__sub" data-reveal>Questions about sizes, gifting or custom orders? We usually reply within a few hours.</p>
        </div>
        <YarnBall className="pagehead__ball" size={120} color="var(--sky)" />
      </section>

      <section className="container contact">
        <div className="contact__cards" data-stagger>
          <a className="ccard" style={{ '--c': 'var(--mint)' }} href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer"><WhatsApp size={30} /><h3>WhatsApp</h3><p>{BRAND.whatsappDisplay}</p></a>
          <a className="ccard" style={{ '--c': 'var(--mustard)' }} href={`mailto:${BRAND.email}`}><Mail size={30} /><h3>Email</h3><p>{BRAND.email}</p></a>
          <div className="ccard" style={{ '--c': 'var(--pink)' }}><Pin size={30} /><h3>Studio</h3><p>{BRAND.address.slice(1).join(', ')}</p></div>
        </div>

        <div className="contact__grid">
          <form className="form" onSubmit={send} data-reveal="left">
            <h2 className="display">Send a message</h2>
            <label>Your name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
            <label>Message<textarea required rows={5} value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} placeholder="Tell us what you’re looking for…" /></label>
            <button className="btn btn--wa btn--lg"><WhatsApp size={20} /> Send on WhatsApp</button>
          </form>
          <div className="map" data-reveal="right">
            <iframe title="Tumpees studio location, Sector 17, Chandigarh" src="https://www.google.com/maps?q=Sector+17,+Chandigarh&output=embed" loading="lazy" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div id="faq" className="faq">
          <h2 className="display" data-reveal>Good to know</h2>
          {FAQ.map(([q, a], i) => (
            <div key={q} className={`acc acc--faq ${open === i ? 'is-open' : ''}`} data-reveal>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{q}<Plus size={20} /></button>
              <div className="acc__body"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
