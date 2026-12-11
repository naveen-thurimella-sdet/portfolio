import type { ComponentType } from 'react'
import { profile, socials } from '../data/profile'
import { cn } from '../lib/cn'
import { GitHubIcon, Kbd, LinkedInIcon, WhatsAppIcon } from './ui/primitives'

const YEAR = new Date().getFullYear()

const icons: Record<(typeof socials)[number]['id'], { Icon: ComponentType<{ className?: string }>; hover: string }> = {
  linkedin: { Icon: LinkedInIcon, hover: 'hover:text-[#0A66C2] hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/10' },
  github: { Icon: GitHubIcon, hover: 'hover:text-zinc-900 hover:border-zinc-400 hover:bg-zinc-100 dark:hover:text-white dark:hover:border-zinc-600 dark:hover:bg-zinc-800' },
  whatsapp: { Icon: WhatsAppIcon, hover: 'hover:text-[#25D366] hover:border-[#25D366]/40 hover:bg-[#25D366]/10' },
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-5xl flex-col items-center gap-5 border-t border-zinc-200 px-5 pt-8 pb-24 text-xs text-zinc-500 sm:flex-row sm:justify-between sm:px-8 dark:border-zinc-800">
      <p>
        © {YEAR} {profile.name}
      </p>

      <ul className="flex items-center gap-2" aria-label="Social links">
        {socials
          .filter((s) => s.href)
          .map((s) => {
            const { Icon, hover } = icons[s.id]
            return (
              <li key={s.id} className="group relative">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className={cn(
                    'grid size-9 place-items-center rounded-full border border-zinc-200 text-zinc-500 transition hover:-translate-y-0.5 dark:border-zinc-800 dark:text-zinc-400',
                    hover,
                  )}
                >
                  <Icon className="size-4" />
                </a>
                {/* Tooltip */}
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-zinc-900 px-2 py-1 text-[11px] whitespace-nowrap text-white opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-white dark:text-zinc-900">
                  {s.label}
                </span>
              </li>
            )
          })}
      </ul>

      <p className="hidden items-center gap-1.5 sm:flex">
        Press <Kbd>⌘K</Kbd> to navigate
      </p>
    </footer>
  )
}
