import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

export const BEFORE_SECONDS = 60
export const AFTER_SECONDS = 10
const REPLAY_MS = 6000

export function useLoadRace() {
  const [seconds, setSeconds] = useState(BEFORE_SECONDS)
  const [running, setRunning] = useState(false)
  const frame = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const replay = () => {
    if (prefersReducedMotion()) { setSeconds(BEFORE_SECONDS); return }
    cancelAnimationFrame(frame.current)
    setRunning(true)
    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = Math.min(BEFORE_SECONDS, ((now - start) / REPLAY_MS) * BEFORE_SECONDS)
      setSeconds(elapsed)
      if (elapsed < BEFORE_SECONDS) frame.current = requestAnimationFrame(tick)
      else setRunning(false)
    }
    frame.current = requestAnimationFrame(tick)
  }

  return { seconds, running, replay }
}
