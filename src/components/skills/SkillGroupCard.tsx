import type { SkillGroup } from '../../types'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'

export function SkillGroupCard({ group }: { group: SkillGroup }) {
  return (
    <Card className={`s${group.span ?? 2}`}>
      <h3>{group.title}</h3>
      <div className="chips">{group.items.map((s) => <Chip key={s} label={s} />)}</div>
    </Card>
  )
}
