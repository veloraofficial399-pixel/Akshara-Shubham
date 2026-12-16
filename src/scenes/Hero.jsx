import { wedding } from '../data/wedding.js'

export default function Hero() {
  return (
    <section className="scene full hero">
      <img className="bg" src="/art/hero-bg.webp" alt="" width="864" height="1536" />
      <img
        className="swing"
        src="/art/swing.webp"
        width="864"
        height="1880"
        alt="Illustration of the couple sitting on a flower swing"
      />
      <h1 className="hero-names script">
        {wedding.groom}
        <small>&amp;</small>
        {wedding.bride}
      </h1>
      <span className="glow g1" /><span className="glow g2" />
    </section>
  )
}
