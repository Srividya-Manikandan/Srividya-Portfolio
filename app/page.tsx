import { Hero } from "@/components/hero"
import { PersonalDetails } from "@/components/personal-details"
import { TechnicalSkills } from "@/components/technical-skills"
import { AreasOfInterest } from "@/components/areas-of-interest"
import { Projects } from "@/components/projects"
import { Publications } from "@/components/publications"
import { Achievements } from "@/components/achievements"
import { BeforeCollege } from "@/components/before-college"
import { PersonalSkills } from "@/components/personal-skills"
import { Experience } from "@/components/experience"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <PersonalDetails />
      <TechnicalSkills />
      <AreasOfInterest />
      <Projects />
      <Publications />
      <Achievements />
      <Experience />
      <BeforeCollege />
      <PersonalSkills />
      <Contact />
    </main>
  )
}
