export type GitHubRepo = {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  fork: boolean
  updated_at: string
}

export async function getGitHubRepos(username: string): Promise<GitHubRepo[] | null> {
  if (!username) return null
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        next: { revalidate: 3600 },
      },
    )
    if (!res.ok) return null
    const repos = (await res.json()) as GitHubRepo[]
    return repos.filter((repo) => !repo.fork).slice(0, 6)
  } catch {
    return null
  }
}
