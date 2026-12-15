import { wedding } from '../data/wedding.js'

export default function Closing() {
  return (
    <section className="scene full melt closing">
      <img className="bg" src="/art/closing-bg.webp" alt="" width="864" height="1536" loading="lazy" />
      <div className="closing-in rv">
        <p>Your presence is the blessing we look forward to most</p>
        <p className="closing-love">With love</p>
        <h2 className="script">{wedding.bride}<small>&amp;</small>{wedding.groom}</h2>
        {wedding.closingFamilies && <p className="fam">{wedding.closingFamilies}</p>}
      </div>
      <p className="credit">
        Crafted by{' '}
        <a href="https://velora-invitations.velorain.workers.dev/templates" target="_blank" rel="noopener noreferrer">Velora</a>
      </p>
    </section>
  )
}
