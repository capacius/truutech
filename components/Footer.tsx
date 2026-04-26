import Link from 'next/link'
import { Logo } from './Logo'

const LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg)', marginTop: 'auto' }}>
      <div className="container" style={{ padding: '48px 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '48px',
            alignItems: 'start',
            marginBottom: '40px',
          }}
        >
          {/* Left: brand */}
          <div>
            <Logo size={30} showTagline />
            <p
              style={{
                marginTop: '16px',
                maxWidth: '320px',
                fontSize: '13px',
                color: 'var(--muted)',
                lineHeight: 1.6,
              }}
            >
              Terminal precision for local business. AI-powered websites, IT audits, and automation — built right.
            </p>
          </div>

          {/* Right: nav */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end' }}>
            {LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="nav-link"
                style={{ fontSize: '12px' }}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: '24px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-code), "JetBrains Mono", monospace',
              fontSize: '10px',
              color: 'var(--muted)',
              letterSpacing: '0.05em',
            }}
          >
            © {year} Truu Tech. All rights reserved.
          </span>
          <span
            style={{
              fontFamily: 'var(--font-code), "JetBrains Mono", monospace',
              fontSize: '10px',
              color: 'var(--cyan-dim)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Built with precision.
          </span>
        </div>
      </div>
    </footer>
  )
}
