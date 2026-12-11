import { ArrowRight, Copy, Download, FileText, Mail, MessageCircle, Moon, Phone } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { profile } from '../data/profile'
import { useCopy } from '../hooks'
import { navItems } from '../data/nav'
import { cn } from '../lib/cn'
import { Kbd, LinkedInIcon } from './ui/primitives'

type Command = { id: string; label: string; group: string; icon: ReactNode; run: () => void }

export function CommandPalette({ open, onClose, onAsk }: { open: boolean; onClose: () => void; onAsk: () => void }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const { copy } = useCopy()

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    const list: Command[] = [
      { id: 'ask', label: `Ask about ${profile.firstName}`, group: 'Actions', icon: <MessageCircle />, run: onAsk },
      { id: 'resume', label: 'Download resume (PDF)', group: 'Actions', icon: <Download />, run: () => window.open(profile.resume, '_blank') },
      { id: 'email', label: 'Send an email', group: 'Actions', icon: <Mail />, run: () => (location.href = `mailto:${profile.email}`) },
      { id: 'copy', label: 'Copy email address', group: 'Actions', icon: <Copy />, run: () => copy(profile.email) },
      { id: 'phone', label: 'Call', group: 'Actions', icon: <Phone />, run: () => (location.href = `tel:${profile.phone.replace(/\s/g, '')}`) },
      {
        id: 'theme',
        label: 'Toggle dark mode',
        group: 'Actions',
        icon: <Moon />,
        run: () => document.querySelector<HTMLButtonElement>('[aria-label^="Switch to"]')?.click(),
      },
      ...navItems.map((n) => ({ id: n.id, label: `Go to ${n.label}`, group: 'Navigate', icon: <ArrowRight />, run: go(n.id) })),
      { id: 'edu', label: 'Go to Education', group: 'Navigate', icon: <FileText />, run: go('education') },
    ]
    if (profile.linkedin)
      list.splice(4, 0, {
        id: 'li',
        label: 'Open LinkedIn',
        group: 'Actions',
        icon: <LinkedInIcon />,
        run: () => window.open(profile.linkedin, '_blank'),
      })
    return list
  }, [copy, onAsk])

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  const close = () => {
    setQuery('')
    setIndex(0)
    onClose()
  }

  // Escape closes the menu even when focus isn't in the input.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const run = (c: Command | undefined) => {
    if (!c) return
    close()
    setTimeout(c.run, 60)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/40 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <input
              ref={(el) => el?.focus()}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setIndex(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setIndex((i) => Math.min(i + 1, filtered.length - 1))
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setIndex((i) => Math.max(i - 1, 0))
                } else if (e.key === 'Enter') run(filtered[index])
                else if (e.key === 'Escape') close()
              }}
              placeholder="Type a command or search…"
              className="w-full border-b border-zinc-200 bg-transparent px-5 py-4 text-sm outline-none placeholder:text-zinc-400 dark:border-zinc-800"
            />
            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-zinc-500">No results</li>}
              {filtered.map((c, i) => (
                <li key={c.id}>
                  {(i === 0 || filtered[i - 1].group !== c.group) && (
                    <p className="px-3 pt-2 pb-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400">{c.group}</p>
                  )}
                  <button
                    onMouseEnter={() => setIndex(i)}
                    onClick={() => run(c)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm [&_svg]:size-4 [&_svg]:text-zinc-400',
                      i === index && 'bg-zinc-100 dark:bg-zinc-800',
                    )}
                  >
                    {c.icon}
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3 border-t border-zinc-200 px-4 py-2 text-[11px] text-zinc-400 dark:border-zinc-800">
              <span className="flex items-center gap-1">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd> navigate
              </span>
              <span className="flex items-center gap-1">
                <Kbd>↵</Kbd> select
              </span>
              <span className="ml-auto flex items-center gap-1">
                <Kbd>esc</Kbd> close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
