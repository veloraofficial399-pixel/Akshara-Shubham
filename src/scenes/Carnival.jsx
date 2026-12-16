import { wedding } from '../data/wedding.js'
import EventText from '../components/EventText.jsx'

const CABINS = ['#e79a97', '#9db48c', '#f0c66c', '#e79a97', '#8fc0c4', '#f0c66c', '#9db48c', '#e79a97', '#8fc0c4', '#f0c66c']

const Cabin = ({ color }) => (
  <svg viewBox="0 0 40 46" aria-hidden="true">
    <path d="M20 0v9" stroke="#b48a3c" strokeWidth="2" />
    <path d="M4 17C6 10 14 8 20 8s14 2 16 9z" fill={color} stroke="#a67c33" strokeWidth="1.2" />
    <path d="M4 17c2 4 5 4 8 0 2 4 6 4 8 0 2 4 6 4 8 0 3 4 6 4 8 0" fill="#fff6e6" stroke="#a67c33" strokeWidth="1" />
    <path d="M7 19v12M33 19v12" stroke="#b48a3c" strokeWidth="1.8" />
    <path d="M4 30h32c0 9-5 14-16 14S4 39 4 30z" fill={color} stroke="#a67c33" strokeWidth="1.2" />
    <path d="M5 34c8 3 22 3 30 0" fill="none" stroke="#fff6e6" strokeWidth="1.6" />
  </svg>
)

export default function Carnival() {
  return (
    <section className="scene full melt carnival">
      <img className="bg" src="/art/carnival-bg.webp" alt="" width="864" height="1536" loading="lazy" />
      <EventText event={wedding.events.carnival} />
      <div className="ferris" role="img" aria-label="Illustration of a ferris wheel">
        <svg className="ferris-legs" viewBox="0 0 100 110" aria-hidden="true">
          <path d="M50 36 22 110M50 36l28 74" stroke="#a67c33" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M50 36 22 110M50 36l28 74" stroke="#f2d9c4" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
        <div className="ferris-wheel">
          <img src="/art/wheel.webp" alt="" width="760" height="756" loading="lazy" />
          {CABINS.map((c, i) => (
            <span key={i} className="arm" style={{ transform: `rotate(${i * 36}deg)` }}>
              <span className="unarm" style={{ transform: `rotate(${-i * 36}deg)` }}>
                <span className="cabin"><Cabin color={c} /></span>
              </span>
            </span>
          ))}
        </div>
      </div>
      <img className="bg front" src="/art/carnival-front.webp" alt="" width="864" height="1536" loading="lazy" />
      <img className="stroll" src="/art/carnival-couple.webp" alt="Illustration of the couple in pastel outfits with balloons" width="760" height="1058" loading="lazy" />
    </section>
  )
}
