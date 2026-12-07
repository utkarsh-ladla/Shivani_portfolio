import Image from 'next/image'
import {
  Accessibility,
  Bot,
  CheckCircle2,
  Compass,
  Frame,
  Layers,
  LayoutGrid,
  Megaphone,
  Palette,
  Play,
  Search,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Type,
  Wand2,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { skills, tools } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const skillIcons: Record<string, { icon: LucideIcon; color: string }> = {
  'User Research': { icon: Search, color: 'text-sky-400' },
  'Journey Mapping': { icon: Compass, color: 'text-emerald-400' },
  Wireframing: { icon: Frame, color: 'text-amber-400' },
  Prototyping: { icon: Play, color: 'text-violet-400' },
  'Information Architecture': { icon: Layers, color: 'text-cyan-400' },
  'Visual Hierarchy': { icon: SlidersHorizontal, color: 'text-pink-400' },
  Typography: { icon: Type, color: 'text-rose-400' },
  'Brand Identity': { icon: Palette, color: 'text-fuchsia-400' },
  'Social Media Design': { icon: Share2, color: 'text-indigo-400' },
  'Campaign Design': { icon: Megaphone, color: 'text-orange-400' },
  'Usability Testing': { icon: CheckCircle2, color: 'text-teal-400' },
  'Design Systems': { icon: LayoutGrid, color: 'text-lavender' },
  'Accessibility (WCAG)': { icon: Accessibility, color: 'text-lime-400' },
  'AI-Assisted Design': { icon: Sparkles, color: 'text-purple-400' },
  'Generative AI': { icon: Wand2, color: 'text-sky-300' },
  'Prompt Engineering': { icon: Bot, color: 'text-emerald-300' },
}

function SkillRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items]
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul className="marquee-track flex w-max gap-3" data-reverse={reverse}>
        {loop.map((skill, i) => {
          const entry = skillIcons[skill]
          const Icon = entry?.icon
          return (
            <li
              key={`${skill}-${i}`}
              aria-hidden={i >= items.length ? 'true' : undefined}
              className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-ink-foreground/15 px-5 py-3 font-display text-lg text-ink-foreground transition-colors duration-300 hover:border-lavender hover:bg-lavender hover:text-ink"
            >
              {Icon && (
                <Icon
                  aria-hidden="true"
                  className={cn(
                    'size-4 shrink-0 transition-colors duration-300 group-hover:text-ink',
                    entry.color,
                  )}
                />
              )}
              {skill}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Toolkit() {
  const half = Math.ceil(skills.length / 2)
  return (
    <section id="skills" className="rounded-[2.5rem] bg-ink px-4 py-24 text-ink-foreground md:mx-4 md:px-8 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <Reveal className="flex flex-col gap-6">
          <SectionLabel className="text-lavender">My creative toolkit</SectionLabel>
          <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tighter text-balance md:text-6xl">
            The tools and craft behind <span className="text-lavender">every pixel.</span>
          </h2>
        </Reveal>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {tools.map((tool, i) => (
            <Reveal as="li" key={tool.name} delay={i * 70}>
              <div className="group flex h-full flex-col gap-4 rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-4 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-primary hover:bg-primary sm:gap-8 sm:rounded-3xl sm:p-5">
                <span className="flex size-10 items-center justify-center rounded-xl border border-ink-foreground/10 bg-ink/80 p-2 transition-transform duration-500 group-hover:rotate-6 sm:size-12 sm:rounded-2xl sm:p-2.5">
                  <Image
                    src={tool.logo}
                    alt={`${tool.name} logo`}
                    width={28}
                    height={28}
                    className="size-6 object-contain sm:size-7"
                  />
                </span>
                <div className="flex flex-col gap-0.5 sm:gap-1">
                  <p className="font-display text-sm font-semibold sm:text-base">{tool.name}</p>
                  <p className="text-xs text-ink-foreground/70 group-hover:text-ink-foreground sm:text-sm">{tool.use}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={150} className="-mx-4 flex flex-col gap-3 md:-mx-8">
          <h3 className="sr-only">Skills</h3>
          <SkillRow items={skills.slice(0, half)} />
          <SkillRow items={skills.slice(half)} reverse />
        </Reveal>
      </div>
    </section>
  )
}
