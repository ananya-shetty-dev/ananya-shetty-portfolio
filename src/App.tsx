import { Orbs } from './components/layout/Orbs'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/hero/Hero'
import { ProjectsSection } from './components/projects/ProjectsSection'
import { DemoSection } from './components/demo/DemoSection'
import { CareerSection } from './components/career/CareerSection'
import { SkillsSection } from './components/skills/SkillsSection'
import { ContactCard } from './components/contact/ContactCard'
import { Reveal } from './components/ui/Reveal'

export default function App() {
  return (
    <>
      <Orbs />
      <Navbar />
      <main id="top">
        <Hero />
        <Reveal><ProjectsSection /></Reveal>
        <Reveal><DemoSection /></Reveal>
        <Reveal><CareerSection /></Reveal>
        <Reveal><SkillsSection /></Reveal>
        <Reveal><section className="wrap section"><ContactCard /></section></Reveal>
      </main>
      <Footer />
    </>
  )
}
