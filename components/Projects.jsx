'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { projects } from '@/data/portfolio'
import { GithubIcon } from './icons'
import SectionHeading from './SectionHeading'

const PAGE_SIZE = 6
const ease = [0.22, 1, 0.36, 1]

/** Screenshot if the project has one, otherwise a cover drawn in the project's colour. */
function Cover({ project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    )
  }

  const color = project.color || '#F59E0B'
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex items-end justify-center overflow-hidden px-8 pt-8"
      style={{
        background: `radial-gradient(circle at 30% 0%, ${color}55, transparent 60%), linear-gradient(160deg, ${color}22, transparent)`,
      }}
    >
      {/* a small "browser window" */}
      <div className="w-full translate-y-3 rounded-t-xl border border-b-0 border-border bg-surface shadow-2xl transition-transform duration-500 group-hover:translate-y-0">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2.5">
          <span className="size-2 rounded-full bg-red-400/70" />
          <span className="size-2 rounded-full bg-yellow-400/70" />
          <span className="size-2 rounded-full bg-green-400/70" />
        </div>
        <div className="space-y-2.5 p-4 pb-6">
          <p className="font-display text-base font-semibold" style={{ color }}>
            {project.title}
          </p>
          <div className="h-2 w-4/5 rounded-full bg-surface-2" />
          <div className="h-2 w-3/5 rounded-full bg-surface-2" />
          <div className="mt-3 h-6 w-20 rounded-md" style={{ background: `${color}55` }} />
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-black/10"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-2">
        <Cover project={project} />
        <span className="absolute left-4 top-4 rounded-full bg-bg/80 px-3 py-1 text-xs font-medium backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-5 border-t border-border pt-5 text-sm font-medium">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              Live site
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
            >
              <GithubIcon className="size-4" /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [visible, setVisible] = useState(PAGE_SIZE)

  const sorted = useMemo(
    () => [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)),
    []
  )
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const filtered = filter === 'All' ? sorted : sorted.filter((p) => p.category === filter)
  const shown = filtered.slice(0, visible)

  const choose = (category) => {
    setFilter(category)
    setVisible(PAGE_SIZE)
  }

  return (
    <section id="projects" className="border-y border-border bg-surface/50 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected projects"
          description="A selection of websites and apps I've designed and built. Click through to see them live."
        />

        {categories.length > 2 && (
          <div role="tablist" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={filter === category}
                onClick={() => choose(category)}
                className={`relative isolate rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  filter === category ? 'text-on-accent' : 'border border-border text-muted hover:text-text'
                }`}
              >
                {filter === category && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent-solid"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {category}
              </button>
            ))}
          </div>
        )}

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > visible && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3 font-medium transition-colors hover:border-accent"
            >
              Show more projects <ChevronDown className="size-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
