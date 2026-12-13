'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ExternalLink, Globe, Monitor, Tablet, X } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { projects, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [activeTab, setActiveTab] = useState(0)

  const featuredProjects = projects.filter((p) => !p.archiveOnly)

  const openDesign = (project: Project) => {
    setActiveTab(0)
    setActiveProject(project)
  }

  const activeDesign = activeProject?.designs?.[activeTab] ?? activeProject?.designs?.[0]

  return (
    <section id="work" className="bg-ink px-4 py-20 text-ink-foreground md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <Reveal className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-5xl font-black leading-none tracking-tighter md:text-6xl lg:text-7xl">
              Selected work
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-foreground/55">
              Projects across UI/UX, branding, website design and digital creatives. Each one opens into the full design.
            </p>
          </div>
          <p className="font-display text-sm font-medium uppercase tracking-[0.25em] text-ink-foreground/35 md:pb-1">
            {String(featuredProjects.length).padStart(2, '0')} Projects
          </p>
        </Reveal>

        {/* ── Desktop accordion strips ── */}
        <Reveal delay={150} className="hidden md:block">
          <div
            className="flex h-[460px] gap-2 lg:h-[540px]"
            onMouseLeave={() => setActiveIndex(0)}
          >
            {featuredProjects.map((project, i) => {
              const isActive = i === activeIndex
              return (
                <div
                  key={project.title}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => {
                    if (project.designs?.length) openDesign(project)
                    else window.open(project.href, '_blank')
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      if (project.designs?.length) openDesign(project)
                      else window.open(project.href, '_blank')
                    }
                  }}
                  className={cn(
                    'group relative flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/[0.06] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    isActive ? 'flex-[4.5]' : 'flex-[0.55]',
                  )}
                  style={{ transition: 'flex 0.65s cubic-bezier(0.16,1,0.3,1)', minWidth: 0 }}
                >
                  {/* Image — use img tag, not fill, to avoid positioning issues */}
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className={cn(
                      'absolute inset-0 h-full w-full object-cover object-top transition-all duration-700',
                      isActive ? 'scale-[1.02] brightness-75' : 'scale-110 brightness-40',
                    )}
                  />

                  {/* Dark gradient — always */}
                  <div
                    className={cn(
                      'absolute inset-0 bg-gradient-to-t transition-opacity duration-500',
                      isActive
                        ? 'from-black/95 via-black/50 to-black/10'
                        : 'from-black/90 via-black/40 to-black/20',
                    )}
                  />

                  {/* Collapsed: rotated title */}
                  <div className={cn(
                    'absolute inset-0 flex items-center justify-center transition-opacity duration-300',
                    isActive ? 'opacity-0 pointer-events-none' : 'opacity-100',
                  )}>
                    <span
                      className="font-display text-xs font-bold uppercase tracking-[0.15em] text-white/70 whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {project.title}
                    </span>
                  </div>

                  {/* Expanded: full content */}
                  <div className={cn(
                    'absolute inset-x-0 bottom-0 flex flex-col items-start gap-2.5 p-6 text-left transition-all duration-500 lg:p-8',
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none',
                  )}>
                    {/* Category + year */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.categories.slice(0, 2).map((cat) => (
                        <span key={cat} className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/70 backdrop-blur-sm">
                          {cat}
                        </span>
                      ))}
                      <span className="ml-auto text-[11px] text-white/40">{project.year}</span>
                    </div>

                    {/* Subtitle */}
                    <p className="text-xs font-medium text-lavender/80">{project.subtitle}</p>

                    {/* Big title */}
                    <h3 className="font-display text-3xl font-black leading-none tracking-tight text-white lg:text-4xl">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="line-clamp-2 max-w-sm text-sm leading-relaxed text-white/60">
                      {project.description}
                    </p>

                    {/* CTA */}
                    <div className="flex items-center gap-2 pt-1">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-primary/90">
                        {project.designs?.length ? 'Preview Design' : 'View Project'}
                        <ArrowUpRight className="size-3.5" />
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                        >
                          <Globe className="size-3.5" />
                          Live
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="mt-3 text-center text-[11px] text-ink-foreground/30 tracking-wide">
            Hover a strip to expand &nbsp;·&nbsp; Click to open the design
          </p>
        </Reveal>

        {/* ── Mobile vertical accordion strips ── */}
        <div className="flex flex-col gap-3 md:hidden">
          {featuredProjects.map((project, i) => {
            const isActive = i === activeIndex
            return (
              <div
                key={project.title}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (!isActive) {
                    setActiveIndex(i)
                  } else if (project.designs?.length) {
                    openDesign(project)
                  } else {
                    window.open(project.href, '_blank')
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    if (!isActive) {
                      setActiveIndex(i)
                    } else if (project.designs?.length) {
                      openDesign(project)
                    } else {
                      window.open(project.href, '_blank')
                    }
                  }
                }}
                className={cn(
                  'group relative w-full cursor-pointer overflow-hidden rounded-2xl border border-white/[0.06] text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  isActive ? 'h-[340px]' : 'h-[68px]',
                )}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover object-top transition-all duration-700',
                    isActive ? 'scale-[1.02] brightness-75' : 'scale-105 brightness-40',
                  )}
                />

                <div
                  className={cn(
                    'absolute inset-0 bg-gradient-to-t transition-opacity duration-500',
                    isActive
                      ? 'from-black/95 via-black/55 to-black/15'
                      : 'from-black/80 via-black/50 to-black/30',
                  )}
                />

                {/* Collapsed: horizontal strip title */}
                <div
                  className={cn(
                    'absolute inset-0 flex items-center px-5 transition-opacity duration-300',
                    isActive ? 'pointer-events-none opacity-0' : 'opacity-100',
                  )}
                >
                  <h3 className="font-display text-lg font-bold tracking-tight text-white">
                    {project.title}
                  </h3>
                </div>

                {/* Expanded: full content */}
                <div
                  className={cn(
                    'absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 p-5 text-left transition-all duration-500',
                    isActive ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
                  )}
                >
                  <div className="flex w-full flex-wrap items-center gap-1.5">
                    {project.categories.slice(0, 2).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/75 backdrop-blur-sm"
                      >
                        {cat}
                      </span>
                    ))}
                    <span className="ml-auto text-[11px] text-white/45">{project.year}</span>
                  </div>

                  <p className="text-xs font-medium text-lavender/80">{project.subtitle}</p>

                  <h3 className="font-display text-2xl font-black leading-none tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="line-clamp-3 text-sm leading-relaxed text-white/70">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary/90">
                      {project.designs?.length ? 'Preview Design' : 'View Project'}
                      <ArrowUpRight className="size-3.5" />
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                      >
                        <Globe className="size-3.5" />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )
          })}

          <p className="mt-1 text-center text-[11px] tracking-wide text-ink-foreground/35">
            Tap a strip to expand &nbsp;·&nbsp; Tap again to open
          </p>
        </div>

        {/* View all */}
        <Reveal className="mt-12 flex justify-center">
          <Link href="/projects"
            className="group inline-flex items-center gap-3 rounded-full border border-ink-foreground/20 bg-ink-foreground/5 px-8 py-4 font-display text-sm font-semibold text-ink-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground">
            View All Projects
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>

      {/* ── Design preview modal ── */}
      {activeProject && activeDesign && (
        <div role="dialog" aria-modal="true" aria-label={`${activeProject.title} design preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-3 backdrop-blur-md md:p-6"
          onClick={() => setActiveProject(null)}>
          <div className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-ink-foreground/15 bg-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}>

            {/* Modal header */}
            <div className="flex flex-col gap-3 border-b border-ink-foreground/10 px-4 py-3.5 md:flex-row md:items-center md:justify-between md:px-5 md:py-4">
              <div className="flex items-start justify-between gap-3 md:flex-1">
                <h3 className="font-display text-base font-semibold text-ink-foreground sm:text-lg md:text-xl">
                  {activeProject.title}
                  <span className="text-ink-foreground/50"> —{activeProject.subtitle}</span>
                </h3>
                <button type="button" onClick={() => setActiveProject(null)} aria-label="Close preview"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/20 text-lavender transition-colors hover:bg-primary hover:text-primary-foreground md:hidden">
                  <X className="size-4" />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeProject.designs && activeProject.designs.length > 1 && (
                  <div className="flex items-center rounded-full border border-ink-foreground/15 bg-ink-foreground/5 p-1">
                    {activeProject.designs.map((design, idx) => (
                      <button key={design.label} type="button" onClick={() => setActiveTab(idx)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                          activeTab === idx ? 'bg-primary text-primary-foreground' : 'text-ink-foreground/70 hover:text-ink-foreground',
                        )}>
                        {design.label === 'Tablet' ? <Tablet className="size-3.5" /> : <Monitor className="size-3.5" />}
                        {design.label}
                      </button>
                    ))}
                  </div>
                )}
                {activeProject.liveUrl && (
                  <a href={activeProject.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-lavender hover:text-ink">
                    <Globe className="size-3.5" /> Go Live
                  </a>
                )}
                <a href={activeDesign.pdfUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-foreground/15 px-4 py-2 text-xs font-medium text-lavender transition-colors hover:border-lavender hover:bg-lavender hover:text-ink">
                  Open PDF <ExternalLink className="size-3.5" />
                </a>
                <button type="button" onClick={() => setActiveProject(null)} aria-label="Close preview"
                  className="hidden size-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/20 text-lavender transition-colors hover:bg-primary hover:text-primary-foreground md:inline-flex">
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Modal body */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-ink-foreground/5 p-4 md:p-6">
              <div className={cn(
                'mx-auto overflow-hidden rounded-2xl border border-ink-foreground/10 bg-white shadow-xl',
                activeProject.title === 'Brand & Logo Identity'
                  ? 'flex max-w-2xl items-center justify-center p-8 md:p-12'
                  : activeDesign.label === 'Tablet' ? 'max-w-2xl' : 'max-w-5xl',
              )}>
                <img src={activeDesign.image}
                  alt={`${activeProject.title} ${activeDesign.label} design`}
                  className={cn(
                    activeProject.title === 'Brand & Logo Identity'
                      ? 'max-h-[65vh] w-auto max-w-full object-contain' : 'h-auto w-full',
                  )} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
