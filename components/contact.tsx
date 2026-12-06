import Image from 'next/image'
import { ArrowUpRight, Briefcase, Mail } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { CopyEmailButton } from '@/components/copy-email-button'
import { profile, socialLinks } from '@/lib/portfolio-data'

const socialLogos: Record<string, string> = {
  LinkedIn: '/social/linkedin.svg',
  Behance: '/social/behance.svg',
}

export function Contact() {
  return (
    <section id="contact" className="rounded-t-[2.5rem] bg-ink px-4 pb-12 pt-16 text-ink-foreground md:px-8 md:pb-16 md:pt-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:gap-16">
        <Reveal className="flex flex-col gap-6 md:gap-8">
          <SectionLabel className="text-lavender">Contact</SectionLabel>
          <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tighter text-balance sm:text-5xl md:text-7xl xl:text-8xl">
            Have a project in mind?{' '}
            <span className="text-lavender">{"Let's create something great."}</span>
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-ink-foreground/70">
            {
              "I'm always excited to connect with creative people, explore opportunities, and work on meaningful projects."
            }
          </p>
        </Reveal>

        <Reveal delay={150} className="grid gap-10 border-t border-ink-foreground/15 pt-10 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="font-display text-xs uppercase tracking-[0.25em] text-ink-foreground/60">Email</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="break-all font-display text-xl font-semibold transition-colors hover:text-lavender sm:text-2xl md:text-4xl"
              >
                {profile.email}
              </a>
              <CopyEmailButton email={profile.email} />
            </div>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`}
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground transition-colors duration-300 hover:bg-lavender hover:text-ink md:px-8 md:py-5 md:text-lg"
            >
              <Mail className="size-5" />
              {"Let's Work Together"}
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="font-display text-xs uppercase tracking-[0.25em] text-ink-foreground/60">Elsewhere</p>
            <ul className="flex flex-col">
              {socialLinks.map((link) => {
                const logoSrc = socialLogos[link.label]
                return (
                  <li key={link.label} className="border-b border-ink-foreground/15">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-4 font-display text-lg font-medium transition-colors hover:text-lavender md:py-5 md:text-2xl"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-full border border-ink-foreground/15 bg-ink-foreground/5 p-2 transition-colors group-hover:border-lavender/40 group-hover:bg-white">
                          {logoSrc ? (
                            <Image
                              src={logoSrc}
                              alt={`${link.label} logo`}
                              width={20}
                              height={20}
                              className="size-5 object-contain"
                            />
                          ) : (
                            <Briefcase className="size-4 text-amber-400 transition-colors group-hover:text-primary" />
                          )}
                        </span>
                        {link.label}
                      </span>
                      <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45 md:size-6" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
