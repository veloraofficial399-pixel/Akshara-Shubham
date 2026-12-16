import { wedding } from '../data/wedding.js'
import { MapLink } from './EventText.jsx'
import Modal from './Modal.jsx'

export default function Venues({ onClose }) {
  return (
    <Modal label="Venues" onClose={onClose}>
      <div className="sheet venues">
        <h3 className="script">The Venues</h3>
        {wedding.venues.map((v) => (
          <section key={v.name}>
            <h5>{v.name}</h5>
            <p>{v.functions}</p>
            <MapLink venue={v} />
          </section>
        ))}
      </div>
    </Modal>
  )
}
