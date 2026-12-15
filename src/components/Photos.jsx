import { wedding } from '../data/wedding.js'
import Modal from './Modal.jsx'

export default function Photos({ onClose }) {
  // Swipe on phones; tapping a photo also moves to the next one.
  const next = (e) => {
    const reel = e.currentTarget.parentElement
    const last = reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 4
    reel.scrollTo({ left: last ? 0 : reel.scrollLeft + reel.clientWidth, behavior: 'smooth' })
  }
  return (
    <Modal label="Photos of the couple" onClose={onClose}>
      <div className="reel">
        {wedding.photos.map((src, i) => (
          <figure key={src} className="polaroid" onClick={next}>
            <img src={src} width="800" height="1000" alt={`${wedding.bride} and ${wedding.groom}, photo ${i + 1}`} />
            <figcaption>{wedding.bride} &amp; {wedding.groom}</figcaption>
          </figure>
        ))}
      </div>
      <p className="reel-hint">Swipe or tap for more</p>
    </Modal>
  )
}
