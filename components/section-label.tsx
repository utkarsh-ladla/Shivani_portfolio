import { cn } from '@/lib/utils'

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 font-display text-xs font-medium uppercase tracking-[0.25em]',
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
      {children}
    </p>
  )
}
