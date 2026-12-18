import { ButtonLink } from '../ui/Button'

export function Hero() {
  return (
    <div className="wrap hero" id="hero">
      <div className="hello"><b />Software engineer · Seattle</div>
      <h1>Interfaces that feel <em>effortless.</em></h1>
      <p className="sub">
        I’m Ananya Shetty, a software engineer. Nine years across the stack: React and TypeScript interfaces, Rails and Ruby services, and the CI/CD behind every release of Microsoft and Google extensions and add-ins.
      </p>
      <ButtonLink href="#projects">See my work</ButtonLink>
      <ButtonLink href="#demo" variant="ghost">Try the demo</ButtonLink>
    </div>
  )
}
