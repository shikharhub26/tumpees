import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../motion'

/**
 * Autoplaying looped video that falls back to a poster if the file is missing,
 * and only plays while on screen.
 */
export function LoopVideo({ src, poster, className = '', label }) {
  const ref = useRef(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.15 })
    io.observe(v)
    return () => io.disconnect()
  }, [failed])
  if (failed) return <img className={className} src={poster} alt={label || ''} />
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      onError={() => setFailed(true)}
    />
  )
}

/**
 * "Photo film": a cinematic slideshow built in code from the brand's own photos —
 * slow Ken-Burns push/pan per shot, soft cross-dissolves and caption lines, looping like a video.
 */
export function PhotoFilm({ shots, className = '', duration = 4.2 }) {
  const root = useRef(null)
  const [i, setI] = useState(0)
  useLayoutEffect(() => {
    const frames = root.current.querySelectorAll('.film__shot')
    const caps = root.current.querySelectorAll('.film__cap')
    if (reduced()) { gsap.set(frames[0], { opacity: 1 }); return }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 })
      frames.forEach((f, k) => {
        const s = shots[k]
        const img = f.querySelector('img')
        const dir = k % 2 ? 1 : -1
        tl.call(() => setI(k), null, k * duration)
        tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: 'power2.inOut' }, k * duration)
        tl.fromTo(img, { scale: s.zoomOut ? 1.25 : 1.05, xPercent: dir * 3 }, { scale: s.zoomOut ? 1.05 : 1.22, xPercent: -dir * 3, duration: duration + 1.2, ease: 'none' }, k * duration)
        if (caps[k]) tl.fromTo(caps[k], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, k * duration + 0.5).to(caps[k], { opacity: 0, y: -12, duration: 0.5 }, (k + 1) * duration - 0.2)
        tl.to(f, { opacity: 0, duration: 1.1, ease: 'power2.inOut' }, (k + 1) * duration)
      })
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className={`film ${className}`} ref={root} role="img" aria-label={shots.map((s) => s.caption).filter(Boolean).join('. ')}>
      {shots.map((s, k) => (
        <div className="film__shot" key={k}>
          <img src={s.src} alt="" style={{ objectPosition: s.pos || 'center' }} />
          {s.caption && <div className="film__cap">{s.caption}</div>}
        </div>
      ))}
      <div className="film__grain" />
      <div className="film__progress">
        {shots.map((_, k) => <i key={k} className={k === i ? 'is-on' : k < i ? 'is-done' : ''} style={{ '--d': duration + 's' }} />)}
      </div>
    </div>
  )
}

/** Infinite marquee, speed follows scroll velocity */
export function Marquee({ children, speed = 40, reverse = false, className = '' }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (reduced()) return
    const el = ref.current
    const track = el.querySelector('.marquee__track')
    const tween = gsap.fromTo(track, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, ease: 'none', duration: speed, repeat: -1 })
    let last = window.scrollY
    const onScroll = () => {
      const v = Math.min(4, Math.abs(window.scrollY - last) / 8)
      last = window.scrollY
      gsap.to(tween, { timeScale: 1 + v, duration: 0.2, overwrite: true, onComplete: () => gsap.to(tween, { timeScale: 1, duration: 1 }) })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { tween.kill(); window.removeEventListener('scroll', onScroll) }
  }, [speed, reverse])
  return (
    <div className={`marquee ${className}`} ref={ref}>
      <div className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true">{children}</div>
      </div>
    </div>
  )
}

/** Button that leans toward the cursor */
export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduced() || !window.matchMedia('(pointer:fine)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength, duration: 0.4, ease: 'power3.out' })
    }
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [strength])
  return <span className="magnetic" ref={ref}>{children}</span>
}
