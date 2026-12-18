import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'
import { Gauge } from './Gauge'
import { AFTER_SECONDS, BEFORE_SECONDS, useLoadRace } from '../../hooks/useLoadRace'

export function LoadTimeCard() {
  const { seconds, running, replay } = useLoadRace()
  return (
    <Card className="c-race">
      <SectionHeading
        kicker="Performance"
        title="Six times faster to load"
        intro="I rebuilt how the Extension loads and fixed the leaks behind its lag. Replay the difference at 10× speed."
      />
      <Gauge label="Before" seconds={Math.min(BEFORE_SECONDS, seconds)} muted />
      <Gauge label="After" seconds={Math.min(AFTER_SECONDS, seconds)} />
      <Button size="sm" onClick={replay} disabled={running}>{running ? 'Running…' : 'Replay'}</Button>
    </Card>
  )
}
