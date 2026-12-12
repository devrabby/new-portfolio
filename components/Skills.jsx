import { skills } from '@/data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="border-y border-border bg-surface/50 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="My toolkit"
          description="The languages, frameworks and tools I use to design and build for the web."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map(({ group, items }, i) => (
            <Reveal
              key={group}
              delay={0.08 * i}
              className="rounded-2xl border border-border bg-bg p-7 transition-colors hover:border-accent/50"
            >
              <h3 className="font-display text-lg font-semibold">{group}</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
