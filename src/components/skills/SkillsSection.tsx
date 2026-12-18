import { SectionTitle } from '../ui/SectionTitle'
import { SkillGroupCard } from './SkillGroupCard'
import { SKILL_GROUPS } from '../../data/skills'

export function SkillsSection() {
  return (
    <section id="skills" className="wrap section">
      <SectionTitle kicker="Toolbox" title="What I work with" intro="The lime chips are the tools I reach for every day." />
      <div className="skills">
        {SKILL_GROUPS.map((g) => <SkillGroupCard key={g.title} group={g} />)}
      </div>
    </section>
  )
}
