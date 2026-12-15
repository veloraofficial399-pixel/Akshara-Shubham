import { useEffect, useState } from 'react'
import { wedding } from '../data/wedding.js'

const target = new Date(wedding.countdownTo).getTime()

export default function Countdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const s = Math.max(0, Math.floor((target - now) / 1000))
  const parts = [
    ['Days', Math.floor(s / 86400)],
    ['Hours', Math.floor(s / 3600) % 24],
    ['Minutes', Math.floor(s / 60) % 60],
    ['Seconds', s % 60],
  ]
  return (
    <section className="scene count">
      <div className="rv">
        <h2 className="script">{s ? 'Until we say forever' : 'Our forever has begun'}</h2>
        {s > 0 && (
          <div className="count-row">
            {parts.map(([k, v]) => (
              <div key={k} className="count-cell">
                <b>{String(v).padStart(2, '0')}</b>
                <span>{k}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
