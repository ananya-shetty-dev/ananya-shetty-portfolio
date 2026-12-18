import { useInView } from '../../hooks/useInView'
import { useCountUp } from '../../hooks/useCountUp'

interface CountProps {
  to: number
  suffix?: string
}

export function Count({ to, suffix = '' }: CountProps) {
  const [ref, seen] = useInView<HTMLSpanElement>()
  const value = useCountUp(to, seen)
  return <span ref={ref}>{value}{suffix}</span>
}
