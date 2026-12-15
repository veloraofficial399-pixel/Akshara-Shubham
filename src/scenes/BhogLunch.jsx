import { wedding } from '../data/wedding.js'
import EventText from '../components/EventText.jsx'

export default function BhogLunch() {
  const { bhog, lunch } = wedding.events
  return (
    <>
      <section className="scene full melt bhog">
        <img className="bg" src="/art/bhog-bg.webp" alt="" width="864" height="1536" loading="lazy" />
        <EventText event={bhog}>
          <p className="onkar" lang="pa" aria-label="Ik Onkar">ੴ</p>
        </EventText>
      </section>
      <section className="scene lunch">
        <EventText event={lunch} />
        <img className="thali rv" src="/art/thali.webp" alt="Illustration of a festive thali" width="960" height="622" loading="lazy" />
      </section>
    </>
  )
}
