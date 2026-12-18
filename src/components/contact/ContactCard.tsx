import { Card } from '../ui/Card'
import { ButtonLink } from '../ui/Button'

export function ContactCard() {
  return (
    <Card className="c-end" id="contact">
      <h2 className="serif">Let’s build something calm.</h2>
      <p>Open to frontend roles where React, TypeScript and performance matter.</p>
      <ButtonLink href="mailto:ananyashetty994@gmail.com">Email me</ButtonLink>
      <ButtonLink href="https://linkedin.com/in/ananyashetty157" variant="ghost">LinkedIn</ButtonLink>
    </Card>
  )
}
