'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, ExternalLink, Globe, Monitor, Tablet, X } from 'lucide-react'
import { projects, type Project } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const categoryFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'ui-ux', label: 'UI/UX', match: ['UI/UX Design', 'Product Design', 'Dashboard UI'] },
  { id: 'web', label: 'Web Design', match: ['Web Design', 'Website Design'] },
  { id: 'wireframe', label: 'Wireframes', match: ['Wireframe', 'Wireframing'] },
  { id: 'branding', label: 'Branding & Logo', match: ['Branding', 'Logo', 'Brand Identity'] },
  { id: 'digital', label: 'Digital Design', match: ['Graphic Design', 'Visual Communication', 'Digital Design'] },
  { id: 'ai', label: 'AI Design', match: ['AI Design'] },
] as const

type FilterId = (typeof categoryFilters)[number]['id']

function matchesFilter(project: Project, filterId: FilterId) {
  if (filterId === 'all') return true
  const filter = categoryFilters.find((f) => f.id === filterId)
  if (!filter || !('match' in filter)) return true
  return project.categories.some((cat) => (filter.match as readonly string[]).includes(cat))
}

export function ProjectsArchive() {
  const [selectedFilter, setSelectedFilter] = useState<FilterId>('all')
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [activeTab, setActiveTab] = useState(0)

  const filteredProjects = useMemo(
    () => projects.filter((p) => matchesFilter(p, selectedFilter)),
    [selectedFilter],
  )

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
    <div className="min-h-screen bg-ink text-ink-foreground">
      <header className="sticky top-0 z-40 border-b border-ink-foreground/10 bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/15 px-4 py-2 text-sm font-medium text-ink-foreground/85 transition-colors hover:border-lavender hover:text-lavender"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <Link
            href="/"
            style={{ fontFamily: 'var(--font-signature)', fontSize: '1.75rem', fontWeight: 700 }}
            className="text-ink-foreground"
          >
            Shivani<span className="text-primary">.</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 md:gap-12 md:px-8 md:py-24">
        <div className="flex flex-col gap-6">
          <p className="font-display text-xs font-medium uppercase tracking-[0.3em] text-lavender">
            Project Archive
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-tighter text-balance md:text-6xl">
            Every design crafted across{' '}
            <span className="text-lavender">UI/UX, branding &amp; digital.</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-foreground/70">
            Browse all projects by discipline - from website interfaces and product dashboards to
            brand identities and campaign visuals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {categoryFilters.map((filter) => {
            const count = projects.filter((p) => matchesFilter(p, filter.id)).length
            const isActive = selectedFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedFilter(filter.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300 sm:px-4 sm:py-2.5 sm:text-sm',
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                    : 'border-ink-foreground/15 bg-ink-foreground/5 text-ink-foreground/75 hover:border-lavender/50 hover:text-ink-foreground',
                )}
              >
                <span>{filter.label}</span>
                <span
                  className={cn(
                    'hidden rounded-full px-2 py-0.5 text-xs sm:inline-block',
                    isActive ? 'bg-ink/25 text-primary-foreground' : 'bg-ink-foreground/10 text-lavender',
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-3xl border border-ink-foreground/10 bg-ink-foreground/5 p-12 text-center">
            <p className="font-display text-xl font-semibold text-ink-foreground">
              No projects in this category yet.
            </p>
            <p className="mt-2 text-sm text-ink-foreground/65">
              Select another category or view all projects.
            </p>
          </div>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const hasDesigns = Boolean(project.designs?.length)
              return (
                <li
                  key={project.title}
                  className="group flex flex-col justify-between gap-5 rounded-[2rem] border border-ink-foreground/10 bg-ink-foreground/[0.03] p-5 transition-colors duration-300 hover:border-primary/50"
                >
                  <div className="flex flex-col gap-5">
                    {hasDesigns ? (
                      <button
                        type="button"
                        onClick={() => openDesign(project)}
                        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-ink-foreground/5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        {project.categories.includes('AI Design') ? (
                          <div className="absolute inset-0 overflow-hidden">
                            <iframe
                              src={`${project.href}#toolbar=0&navpanes=0&scrollbar=0&statusbar=0&messages=0&view=FitH`}
                              title={project.imageAlt}
                              scrolling="no"
                              tabIndex={-1}
                              aria-hidden="true"
                              style={{
                                pointerEvents: 'none',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                /* render at full size then scale down to fit card */
                                width: 'calc(100% / 0.4 + 20px)', /* +20px clips the scrollbar */
                                height: 'calc(100% / 0.4)',
                                transform: 'scale(0.4)',
                                transformOrigin: 'top left',
                                border: 'none',
                              }}
                            />
                          </div>
                        ) : (
                          <Image
                            src={project.image}
                            alt={project.imageAlt}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 95vw"
                            style={{ objectPosition: 'top center' }}
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        )}
                        <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/25" />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
                          Preview Design
                          <ArrowUpRight className="size-3.5" />
                        </span>
                      </button>
                    ) : (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 95vw"
                          style={{ objectPosition: 'top center' }}
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </a>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      {project.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full border border-ink-foreground/15 px-3 py-1 text-xs font-medium text-lavender"
                        >
                          {cat}
                        </span>
                      ))}
                      <span className="ml-auto font-display text-xs text-ink-foreground/60">
                        {project.year}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h2 className="font-display text-xl font-semibold tracking-tight text-ink-foreground">
                        {project.title}
                        <span className="text-ink-foreground/50"> -{project.subtitle}</span>
                      </h2>
                      <p className="text-sm leading-relaxed text-ink-foreground/70">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    {hasDesigns ? (
                      <button
                        type="button"
                        onClick={() => openDesign(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink-foreground/15 px-4 py-2 text-xs font-semibold text-ink-foreground transition-colors hover:border-lavender hover:bg-lavender hover:text-ink"
                      >
                        Preview Design
                        <ArrowUpRight className="size-3.5" />
                      </button>
                    ) : (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink-foreground/15 px-4 py-2 text-xs font-semibold text-ink-foreground transition-colors hover:border-lavender hover:bg-lavender hover:text-ink"
                      >
                        View Project
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-lavender hover:text-ink"
                      >
                        <Globe className="size-3.5" />
                        Go Live
                      </a>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </main>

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
              {activeProject.categories.includes('AI Design') ? (
                <iframe
                  src={activeDesign.pdfUrl}
                  title={`${activeProject.title} ${activeDesign.label}`}
                  className="h-full min-h-[70vh] w-full rounded-2xl border border-ink-foreground/10"
                />
              ) : (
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
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
