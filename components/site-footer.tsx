import { ArrowUp } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="bg-ink px-4 pb-10 text-ink-foreground md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 border-t border-ink-foreground/15 pt-8 md:flex-row md:items-center">
        <div className="flex flex-col gap-1">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em]">
            Shivani Sinha © 2026
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-foreground/60">
            UI/UX Designer & Graphic Designer
          </p>
        </div>
        <p className="text-sm text-ink-foreground/60">Designed with creativity and passion.</p>
        <a
          href="#home"
          className="group inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-5 py-3 text-sm font-medium transition-colors hover:border-lavender hover:bg-lavender hover:text-ink"
        >
          Back to top
          <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  )
}
