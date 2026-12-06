import Image from 'next/image'
import { ArrowDownRight, Download } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { HeroParallax } from '@/components/hero-parallax'

const headline = [
  { text: 'Designing' },
  { text: 'Digital' },
  { text: 'Experiences' },
  { text: 'That' },
  { text: 'Inspire.', accent: true },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-4 pb-16 pt-24 md:px-8 md:pt-32"
    >
      <div aria-hidden="true" className="hero-wash pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <p
            className="fade-up font-display text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground"
            style={{ animationDelay: '100ms' }}
          >
            {"Hello, I'm"} <span className="text-ink">{profile.name}</span>
          </p>

          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tighter text-ink text-balance sm:text-7xl xl:text-8xl">
            {headline.map((word, i) => (
              <span key={word.text} className="word-mask mr-[0.22em]">
                <span
                  className={word.accent ? 'word-rise text-primary' : 'word-rise'}
                  style={{ animationDelay: `${200 + i * 90}ms` }}
                >
                  {word.text}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="fade-up max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
            style={{ animationDelay: '750ms' }}
          >
            {
              "I'm a UI/UX and Graphic Designer with 4+ years of experience transforming ideas into meaningful digital experiences, intuitive interfaces, and impactful visual identities."
            }
          </p>

          <div
            className="fade-up grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            style={{ animationDelay: '900ms' }}
          >
            <a
              href="#work"
              className="group inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3 py-3 text-[13px] font-semibold text-primary-foreground transition-all duration-300 hover:bg-ink sm:min-h-0 sm:gap-2 sm:px-7 sm:py-4 sm:text-base sm:hover:gap-3"
            >
              Explore My Work
              <ArrowDownRight className="size-4 shrink-0 transition-transform duration-300 group-hover:rotate-[-45deg] sm:size-5" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-ink/20 px-3 py-3 text-[13px] font-semibold text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ink-foreground sm:min-h-0 sm:gap-2 sm:px-7 sm:py-4 sm:text-base"
            >
              <Download className="size-4 shrink-0" />
              Download Resume
            </a>
          </div>
        </div>

        <div className="fade-up relative lg:col-span-5" style={{ animationDelay: '400ms' }}>
          <HeroParallax>
            <div className="relative mx-auto w-full max-w-[420px] lg:ml-auto lg:max-w-[440px]">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-[2.75rem] bg-gradient-to-tr from-primary/20 via-lavender/45 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-primary/25 bg-lavender/20"
              />

              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-ink/10 bg-lavender/20 shadow-2xl shadow-ink/15">
                <div className="h-full w-full transition-transform duration-1000 ease-out group-hover:scale-105">
                  <div className="relative h-full w-full origin-[83%_100%] scale-[1.65]">
                    <Image
                      src={profile.heroImage}
                      alt={`${profile.name}, ${profile.role}`}
                      fill
                      priority
                      sizes="(min-width: 1024px) 440px, 90vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/55 via-ink/15 to-transparent"
                />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-ink-foreground/15 bg-ink/80 px-4 py-3 text-ink-foreground shadow-lg backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-semibold tracking-tight">{profile.name}</p>
                    <p className="text-xs text-lavender">{profile.role}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-primary px-3 py-1 font-display text-[11px] font-medium uppercase tracking-wider text-primary-foreground">
                    4+ Yrs
                  </span>
                </div>
              </div>
            </div>
          </HeroParallax>
        </div>
      </div>

      <div
        className="fade-up relative mx-auto mt-12 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
        style={{ animationDelay: '1100ms' }}
      >
        <p className="flex items-center gap-3 font-display text-xs font-medium uppercase tracking-[0.25em] text-ink">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
          </span>
          Open to exciting opportunities
        </p>
        <p className="text-sm text-muted-foreground">
          Currently designing at <span className="font-medium text-ink">{profile.currentCompany}</span>
        </p>
      </div>
    </section>
  )
}
