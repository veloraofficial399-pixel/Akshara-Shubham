import { useState } from 'react'
import { wedding } from '../data/wedding.js'
import Modal from './Modal.jsx'

const E = wedding.events
const FUNCTIONS = [
  `${E.sangeet.title}, 25 Jan`,
  `${E.bhog.title} & ${E.lunch.title}, 26 Jan`,
  `${E.carnival.title}, 26 Jan`,
  'Wedding ceremonies, 27 Jan',
  `${E.gala.title}, 27 Jan`,
]

export function rsvpLink({ name, guests, coming, picks }) {
  const lines = [`RSVP for the wedding of ${wedding.groom} & ${wedding.bride}`, `Name: ${name}`]
  if (coming) lines.push(`Attending: Yes`, `Guests: ${guests}`, `Functions: ${picks.join('; ') || 'To be confirmed'}`)
  else lines.push('Attending: Sorry, we cannot make it. Sending our love and blessings.')
  return `https://wa.me/${wedding.rsvpNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}

export default function Rsvp({ onClose }) {
  const [name, setName] = useState('')
  const [guests, setGuests] = useState(2)
  const [coming, setComing] = useState(true)
  const [picks, setPicks] = useState(FUNCTIONS)
  const flip = (f) => setPicks((p) => FUNCTIONS.filter((x) => (x === f ? !p.includes(x) : p.includes(x))))
  const send = (e) => {
    e.preventDefault()
    window.open(rsvpLink({ name: name.trim(), guests, coming, picks }), '_blank', 'noopener')
  }
  return (
    <Modal label="RSVP" onClose={onClose}>
      <form className="letter" onSubmit={send}>
        <h3 className="script">Will you join us?</h3>
        <label>
          Your name
          <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} autoComplete="name" />
        </label>
        <div className="choice" role="group" aria-label="Attending">
          <button type="button" aria-pressed={coming} onClick={() => setComing(true)}>Joyfully, yes</button>
          <button type="button" aria-pressed={!coming} onClick={() => setComing(false)}>Sorry, can’t</button>
        </div>
        {coming && (
          <>
            <div className="stepper">
              <span>Guests</span>
              <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</button>
              <b aria-live="polite">{guests}</b>
              <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(20, g + 1))}>+</button>
            </div>
            <div className="chips" role="group" aria-label="Functions you will attend">
              {FUNCTIONS.map((f) => (
                <button type="button" key={f} aria-pressed={picks.includes(f)} onClick={() => flip(f)}>{f}</button>
              ))}
            </div>
          </>
        )}
        <button className="send" type="submit">Send on WhatsApp</button>
      </form>
    </Modal>
  )
}
