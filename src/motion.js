import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis
export function initSmoothScroll() {
  if (lenis || reduced()) return lenis
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}
export const getLenis = () => lenis
export const stopScroll = (stop) => (stop ? lenis?.stop() : lenis?.start())

/**
 * Generic scroll animations for a page root:
 *  [data-reveal]          fade + rise on enter (data-reveal="left|right|scale" variants)
 *  [data-stagger] > *     children rise in sequence
 *  [data-parallax="0.2"]  moves at a different speed while scrolling
 *  [data-draw] path       SVG stroke draws as you scroll
 *  [data-count]           number counts up
 */
export function usePageMotion(rootRef, deps = []) {
  useLayoutEffect(() => {
    if (!rootRef.current) return
    const ctx = gsap.context(() => {
      if (reduced()) return
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const v = el.dataset.reveal
        const from = { opacity: 0, y: 50 }
        if (v === 'left') Object.assign(from, { x: -60, y: 0 })
        if (v === 'right') Object.assign(from, { x: 60, y: 0 })
        if (v === 'scale') Object.assign(from, { scale: 0.88, y: 20 })
        gsap.from(el, { ...from, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
      })
      gsap.utils.toArray('[data-stagger]').forEach((el) => {
        gsap.from(el.children, {
          opacity: 0, y: 60, rotate: () => gsap.utils.random(-3, 3), duration: 1, ease: 'expo.out', stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const s = parseFloat(el.dataset.parallax) || 0.2
        gsap.fromTo(el, { yPercent: -s * 50 }, { yPercent: s * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.utils.toArray('[data-draw]').forEach((path) => {
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
        gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: path.closest('section') || path, start: 'top 75%', end: 'bottom 60%', scrub: 1 } })
      })
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = parseFloat(el.dataset.count)
        const o = { v: 0 }
        gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-IN')) })
      })
    }, rootRef)
    requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export { gsap, ScrollTrigger }
