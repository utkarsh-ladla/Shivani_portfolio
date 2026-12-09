'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function SiteNav() {
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [onDark, setOnDark] = useState(true)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      // hero section is min-h-svh, switch text color after leaving it
      const heroEl = document.getElementById('home')
      const heroBottom = heroEl ? heroEl.offsetHeight : window.innerHeight
      setOnDark(y < heroBottom - 80)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <header className="fixed inset-x-0 z-50 px-5 md:px-6" style={{ top: '16px' }}>
      <nav
        aria-label="Primary"
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-500',
          scrolled
            ? 'border-border bg-background/80 shadow-lg shadow-ink/5 backdrop-blur-xl'
            : onDark
              ? 'border-ink-foreground/12 bg-white/[0.04] backdrop-blur-md'
              : 'border-transparent bg-transparent',
        )}
      >
        <a
          href="#home"
          className={cn(
            'transition-colors duration-300',
            onDark && !scrolled ? 'text-ink-foreground' : 'text-ink',
          )}
          style={{ fontFamily: 'var(--font-signature)', fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.01em' }}
        >
          Shivani<span className="text-primary">.</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-active={active === link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className={cn(
                  'nav-link text-sm font-medium transition-colors',
                  onDark && !scrolled
                    ? 'text-ink-foreground/70 hover:text-ink-foreground data-[active=true]:text-ink-foreground'
                    : 'text-foreground/80 hover:text-ink data-[active=true]:text-ink',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className={cn(
              'hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 sm:inline-flex',
              onDark && !scrolled
                ? 'bg-primary text-primary-foreground hover:bg-lavender hover:text-ink'
                : 'bg-ink text-ink-foreground hover:bg-primary',
            )}
          >
            {"Let's Talk"}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-w-6xl rounded-3xl border border-ink-foreground/15 bg-ink/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
      >
        <ul className="flex flex-col">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 font-display text-lg font-medium text-ink-foreground hover:bg-ink-foreground/10"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block rounded-2xl bg-primary px-4 py-3 text-center font-semibold text-primary-foreground"
            >
              {"Let's Talk"}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
