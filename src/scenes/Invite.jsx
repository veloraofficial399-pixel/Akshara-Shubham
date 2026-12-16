import { wedding } from '../data/wedding.js'

const Person = ({ name, family }) => (
  <>
    <h2 className="script">{name}{family.title && <small> ({family.title})</small>}</h2>
    {[family.grand, family.child].map(([role, names]) => (
      <p className="fam" key={role}><i>{role}</i>{names}</p>
    ))}
  </>
)

export default function Invite() {
  return (
    <section className="scene melt invite">
      <img className="bg" src="/art/invite-tall.webp" alt="" width="864" height="1920" loading="lazy" />
      <div className="invite-in rv">
        <img src="/art/ganesh.webp" alt="Lord Ganesha" width="420" height="665" loading="lazy" />
        <p className="shlok" lang="sa">॥ श्री गणेशाय नमः ॥</p>
        <p>With joy in our hearts, we invite you to celebrate the wedding of</p>
        <Person name={wedding.groom} family={wedding.groomFamily} />
        <span className="amp script">&amp;</span>
        <Person name={wedding.bride} family={wedding.brideFamily} />
        <p className="invite-date">{wedding.dates}</p>
      </div>
    </section>
  )
}
