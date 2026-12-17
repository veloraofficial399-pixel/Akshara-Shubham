import { useCallback, useState } from 'react'
import { wedding } from '../data/wedding.js'
import Story from './Story.jsx'
import Wardrobe from './Wardrobe.jsx'
import Venues from './Venues.jsx'
import Rsvp from './Rsvp.jsx'

const POPUPS = { story: Story, wardrobe: Wardrobe, venues: Venues, rsvp: Rsvp }

export default function TapTable({ music }) {
  const [open, setOpen] = useState(null)
  const [chapter, setChapter] = useState(0)
  const openChapter = (i) => (setChapter(i), setOpen('story'))
  const close = useCallback(() => setOpen(null), [])
  const Popup = POPUPS[open]
  return (
    <section className="scene table">
      <p className="table-hint rv">Tap each keepsake to open it</p>

      <div className="chapters">
        <h2 className="script rv">Our Story</h2>
        {wedding.story.map((p, i) => (
          <button key={p.title} className="chapter rv" onClick={() => openChapter(i)}>
            <span className="snap">
              <img src={`/story/${p.photos[0]}.webp`} alt="" loading="lazy" width="720" height="900" />
              <b>{p.title}</b>
            </span>
          </button>
        ))}
        <p className="scroll-cue rv">Scroll down<i aria-hidden="true" /></p>
      </div>

      <button className="keep keep-wear rv" onClick={() => setOpen('wardrobe')}>
        <span className="clip">
          <b>Wardrobe<br />Planner</b>
          <img src="/art/wear-sangeet.webp" alt="" loading="lazy" width="420" height="765" />
        </span>
        <span className="keep-label">What to wear</span>
      </button>

      <button className="keep keep-music rv" onClick={music.toggle} aria-pressed={music.playing}>
        <img src="/art/gramophone.webp" alt="" loading="lazy" width="436" height="666" />
        {music.playing && <span className="notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>}
        <span className="keep-label">{music.playing ? 'Pause our song' : 'Play our song'}</span>
      </button>

      <button className="keep keep-map rv" onClick={() => setOpen('venues')}>
        <img src="/art/map.webp" alt="" loading="lazy" width="460" height="422" />
        <span className="keep-label">Venues</span>
      </button>

      <button className="keep keep-rsvp rv" onClick={() => setOpen('rsvp')}>
        <img src="/art/letterbox.webp" alt="" loading="lazy" width="420" height="437" />
        <span className="keep-label">RSVP</span>
      </button>

      {Popup && <Popup onClose={close} start={chapter} />}
    </section>
  )
}
