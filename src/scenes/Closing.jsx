import { wedding } from '../data/wedding.js'
import Monogram from '../components/Monogram.jsx'

export default function Closing() {
  return (
    <section className="scene full melt closing">
      <img className="bg" src="/art/closing-bg.webp" alt="" width="864" height="1536" loading="lazy" />
      <div className="closing-in rv">
        <Monogram />
        <p>Your presence is the blessing we look forward to most</p>
        <p className="closing-love">With warm regards</p>
        <h2>{wedding.regards[0]}<small className="script">&amp;</small>{wedding.regards[1]}</h2>
      </div>
      <p className="credit">
        Crafted by{' '}
        <a href="https://velora-invitations.velorain.workers.dev/templates" target="_blank" rel="noopener noreferrer">Velora</a>
      </p>
    </section>
  )
}
