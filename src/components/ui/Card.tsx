import type { PointerEvent, ReactNode } from 'react'

interface CardProps {
  className?: string
  id?: string
  children: ReactNode
}

export function Card({ className = '', id, children }: CardProps) {
  const trackPointer = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }
  return (
    <div className={`card ${className}`} id={id} onPointerMove={trackPointer}>
      {children}
    </div>
  )
}
