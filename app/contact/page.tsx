import type { Metadata } from 'next'
import { Badge } from '@/components/Badge'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Truu Tech for website upgrades, IT audits, and automation.',
}

const SOCIALS = [
  {
    label: 'GitHub',
    handle: '@truu-tech',
    href: 'https://github.com',
    icon: <GithubIcon />,
  },
  {
    label: 'LinkedIn',
    handle: 'Caspar Truu',
    href: 'https://linkedin.com',
    icon: <LinkedInIcon />,
  },
]

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="grid-bg" />
        <div className="container" style={{ position: 'relative' }}>
          <div className="section-label">Contact</div>
          <h1 className="font-display" style={{ marginBottom: '20px', maxWidth: '520px' }}>
            Let's talk<br />
            <span style={{ color: 'var(--cyan)' }}>business.</span>
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: 1.7, maxWidth: '440px' }}>
            Drop me an email or find me on GitHub. I respond within one business day.
          </p>
        </div>
      </section>

      <div className="divider" />

      {/* ── Main content ── */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '48px',
              alignItems: 'start',
            }}
            className="lg:grid-cols-2"
          >
            {/* Left: contact options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Email card */}
              <a
                href="mailto:hello@truutech.co.za"
                style={{ textDecoration: 'none' }}
                className="card"
              >
                <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '3px',
                      background: 'oklch(0.78 0.19 195 / 0.1)',
                      border: '1px solid oklch(0.78 0.19 195 / 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--cyan)',
                      flexShrink: 0,
                    }}
                  >
                    <EmailIcon />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-code), monospace',
                        fontSize: '10px',
                        color: 'var(--muted)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '4px',
                      }}
                    >
                      Email
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono), monospace',
                        fontSize: '13px',
                        color: 'var(--white)',
                        fontWeight: 700,
                      }}
                    >
                      hello@truutech.co.za
                    </div>
                  </div>
                  <div style={{ marginLeft: 'auto', color: 'var(--cyan)' }}>
                    <DiagArrow />
                  </div>
                </div>
              </a>

              {/* Social cards */}
              {SOCIALS.map(({ label, handle, href, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }} className="card">
                  <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '3px',
                        background: 'var(--surface2)',
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--muted)',
                        flexShrink: 0,
                      }}
                    >
                      {icon}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-code), monospace',
                          fontSize: '10px',
                          color: 'var(--muted)',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          marginBottom: '4px',
                        }}
                      >
                        {label}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono), monospace',
                          fontSize: '13px',
                          color: 'var(--white)',
                          fontWeight: 700,
                        }}
                      >
                        {handle}
                      </div>
                    </div>
                    <div style={{ marginLeft: 'auto', color: 'var(--muted)' }}>
                      <DiagArrow />
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Right: what to expect + availability */}
            <div>
              <div className="terminal">
                <div className="terminal-header">
                  <span className="terminal-dot" style={{ background: 'oklch(0.55 0.22 25)' }} />
                  <span className="terminal-dot" style={{ background: 'oklch(0.80 0.16 75)' }} />
                  <span className="terminal-dot" style={{ background: 'oklch(0.72 0.18 145)' }} />
                  <span style={{ marginLeft: '8px', fontSize: '10px', color: 'var(--muted)' }}>
                    contact-info.md
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-code), monospace', fontSize: '12px', lineHeight: 2, color: 'var(--muted)' }}>
                  <div><span style={{ color: 'var(--cyan)' }}>$</span> cat contact-info.md</div>
                  <div style={{ marginTop: '8px' }}>
                    <span style={{ color: 'var(--cyan-dim)' }}># </span>
                    <span style={{ color: 'var(--white)' }}>What to expect</span>
                  </div>
                  <div><span style={{ color: 'var(--cyan-dim)' }}>response_time:</span> &lt; 1 business day</div>
                  <div><span style={{ color: 'var(--cyan-dim)' }}>availability:</span> evenings and weekends</div>
                  <div><span style={{ color: 'var(--cyan-dim)' }}>timezone:</span> SAST (UTC+2)</div>
                  <div><span style={{ color: 'var(--cyan-dim)' }}>languages:</span> English, Afrikaans</div>
                  <div style={{ marginTop: '8px' }}>
                    <span style={{ color: 'var(--cyan-dim)' }}># </span>
                    <span style={{ color: 'var(--white)' }}>What to include</span>
                  </div>
                  <div>- What your business does</div>
                  <div>- Which service interests you</div>
                  <div>- Your timeline and budget range</div>
                  <div style={{ marginTop: '8px', color: 'var(--green)' }}>✓ Currently taking new clients</div>
                  <span className="cursor-blink">▋</span>
                </div>
              </div>

              <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-code), monospace',
                    fontSize: '10px',
                    color: 'var(--muted)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: '4px',
                  }}
                >
                  Services
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Badge variant="cyan">Website Upgrades</Badge>
                  <Badge variant="amber">IT Audit</Badge>
                  <Badge variant="green">Automation</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function DiagArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 8l10 7 10-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
