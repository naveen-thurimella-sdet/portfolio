import { profile, stats } from '../../data/profile'
import { Card, Reveal, Section } from '../ui/primitives'

export function About() {
  return (
    <Section id="about" eyebrow="About" title="QA that follows the whole patient journey">
      <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <Card className="h-full">
            <div className="space-y-4 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Card>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <Card className="flex h-full flex-col justify-between">
                <p className="text-3xl font-semibold tracking-tight text-accent-600 dark:text-accent-400">{s.value}</p>
                <p className="mt-3 text-sm leading-snug text-zinc-500">{s.label}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
