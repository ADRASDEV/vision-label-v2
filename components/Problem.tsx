'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from './LanguageProvider'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null)
  const { tx } = useLanguage()

  useGSAP(
    () => {
      // Initialize counters to 0
      gsap.utils.toArray<HTMLElement>('.stat-number').forEach((el) => {
        const suffix = el.dataset.suffix || ''
        el.textContent = '0' + suffix
      })

      // Header reveal
      gsap.from('.problem-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.problem-header',
          start: 'top 85%',
        },
      })

      // Stats batch reveal + counter
      ScrollTrigger.batch('.stat-item', {
        onEnter: (els) => {
          gsap.from(els, {
            y: 60,
            opacity: 0,
            stagger: 0.18,
            duration: 0.85,
            ease: 'power3.out',
          })

          els.forEach((el) => {
            const numEl = el.querySelector('.stat-number') as HTMLElement
            if (!numEl) return
            const target = parseFloat(numEl.dataset.value || '0')
            const suffix = numEl.dataset.suffix || ''
            const obj = { val: 0 }
            gsap.to(obj, {
              val: target,
              duration: 1.6,
              ease: 'power2.out',
              delay: 0.25,
              onUpdate() {
                numEl.textContent = Math.round(obj.val) + suffix
              },
            })
          })
        },
        start: 'top 85%',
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
        <div className="problem-header max-w-2xl mb-20">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/35 mb-4">
            // {tx.problem.label}
          </p>
          <h2
            className="font-display font-black leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}
          >
            {tx.problem.title}
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-3 border-t border-white/[0.05]">
          {tx.problem.stats.map((stat, i) => {
            const num = parseFloat(stat.number)
            const suffix = stat.number.replace(/[\d.]/g, '')
            return (
              <div
                key={stat.number}
                className={`stat-item py-12 pr-12 ${i > 0 ? 'md:border-l border-white/[0.05] md:pl-12' : ''}`}
              >
                {/* Technical ID */}
                <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/22 mb-6">
                  STAT.{String(i + 1).padStart(2, '0')}
                </p>
                {/* Number */}
                <p
                  className="stat-number font-mono font-bold text-accent mb-5 leading-none"
                  style={{ fontSize: 'clamp(52px, 7vw, 80px)' }}
                  data-value={num}
                  data-suffix={suffix}
                >
                  {stat.number}
                </p>
                {/* Text */}
                <p className="text-muted leading-[1.7] text-sm max-w-[280px]">
                  {stat.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
