import { Count } from '../ui/Count'

interface StatNumberProps {
  value: number
  suffix: string
  label: string
}

export function StatNumber({ value, suffix, label }: StatNumberProps) {
  return (
    <div>
      <div className="big"><Count to={value} suffix={suffix} /></div>
      <small>{label}</small>
    </div>
  )
}
