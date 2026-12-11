import { Cloud, Code2, Database, Sparkles, Webhook, Workflow } from 'lucide-react'
import { skillGroups, type SkillGroup } from '../../data/profile'
import { Badge, Card, Reveal, Section } from '../ui/primitives'

const icons: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  api: Webhook,
  database: Database,
  cloud: Cloud,
  workflow: Workflow,
  sparkles: Sparkles,
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools I use every day">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon]
          return (
            <Reveal key={g.title} delay={i * 0.05}>
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-400">
                    <Icon className="size-4.5" />
                  </span>
                  <h3 className="font-medium">{g.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <Badge key={s}>{s}</Badge>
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
