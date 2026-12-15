import { wedding } from '../data/wedding.js'
import EventText from '../components/EventText.jsx'

export default function Sangeet() {
  return (
    <section className="scene full melt sangeet">
      <img className="bg" src="/art/sangeet-bg.webp" alt="" width="864" height="1536" loading="lazy" />
      <span className="stars" />
      <EventText event={wedding.events.sangeet} className="on-dark" />
      <img className="dance" src="/art/sangeet-couple.webp" alt="Illustration of the couple dancing" width="860" height="1135" loading="lazy" />
    </section>
  )
}
