import { ButtonLink } from '../ui/Button'

export function Hero() {
  return (
    <div className="wrap hero">
      <div className="hello"><b />Frontend engineer · Seattle</div>
      <h1>Interfaces that feel <em>effortless.</em></h1>
      <p className="sub">
        I’m Ananya Shetty. Nine years in software, four of them building React and TypeScript products for enterprise teams.
      </p>
      <ButtonLink href="#demo">Try the demo</ButtonLink>
      <ButtonLink href="#contact" variant="ghost">Say hello</ButtonLink>
    </div>
  )
}
