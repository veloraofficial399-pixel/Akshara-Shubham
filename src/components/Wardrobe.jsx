import { wedding } from '../data/wedding.js'
import Modal from './Modal.jsx'

export default function Wardrobe({ onClose }) {
  return (
    <Modal label="Wardrobe planner" onClose={onClose}>
      <div className="sheet">
        <h3 className="script">Wardrobe Planner</h3>
        <p className="sheet-sub">{wedding.dates}</p>
        {wedding.wardrobe.map((d) => (
          <section key={d.day}>
            <h4>{d.day}</h4>
            {d.looks.map((l) => (
              <article key={l.name} className="look">
                <img src={`/art/wear-${l.art}.webp`} alt={`Outfit ideas for ${l.name}`} />
                <div>
                  <h5>{l.name}</h5>
                  <p className="look-theme">{l.theme}</p>
                  <p className="look-dots" aria-hidden="true">{l.colors.map((c) => <i key={c} style={{ background: c }} />)}</p>
                  <p><b>Her</b> {l.her}</p>
                  <p><b>Him</b> {l.him}</p>
                </div>
              </article>
            ))}
          </section>
        ))}
        <p className="sheet-end">Dress up and celebrate with us.</p>
      </div>
    </Modal>
  )
}
