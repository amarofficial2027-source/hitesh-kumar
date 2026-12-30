import { Target } from 'lucide-react'
import { about, careerObjective, coreTools } from '@/lib/portfolio'
import { SectionHeading } from './section-heading'

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" id="about" className="mx-auto max-w-6xl px-5 py-20 md:px-6">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <SectionHeading id="about-title" eyebrow="About me" title="Data in, insight out." />
        <div className="flex min-w-0 flex-col gap-8">
          <div className="flex flex-col gap-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-primary/40 bg-card p-5 md:p-6">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
              <Target className="size-4" aria-hidden="true" />
              Career objective
            </h3>
            <p className="text-pretty leading-relaxed text-foreground">{careerObjective}</p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Core tools</h3>
            <ul className="flex flex-wrap gap-2">
              {coreTools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-md border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-sm text-accent"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
