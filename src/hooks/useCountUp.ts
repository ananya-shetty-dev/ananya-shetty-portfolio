import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

export function useCountUp(target: number, active: boolean, durationMs = 1400): number {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    if (prefersReducedMotion()) { setValue(target); return }
    const start = performance.now()
    let id = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs)
      setValue(Math.round(target * (1 - (1 - p) ** 3)))
      if (p < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [active, target, durationMs])
  return value
}
