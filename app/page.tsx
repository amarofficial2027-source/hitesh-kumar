import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { ExperienceSection } from '@/components/experience-section'
import { Hero } from '@/components/hero'
import { ProjectsSection } from '@/components/projects-section'
import { SiteHeader } from '@/components/site-header'
import { SkillsSection } from '@/components/skills-section'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-8 font-mono text-xs text-muted-foreground">
          {'© '}
          {new Date().getFullYear()} Hitesh Kumar
        </div>
      </footer>
    </>
  )
}
