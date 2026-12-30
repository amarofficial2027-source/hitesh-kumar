import { Star } from 'lucide-react'
import { getGitHubRepos } from '@/lib/github'
import { GitHubIcon } from './github-icon'

export async function GitHubRepos({ username }: { username: string }) {
  const repos = await getGitHubRepos(username)

  if (!repos || repos.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-dashed border-border p-6 text-muted-foreground">
        <GitHubIcon className="size-5 shrink-0" />
        <p className="leading-relaxed">
          {username ? 'Public repositories will appear here soon.' : 'Public GitHub repositories will appear here.'}
        </p>
      </div>
    )
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo) => (
        <li key={repo.id}>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-col gap-3 rounded-xl border border-border bg-background p-5 transition-colors hover:border-accent"
          >
            <span className="font-mono text-sm font-semibold text-foreground">{repo.name}</span>
            <span className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {repo.description ?? 'No description provided.'}
            </span>
            <span className="flex items-center gap-4 font-mono text-xs text-muted-foreground">
              {repo.language && <span className="text-accent">{repo.language}</span>}
              <span className="flex items-center gap-1">
                <Star className="size-3.5" aria-hidden="true" />
                <span className="sr-only">Stars:</span>
                {repo.stargazers_count}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function GitHubReposSkeleton() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading repositories">
      {Array.from({ length: 3 }).map((_, i) => (
        <li key={i} className="h-36 animate-pulse rounded-xl border border-border bg-background" />
      ))}
    </ul>
  )
}
