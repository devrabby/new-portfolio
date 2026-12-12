import { ArrowUp } from 'lucide-react'
import { navLinks, profile, socials } from '@/data/portfolio'
import { socialIcons } from './icons'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <a href="#home" className="font-display text-xl font-bold">
            {profile.brand}
            <span className="text-accent">.</span>
          </a>
          <p className="mt-3 text-sm leading-relaxed text-muted">{profile.headline}</p>
          <a href={`mailto:${profile.email}`} className="mt-4 inline-block text-sm hover:text-accent">
            {profile.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-text">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-3">
          {socials.map(({ name, href, icon }) => {
            const Icon = socialIcons[icon]
            return (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="grid size-10 place-items-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Icon className="size-[18px]" />
              </a>
            )
          })}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 text-sm text-muted sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a href="#home" aria-label="Back to top" className="grid size-9 place-items-center rounded-full border border-border hover:text-accent">
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
