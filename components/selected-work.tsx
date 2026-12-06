import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { projects, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const layout = [
  { col: 'lg:col-span-12', aspect: 'aspect-[4/3] md:aspect-[21/9]' },
  { col: 'lg:col-span-7', aspect: 'aspect-[4/3]' },
  { col: 'lg:col-span-5 lg:mt-24', aspect: 'aspect-[4/5]' },
  { col: 'lg:col-span-5', aspect: 'aspect-[4/5]' },
  { col: 'lg:col-span-7 lg:mt-24', aspect: 'aspect-[4/3]' },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { aspect } = layout[index % layout.length]
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-6 focus-visible:outline-none"
    >
      <div
        className={cn(
          'relative overflow-hidden rounded-[2rem] bg-ink-foreground/5 ring-primary ring-offset-4 ring-offset-ink group-focus-visible:ring-2',
          aspect,
        )}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={index === 0 ? '100vw' : '(min-width: 1024px) 55vw, 100vw'}
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/30" />
        <span className="absolute bottom-6 right-6 inline-flex translate-y-4 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          View Project
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {project.categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-ink-foreground/15 px-3 py-1 text-xs font-medium text-lavender"
            >
              {cat}
            </span>
          ))}
          <span className="ml-auto font-display text-sm text-ink-foreground/60">{project.year}</span>
        </div>
        <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-foreground md:text-3xl">
          {project.title}
          <span className="text-ink-foreground/50"> — {project.subtitle}</span>
        </h3>
        <p className="max-w-2xl leading-relaxed text-ink-foreground/70">{project.description}</p>
      </div>
    </a>
  )
}

export function SelectedWork() {
  return (
    <section id="work" className="rounded-t-[2.5rem] bg-ink px-4 py-24 text-ink-foreground md:px-8 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="flex flex-col gap-6">
            <SectionLabel className="text-lavender">Selected work</SectionLabel>
            <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tighter text-balance md:text-6xl">
              A collection of digital experiences and{' '}
              <span className="text-lavender">creative explorations.</span>
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="font-display text-sm uppercase tracking-[0.25em] text-ink-foreground/60">
              {String(projects.length).padStart(2, '0')} Projects
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-x-8 gap-y-16 lg:grid-cols-12">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.title} delay={(i % 2) * 120} className={layout[i % layout.length].col}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
