import { useCallback, useEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding.js'

export function useMusic() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const a = new Audio(wedding.music)
    a.loop = true
    a.preload = 'auto'
    a.volume = 0.75
    const on = () => setPlaying(true)
    const off = () => setPlaying(false)
    a.addEventListener('play', on)
    a.addEventListener('pause', off)
    audio.current = a
    // Stop when the guest leaves the tab, carry on when they come back.
    let resume = false
    const vis = () => {
      if (document.hidden) {
        resume = !a.paused
        a.pause()
      } else if (resume) a.play().catch(() => {})
    }
    document.addEventListener('visibilitychange', vis)
    return () => {
      document.removeEventListener('visibilitychange', vis)
      a.pause()
    }
  }, [])

  const play = useCallback(() => audio.current?.play().catch(() => {}), [])
  const toggle = useCallback(() => {
    const a = audio.current
    if (a) a.paused ? a.play().catch(() => {}) : a.pause()
  }, [])
  return { playing, play, toggle }
}

export function MusicButton({ music }) {
  return (
    <div className="dock">
      <button className="music" onClick={music.toggle} aria-label={music.playing ? 'Pause music' : 'Play music'}>
        <span className={music.playing ? 'bars on' : 'bars'}>
          <i /><i /><i /><i />
        </span>
      </button>
    </div>
  )
}
