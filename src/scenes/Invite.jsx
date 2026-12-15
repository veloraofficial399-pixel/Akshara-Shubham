import { wedding } from '../data/wedding.js'

export default function Invite() {
  return (
    <section className="scene full melt invite">
      <img className="bg" src="/art/invite-bg.webp" alt="" width="864" height="1536" loading="lazy" />
      <div className="invite-in rv">
        <img src="/art/ganesh.webp" alt="Lord Ganesha" width="420" height="665" loading="lazy" />
        <p className="shlok" lang="sa">॥ श्री गणेशाय नमः ॥</p>
        <p>With joy in our hearts, we invite you to celebrate the wedding of</p>
        <h2 className="script">{wedding.bride}</h2>
        {wedding.brideFamily && <p className="fam">{wedding.brideFamily}</p>}
        <span className="amp script">&amp;</span>
        <h2 className="script">{wedding.groom}</h2>
        {wedding.groomFamily && <p className="fam">{wedding.groomFamily}</p>}
        <p className="invite-date">{wedding.dates}</p>
        {wedding.venue.name && <p>{wedding.venue.name}{wedding.venue.address && `, ${wedding.venue.address}`}</p>}
      </div>
    </section>
  )
}
