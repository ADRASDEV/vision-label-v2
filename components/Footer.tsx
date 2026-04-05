'use client'

import { useLanguage } from './LanguageProvider'

export default function Footer() {
  const year = new Date().getFullYear()
  const { tx } = useLanguage()

  return (
    <footer className="border-t border-white/[0.06] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <span className="font-display font-black text-base tracking-tight">
          VISION<span className="text-accent">.</span>LABEL
        </span>

        {/* Copyright */}
        <p className="font-mono text-[9px] tracking-[0.25em] uppercase text-muted/60">
          © {year} VISION LABEL — {tx.footer.rights}
        </p>

        {/* Links */}
        <div className="flex gap-6">
          <a
            href="#servicios"
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted hover:text-white transition-colors cursor-pointer"
          >
            {tx.footer.links.services}
          </a>
          <a
            href="#proceso"
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted hover:text-white transition-colors cursor-pointer"
          >
            {tx.footer.links.process}
          </a>
          <a
            href="#contacto"
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted hover:text-white transition-colors cursor-pointer"
          >
            {tx.footer.links.contact}
          </a>
        </div>
      </div>
    </footer>
  )
}
