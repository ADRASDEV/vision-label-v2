import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/components/LanguageProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vision Label — De invisible a inevitable',
  description:
    'Agencia de diseño web, SEO local y posicionamiento digital. Hacemos que tu negocio aparezca primero cuando tus clientes te buscan.',
  keywords: ['agencia web', 'SEO local', 'landing pages', 'posicionamiento Google', 'GEO', 'diseño web'],
  openGraph: {
    title: 'Vision Label — De invisible a inevitable',
    description: 'Diseñamos la presencia digital que hace que tus clientes te encuentren primero.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
