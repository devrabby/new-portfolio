import { Briefcase, GraduationCap, MapPin } from 'lucide-react'
import { profile, stats } from '@/data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  const facts = [
    { icon: Briefcase, label: 'Experience', value: `${stats[0].value} years in frontend development` },
    { icon: GraduationCap, label: 'Education', value: 'B.Sc in Computer Science' },
    { icon: MapPin, label: 'Based in', value: `${profile.location}, open to remote work` },
  ]

  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="About me" title="A developer who sweats the details" />

        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </Reveal>

          <div className="space-y-4">
            {facts.map(({ icon: Icon, label, value }, i) => (
              <Reveal
                key={label}
                delay={0.1 * i}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm text-muted">{label}</p>
                  <p className="font-medium">{value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16 grid grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map(({ value, label }) => (
            <div key={label} className="px-6 py-8 text-center">
              <p className="font-display text-4xl font-semibold text-accent">{value}</p>
              <p className="mt-1 text-sm text-muted">{label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
