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
    <div className="relative h-28 w-28">
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full animate-spin"
        style={{ animationDuration: '14s' }}
        aria-hidden="true"
      >
        <defs>
          <path id="cp" d="M60,60 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1-100,0" />
        </defs>
        <text
          fill="white"
          style={{ fontSize: '10.5px', fontFamily: 'inherit', letterSpacing: '1px', fontWeight: 600 }}
        >
          <textPath href="#cp">{label}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex size-10 items-center justify-center rounded-full bg-lavender">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2v9M4 7l4 4 4-4" stroke="#111426" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

/* Shared easing */
const ease = 'cubic-bezier(0.16, 1, 0.3, 1)'

function heroStyle(
  mounted: boolean,
  delay: number,
  from: { opacity?: number; y?: number; x?: number; scale?: number; rotate?: number },
): React.CSSProperties {
  const { opacity = 0, y = 0, x = 0, scale = 1, rotate = 0 } = from
  const transforms = []
  if (!mounted) {
    if (y) transforms.push(`translateY(${y}px)`)
    if (x) transforms.push(`translateX(${x}px)`)
    if (scale !== 1) transforms.push(`scale(${scale})`)
    if (rotate) transforms.push(`rotate(${rotate}deg)`)
  }
  return {
    opacity: mounted ? 1 : opacity,
    transform: transforms.length ? transforms.join(' ') : 'none',
    transition: `opacity 0.9s ${ease} ${delay}ms, transform 0.9s ${ease} ${delay}ms`,
  }
}

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Small RAF delay so browser paints the initial hidden state first
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setMounted(true))
    })
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-svh overflow-hidden bg-[#0c0e1a]"
      style={{ paddingTop: '64px' }}
    >
      {/* ── Background texture ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Large primary radial — top left */}
        <div className="absolute -left-32 -top-32 h-[600px] w-[600px] rounded-full bg-primary/20 blur-[120px]" />
        {/* Medium lavender radial — bottom right */}
        <div className="absolute -bottom-20 -right-20 h-[500px] w-[500px] rounded-full bg-lavender/15 blur-[100px]" />
        {/* Small primary radial — center right */}
        <div className="absolute right-1/4 top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-primary/10 blur-[80px]" />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle, #7965f5 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Top edge glow line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        {/* Bottom edge glow line */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-lavender/30 to-transparent" />
      </div>
      {/* ── Status bar ── */}
      <div
        className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-4 md:px-10"
        style={heroStyle(mounted, 0, { opacity: 0, y: -16 })}
      >
        <p className="flex items-center gap-2 text-sm font-medium text-ink-foreground/70">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          Open to work &nbsp;·&nbsp; UI/UX &amp; graphic design roles
        </p>
        <p className="text-sm font-medium text-ink-foreground/50">
          India &nbsp;·&nbsp; <LiveClock />
        </p>
      </div>

      {/* ── Marquee row 1 — slides in from left ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute select-none overflow-hidden whitespace-nowrap leading-none"
        style={{
          top: '50%',
          transform: mounted ? 'translateY(-110%)' : 'translateY(-110%) translateX(-80px)',
          opacity: mounted ? 1 : 0,
          transition: `opacity 1.2s ${ease} 200ms, transform 1.2s ${ease} 200ms`,
        }}
      >
        <div className="marquee-track inline-flex items-center" style={{ animationDuration: '90s' }}>
          {[0, 1].map((i) => (
            <span key={i} className="inline-flex items-center">
              {['UI/UX DESIGNER', '·', 'GRAPHIC', '·', 'CREATIVE', '·', 'VISUAL', '·'].map((w, j) => (
                <span
                  key={j}
                  className={
                    w === '·'
                      ? 'mx-6 font-black text-primary'
                      : 'mx-4 font-display font-black tracking-tighter text-ink-foreground/75'
                  }
                  style={{ fontSize: 'clamp(72px, 10vw, 145px)', lineHeight: 1 }}
                >
                  {w}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── Marquee row 2 — slides in from right ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute select-none overflow-hidden whitespace-nowrap leading-none"
        style={{
          top: '50%',
          transform: mounted ? 'translateY(10%)' : 'translateY(10%) translateX(80px)',
          opacity: mounted ? 1 : 0,
          transition: `opacity 1.2s ${ease} 350ms, transform 1.2s ${ease} 350ms`,
        }}
      >
        <div className="marquee-track inline-flex items-center" data-reverse="true" style={{ animationDuration: '75s' }}>
          {[0, 1].map((i) => (
            <span key={i} className="inline-flex items-center">
              {['.Shivani Sinha', '·', '.based in India', '·', '.design lover', '·'].map((w, j) => (
                <span
                  key={j}
                  className="mx-4 font-display font-black italic tracking-tight"
                  style={{
                    fontSize: 'clamp(68px, 9.5vw, 135px)',
                    lineHeight: 1,
                    ...(w === '·' ? {
                      color: 'rgba(121,101,245,0.6)',
                    } : w === '.based in India' ? {
                      color: 'rgba(201,190,255,0.90)',
                    } : {
                      WebkitTextStroke: '1.5px rgba(246,245,242,0.22)',
                      WebkitTextFillColor: 'transparent',
                    }),
                  }}
                >
                  {w}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── Card ── */}
      <div
        className="relative z-10 flex min-h-[calc(100svh-170px)] items-center justify-center px-4"
        style={heroStyle(mounted, 500, { opacity: 0, scale: 0.88, y: 24 })}
      >
        <div className="relative">
          {/* Spin badge */}
          <div
            className="absolute -right-16 -top-16 z-20"
            style={heroStyle(mounted, 900, { opacity: 0, scale: 0.5, rotate: -30 })}
          >
            <a href="#about" aria-label="Go to About section" className="block">
              <SpinBadge />
            </a>
          </div>

          {/* Card */}
          <div
            className="relative overflow-hidden rounded-[2.5rem] border border-white/10"
            style={{ width: 'clamp(280px, 28vw, 400px)' }}
          >
            <div className="relative overflow-hidden bg-primary">
              <img
                src={profile.heroImage}
                alt={`${profile.name}, ${profile.role}`}
                style={{
                  width: '100%',
                  height: 'clamp(360px, 46vw, 520px)',
                  objectFit: 'cover',
                  objectPosition: '82% 72%',
                  transform: 'scale(1.6)',
                  transformOrigin: '82% 72%',
                  display: 'block',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#0c0e1a] via-[#0c0e1a]/60 to-transparent" />
            </div>

            <div className="relative z-20 -mt-5 flex items-center justify-between gap-3 bg-[#0c0e1a] px-5 pb-5 pt-2">
              <div>
                <p className="font-display text-[15px] font-bold leading-tight text-white">
                  {profile.name}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-lavender/75">
                  {profile.role}
                </p>
              </div>
              <a
                href="#work"
                aria-label="See work"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary transition-transform hover:scale-110"
              >
                <ArrowUpRight className="size-4 text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom strip ── */}
      <div
        className="relative z-10 flex flex-col items-start justify-between gap-4 px-6 pb-6 pt-5 md:flex-row md:items-center md:px-10"
        style={heroStyle(mounted, 700, { opacity: 0, y: 28 })}
      >
        <p className="max-w-sm text-base font-medium leading-relaxed text-ink-foreground/70">
          I turn ideas into{' '}
          <span className="font-bold text-ink-foreground">beautiful interfaces</span>,{' '}
          <span className="font-bold text-ink-foreground">bold brands</span> &amp; digital
          experiences people{' '}
          <span className="font-bold text-primary">just love.</span>
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary/80 hover:gap-3"
          >
            See my work
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary hover:bg-primary/20"
          >
            <Download className="size-4 shrink-0" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
