import { FEATURED_SKILLS } from '../../data/skills'

export function Chip({ label }: { label: string }) {
  return <span className={FEATURED_SKILLS.includes(label) ? 'chip hl' : 'chip'}>{label}</span>
}
