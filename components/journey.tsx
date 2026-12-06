import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { experience } from '@/lib/portfolio-data'

export function Journey() {
  return (
    <section id="experience" className="px-4 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal className="flex flex-col gap-6 lg:sticky lg:top-32">
            <SectionLabel className="text-ink">My journey</SectionLabel>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tighter text-ink text-balance md:text-6xl">
              Where I&apos;ve been <span className="text-primary">designing</span>.
            </h2>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              Agency, product, and media teams — each shaping how I balance usability with strong
              visual storytelling.
            </p>
          </Reveal>
        </div>

        <ol className="relative flex flex-col gap-6 border-l border-border pl-8 md:pl-12 lg:col-span-8">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 120} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[calc(2rem+7px)] top-10 size-3.5 rounded-full border-4 border-background bg-primary ring-1 ring-primary md:-left-[calc(3rem+7px)]"
              />
              <article className="group flex flex-col gap-6 rounded-[2rem] border border-border p-8 transition-all duration-500 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10">
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                      {job.company}
                    </h3>
                    <p className="font-medium text-primary">{job.role}</p>
                  </div>
                  <p className="shrink-0 rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-ink">
                    {job.period}
                  </p>
                </div>
                <p className="leading-relaxed text-muted-foreground">{job.summary}</p>
                <ul className="grid gap-3 md:grid-cols-2">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-foreground">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
