import { Download, MapPin, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { profile } from '../../data/profile'
import { ButtonLink, LinkedInIcon } from '../ui/primitives'

const terminalLines = [
  { t: '$ npx playwright test --project=ehr', c: 'text-zinc-400' },
  { t: 'Running end-to-end healthcare workflows in parallel', c: 'text-zinc-500' },
  { t: '✓ patient intake → scheduling → visit', c: 'text-emerald-400' },
  { t: '✓ AI receptionist: book · reschedule · cancel', c: 'text-emerald-400' },
  { t: '✓ claims: eligibility → adjudication → payment', c: 'text-emerald-400' },
  { t: 'All workflows passed', c: 'text-accent-400' },
]

export function Hero({ onAsk }: { onAsk: () => void }) {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent-500/15 blur-3xl dark:bg-accent-500/10"
      />

      <div className="relative mx-auto grid max-w-5xl gap-12 px-5 pt-36 pb-20 sm:px-8 md:grid-cols-[1.2fr_1fr] md:items-center md:pt-44">
        <div>
          <motion.div {...fade(0)} className="flex flex-wrap items-center gap-2">
            {profile.openToWork && (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Open to new opportunities
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
              <MapPin className="size-3.5" /> {profile.location}
            </span>
          </motion.div>

          <motion.h1 {...fade(0.08)} className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Hi, I'm {profile.firstName}.
            <span className="block bg-gradient-to-r from-zinc-500 to-zinc-400 bg-clip-text text-transparent dark:from-zinc-400 dark:to-zinc-600">
              I make healthcare software safe to ship.
            </span>
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            <strong className="font-medium text-zinc-900 dark:text-zinc-100">{profile.role}</strong> with 5+ years testing US healthcare
            products. I build <strong className="font-medium text-zinc-900 dark:text-zinc-100">Playwright + TypeScript</strong> frameworks
            and validate end-to-end healthcare workflows and AI features.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={profile.resume} target="_blank" rel="noreferrer">
              <Download className="size-4" /> Download resume
            </ButtonLink>
            <button
              onClick={onAsk}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 active:scale-[0.98] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Sparkles className="size-4 text-accent-600 dark:text-accent-400" /> Ask about me
            </button>
            {profile.linkedin && (
              <ButtonLink variant="ghost" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon className="size-4" /> LinkedIn
              </ButtonLink>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-xl dark:border-zinc-800">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="size-full object-cover" />
          </div>

          {/* Mini terminal: a nod to the day job */}
          <div className="absolute -bottom-10 -left-4 w-[92%] rounded-xl border border-zinc-800 bg-zinc-950/95 p-3 font-mono text-[10.5px] leading-relaxed shadow-2xl backdrop-blur sm:-left-10">
            <div className="mb-2 flex gap-1.5">
              <span className="size-2 rounded-full bg-red-400/80" />
              <span className="size-2 rounded-full bg-yellow-400/80" />
              <span className="size-2 rounded-full bg-green-400/80" />
            </div>
            {terminalLines.map((l, i) => (
              <motion.p
                key={i}
                className={l.c}
                initial={reduce ? false : { opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.35 }}
              >
                {l.t}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
