import { useLayoutEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding.js'
import Modal from './Modal.jsx'

const pages = wedding.story

export default function Story({ onClose, start = 0 }) {
  const reel = useRef(null)
  const [at, setAt] = useState(start)
  // Open on the chapter whose photo was tapped.
  useLayoutEffect(() => {
    reel.current.scrollLeft = start * reel.current.clientWidth
  }, [start])
  const go = (i) => reel.current.scrollTo({ left: i * reel.current.clientWidth, behavior: 'smooth' })
  const onScroll = (e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))
  return (
    <Modal label="Our story" onClose={onClose}>
      <div className="book">
        <p className="book-head script">Our Story</p>
        <div className="reel" ref={reel} onScroll={onScroll}>
          {pages.map((p, i) => (
            <section key={p.title} className="page" aria-label={`${i + 1} of ${pages.length}`}>
              <div className={`prints prints-${p.photos.length}`}>
                {p.photos.map((f, n) => (
                  <img key={f} src={`/story/${f}.webp`} width="720" height="900" alt={`${wedding.groom} and ${wedding.bride}, ${p.title}, photo ${n + 1}`} />
                ))}
              </div>
              <h3>{p.title}</h3>
              {p.when && <p className="page-when">{p.when}</p>}
              <p className="page-text">{p.text}</p>
            </section>
          ))}
        </div>
        <nav className="book-nav" aria-label="Story pages">
          <button onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous page">‹</button>
          <span className="dots">{pages.map((p, i) => <i key={p.title} className={i === at ? 'on' : ''} />)}</span>
          <button onClick={() => go(at + 1)} disabled={at === pages.length - 1} aria-label="Next page">›</button>
        </nav>
      </div>
    </Modal>
  )
}
