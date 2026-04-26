import type { Metadata } from 'next'
import { Badge } from '@/components/Badge'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Truu Tech for website upgrades, IT audits, and automation.',
}

const SOCIALS = [
  {
    label: 'LinkedIn',
    handle: 'Caspar Truu',
    href: 'https://www.linkedin.com/in/caspar-truu-3a6276b2/',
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
                href="mailto:info@truutech.ee"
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
                      info@truutech.ee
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

            {/* Right: what to expect */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Info card */}
              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    padding: '16px 24px',
                    borderBottom: '1px solid var(--border)',
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '9px',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--cyan-dim)',
                  }}
                >
                  What to expect
                </div>
                <div style={{ padding: '0 24px' }}>
                  {[
                    { label: 'Response time', value: '< 1 business day' },
                    { label: 'Availability', value: 'Evenings & weekends' },
                    { label: 'Timezone', value: 'EET (UTC+2)' },
                    { label: 'Languages', value: 'Estonian, English' },
                  ].map(({ label, value }, i, arr) => (
                    <div
                      key={label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '14px 0',
                        borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
                        gap: '16px',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono), monospace',
                          fontSize: '11px',
                          color: 'var(--muted)',
                        }}
                      >
                        {label}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans), sans-serif',
                          fontSize: '13px',
                          color: 'var(--white)',
                          fontWeight: 500,
                          textAlign: 'right',
                        }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What to include */}
              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    padding: '16px 24px',
                    borderBottom: '1px solid var(--border)',
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '9px',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--cyan-dim)',
                  }}
                >
                  What to include
                </div>
                <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    'What your business does',
                    'Which service interests you',
                    'Your timeline and budget range',
                  ].map((item) => (
                    <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--cyan-dim)', flexShrink: 0, fontSize: '12px' }}>→</span>
                      <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'var(--muted)' }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 20px',
                  background: 'oklch(0.72 0.18 145 / 0.07)',
                  border: '1px solid oklch(0.72 0.18 145 / 0.2)',
                  borderRadius: '4px',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: 'var(--green)',
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontFamily: 'var(--font-sans), sans-serif', fontSize: '13px', color: 'var(--white)', fontWeight: 500 }}>
                  Currently taking new clients
                </span>
              </div>

              {/* Services */}
              <div>
                <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '9px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '10px' }}>
                  Services offered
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


function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
