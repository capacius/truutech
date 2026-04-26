import type { Metadata } from 'next'
import { Space_Mono, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'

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

export const metadata: Metadata = {
  title: {
    default: 'Truu Tech — Terminal Precision for Local Business',
    template: '%s | Truu Tech',
  },
  description:
    'AI-powered websites, IT infrastructure audits, and workflow automation for local businesses. Sharp, fast, and built without the agency price tag.',
  keywords: ['web design', 'IT audit', 'automation', 'AI', 'local business', 'SMB'],
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    siteName: 'Truu Tech',
    title: 'Truu Tech — Terminal Precision for Local Business',
    description:
      'AI-powered websites, IT infrastructure audits, and workflow automation for local businesses.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceMono.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
