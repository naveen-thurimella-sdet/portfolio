import { HeartPulse, Receipt, UserRound } from 'lucide-react'
import { projects } from '../../data/profile'
import { cn } from '../../lib/cn'
import { Badge, Card, Reveal, Section } from '../ui/primitives'

const icons = [HeartPulse, UserRound, Receipt]

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Products I've tested">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal key={p.name} delay={i * 0.06} className={cn(i === 0 && 'md:col-span-2')}>
              <Card className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">{p.kind}</p>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{p.name}</h3>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-400">
                    <Icon className="size-5" />
                  </span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{p.summary}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-zinc-500">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="text-accent-600 dark:text-accent-400">→</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {p.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
