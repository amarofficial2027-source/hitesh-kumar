import { about } from '@/lib/portfolio'
import { SectionHeading } from './section-heading'

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" id="about" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <SectionHeading id="about-title" eyebrow="About me" title="Data in, insight out." />
        <div className="flex flex-col gap-5 text-pretty text-lg leading-relaxed text-muted-foreground">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
