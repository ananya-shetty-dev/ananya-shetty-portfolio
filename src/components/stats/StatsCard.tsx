import { Card } from '../ui/Card'
import { StatNumber } from './StatNumber'

export function StatsCard() {
  return (
    <Card className="c-stat">
      <div className="k">People using what I built</div>
      <div className="pair">
        <StatNumber value={40} suffix="K" label="Extension users" />
        <StatNumber value={25} suffix="K" label="Outlook add-in users" />
      </div>
      <p style={{ color: 'rgba(255,255,255,.8)', margin: '18px 0 0' }}>
        Plus a learning app for 400,000+ employees at Accenture.
      </p>
    </Card>
  )
}
