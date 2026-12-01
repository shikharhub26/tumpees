import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct, BRAND } from './data/products'

const CartCtx = createContext(null)
const KEY = 'tumpees-cart-v1'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
  })
  const [open, setOpen] = useState(false)
  const [bump, setBump] = useState(0)

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])

  const add = (id, color, size, qty = 1) => {
    const key = [id, color, size].join('|')
    setItems((cur) => {
      const found = cur.find((i) => i.key === key)
      if (found) return cur.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...cur, { key, id, color, size, qty }]
    })
    setBump((b) => b + 1)
    setOpen(true)
  }
  const setQty = (key, qty) =>
    setItems((cur) => (qty <= 0 ? cur.filter((i) => i.key !== key) : cur.map((i) => (i.key === key ? { ...i, qty } : i))))
  const remove = (key) => setItems((cur) => cur.filter((i) => i.key !== key))
  const clear = () => setItems([])

  const lines = useMemo(
    () =>
      items
        .map((i) => {
          const p = getProduct(i.id)
          if (!p) return null
          const c = p.colors.find((c) => c.name === i.color) || p.colors[0]
          return { ...i, product: p, image: c.images[0], lineTotal: p.price * i.qty }
        })
        .filter(Boolean),
    [items]
  )
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0)
  const shipping = subtotal === 0 || subtotal >= BRAND.freeShippingOver ? 0 : BRAND.shippingFee
  const total = subtotal + shipping

  return (
    <CartCtx.Provider value={{ lines, count, subtotal, shipping, total, add, setQty, remove, clear, open, setOpen, bump }}>
      {children}
    </CartCtx.Provider>
  )
}

export const useCart = () => useContext(CartCtx)
