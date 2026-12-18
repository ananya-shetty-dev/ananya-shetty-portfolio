import type { Job } from '../../types'

interface JobItemProps {
  job: Job
  open: boolean
  onToggle: () => void
}

export function JobItem({ job, open, onToggle }: JobItemProps) {
  return (
    <div className={open ? 'job o' : 'job'}>
      <button aria-expanded={open} onClick={onToggle}>
        <h3>{job.company} · {job.role}</h3>
        <span className="d">{job.period}</span>
      </button>
      {open && <ul>{job.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
    </div>
  )
}
