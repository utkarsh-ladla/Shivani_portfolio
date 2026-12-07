'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ExternalLink, Globe, Monitor, Tablet, X } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { projects, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const layout = [
  { col: 'lg:col-span-12', aspect: 'aspect-[4/3] md:aspect-[21/9]' },
  { col: 'lg:col-span-7', aspect: 'aspect-[16/10]' },
  { col: 'lg:col-span-5 lg:mt-16', aspect: 'aspect-[4/3]' },
  { col: 'lg:col-span-5', aspect: 'aspect-[4/3]' },
  { col: 'lg:col-span-7 lg:mt-16', aspect: 'aspect-[16/10]' },
]

function ProjectCard({
  project,
  index,
  onOpenDesign,
}: {
  project: Project
  index: number
  onOpenDesign: (project: Project) => void
}) {
  const { aspect } = layout[index % layout.length]
  const hasDesigns = Boolean(project.designs?.length)

  const cardInner = (
    <>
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
          style={{ objectPosition: 'top center' }}
          className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/30" />
        <span className="absolute bottom-6 right-6 inline-flex translate-y-4 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          {hasDesigns ? 'Preview Design' : 'View Project'}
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
          <span className="text-ink-foreground/50"> -{project.subtitle}</span>
        </h3>
        <p className="max-w-2xl leading-relaxed text-ink-foreground/70">{project.description}</p>
      </div>
    </>
  )

  if (hasDesigns) {
    return (
      <div className="group flex w-full flex-col gap-6">
        <button
          type="button"
          onClick={() => onOpenDesign(project)}
          className="flex w-full cursor-pointer flex-col gap-6 text-left focus-visible:outline-none"
        >
          {cardInner}
        </button>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors duration-300 hover:bg-lavender hover:text-ink"
          >
            <Globe className="size-4" />
            Go Live
            <ArrowUpRight className="size-4" />
          </a>
        )}
      </div>
    )
  }

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-6 focus-visible:outline-none"
    >
      {cardInner}
    </a>
  )
}

export function SelectedWork() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [activeTab, setActiveTab] = useState(0)
  const featuredProjects = projects.filter((project) => !project.archiveOnly)

  useEffect(() => {
    if (!activeProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeProject])

  const openDesign = (project: Project) => {
    setActiveTab(0)
    setActiveProject(project)
  }

  const activeDesign = activeProject?.designs?.[activeTab] ?? activeProject?.designs?.[0]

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
              {String(featuredProjects.length).padStart(2, '0')} Projects
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-x-8 gap-y-16 lg:grid-cols-12">
          {featuredProjects.map((project, i) => {
            const isLogoStrip = project.title === 'Brand & Logo Identity' && project.designs?.length
            if (isLogoStrip) {
              return (
                <Reveal as="li" key={project.title} delay={(i % 2) * 120} className="lg:col-span-12">
                  <div className="flex flex-col gap-6 rounded-[2rem] border border-ink-foreground/10 bg-ink-foreground/[0.03] p-6 md:p-8">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                      {project.designs!.map((logo, idx) => (
                        <button
                          key={logo.label}
                          type="button"
                          onClick={() => {
                            setActiveTab(idx)
                            setActiveProject(project)
                          }}
                          className="group relative flex aspect-[3/2] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-ink-foreground/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <Image
                            src={logo.image}
                            alt={`${logo.label} logo`}
                            fill
                            sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                            className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                          />
                        </button>
                      ))}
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
                        <span className="ml-auto font-display text-sm text-ink-foreground/60">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-foreground md:text-3xl">
                        {project.title}
                        <span className="text-ink-foreground/50"> -{project.subtitle}</span>
                      </h3>
                      <p className="max-w-3xl leading-relaxed text-ink-foreground/70">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            }

            return (
              <Reveal as="li" key={project.title} delay={(i % 2) * 120} className={layout[i % layout.length].col}>
                <ProjectCard project={project} index={i} onOpenDesign={openDesign} />
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="flex justify-center pt-4">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 rounded-full border border-ink-foreground/20 bg-ink-foreground/5 px-8 py-4 font-display text-base font-semibold text-ink-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            View All Projects
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>

      {activeProject && activeDesign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} design preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-3 backdrop-blur-md md:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-ink-foreground/15 bg-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-3 border-b border-ink-foreground/10 px-4 py-3.5 md:flex-row md:items-center md:justify-between md:px-5 md:py-4">
              <div className="flex items-start justify-between gap-3 md:flex-1">
                <h3 className="font-display text-base font-semibold text-ink-foreground sm:text-lg md:text-xl">
                  {activeProject.title}
                  <span className="text-ink-foreground/50"> -{activeProject.subtitle}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close preview"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/20 text-lavender transition-colors hover:bg-primary hover:text-primary-foreground md:hidden"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeProject.designs && activeProject.designs.length > 1 && (
                  <div className="flex items-center rounded-full border border-ink-foreground/15 bg-ink-foreground/5 p-1">
                    {activeProject.designs.map((design, idx) => (
                      <button
                        key={design.label}
                        type="button"
                        onClick={() => setActiveTab(idx)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                          activeTab === idx
                            ? 'bg-primary text-primary-foreground'
                            : 'text-ink-foreground/70 hover:text-ink-foreground',
                        )}
                      >
                        {design.label === 'Tablet' ? (
                          <Tablet className="size-3.5" />
                        ) : (
                          <Monitor className="size-3.5" />
                        )}
                        {design.label}
                      </button>
                    ))}
                  </div>
                )}

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-lavender hover:text-ink"
                  >
                    <Globe className="size-3.5" />
                    Go Live
                  </a>
                )}

                <a
                  href={activeDesign.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-foreground/15 px-4 py-2 text-xs font-medium text-lavender transition-colors hover:border-lavender hover:bg-lavender hover:text-ink"
                >
                  Open PDF
                  <ExternalLink className="size-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close preview"
                  className="hidden size-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/20 text-lavender transition-colors hover:bg-primary hover:text-primary-foreground md:inline-flex"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-ink-foreground/5 p-4 md:p-6">
              <div
                className={cn(
                  'mx-auto overflow-hidden rounded-2xl border border-ink-foreground/10 bg-white shadow-xl',
                  activeProject.title === 'Brand & Logo Identity'
                    ? 'flex max-w-2xl items-center justify-center p-8 md:p-12'
                    : activeDesign.label === 'Tablet'
                      ? 'max-w-2xl'
                      : 'max-w-5xl',
                )}
              >
                <img
                  src={activeDesign.image}
                  alt={`${activeProject.title} ${activeDesign.label} design`}
                  className={cn(
                    activeProject.title === 'Brand & Logo Identity'
                      ? 'max-h-[65vh] w-auto max-w-full object-contain'
                      : 'h-auto w-full',
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
