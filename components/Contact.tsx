'use client'

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from './LanguageProvider'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { tx } = useLanguage()

  useGSAP(
    () => {
      gsap.from('.contact-left', {
        x: -50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-left', start: 'top 85%' },
      })

      gsap.from('.contact-right', {
        x: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-right', start: 'top 85%' },
      })
    },
    { scope: sectionRef }
  )

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const data = new FormData(form)

    const res = await fetch('https://formspree.io/f/mojplybk', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    })

    setLoading(false)
    if (res.ok) {
      setSent(true)
      form.reset()
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="py-28 px-6 border-t border-white/[0.04]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left column */}
          <div className="contact-left">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/35 mb-4">
              // {tx.contact.label}
            </p>
            <h2
              className="font-display font-black leading-[0.92] tracking-tight mb-6"
              style={{ fontSize: 'clamp(40px, 5.5vw, 68px)' }}
            >
              {tx.contact.title}
            </h2>
            <p className="text-white/70 leading-[1.75] mb-8 text-sm max-w-sm">
              {tx.contact.subtitle}
            </p>

            <div className="space-y-3">
              {tx.contact.bullets.map((bullet) => (
                <p key={bullet} className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-white/70">
                  <span className="text-accent font-bold">→</span>
                  <span className="uppercase">{bullet}</span>
                </p>
              ))}
            </div>

            {/* Blueprint decorative box */}
            <div className="mt-12 p-5 border border-white/10 relative hidden md:block">
              <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-white/20" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-white/20" />
              <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-white/22 mb-2">
                RESPONSE.TIME
              </p>
              <p className="font-mono font-bold text-2xl text-white">
                &lt; 24H
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="contact-right">
            {sent ? (
              <div className="flex items-center justify-center text-center p-14 border border-accent/20 bg-surface relative">
                <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-accent/40" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-accent/40" />
                <div>
                  <p className="font-mono text-accent text-3xl mb-5 font-bold">OK</p>
                  <p className="font-display text-xl font-bold mb-2 tracking-tight">
                    {tx.contact.successTitle}
                  </p>
                  <p className="text-white/70 text-sm">{tx.contact.successText}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-white/70 mb-2">
                      {tx.contact.fields.name}
                    </label>
                    <input
                      name="nombre"
                      required
                      className="w-full bg-surface border border-white/[0.07] px-4 py-3 text-sm text-white placeholder:text-white/70/40 focus:outline-none focus:border-accent/50 transition-colors"
                      placeholder={tx.contact.placeholders.name}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-white/70 mb-2">
                      {tx.contact.fields.business}
                    </label>
                    <input
                      name="negocio"
                      required
                      className="w-full bg-surface border border-white/[0.07] px-4 py-3 text-sm text-white placeholder:text-white/70/40 focus:outline-none focus:border-accent/50 transition-colors"
                      placeholder={tx.contact.placeholders.business}
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-white/70 mb-2">
                    {tx.contact.fields.email}
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full bg-surface border border-white/[0.07] px-4 py-3 text-sm text-white placeholder:text-white/70/40 focus:outline-none focus:border-accent/50 transition-colors"
                    placeholder={tx.contact.placeholders.email}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-white/70 mb-2">
                    {tx.contact.fields.message}
                  </label>
                  <textarea
                    name="mensaje"
                    required
                    rows={4}
                    className="w-full bg-surface border border-white/[0.07] px-4 py-3 text-sm text-white placeholder:text-white/70/40 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                    placeholder={tx.contact.placeholders.message}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-accent text-bg font-display font-bold text-sm hover:bg-accent/90 transition-colors duration-150 disabled:opacity-60 cursor-pointer"
                >
                  {loading ? tx.contact.sending : tx.contact.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
