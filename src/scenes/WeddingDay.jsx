import { wedding } from '../data/wedding.js'
import EventText from '../components/EventText.jsx'

export default function WeddingDay() {
  const e = wedding.events
  return (
    <section className="scene wday">
      <img className="toran" src="/art/toran.webp" alt="" width="1200" height="485" loading="lazy" />
      <EventText event={e.wedding} className="wday-head" />

      <div className="row">
        <img className="mukut rv" src="/art/mukut.webp" alt="Illustration of a golden mukut and turban on a tray" width="760" height="668" loading="lazy" />
        <EventText event={e.mukut} className="small" />
      </div>

      <EventText event={e.baarat} className="small baarat-text" />
      <div className="parade rv" role="img" aria-label="Illustration of the groom on a white horse with dhol players and dancers">
        <img className="p-dhol" src="/art/dhol.webp" alt="" width="457" height="663" loading="lazy" />
        <img className="p-horse" src="/art/horse.webp" alt="" width="399" height="942" loading="lazy" />
        <img className="p-dance" src="/art/dancers.webp" alt="" width="444" height="687" loading="lazy" />
      </div>

      <div className="phere">
        <img className="bg" src="/art/wedding-bg.webp" alt="" width="864" height="1536" loading="lazy" />
        <EventText event={e.varmala} className="small" />
        <img className="mandap" src="/art/phere.webp" alt="Illustration of the couple taking their pheras around the sacred fire" width="900" height="1084" loading="lazy" />
        <span className="fire" />
      </div>
    </section>
  )
}
