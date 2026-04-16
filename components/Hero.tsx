'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLanguage } from './LanguageProvider'

gsap.registerPlugin(useGSAP)

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const { tx } = useLanguage()

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Set initial states
      gsap.set('.corner-bracket', { opacity: 0, scale: 0.85 })
      gsap.set('.hero-badge', { y: 20, opacity: 0 })
      gsap.set('.hero-line-1', { yPercent: 110 })
      gsap.set('.hero-line-2', { yPercent: 110 })
      gsap.set('.hero-sub', { y: 28, opacity: 0 })
      gsap.set('.hero-cta', { y: 18, opacity: 0 })
      gsap.set('.hero-bottom', { opacity: 0 })
      gsap.set('.hero-deco', { opacity: 0 })

      // 0.1 — corner brackets appear with slight scale
      tl.to('.corner-bracket', {
        opacity: 1,
        scale: 1,
        stagger: 0.07,
        duration: 0.5,
        ease: 'back.out(1.4)',
      }, 0.1)

      // 0.3 — decorative mono labels
      tl.to('.hero-deco', {
        opacity: 1,
        stagger: 0.12,
        duration: 0.6,
      }, 0.3)

      // 0.55 — badge slides up
      tl.to('.hero-badge', {
        y: 0,
        opacity: 1,
        duration: 0.55,
      }, 0.55)

      // 0.75 — H1 line 1 mask reveal
      tl.to('.hero-line-1', {
        yPercent: 0,
        duration: 0.95,
        ease: 'expo.out',
      }, 0.75)

      // 0.95 — H1 line 2 mask reveal
      tl.to('.hero-line-2', {
        yPercent: 0,
        duration: 0.95,
        ease: 'expo.out',
      }, 0.95)

      // 1.35 — subtitle
      tl.to('.hero-sub', {
        y: 0,
        opacity: 1,
        duration: 0.65,
      }, 1.35)

      // 1.58 — CTAs stagger
      tl.to('.hero-cta', {
        y: 0,
        opacity: 1,
        stagger: 0.13,
        duration: 0.55,
      }, 1.58)

      // 1.9 — bottom elements
      tl.to('.hero-bottom', {
        opacity: 1,
        duration: 0.8,
      }, 1.9)

      // Looping counter in bottom right (000 → 247)
      const counterObj = { val: 0 }
      tl.to(counterObj, {
        val: 247,
        duration: 2.2,
        ease: 'none',
        onUpdate() {
          const el = containerRef.current?.querySelector('.hero-counter')
          if (el) el.textContent = String(Math.round(counterObj.val)).padStart(3, '0')
        },
      }, 1.9)
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg"
    >
      {/* Enhanced blueprint grid in hero */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Radial fade to darken edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, #050507 100%)',
        }}
      />

      {/* Hero image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/img/hero.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.35,
        }}
      />

      {/* Accent glow — subtle */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(200,255,0,0.045) 0%, transparent 70%)',
        }}
      />


      {/* Corner brackets */}
      <div className="corner-bracket absolute top-8 left-8 md:top-14 md:left-14 w-9 h-9 border-l border-t border-white/30" />
      <div className="corner-bracket absolute top-8 right-8 md:top-14 md:right-14 w-9 h-9 border-r border-t border-white/30" />
      <div className="corner-bracket absolute bottom-8 left-8 md:bottom-14 md:left-14 w-9 h-9 border-l border-b border-white/30" />
      <div className="corner-bracket absolute bottom-8 right-8 md:bottom-14 md:right-14 w-9 h-9 border-r border-b border-white/30" />

      {/* Decorative top label */}
      <div className="hero-deco absolute top-8 left-1/2 -translate-x-1/2 hidden md:block">
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/18">
          SYS.INIT // VISION.LABEL.V2
        </span>
      </div>

      {/* Decorative vertical ruler — left */}
      <div className="hero-deco absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-white/[0.07]" />
        <span className="font-mono text-[8px] tracking-[0.2em] text-white/18 [writing-mode:vertical-rl] rotate-180">
          48.1523°N
        </span>
        <div className="w-px h-16 bg-gradient-to-t from-transparent to-white/[0.07]" />
      </div>

      {/* Decorative vertical ruler — right */}
      <div className="hero-deco absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-white/[0.07]" />
        <span className="font-mono text-[8px] tracking-[0.2em] text-white/18 [writing-mode:vertical-rl]">
          16.3739°E
        </span>
        <div className="w-px h-16 bg-gradient-to-t from-transparent to-white/[0.07]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-3 mb-10 px-4 py-2 border border-white/[0.07] bg-surface">
          <span className="pulse-dot w-1.5 h-1.5 bg-accent" />
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-muted">
            {tx.hero.badge}
          </span>
        </div>

        {/* Heading — mask reveal per line */}
        <h1
          className="font-display font-black leading-[0.92] tracking-tight mb-8"
          style={{ fontSize: 'clamp(54px, 9vw, 108px)' }}
        >
          <div className="overflow-hidden">
            <div className="hero-line-1">{tx.hero.h1a}</div>
          </div>
          <div className="overflow-hidden">
            <div className="hero-line-2 text-accent">{tx.hero.h1b}</div>
          </div>
        </h1>

        {/* Subtitle */}
        <p
          className="hero-sub text-muted max-w-xl mx-auto leading-[1.75] mb-10"
          style={{ fontSize: 'clamp(15px, 1.8vw, 18px)' }}
        >
          {tx.hero.subtitle}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#servicios"
            className="hero-cta w-full sm:w-auto px-8 py-3.5 bg-accent text-bg font-display font-bold text-sm hover:bg-accent/90 transition-colors duration-150 cursor-pointer"
          >
            {tx.hero.cta1}
          </a>
          <a
            href="#contacto"
            className="hero-cta w-full sm:w-auto px-8 py-3.5 border border-white/[0.12] text-white font-mono text-[12px] tracking-widest uppercase hover:border-white/30 transition-colors duration-150 cursor-pointer"
          >
            {tx.hero.cta2}
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="hero-bottom absolute bottom-8 left-0 right-0 flex items-end justify-between px-8 md:px-16">
        {/* Status */}
        <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-white/18 hidden md:block">
          STATUS: ONLINE<span className="cursor-blink">_</span>
        </span>

        {/* Scroll indicator */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        </div>

        {/* Counter */}
        <span className="font-mono text-[9px] tracking-[0.25em] text-white/18 hidden md:block">
          [<span className="hero-counter">000</span>] PKT
        </span>
      </div>
    </section>
  )
}
