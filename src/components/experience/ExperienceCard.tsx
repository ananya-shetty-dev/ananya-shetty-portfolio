import { useState } from 'react'
import { Card } from '../ui/Card'
import { SectionHeading } from '../ui/SectionHeading'
import { JobItem } from './JobItem'
import { JOBS } from '../../data/jobs'

export function ExperienceCard() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <Card className="c-time" id="work">
      <SectionHeading kicker="Experience" title="Where I’ve worked" />
      <div className="tl">
        {JOBS.map((job, i) => (
          <JobItem
            key={job.company}
            job={job}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </Card>
  )
}
