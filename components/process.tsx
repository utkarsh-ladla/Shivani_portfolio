import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { processSteps } from '@/lib/portfolio-data'

export function Process() {
  return (
    <section id="process" className="px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <Reveal className="flex flex-col gap-6">
          <SectionLabel className="text-ink">How I approach design</SectionLabel>
          <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tighter text-ink text-balance md:text-6xl">
            A clear process for <span className="text-primary">confident</span> outcomes.
          </h2>
        </Reveal>

        <Reveal className="relative">
          <div
            aria-hidden="true"
            className="process-line absolute left-0 right-0 top-7 hidden h-0.5 bg-gradient-to-r from-primary via-lavender to-primary lg:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, i) => (
              <li key={step.title} className="group flex flex-col gap-6">
                <span className="flex size-14 items-center justify-center rounded-full border-2 border-primary bg-background font-display text-lg font-bold text-ink transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="max-w-xs leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
