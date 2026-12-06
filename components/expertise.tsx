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
                  <article className="group relative flex h-full min-h-80 flex-col justify-between gap-10 overflow-hidden rounded-[2rem] border border-border p-8 transition-all duration-500 hover:-translate-y-2 hover:border-ink hover:bg-ink">
                    <div className="flex items-start justify-between">
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-ink transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-6" />
                      </span>
                      <span className="font-display text-sm font-medium text-muted-foreground transition-colors duration-500 group-hover:text-lavender">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-ink transition-colors duration-500 group-hover:text-ink-foreground">
                        {item.title}
                      </h3>
                      <p className="leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-ink-foreground/70">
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
