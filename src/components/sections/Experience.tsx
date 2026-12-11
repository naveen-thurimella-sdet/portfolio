import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { experience } from '../../data/profile'
import { cn } from '../../lib/cn'
import { Badge, Reveal, Section } from '../ui/primitives'

const PREVIEW = 3

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative space-y-6 border-l border-zinc-200 pl-6 sm:pl-8 dark:border-zinc-800">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.08}>
            <Job job={job} />
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Job({ job }: { job: (typeof experience)[number] }) {
  const [expanded, setExpanded] = useState(false)
  const hidden = job.highlights.length - PREVIEW
  const shown = expanded ? job.highlights : job.highlights.slice(0, PREVIEW)

  return (
    <li className="relative">
      <span
        className={cn(
          'absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-zinc-50 sm:-left-[39px] dark:border-zinc-950',
          job.current ? 'bg-accent-500 ring-4 ring-accent-500/20' : 'bg-zinc-300 dark:bg-zinc-700',
        )}
      />
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/80 dark:bg-zinc-900/60">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold tracking-tight">
            {job.role} <span className="text-zinc-400">·</span> <span className="text-accent-600 dark:text-accent-400">{job.company}</span>
          </h3>
          <p className="font-mono text-xs text-zinc-500">
            {job.period} · {job.location}
          </p>
        </div>

        <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          <AnimatePresence initial={false}>
            {shown.map((h) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex gap-3"
              >
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-zinc-400" />
                <span>{h}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {job.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
          {hidden > 0 && (
            <button
              onClick={() => setExpanded((e) => !e)}
              aria-expanded={expanded}
              className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            >
              {expanded ? 'Show less' : `Show ${hidden} more`}
              <ChevronDown className={cn('size-3.5 transition', expanded && 'rotate-180')} />
            </button>
          )}
        </div>
      </div>
    </li>
  )
}
