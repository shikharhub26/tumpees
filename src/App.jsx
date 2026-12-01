import { useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Story from './pages/Story'
import Contact from './pages/Contact'
import Checkout from './pages/Checkout'
import { initSmoothScroll } from './motion'

function NotFound() {
  return (
    <section className="container notfound">
      <h1 className="display">Oops, a dropped stitch!</h1>
      <p>We couldn’t find that page.</p>
      <Link className="btn btn--teal" to="/shop">Back to the shop</Link>
    </section>
  )
}

export default function App() {
  useEffect(() => { initSmoothScroll() }, [])
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/story" element={<Story />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
