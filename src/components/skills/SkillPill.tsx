import { FEATURED_SKILLS } from '../../data/skills'

export function SkillPill({ name }: { name: string }) {
  return <span className={FEATURED_SKILLS.includes(name) ? 'pill hl' : 'pill'}>{name}</span>
}
