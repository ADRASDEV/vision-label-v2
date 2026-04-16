'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from './LanguageProvider'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const { tx } = useLanguage()

  useGSAP(
    () => {
      // Header
      gsap.from('.process-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.process-header', start: 'top 85%' },
      })

      // Connector lines draw left → right
      gsap.from('.connector-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 80%',
        },
      })

      // Steps stagger up
      gsap.from('.process-step', {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 82%',
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="proceso"
      className="py-28 px-6 border-t border-white/[0.04]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="process-header max-w-2xl mb-20">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/35 mb-4">
            // {tx.process.label}
          </p>
          <h2
            className="font-display font-black leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}
          >
            {tx.process.title}
          </h2>
        </div>

        {/* Steps */}
        <div className="process-grid grid md:grid-cols-4 gap-0">
          {tx.process.steps.map((step, i) => (
            <div key={step.number} className="process-step relative pr-8 md:pr-6">
              {/* Connector line between steps */}
              {i < tx.process.steps.length - 1 && (
                <div className="connector-line hidden md:block absolute top-[18px] left-full w-full h-px bg-white/[0.07] z-0" />
              )}

              {/* Step number dot */}
              <div className="relative flex items-center gap-3 mb-6">
                <div className="w-2 h-2 bg-accent shrink-0" />
                <div className="h-px flex-1 bg-white/[0.05] md:hidden" />
              </div>

              {/* Number */}
              <span
                className="font-mono font-bold text-white/50 leading-none mb-4 block"
                style={{ fontSize: 'clamp(48px, 5vw, 64px)' }}
              >
                {step.number}
              </span>

              {/* Title */}
              <h3 className="font-display text-lg font-bold mb-3 tracking-tight">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-white/70 text-sm leading-[1.7]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
