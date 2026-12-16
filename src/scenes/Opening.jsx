import { useEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding.js'
import Monogram from '../components/Monogram.jsx'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Opening({ onTap, onOpened }) {
  const [ready, setReady] = useState(false)
  const [step, setStep] = useState(0) // 0 closed, 1 opening, 2 leaving
  const timers = useRef([])

  // Show the envelope only when its art is decoded, so nothing pops in on a slow network.
  useEffect(() => {
    let on = true
    const load = (src) => {
      const i = new Image()
      i.src = src
      return i.decode().catch(() => {})
    }
    const go = () => on && setReady(true)
    Promise.all(['/art/opening-bg.webp', '/art/envelope.webp', '/art/seal-lotus.webp', '/art/monogram.webp'].map(load)).then(go)
    const t = setTimeout(go, 6000)
    return () => {
      on = false
      clearTimeout(t)
      timers.current.forEach(clearTimeout)
    }
  }, [])

  const tap = () => {
    if (step || !ready) return
    onTap()
    setStep(1)
    const t = calm() ? [100, 500] : [2900, 3900]
    timers.current = [setTimeout(() => setStep(2), t[0]), setTimeout(onOpened, t[1])]
  }

  return (
    <div className={`cover s${step} ${ready ? 'ready' : ''}`}>
      <button className="cover-in" onClick={tap} aria-label={`Open the wedding invitation of ${wedding.groom} and ${wedding.bride}`}>
        <Monogram className="cover-mono" />
        <span className="env">
          <span className="env-back" />
          <span className="env-card">
            <em>{wedding.groom}</em>
            <small>&amp;</small>
            <em>{wedding.bride}</em>
            <i>{wedding.dates}</i>
          </span>
          <span className="env-front" />
          <span className="env-flap">
            <span className="env-flap-out" />
            <span className="env-flap-in" />
          </span>
          <span className="env-seal"><i /><i /></span>
        </span>
        <span className="cover-hint">Tap to open</span>
      </button>
    </div>
  )
}
