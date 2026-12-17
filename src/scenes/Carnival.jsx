import { wedding } from '../data/wedding.js'
import EventText from '../components/EventText.jsx'

export default function Carnival() {
  return (
    <section className="scene full melt carnival">
      <img className="bg" src="/art/carnival-dusk.webp" alt="" width="864" height="1536" loading="lazy" />
      {['pink', 'lilac', 'mint'].map((c) => (
        <img key={c} className={`air air-${c}`} src={`/art/balloon-${c}.webp`} alt="" width="300" height="532" loading="lazy" />
      ))}
      <EventText event={wedding.events.carnival} />
      <img className="stroll" src="/art/carnival-bridal.webp" alt="Illustration of the couple in pastel bridal lehenga and sherwani" width="820" height="1176" loading="lazy" />
    </section>
  )
}
