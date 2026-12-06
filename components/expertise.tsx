import { Monitor, Palette, PenTool, Type } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { expertise } from '@/lib/portfolio-data'

const icons = { pen: PenTool, monitor: Monitor, palette: Palette, type: Type }

export function Expertise() {
  return (
    <section id="services" className="bg-ink">
      <div className="rounded-t-[2.5rem] bg-background px-4 py-24 md:px-8 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-16">
          <Reveal className="flex flex-col gap-6">
            <SectionLabel className="text-ink">What I do</SectionLabel>
            <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tighter text-ink text-balance md:text-6xl">
              Design that moves from <span className="text-primary">idea</span> to{' '}
              <span className="text-primary">impact</span>.
            </h2>
          </Reveal>

          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {expertise.map((item, i) => {
              const Icon = icons[item.icon]
              return (
                <Reveal as="li" key={item.title} delay={i * 100}>
                  <article className="group relative flex h-full flex-row items-start gap-4 overflow-hidden rounded-2xl border border-border p-5 transition-all duration-500 hover:-translate-y-2 hover:border-ink hover:bg-ink sm:min-h-80 sm:flex-col sm:justify-between sm:gap-10 sm:rounded-[2rem] sm:p-8">
                    <div className="flex shrink-0 items-start justify-between sm:w-full">
                      <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-ink transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground sm:size-14 sm:rounded-2xl">
                        <Icon className="size-5 sm:size-6" />
                      </span>
                      <span className="hidden font-display text-sm font-medium text-muted-foreground transition-colors duration-500 group-hover:text-lavender sm:inline">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5 sm:gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-ink transition-colors duration-500 group-hover:text-ink-foreground sm:text-2xl">
                          {item.title}
                        </h3>
                        <span className="font-display text-xs font-medium text-muted-foreground transition-colors duration-500 group-hover:text-lavender sm:hidden">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-ink-foreground/70 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
