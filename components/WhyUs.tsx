'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from './LanguageProvider'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null)
  const { tx } = useLanguage()

  useGSAP(
    () => {
      gsap.from('.whyus-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.whyus-header', start: 'top 85%' },
      })

      // Alternating direction: odd from left, even from right
      gsap.utils.toArray<HTMLElement>('.reason-card').forEach((card, i) => {
        gsap.from(card, {
          x: i % 2 === 0 ? -50 : 50,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      className="py-28 px-6 border-t border-white/[0.04]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="whyus-header max-w-2xl mb-16">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/35 mb-4">
            // {tx.whyus.label}
          </p>
          <h2
            className="font-display font-black leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}
          >
            {tx.whyus.title}
          </h2>
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 gap-px bg-white/[0.04]">
          {tx.whyus.reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="reason-card p-10 bg-bg hover:bg-surface transition-colors duration-300 group cursor-default"
            >
              {/* Index label */}
              <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/22 mb-5">
                [{String(i + 1).padStart(2, '0')}]
              </p>

              {/* Title */}
              <h3 className="font-display text-xl font-bold mb-4 tracking-tight group-hover:text-accent transition-colors duration-200">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-white/70 leading-[1.75] text-sm">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
