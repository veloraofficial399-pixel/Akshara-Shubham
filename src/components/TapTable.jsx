import { useCallback, useState } from 'react'
import { wedding } from '../data/wedding.js'
import Photos from './Photos.jsx'
import Rsvp from './Rsvp.jsx'

export default function TapTable({ music }) {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const { photos, venue } = wedding
  return (
    <section className="scene table">
      <p className="table-hint rv">Tap each keepsake to open it</p>

      <button className="keep keep-photos rv" onClick={() => setOpen('photos')}>
        <span className="stack">
          {[2, 1, 0].map((i) => (
            <img key={i} className={`snap snap-${i}`} src={photos[i]} alt="" loading="lazy" width="800" height="1000" />
          ))}
        </span>
        <span className="keep-label">Our moments</span>
      </button>

      <button className="keep keep-music rv" onClick={music.toggle} aria-pressed={music.playing}>
        <img src="/art/gramophone.webp" alt="" loading="lazy" width="436" height="666" />
        {music.playing && <span className="notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>}
        <span className="keep-label">{music.playing ? 'Pause our song' : 'Play our song'}</span>
      </button>

      <button className="keep keep-rsvp rv" onClick={() => setOpen('rsvp')}>
        <img src="/art/letterbox.webp" alt="" loading="lazy" width="420" height="437" />
        <span className="keep-label">RSVP</span>
      </button>

      {venue.map && (
        <a className="keep keep-map rv" href={venue.map} target="_blank" rel="noopener noreferrer">
          <img src="/art/map.webp" alt="" loading="lazy" width="460" height="422" />
          <span className="keep-label">{venue.name || 'Venue'}</span>
        </a>
      )}

      {open === 'photos' && <Photos onClose={close} />}
      {open === 'rsvp' && <Rsvp onClose={close} />}
    </section>
  )
}
