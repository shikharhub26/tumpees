import { useLayoutEffect, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CATEGORIES, PRODUCTS, inCategory } from '../data/products'
import ProductCard from '../components/ProductCard'
import { YarnBall } from '../components/Icons'
import { gsap, reduced, usePageMotion, ScrollTrigger } from '../motion'

const SORTS = { featured: 'Featured', low: 'Price: low to high', high: 'Price: high to low', new: 'Newest' }

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const c = params.get('c') || ''
  const sort = params.get('sort') || 'featured'
  const root = useRef(null)
  const grid = useRef(null)
  usePageMotion(root)

  const list = useMemo(() => {
    const l = PRODUCTS.filter((p) => inCategory(p, c))
    if (sort === 'low') return [...l].sort((a, b) => a.price - b.price)
    if (sort === 'high') return [...l].sort((a, b) => b.price - a.price)
    if (sort === 'new') return [...l].reverse()
    return l
  }, [c, sort])

  useLayoutEffect(() => {
    if (reduced() || !grid.current) return
    const t = gsap.fromTo(grid.current.children, { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'expo.out', stagger: 0.05, onComplete: () => ScrollTrigger.refresh() })
    return () => t.kill()
  }, [c, sort])

  const set = (k, v) => {
    const n = new URLSearchParams(params)
    v ? n.set(k, v) : n.delete(k)
    setParams(n, { replace: true })
  }
  const cat = CATEGORIES.find((x) => x.id === c)

  return (
    <div ref={root}>
      <section className="pagehead pagehead--shop">
        <div className="blob blob--a" /><div className="blob blob--c" />
        <div className="container">
          <p className="eyebrow" data-reveal>The collection</p>
          <h1 className="display" data-reveal>{cat ? cat.name : 'Shop all handmade'}</h1>
          <p className="pagehead__sub" data-reveal>{cat ? cat.blurb + '.' : 'Every piece knitted or crocheted by hand, in small batches. Slight variations are part of the charm.'}</p>
        </div>
        <YarnBall className="pagehead__ball" size={120} color="var(--mustard)" />
      </section>

      <section className="container shop">
        <div className="shop__bar">
          <div className="chips" role="tablist" aria-label="Filter by category">
            <button role="tab" aria-selected={!c} className={!c ? 'is-on' : ''} onClick={() => set('c', '')}>All</button>
            {CATEGORIES.map((x) => (
              <button role="tab" aria-selected={c === x.id} key={x.id} className={c === x.id ? 'is-on' : ''} style={{ '--c': x.color }} onClick={() => set('c', x.id)}>{x.name}</button>
            ))}
          </div>
          <label className="select">
            <span>Sort</span>
            <select value={sort} onChange={(e) => set('sort', e.target.value === 'featured' ? '' : e.target.value)}>
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
        </div>
        <p className="muted small shop__count">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
        <div className="grid grid--products" ref={grid}>
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </div>
  )
}
