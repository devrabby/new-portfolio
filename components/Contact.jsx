'use client'

import { useState } from 'react'
import { CheckCircle2, LoaderCircle, Mail, MapPin, Send } from 'lucide-react'
import { contactConfig, profile, socials } from '@/data/portfolio'
import { socialIcons } from './icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const inputClass =
  'w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-accent'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')

    const formData = new FormData(form)
    formData.append('access_key', contactConfig.web3formsKey)
    formData.append('subject', `New message from ${formData.get('name')} (portfolio)`)

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
      const data = await res.json()
      if (!data.success) throw new Error(data.message || 'Something went wrong.')
      form.reset()
      setStatus('success')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="I'm currently available for new projects. Send me a message and I'll get back to you within a day or two."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="flex flex-col gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <Mail className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted">Email</p>
                <p className="truncate font-medium group-hover:text-accent">{profile.email}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <MapPin className="size-5" />
              </span>
              <div>
                <p className="text-sm text-muted">Location</p>
                <p className="font-medium">{profile.location} · Remote friendly</p>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-sm text-muted">Find me online</p>
              <div className="mt-3 flex gap-3">
                {socials.map(({ name, href, icon }) => {
                  const Icon = socialIcons[icon]
                  return (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="grid size-11 place-items-center rounded-xl border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon className="size-5" />
                    </a>
                  )
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Name</span>
                  <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={inputClass} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Email</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputClass} />
                </label>
              </div>
              <label className="mt-5 block">
                <span className="mb-2 block text-sm font-medium">Message</span>
                <textarea
                  name="message"
                  rows={6}
                  required
                  placeholder="Tell me about your project..."
                  className={`${inputClass} resize-y`}
                />
              </label>
              {/* honeypot field for spam bots, hidden from people */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-full bg-accent-solid px-7 py-3.5 font-medium text-on-accent transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      Sending <LoaderCircle className="size-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send message <Send className="size-4" />
                    </>
                  )}
                </button>
                <p aria-live="polite" className="text-sm">
                  {status === 'success' && (
                    <span className="inline-flex items-center gap-1.5 text-emerald-500">
                      <CheckCircle2 className="size-4" /> Thanks! Your message has been sent.
                    </span>
                  )}
                  {status === 'error' && <span className="text-red-500">{error}</span>}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
