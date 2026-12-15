import { useCallback, useEffect, useState } from 'react'
import Opening from './scenes/Opening.jsx'
import Hero from './scenes/Hero.jsx'
import Invite from './scenes/Invite.jsx'
import Sangeet from './scenes/Sangeet.jsx'
import BhogLunch from './scenes/BhogLunch.jsx'
import Carnival from './scenes/Carnival.jsx'
import WeddingDay from './scenes/WeddingDay.jsx'
import Gala from './scenes/Gala.jsx'
import Closing from './scenes/Closing.jsx'
import Countdown from './components/Countdown.jsx'
import TapTable from './components/TapTable.jsx'
import Petals from './components/Petals.jsx'
import { MusicButton, useMusic } from './components/Music.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)
  const music = useMusic()

  useEffect(() => {
    document.documentElement.classList.toggle('locked', !opened)
    if (!opened) window.scrollTo(0, 0)
  }, [opened])

  // Reveal text and art as each scene scrolls in, and only run motion on scenes near the screen.
  useEffect(() => {
    if (!opened) return
    const seen = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), seen.unobserve(e.target))),
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    )
    const live = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)), {
      rootMargin: '10% 0px',
    })
    document.querySelectorAll('.rv').forEach((n) => seen.observe(n))
    document.querySelectorAll('.scene').forEach((n) => live.observe(n))
    return () => (seen.disconnect(), live.disconnect())
  }, [opened])

  const onOpened = useCallback(() => setOpened(true), [])

  return (
    <>
      <main className="card" aria-hidden={!opened}>
        <Hero />
        <Invite />
        <Sangeet />
        <BhogLunch />
        <Carnival />
        <WeddingDay />
        <Gala />
        <Countdown />
        <TapTable music={music} />
        <Closing />
      </main>
      {opened && <Petals />}
      {opened && <MusicButton music={music} />}
      {!opened && <Opening onTap={music.play} onOpened={onOpened} />}
    </>
  )
}
