import type { Project } from '../../types'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'

export function ProjectCard({ project }: { project: Project }) {
  const { company, period, title, summary, metric, highlights, stack } = project
  return (
    <Card className="proj">
      <div className="proj-top">
        <div>
          <div className="co">{company} · {period}</div>
          <h3>{title}</h3>
        </div>
        {metric && <div className="metric"><strong>{metric.value}</strong><span>{metric.label}</span></div>}
      </div>
      <p>{summary}</p>
      <ul>{highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <div className="chips">{stack.map((s) => <Chip key={s} label={s} />)}</div>
    </Card>
  )
}
