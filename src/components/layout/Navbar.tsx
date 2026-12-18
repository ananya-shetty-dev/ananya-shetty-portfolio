const LINKS = [
  { href: '#demo', label: 'Demo', hideOnMobile: true },
  { href: '#work', label: 'Work', hideOnMobile: true },
  { href: '#contact', label: 'Contact', hideOnMobile: false },
]

export function Navbar() {
  return (
    <nav className="nav" aria-label="Primary">
      <a href="#top">Ananya</a>
      {LINKS.map((l) => (
        <a key={l.href} href={l.href} className={l.hideOnMobile ? 'x' : undefined}>{l.label}</a>
      ))}
    </nav>
  )
}
