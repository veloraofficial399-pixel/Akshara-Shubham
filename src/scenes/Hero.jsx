import { wedding } from '../data/wedding.js'

export default function Hero() {
  return (
    <section className="scene full hero">
      <img className="bg" src="/art/hero-palace.webp" alt="" width="864" height="1536" />
      <span className="fireflies" />
      <img className="pair" src="/art/hero-couple.webp" width="860" height="1212" alt="Illustration of the couple in a palace garden" />
      <h1 className="hero-names script">
        {wedding.groom}
        <small>&amp;</small>
        {wedding.bride}
      </h1>
      <span className="glow g1" /><span className="glow g2" />
    </section>
  )
}
