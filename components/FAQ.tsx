'use client'

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from './LanguageProvider'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const { tx } = useLanguage()

  useGSAP(
    () => {
      gsap.from('.faq-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.faq-header', start: 'top 85%' },
      })

      ScrollTrigger.batch('.faq-item', {
        onEnter: (els) =>
          gsap.from(els, {
            y: 30,
            opacity: 0,
            stagger: 0.08,
            duration: 0.65,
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
      id="faq"
      className="py-28 px-6 border-t border-white/[0.04]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="faq-header mb-16">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/35 mb-4">
            // {tx.faq.label}
          </p>
          <h2
            className="font-display font-black leading-[0.95] tracking-tight"
            style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}
          >
            {tx.faq.title}
          </h2>
        </div>

        {/* Items */}
        <div>
          {tx.faq.items.map((faq, i) => (
            <div
              key={i}
              className="faq-item border-b border-white/[0.05]"
            >
              <button
                className="w-full flex items-start justify-between py-5 text-left gap-6 group cursor-pointer"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/22 pt-0.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-medium text-[15px] group-hover:text-accent transition-colors duration-200">
                    {faq.q}
                  </span>
                </div>
                <span
                  className={`font-mono text-muted text-lg shrink-0 mt-0.5 transition-transform duration-300 ${
                    open === i ? 'rotate-45 text-accent' : ''
                  }`}
                >
                  +
                </span>
              </button>

              <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{ maxHeight: open === i ? '220px' : '0px' }}
              >
                <p className="pb-6 text-muted text-sm leading-[1.75] pl-10">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
