'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import portrait from '@/assets/portrait.jpg'
import { profile, socials, stats } from '@/data/portfolio'
import { socialIcons } from './icons'

const ease = [0.22, 1, 0.36, 1]
const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* background decoration */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden
        className="absolute -top-40 right-0 -z-10 size-[32rem] rounded-full bg-accent-solid/15 blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          {profile.available && (
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available for new projects
            </motion.p>
          )}

          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m {profile.name}.
            <br />
            <span className="text-accent">{profile.role}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent-solid px-7 py-3.5 font-medium text-on-accent shadow-lg shadow-amber-500/20 transition-transform hover:-translate-y-0.5"
            >
              View my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 font-medium transition-colors hover:border-accent"
            >
              Download CV
              <Download className="size-4" />
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-5 text-muted">
            <span className="inline-flex items-center gap-1.5 text-sm">
              <MapPin className="size-4" /> {profile.location}
            </span>
            <span className="h-4 w-px bg-border" />
            {socials.map(({ name, href, icon }) => {
              const Icon = socialIcons[icon]
              return (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="transition-colors hover:text-accent"
                >
                  <Icon className="size-[18px]" />
                </a>
              )
            })}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-accent-solid/40 via-transparent to-orange-600/30 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-border bg-surface">
            <Image
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 384px, 90vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease }}
            className="absolute -bottom-6 -left-4 rounded-2xl border border-border bg-surface/90 px-5 py-4 shadow-xl backdrop-blur sm:-left-10"
          >
            <p className="font-display text-2xl font-semibold text-accent">{stats[0].value}</p>
            <p className="text-xs text-muted">{stats[0].label}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease }}
            className="absolute -right-4 top-[45%] rounded-2xl border border-border bg-surface/90 px-5 py-4 shadow-xl backdrop-blur sm:-right-10"
          >
            <p className="font-display text-2xl font-semibold text-accent">{stats[1].value}</p>
            <p className="text-xs text-muted">{stats[1].label}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
