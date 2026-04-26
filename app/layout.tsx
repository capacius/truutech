import type { Metadata } from 'next'
import { Space_Mono, Space_Grotesk, JetBrains_Mono, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { ParticleBackground } from '@/components/ParticleBackground'

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-code',
  display: 'swap',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Truu Tech — Digital Clarity for Local Businesses',
    template: '%s | Truu Tech',
  },
  description:
    'Precision-built websites, IT infrastructure reviews, and intelligent automation for local businesses. Agency quality without the agency overhead.',
  keywords: ['web design', 'IT audit', 'automation', 'AI', 'local business', 'SMB'],
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    siteName: 'Truu Tech',
    title: 'Truu Tech — Digital Clarity for Local Businesses',
    description:
      'Precision-built websites, IT infrastructure reviews, and intelligent automation for local businesses.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceMono.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable}`}
    >
      <body>
        <ParticleBackground />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
