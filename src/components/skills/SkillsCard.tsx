import { Card } from '../ui/Card'
import { SkillStrip } from './SkillStrip'

export function SkillsCard() {
  return (
    <Card className="c-skill">
      <div className="k" style={{ padding: '0 28px' }}>Toolbox</div>
      <SkillStrip />
      <SkillStrip reverse />
    </Card>
  )
}
