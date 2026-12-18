interface GaugeProps {
  label: string
  seconds: number
  max?: number
  muted?: boolean
}

export function Gauge({ label, seconds, max = 60, muted = false }: GaugeProps) {
  return (
    <div className="gauge">
      <div className="gl"><span>{label}</span><span>{Math.round(seconds)} s</span></div>
      <div className="gt">
        <div className={muted ? 'gf b' : 'gf'} style={{ width: `${(seconds / max) * 100}%` }} />
      </div>
    </div>
  )
}
