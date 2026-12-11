import { Moon, Search, Sun } from 'lucide-react'
import { motion } from 'motion/react'
import { navItems } from '../data/nav'
import { profile } from '../data/profile'
import { useActiveSection, useTheme } from '../hooks'
import { cn } from '../lib/cn'
import { Kbd } from './ui/primitives'

// 'top' is the hero: when it is in view, no menu item is highlighted.
const ids = ['top', ...navItems.map((n) => n.id)]

function scrollToTop(e: React.MouseEvent) {
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
  history.replaceState(null, '', location.pathname + location.search)
}

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const active = useActiveSection(ids)
  const { dark, toggle } = useTheme()

  return (
    <header className="fixed inset-x-0 top-3 z-40 flex justify-center px-3">
      <nav className="flex w-full max-w-5xl items-center gap-2 rounded-full border border-zinc-200/80 bg-white/75 p-1.5 pl-4 shadow-sm backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/70">
        <a href="#top" onClick={scrollToTop} aria-label="Back to top" className="mr-auto flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="grid size-7 place-items-center rounded-full bg-accent-600 text-[11px] font-bold text-white">NT</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center md:flex">
          {navItems.map((item) => (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                className={cn(
                  'relative z-10 block px-3 py-1.5 text-sm transition-colors',
                  active === item.id ? 'text-zinc-900 dark:text-white' : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white',
                )}
              >
                {item.label}
              </a>
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-zinc-100 dark:bg-zinc-800"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>

        <button
          onClick={onOpenPalette}
          className="flex h-8 items-center gap-2 rounded-full border border-zinc-200 px-3 text-xs text-zinc-500 transition hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
          aria-label="Open command menu"
        >
          <Search className="size-3.5" />
          <span className="hidden sm:inline">Search</span>
          <span className="hidden sm:inline-flex">
            <Kbd>⌘K</Kbd>
          </span>
        </button>

        <button
          onClick={toggle}
          className="grid size-8 place-items-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>

        <a
          href={`mailto:${profile.email}`}
          className="hidden h-8 items-center rounded-full bg-zinc-900 px-4 text-xs font-medium text-white transition hover:bg-zinc-700 sm:inline-flex dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Hire me
        </a>
      </nav>
    </header>
  )
}
