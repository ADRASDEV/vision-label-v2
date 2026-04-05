'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from './LanguageProvider'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const { tx } = useLanguage()

  useGSAP(
    () => {
      gsap.from('.services-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services-header', start: 'top 85%' },
      })

      ScrollTrigger.batch('.service-card', {
        onEnter: (els) =>
          gsap.from(els, {
            y: 70,
            opacity: 0,
            stagger: 0.18,
            duration: 0.9,
            ease: 'power3.out',
          }),
        start: 'top 88%',
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="py-28 px-6 border-t border-white/[0.04]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="services-header max-w-2xl mb-16">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/35 mb-4">
            // {tx.services.label}
          </p>
          <h2
            className="font-display font-black leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}
          >
            {tx.services.title}
          </h2>
        </div>

        {/* Plans grid */}
        <div className="grid md:grid-cols-3 gap-px bg-white/[0.04]">
          {tx.services.plans.map((plan) => (
            <div
              key={plan.id}
              className={`service-card relative flex flex-col p-8 bg-bg group transition-colors duration-300 hover:bg-surface ${
                plan.featured ? 'bg-surface' : ''
              }`}
            >
              {/* Featured top border */}
              {plan.featured && (
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent" />
              )}

              {/* Plan ID */}
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/28">
                  PLAN.{plan.id}
                </span>
                {plan.featured && (
                  <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-accent border border-accent/30 px-2 py-0.5">
                    {tx.services.popular}
                  </span>
                )}
              </div>

              {/* Plan name */}
              <h3 className="font-display text-2xl font-black mb-3 tracking-tight">
                {plan.name}
              </h3>

              {/* Description */}
              <p className="text-muted text-sm leading-[1.7] mb-6">
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[#b0b0b8]">
                    <span className="font-mono text-accent mt-0.5 shrink-0 text-xs">→</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contacto"
                className={`block text-center font-mono text-[11px] tracking-[0.18em] uppercase py-3.5 transition-all duration-200 cursor-pointer ${
                  plan.featured
                    ? 'bg-accent text-bg hover:bg-accent/90'
                    : 'border border-white/[0.1] text-muted hover:border-white/20 hover:text-white'
                }`}
              >
                {tx.services.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
