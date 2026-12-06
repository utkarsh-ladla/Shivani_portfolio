import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { skills, tools } from '@/lib/portfolio-data'

function initials(name: string) {
  const word = name.replace('Adobe ', '')
  return word.slice(0, 2)
}

function SkillRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items]
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul className="marquee-track flex w-max gap-3" data-reverse={reverse}>
        {loop.map((skill, i) => (
          <li
            key={`${skill}-${i}`}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className="whitespace-nowrap rounded-full border border-ink-foreground/15 px-6 py-3 font-display text-lg text-ink-foreground transition-colors duration-300 hover:border-lavender hover:bg-lavender hover:text-ink"
          >
            {skill}
          </li>
        ))}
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

        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {tools.map((tool, i) => (
            <Reveal as="li" key={tool.name} delay={i * 70}>
              <div className="group flex h-full flex-col gap-8 rounded-3xl border border-ink-foreground/10 bg-ink-foreground/5 p-5 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-primary hover:bg-primary">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-lavender font-display text-lg font-bold text-ink transition-transform duration-500 group-hover:rotate-6">
                  {initials(tool.name)}
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-display font-semibold">{tool.name}</p>
                  <p className="text-sm text-ink-foreground/70 group-hover:text-ink-foreground">{tool.use}</p>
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
