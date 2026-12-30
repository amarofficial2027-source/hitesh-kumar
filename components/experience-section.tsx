import { experience } from '@/lib/portfolio'
import { SectionHeading } from './section-heading'

export function ExperienceSection() {
  return (
    <section aria-labelledby="experience-title" id="experience" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <SectionHeading id="experience-title" eyebrow="Work experience" title="What I work on" />
        <ol className="flex flex-col border-l border-border">
          {experience.map((item) => (
            <li key={item.role} className="relative flex flex-col gap-2 pb-10 pl-8 last:pb-0">
              <span
                className="absolute -left-1.5 top-2 size-3 rounded-full border-2 border-accent bg-background"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold">
                  {item.role}
                  {item.organization && <span className="text-muted-foreground"> · {item.organization}</span>}
                </h3>
                {item.period && <span className="font-mono text-sm text-muted-foreground">{item.period}</span>}
              </div>
              <p className="leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
