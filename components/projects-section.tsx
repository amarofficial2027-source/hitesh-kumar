import { ArrowUpRight, Check } from 'lucide-react'
import { Suspense } from 'react'
import { featuredProject, profile } from '@/lib/portfolio'
import { GitHubRepos, GitHubReposSkeleton } from './github-repos'
import { SectionHeading } from './section-heading'

export function ProjectsSection() {
  const project = featuredProject

  return (
    <section aria-labelledby="projects-title" id="projects" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-6">
        <SectionHeading id="projects-title" eyebrow="Projects" title="Selected work" />

        <article className="flex flex-col overflow-hidden rounded-2xl border border-primary/40 bg-background">
          <header className="flex flex-col gap-4 border-b border-border p-5 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">Featured project</span>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
                >
                  View project
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
            <h3 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{project.title}</h3>
            <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{project.summary}</p>
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground">
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          <div className="grid gap-px bg-border md:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-6 bg-background p-5 md:p-8">
              <div className="flex flex-col gap-2">
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Objective</h4>
                <p className="text-pretty leading-relaxed">{project.objective}</p>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Approach</h4>
                <ol className="flex flex-col gap-3">
                  {project.approach.map((step) => (
                    <li key={step} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-4 bg-card p-5 md:p-8">
              <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Evaluation criteria</h4>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
                <div className="flex flex-col gap-1 bg-background p-4">
                  <span className="font-mono text-xs text-muted-foreground">model_a</span>
                  <span className="text-xl font-semibold text-primary">GPT-2</span>
                </div>
                <div className="flex flex-col gap-1 bg-background p-4">
                  <span className="font-mono text-xs text-muted-foreground">model_b</span>
                  <span className="text-xl font-semibold text-accent">GPT-5</span>
                </div>
              </div>
              <ul className="flex flex-col divide-y divide-border rounded-lg border border-border">
                {project.criteria.map((criterion) => (
                  <li key={criterion} className="flex items-center justify-between gap-3 px-4 py-3">
                    <span className="min-w-0 text-sm">{criterion}</span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">A vs B</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Each response is reviewed against the same criteria so the two models are compared fairly.
              </p>
            </div>
          </div>
        </article>

        {profile.githubUsername && (
          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-semibold">From GitHub</h3>
            <Suspense fallback={<GitHubReposSkeleton />}>
              <GitHubRepos username={profile.githubUsername} />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  )
}
