import { useEffect, useRef } from 'react'

const COLORS = ['#f3c3c4', '#f8dcd6', '#fff6ea', '#eeb0b4']

export default function Petals() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current
    const g = c.getContext('2d')
    let w, h, raf
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2)
      w = c.clientWidth
      h = c.clientHeight
      c.width = w * d
      c.height = h * d
      g.setTransform(d, 0, 0, d, 0, 0)
    }
    size()
    // Petals stay in the outer margins so they never sit on names, dates or faces.
    const make = (top) => ({
      x: Math.random() * w * 0.13 + (Math.random() < 0.5 ? 0 : w * 0.87),
      y: top ? -20 : Math.random() * h,
      r: 3 + Math.random() * 4,
      v: 0.25 + Math.random() * 0.5,
      p: Math.random() * 6.3,
      a: Math.random() * 6.3,
      s: (Math.random() - 0.5) * 0.02,
      c: COLORS[(Math.random() * COLORS.length) | 0],
    })
    const ps = Array.from({ length: 10 }, () => make(false))
    const tick = () => {
      g.clearRect(0, 0, w, h)
      ps.forEach((q, i) => {
        q.y += q.v
        q.p += 0.012
        q.a += q.s
        q.x += Math.sin(q.p) * 0.22
        if (q.y > h + 20) ps[i] = make(true)
        g.save()
        g.translate(q.x, q.y)
        g.rotate(q.a)
        g.scale(1, 0.55 + 0.35 * Math.sin(q.p * 1.7))
        g.globalAlpha = 0.8
        g.fillStyle = q.c
        g.beginPath()
        g.moveTo(0, -q.r * 1.3)
        g.bezierCurveTo(q.r * 1.3, -q.r, q.r, q.r, 0, q.r * 1.4)
        g.bezierCurveTo(-q.r, q.r, -q.r * 1.3, -q.r, 0, -q.r * 1.3)
        g.fill()
        g.restore()
      })
      raf = requestAnimationFrame(tick)
    }
    tick()
    addEventListener('resize', size)
    return () => (cancelAnimationFrame(raf), removeEventListener('resize', size))
  }, [])
  return <canvas ref={ref} className="petals" aria-hidden="true" />
}
