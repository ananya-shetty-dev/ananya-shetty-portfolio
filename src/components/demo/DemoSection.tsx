import { SectionTitle } from '../ui/SectionTitle'
import { LoadTimeCard } from '../performance/LoadTimeCard'
import { StatsCard } from '../stats/StatsCard'
import { TaskDemoCard } from '../tasks/TaskDemoCard'

export function DemoSection() {
  return (
    <section id="demo" className="wrap section">
      <SectionTitle
        kicker="Hands-on"
        title="Proof, in motion"
        intro="Replay the Extension speedup and try the kind of bulk edit I built for Salesloft."
      />
      <div className="bento">
        <LoadTimeCard />
        <StatsCard />
        <TaskDemoCard />
      </div>
    </section>
  )
}
