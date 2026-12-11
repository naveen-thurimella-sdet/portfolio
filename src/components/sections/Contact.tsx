import { Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { profile } from '../../data/profile'
import { useCopy } from '../../hooks'
import { LinkedInIcon, Reveal } from '../ui/primitives'

export function Contact() {
  const { copied, copy } = useCopy()

  const rows: { icon: ReactNode; label: string; value: string; href?: string; copyable?: boolean }[] = [
    { icon: <Mail />, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copyable: true },
    { icon: <Phone />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, copyable: true },
    { icon: <MapPin />, label: 'Location', value: profile.location },
  ]
  if (profile.linkedin) rows.push({ icon: <LinkedInIcon />, label: 'LinkedIn', value: 'View profile', href: profile.linkedin })

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-zinc-900 p-8 text-white sm:p-12 dark:bg-zinc-900/80 dark:ring-1 dark:ring-zinc-800">
          <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-accent-500/25 blur-3xl" />
          <div className="relative grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-400">Contact</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Hiring for QA automation? Let's talk.</h2>
              <p className="mt-4 max-w-md text-zinc-400">
                Email or call me directly. The resume has the same details in a format you can forward to your team.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-200 active:scale-[0.98]"
                >
                  <Mail className="size-4" /> Email me
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-zinc-700 px-5 text-sm font-medium text-white transition hover:bg-zinc-800 active:scale-[0.98]"
                >
                  <Download className="size-4" /> Resume
                </a>
              </div>
            </div>

            <ul className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-950/40">
              {rows.map((r) => (
                <li key={r.label} className="flex items-center gap-4 px-5 py-4 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-zinc-500">
                  {r.icon}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-zinc-500">{r.label}</p>
                    {r.href ? (
                      <a href={r.href} className="block truncate text-sm hover:text-accent-400" target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                        {r.value}
                      </a>
                    ) : (
                      <p className="truncate text-sm">{r.value}</p>
                    )}
                  </div>
                  {r.copyable && (
                    <button
                      onClick={() => copy(r.value)}
                      aria-label={`Copy ${r.label.toLowerCase()}`}
                      className="grid size-8 place-items-center rounded-full text-zinc-500 transition hover:bg-zinc-800 hover:text-white"
                    >
                      {copied === r.value ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
