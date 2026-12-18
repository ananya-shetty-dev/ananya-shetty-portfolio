import { SectionTitle } from '../ui/SectionTitle'
import { ProjectCard } from './ProjectCard'
import { PROJECTS } from '../../data/projects'

export function ProjectsSection() {
  return (
    <section id="projects" className="wrap section first">
      <SectionTitle
        kicker="Selected work"
        title="Things I’ve shipped"
        intro="Projects from my work at Salesloft, Clari and Groove, from the interface down to the release pipeline."
      />
      <div className="projects">
        {PROJECTS.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>
    </section>
  )
}
