import { ArrowDown } from 'lucide-react'
import { evaluationCriteria, profile } from '@/lib/portfolio'
import { GitHubIcon } from './github-icon'
import { LinkedInIcon } from './linkedin-icon'

export function Hero() {
  const githubUrl = profile.githubUsername ? `https://github.com/${profile.githubUsername}` : null

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:px-6 md:py-28 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="font-mono text-xs text-accent md:text-sm">{profile.headline}</p>
          <h1 id="hero-title" className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View projects
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            ) : null}
            {profile.linkedinUrl ? (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            ) : (
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Get in touch
              </a>
            )}
          </div>
        </div>

        <div
          className="rounded-2xl border border-border bg-card/80 p-1 shadow-2xl shadow-primary/10 animate-in fade-in slide-in-from-bottom-6 duration-1000"
          aria-label="Featured project: GPT-2 versus GPT-5 model evaluation"
          role="figure"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="font-mono text-xs text-muted-foreground">model_evaluation.py</span>
            <span className="font-mono text-xs text-accent">featured</span>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border">
            <div className="flex flex-col gap-1 bg-card p-5">
              <span className="font-mono text-xs text-muted-foreground">model_a</span>
              <span className="text-2xl font-semibold text-primary">GPT-2</span>
            </div>
            <div className="flex flex-col gap-1 bg-card p-5">
              <span className="font-mono text-xs text-muted-foreground">model_b</span>
              <span className="text-2xl font-semibold text-accent">GPT-5</span>
            </div>
          </div>
          <ul className="flex flex-col gap-2 p-5 font-mono text-sm">
            {evaluationCriteria.map((criterion) => (
              <li key={criterion} className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">{criterion}</span>
                <span className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-1.5 w-10 rounded-full bg-primary/70" />
                  <span className="text-xs text-muted-foreground">vs</span>
                  <span className="h-1.5 w-10 rounded-full bg-accent/70" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
