import { SectionTitle } from '../ui/SectionTitle'
import { CareerRow } from './CareerRow'
import { CAREER } from '../../data/career'

export function CareerSection() {
  return (
    <section id="work" className="wrap section">
      <SectionTitle kicker="Career" title="Where I’ve worked" intro="The short version. The details live in the projects above." />
      <ol className="career">
        {CAREER.map((e) => <CareerRow key={e.company} entry={e} />)}
      </ol>
    </section>
  )
}
