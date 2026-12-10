'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

function LiveClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
    setTime(fmt())
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return <>{time} IST</>
}

function SpinBadge() {
  const label = '· OPEN TO WORK · UX/UI · GRAPHIC · DESIGN · '
  return (
    <div className="relative h-20 w-20 md:h-28 md:w-28">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin"
        style={{ animationDuration: '14s' }} aria-hidden="true">
        <defs>
          <path id="cp" d="M60,60 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1-100,0" />
        </defs>
        <text fill="white" style={{ fontSize: '10.5px', fontFamily: 'inherit', letterSpacing: '1px', fontWeight: 600 }}>
          <textPath href="#cp">{label}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex size-8 items-center justify-center rounded-full bg-lavender md:size-10">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2v9M4 7l4 4 4-4" stroke="#111426" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

const ease = 'cubic-bezier(0.16, 1, 0.3, 1)'

function heroStyle(mounted: boolean, delay: number,
  from: { opacity?: number; y?: number; scale?: number; rotate?: number }): React.CSSProperties {
  const { opacity = 0, y = 0, scale = 1, rotate = 0 } = from
  const t: string[] = []
  if (!mounted) {
    if (y) t.push(`translateY(${y}px)`)
    if (scale !== 1) t.push(`scale(${scale})`)
    if (rotate) t.push(`rotate(${rotate}deg)`)
  }
  return {
    opacity: mounted ? 1 : opacity,
    transform: t.length ? t.join(' ') : 'none',
    transition: `opacity 0.9s ${ease} ${delay}ms, transform 0.9s ${ease} ${delay}ms`,
  }
}

export function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section id="home" className="relative min-h-svh overflow-hidden bg-[#0c0e1a]" style={{ paddingTop: '64px' }}>

      {/* Background texture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full bg-primary/20 blur-[100px] md:h-[600px] md:w-[600px]" />
        <div className="absolute -bottom-20 -right-20 h-[300px] w-[300px] rounded-full bg-lavender/15 blur-[80px] md:h-[500px] md:w-[500px]" />
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'radial-gradient(circle, #7965f5 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-lavender/30 to-transparent" />
      </div>

      {/* Status bar */}
      <div className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3 md:px-10 md:py-4"
        style={heroStyle(mounted, 0, { opacity: 0, y: -16 })}>
        <p className="flex items-center gap-2 text-xs font-medium text-ink-foreground/70 md:text-sm">
          <span className="relative flex size-1.5 md:size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex size-full rounded-full bg-emerald-400" />
          </span>
          <span className="hidden sm:inline">Open to work · UI/UX &amp; graphic design roles</span>
          <span className="sm:hidden">Open to work</span>
        </p>
        <p className="text-xs font-medium text-ink-foreground/50 md:text-sm">India · <LiveClock /></p>
      </div>

      {/* Marquee — BEHIND everything, z-0 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center select-none overflow-hidden">
        <div className="whitespace-nowrap leading-none"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateX(0)' : 'translateX(-60px)',
            transition: `opacity 1.2s ${ease} 200ms, transform 1.2s ${ease} 200ms`,
          }}>
          <div className="marquee-track inline-flex items-center" style={{ animationDuration: '90s' }}>
            {[0, 1].map((i) => (
              <span key={i} className="inline-flex items-center">
                {['UI/UX DESIGNER', '·', 'GRAPHIC', '·', 'CREATIVE', '·', 'VISUAL', '·'].map((w, j) => (
                  <span key={j}
                    className={w === '·' ? 'mx-3 font-black text-primary md:mx-6' : 'mx-2 font-display font-black tracking-tighter text-ink-foreground/75 md:mx-4'}
                    style={{ fontSize: 'clamp(40px, 8vw, 145px)', lineHeight: 1 }}>
                    {w}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <div className="whitespace-nowrap leading-none mt-1"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateX(0)' : 'translateX(60px)',
            transition: `opacity 1.2s ${ease} 350ms, transform 1.2s ${ease} 350ms`,
          }}>
          <div className="marquee-track inline-flex items-center" data-reverse="true" style={{ animationDuration: '75s' }}>
            {[0, 1].map((i) => (
              <span key={i} className="inline-flex items-center">
                {['.Shivani Sinha', '·', '.based in India', '·', '.design lover', '·'].map((w, j) => (
                  <span key={j} className="mx-2 font-display font-black italic tracking-tight md:mx-4"
                    style={{
                      fontSize: 'clamp(36px, 7.5vw, 135px)', lineHeight: 1,
                      ...(w === '·' ? { color: 'rgba(121,101,245,0.6)' }
                        : w === '.based in India' ? { color: 'rgba(201,190,255,0.90)' }
                        : { WebkitTextStroke: '1.5px rgba(246,245,242,0.22)', WebkitTextFillColor: 'transparent' }),
                    }}>
                    {w}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main content — z-10 above marquee */}
      <div className="relative z-10 flex flex-col items-center justify-between" style={{ minHeight: 'calc(100svh - 64px)' }}>

        {/* Card area */}
        <div className="flex flex-1 items-center justify-center w-full px-6 py-8 md:py-12"
          style={heroStyle(mounted, 500, { opacity: 0, scale: 0.88, y: 24 })}>
          <div className="relative">
            {/* Spin badge */}
            <div className="absolute -right-8 -top-8 z-20 md:-right-14 md:-top-14"
              style={heroStyle(mounted, 900, { opacity: 0, scale: 0.5, rotate: -30 })}>
              <a href="#about" aria-label="Go to About section" className="block">
                <SpinBadge />
              </a>
            </div>

            {/* Card */}
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl md:rounded-[2.5rem]"
              style={{ width: 'clamp(240px, 60vw, 380px)' }}>
              <div className="relative overflow-hidden bg-primary">
                <img
                  src={profile.heroImage}
                  alt={`${profile.name}, ${profile.role}`}
                  style={{
                    width: '100%',
                    height: 'clamp(280px, 70vw, 500px)',
                    objectFit: 'cover',
                    objectPosition: '82% 72%',
                    transform: 'scale(1.6)',
                    transformOrigin: '82% 72%',
                    display: 'block',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#0c0e1a] via-[#0c0e1a]/60 to-transparent" />
              </div>
              <div className="relative z-20 -mt-4 flex items-center justify-between gap-3 bg-[#0c0e1a] px-4 pb-4 pt-2 md:px-5 md:pb-5">
                <div>
                  <p className="font-display text-sm font-bold leading-tight text-white md:text-[15px]">{profile.name}</p>
                  <p className="mt-0.5 text-[10px] font-medium text-lavender/75 md:text-[11px]">{profile.role}</p>
                </div>
                <a href="#work" aria-label="See work"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary transition-transform hover:scale-110 md:size-9">
                  <ArrowUpRight className="size-3.5 text-white md:size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip — always at bottom */}
        <div className="w-full px-5 pb-6 md:px-10"
          style={heroStyle(mounted, 700, { opacity: 0, y: 28 })}>
          <p className="mb-4 text-sm font-semibold leading-relaxed text-ink-foreground/70 md:text-base lg:text-lg">
            I turn ideas into{' '}
            <span className="font-extrabold text-ink-foreground">beautiful interfaces</span>,{' '}
            <span className="font-extrabold text-ink-foreground">bold brands</span> &amp; digital experiences people{' '}
            <span className="font-extrabold text-primary">just love.</span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary/80 hover:gap-3 md:px-6 md:py-3">
              See my work
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={profile.resumeUrl} download
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary hover:bg-primary/20 md:px-6 md:py-3">
              <Download className="size-4 shrink-0" />
              <span className="hidden sm:inline">Download Resume</span>
              <span className="sm:hidden">Resume</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
