import { services } from '@/data/portfolio'
import { serviceIcons } from './icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="What I can do for you"
          description="From the first sketch to a live, fast website, I can help with each step."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon, title, description }, i) => {
            const Icon = serviceIcons[icon]
            return (
              <Reveal
                key={title}
                delay={0.08 * i}
                className="group rounded-2xl border border-border bg-surface p-7 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/5"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent-solid group-hover:text-on-accent">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
