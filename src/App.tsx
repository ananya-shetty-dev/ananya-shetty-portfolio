import { Orbs } from './components/layout/Orbs'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/hero/Hero'
import { LoadTimeCard } from './components/performance/LoadTimeCard'
import { StatsCard } from './components/stats/StatsCard'
import { TaskDemoCard } from './components/tasks/TaskDemoCard'
import { ExperienceCard } from './components/experience/ExperienceCard'
import { SkillsCard } from './components/skills/SkillsCard'
import { ContactCard } from './components/contact/ContactCard'

export default function App() {
  return (
    <>
      <Orbs />
      <Navbar />
      <main id="top">
        <Hero />
        <div className="wrap">
          <div className="bento" id="demo">
            <LoadTimeCard />
            <StatsCard />
            <TaskDemoCard />
            <ExperienceCard />
            <SkillsCard />
            <ContactCard />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
