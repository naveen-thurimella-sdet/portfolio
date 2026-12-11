import { ArrowUp, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { ask, suggestions } from '../lib/assistant'
import { cn } from '../lib/cn'

type Msg = { from: 'user' | 'bot'; text: string }

const greeting: Msg = {
  from: 'bot',
  text: `Hi! Ask me anything about ${profile.firstName}'s experience, skills or availability. Answers come straight from the profile.`,
}

export function AskPanel({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [messages, setMessages] = useState<Msg[]>([greeting])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200)
  }, [open])

  const send = (text: string) => {
    const q = text.trim()
    if (!q || typing) return
    setMessages((m) => [...m, { from: 'user', text: q }])
    setInput('')
    setTyping(true)
    // Short pause so the reply reads like a response rather than an instant swap.
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: ask(q) }])
      setTyping(false)
    }, 450)
  }

  const asked = messages.filter((m) => m.from === 'user').map((m) => m.text)

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={() => setOpen(true)}
            className="fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-zinc-900/20 transition hover:scale-[1.03] dark:bg-white dark:text-zinc-900"
          >
            <Sparkles className="size-4 text-accent-400 dark:text-accent-600" />
            Ask about {profile.firstName}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`Ask about ${profile.firstName}`}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="fixed right-3 bottom-3 left-3 z-50 flex max-h-[min(560px,80vh)] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl sm:left-auto sm:w-[380px] dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <img src={profile.photo} alt="" className="size-8 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">Ask about {profile.firstName}</p>
                <p className="text-xs text-zinc-500">Answers from the profile only</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid size-8 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="size-4" />
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn('flex', m.from === 'user' && 'justify-end')}
                >
                  <p
                    className={cn(
                      'max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed',
                      m.from === 'user'
                        ? 'rounded-br-md bg-accent-600 text-white'
                        : 'rounded-bl-md bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200',
                    )}
                  >
                    {m.text}
                  </p>
                </motion.div>
              ))}
              {typing && (
                <div className="flex w-14 gap-1 rounded-2xl rounded-bl-md bg-zinc-100 px-3.5 py-3 dark:bg-zinc-800">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="size-1.5 rounded-full bg-zinc-400"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 px-4 pb-2">
              {suggestions
                .filter((s) => !asked.includes(s))
                .map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-zinc-200 px-2.5 py-1 text-xs text-zinc-600 transition hover:border-accent-500 hover:text-accent-700 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-accent-400"
                  >
                    {s}
                  </button>
                ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
              className="flex items-center gap-2 border-t border-zinc-200 p-3 dark:border-zinc-800"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. Any API testing experience?"
                className="flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-zinc-400"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send"
                className="grid size-8 place-items-center rounded-full bg-zinc-900 text-white transition disabled:opacity-30 dark:bg-white dark:text-zinc-900"
              >
                <ArrowUp className="size-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
