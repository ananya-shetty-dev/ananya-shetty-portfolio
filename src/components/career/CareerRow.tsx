import type { CareerEntry } from '../../types'

export function CareerRow({ entry }: { entry: CareerEntry }) {
  return (
    <li className="career-row">
      <span className="when">{entry.period}</span>
      <div>
        <h3>{entry.company}</h3>
        <div className="role">{entry.role}</div>
      </div>
      <p>{entry.focus}</p>
    </li>
  )
}
