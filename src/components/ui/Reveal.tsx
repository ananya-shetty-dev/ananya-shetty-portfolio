import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

export function Reveal({ children }: { children: ReactNode }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.08)
  return <div ref={ref} className={seen ? 'reveal in' : 'reveal'}>{children}</div>
}
