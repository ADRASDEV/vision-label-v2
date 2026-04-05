'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from './LanguageProvider'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, setLang, tx } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '#servicios', label: tx.navbar.services },
    { href: '#proceso', label: tx.navbar.process },
    { href: '#faq', label: tx.navbar.faq },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg/90 backdrop-blur-md border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <span className="font-display font-black text-base tracking-tight">
          VISION<span className="text-accent">.</span>LABEL
        </span>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted hover:text-white transition-colors duration-200 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            className="font-mono text-[10px] tracking-widest uppercase text-white/60 hover:text-white transition-colors border border-white/20 hover:border-white/50 px-3 py-1.5 cursor-pointer"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <a
            href="#contacto"
            className="font-mono text-[11px] tracking-widest uppercase px-5 py-2.5 bg-white/[0.07] border border-white/25 text-white hover:bg-white/[0.13] hover:border-white/50 transition-all duration-200 cursor-pointer"
          >
            {tx.navbar.cta}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <span className={`block w-5 h-px bg-current transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-px bg-current transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-current transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-bg/98 backdrop-blur-md border-b border-white/[0.06] px-6 pb-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block font-mono text-[11px] tracking-[0.15em] uppercase text-muted hover:text-white transition-colors py-1 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setMenuOpen(false)}
            className="block font-mono text-[11px] tracking-[0.15em] uppercase text-muted hover:text-white transition-colors py-1 cursor-pointer"
          >
            {tx.navbar.cta}
          </a>
          <button
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            className="font-mono text-[10px] tracking-widest uppercase text-muted hover:text-white transition-colors cursor-pointer"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
        </div>
      )}
    </header>
  )
}
