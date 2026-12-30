import { ArrowUpRight } from 'lucide-react'
import { Suspense } from 'react'
import { profile, projects } from '@/lib/portfolio'
import { GitHubRepos, GitHubReposSkeleton } from './github-repos'
import { SectionHeading } from './section-heading'

export function ProjectsSection() {
  return (
    <section aria-labelledby="projects-title" id="projects" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
        <SectionHeading id="projects-title" eyebrow="Projects" title="Selected work" />

        <div className="grid gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col gap-5 rounded-xl border border-primary/40 bg-background p-6 md:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  {project.featured && (
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">Featured</span>
                  )}
                  <h3 className="text-balance text-2xl font-semibold">{project.title}</h3>
                </div>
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
              <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-semibold">From GitHub</h3>
          <Suspense fallback={<GitHubReposSkeleton />}>
            <GitHubRepos username={profile.githubUsername} />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
