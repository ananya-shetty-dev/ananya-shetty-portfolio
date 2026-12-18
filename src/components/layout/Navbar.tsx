import { useActiveSection } from '../../hooks/useActiveSection'

const LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'demo', label: 'Demo' },
  { id: 'work', label: 'Career' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

const IDS = LINKS.map((l) => l.id)

export function Navbar() {
  const active = useActiveSection(IDS)
  return (
    <nav className="nav" aria-label="Primary">
      <a href="#top" className="brand">Ananya</a>
      {LINKS.map((l) => (
        <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : undefined} aria-current={active === l.id ? 'true' : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  )
}
