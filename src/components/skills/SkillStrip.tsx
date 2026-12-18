import { SKILLS } from '../../data/skills'
import { SkillPill } from './SkillPill'

export function SkillStrip({ reverse = false }: { reverse?: boolean }) {
  const ordered = reverse ? [...SKILLS].reverse() : SKILLS
  return (
    <div className={reverse ? 'mq r' : 'mq'}>
      <div className="trk">
        {[...ordered, ...ordered].map((name, i) => <SkillPill key={`${name}-${i}`} name={name} />)}
      </div>
    </div>
  )
}
