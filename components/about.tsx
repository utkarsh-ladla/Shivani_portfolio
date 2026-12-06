import Image from 'next/image'
import { Award, Layers, PenTool, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { certifications, profile } from '@/lib/portfolio-data'

const highlights = [
  { icon: Sparkles, title: '4+ Years', caption: 'of design experience' },
  { icon: Layers, title: 'UI/UX & Product', caption: 'Interfaces, flows, dashboards' },
  { icon: PenTool, title: 'Graphic & Visual', caption: 'Brands, campaigns, creatives' },
]

export function About() {
  return (
    <section id="about" className="px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-7">
          <Reveal>
            <SectionLabel className="text-ink">A little about me</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink text-balance md:text-5xl">
              A multidisciplinary designer creating work that is{' '}
              <span className="text-primary">beautiful</span> and works{' '}
              <span className="text-primary">effectively</span>.
            </h2>
          </Reveal>
          <Reveal delay={200} className="flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              {
                "I'm a multidisciplinary designer passionate about creating digital products and visual experiences that combine creativity, functionality, and purpose."
              }
            </p>
            <p>
              With experience in UI/UX design and graphic design, I enjoy transforming complex ideas
              into simple, intuitive, and visually engaging solutions.
            </p>
            <p>
              From website interfaces and dashboards to branding, social media creatives, and
              marketing campaigns, I focus on creating designs that look beautiful and work
              effectively.
            </p>
          </Reveal>

          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {highlights.map((item, i) => (
              <Reveal as="li" key={item.title} delay={250 + i * 100}>
                <div className="group flex h-full flex-row items-center gap-4 rounded-2xl border border-border p-4 transition-colors duration-500 hover:border-primary hover:bg-ink sm:flex-col sm:items-start sm:gap-6 sm:rounded-3xl sm:p-6">
                  <item.icon className="size-6 shrink-0 text-primary transition-transform duration-500 group-hover:rotate-12" />
                  <div className="flex flex-col gap-0.5 sm:gap-1">
                    <p className="font-display text-lg font-semibold text-ink transition-colors duration-500 group-hover:text-ink-foreground sm:text-xl">
                      {item.title}
                    </p>
                    <p className="text-sm text-muted-foreground transition-colors duration-500 group-hover:text-lavender">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={150} className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image
              src="/about-studio.png"
              alt="A designer's desk with a laptop showing wireframes, sketches, and violet color swatches"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 left-4 right-4 rounded-3xl border border-ink-foreground/10 bg-ink/90 p-6 text-ink-foreground shadow-2xl backdrop-blur-md md:-left-10 md:right-auto md:max-w-xs">
            <p className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.25em] text-lavender">
              <Award className="size-4" />
              Certifications
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm leading-relaxed">
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
            <p className="sr-only">{profile.name}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
