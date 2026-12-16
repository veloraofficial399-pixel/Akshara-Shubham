import { wedding } from '../data/wedding.js'

export default function Monogram({ className = '' }) {
  return (
    <span className={`mono ${className}`}>
      <img src="/art/monogram.webp" width="760" height="797" alt="Monogram of Akshara and Shubham" />
      <b>{wedding.groom} &amp; {wedding.bride}</b>
    </span>
  )
}
