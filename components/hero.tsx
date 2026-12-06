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
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-4 pb-16 pt-32 md:px-8"
    >
      <div aria-hidden="true" className="hero-wash pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12">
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
            className="fade-up flex flex-wrap items-center gap-3"
            style={{ animationDelay: '900ms' }}
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:gap-3 hover:bg-ink"
            >
              Explore My Work
              <ArrowDownRight className="size-5 transition-transform duration-300 group-hover:rotate-[-45deg]" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-4 font-semibold text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ink-foreground"
            >
              <Download className="size-4" />
              Download Resume
            </a>
          </div>
        </div>

        <div className="fade-up relative lg:col-span-5" style={{ animationDelay: '400ms' }}>
          <HeroParallax>
            <div className="float-slow relative aspect-square w-full lg:scale-150">
              <Image
                src="/hero-composition.png"
                alt="Floating 3D design objects: a glass UI card, a violet ring, a pen tool curve, and color swatches"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-contain mix-blend-multiply"
              />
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
