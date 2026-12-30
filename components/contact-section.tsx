import { Mail } from 'lucide-react'
import { profile } from '@/lib/portfolio'
import { GitHubIcon } from './github-icon'
import { LinkedInIcon as Linkedin } from './linkedin-icon'
import { SectionHeading } from './section-heading'

export function ContactSection() {
  const channels = [
    profile.email && { href: `mailto:${profile.email}`, label: profile.email, icon: Mail, external: false },
    profile.githubUsername && {
      href: `https://github.com/${profile.githubUsername}`,
      label: `github.com/${profile.githubUsername}`,
      icon: GitHubIcon,
      external: true,
    },
    profile.linkedinUrl && { href: profile.linkedinUrl, label: 'Connect on LinkedIn', icon: Linkedin, external: true },
  ].filter(Boolean) as { href: string; label: string; icon: React.ComponentType<{ className?: string }>; external: boolean }[]

  return (
    <section aria-labelledby="contact-title" id="contact" className="mx-auto max-w-6xl px-5 py-20 md:px-6">
      <div className="flex flex-col gap-8 rounded-2xl border border-border bg-card p-6 md:p-12">
        <SectionHeading id="contact-title" eyebrow="Contact" title="Let's work with data together." />
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Open to opportunities in data analysis, AI evaluation and data annotation.
        </p>
        {channels.length > 0 ? (
          <ul className="flex flex-wrap gap-3">
            {channels.map(({ href, label, icon: Icon, external }) => (
              <li key={href} className="min-w-0 max-w-full">
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex max-w-full items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="min-w-0 break-all">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">Contact details coming soon.</p>
        )}
      </div>
    </section>
  )
}
