import { BarChart3, Bot, Tags } from 'lucide-react'
import { skillGroups } from '@/lib/portfolio'
import { SectionHeading } from './section-heading'

const icons = [BarChart3, Bot, Tags]

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" id="skills" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
        <SectionHeading id="skills-title" eyebrow="Skills" title="Tools and practice areas" />
        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[index % icons.length]
            return (
              <article key={group.title} className="flex flex-col gap-5 rounded-xl border border-border bg-background p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={
                        item.highlight
                          ? 'rounded-md border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-sm text-accent'
                          : 'rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground'
                      }
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
