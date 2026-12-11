import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '../../data/profile'
import { Card, Reveal, Section } from '../ui/primitives'

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & certifications">
      <div className="grid gap-4 sm:grid-cols-2">
        <Reveal>
          <Card className="flex h-full gap-4">
            <GraduationCap className="size-6 shrink-0 text-accent-600 dark:text-accent-400" />
            <div>
              <h3 className="font-medium">{education.degree}</h3>
              <p className="text-sm text-zinc-500">{education.school}</p>
              <p className="mt-2 font-mono text-xs text-zinc-400">{education.period}</p>
            </div>
          </Card>
        </Reveal>
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={0.06 * (i + 1)}>
            <Card className="flex h-full gap-4">
              <Award className="size-6 shrink-0 text-accent-600 dark:text-accent-400" />
              <div>
                <h3 className="font-medium">{c.name}</h3>
                <p className="text-sm text-zinc-500">{c.issuer}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
