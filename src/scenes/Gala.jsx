import { wedding } from '../data/wedding.js'
import EventText from '../components/EventText.jsx'

export default function Gala() {
  return (
    <section className="scene gala">
      <EventText event={wedding.events.gala} className="on-dark" />
      <img className="bg" src="/art/gala-bg.webp" alt="" width="864" height="1536" loading="lazy" />
      <img className="waltz" src="/art/gala-couple.webp" alt="Illustration of the couple dancing at the gala" width="800" height="1128" loading="lazy" />
      <span className="shine" />
    </section>
  )
}
