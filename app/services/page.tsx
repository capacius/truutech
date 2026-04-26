import type { Metadata } from 'next'
import Link from 'next/link'
import { Badge } from '@/components/Badge'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'AI-powered website upgrades, IT infrastructure audits, and workflow automation for local businesses.',
}

const SERVICES = [
  {
    tag: 'Vibe',
    tagVariant: 'cyan' as const,
    title: 'Website Upgrades',
    headline: 'A modern site your customers trust.',
    description:
      "Your website is your most visible asset. If it's slow, outdated, or hard to navigate on mobile, you're losing customers before they even call. I use AI-assisted design and modern frameworks to build fast, beautiful, conversion-ready sites — without the 3-month agency timeline or 5-figure invoice.",
    features: [
      'AI-assisted design tailored to your brand',
      'Mobile-first, fully responsive layout',
      'Performance score 90+ guaranteed',
      'SEO fundamentals included',
      'Delivered in days, not months',
      'Content management ready (no dev needed to update)',
    ],
    terminal: [
      '$ truu upgrade --analyze',
      '  → Current score: 34/100',
      '  → Issues: 12 critical, 8 minor',
      '  → Generating redesign...',
      '✓ New score: 97/100',
      '✓ Mobile-ready, SEO optimised',
    ],
  },
  {
    tag: 'Scan',
    tagVariant: 'amber' as const,
    title: 'IT Audit',
    headline: "Know exactly what's at risk.",
    description:
      "Most small businesses are running on outdated firmware, unpatched software, and security gaps they don't know about. An IT audit gives you a full picture of your infrastructure — network, devices, software, and data handling — and a plain-English action plan to fix what matters most.",
    features: [
      'Full network and device inventory',
      'Security gap identification',
      'Software and firmware review',
      'Data handling and backup assessment',
      'Plain-English report — no jargon',
      'Prioritised action plan with cost estimates',
    ],
    terminal: [
      '$ truu audit --full',
      '  → Scanning 24 devices...',
      '⚠ Outdated firmware: 3 devices',
      '⚠ Open ports: 2 critical',
      '✓ Report generated',
      '✓ 12-point action plan ready',
    ],
  },
  {
    tag: 'AI',
    tagVariant: 'green' as const,
    title: 'Automation',
    headline: 'Stop doing the same task twice.',
    description:
      'Every hour your team spends on repetitive tasks is an hour not spent on the actual business. I map your workflows, identify what can be automated, and build custom bots and integrations that run in the background — connecting your tools, sending your emails, and keeping your data clean.',
    features: [
      'Workflow mapping and bottleneck analysis',
      'Custom automation built around your tools',
      'Email, booking, invoicing flows',
      'CRM and spreadsheet integrations',
      'Slack, Teams, and WhatsApp bots',
      'Ongoing monitoring and support',
    ],
    terminal: [
      '$ truu automate --map-workflows',
      '  → 8 manual tasks identified',
      '  → Building automation...',
      '✓ Booking flow automated',
      '✓ Invoice triggers active',
      '✓ 14 hrs/week reclaimed',
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="grid-bg" />
        <div className="container" style={{ position: 'relative' }}>
          <div className="section-label">Services</div>
          <h1 className="font-display" style={{ marginBottom: '20px', maxWidth: '600px' }}>
            Three ways to move<br />
            <span style={{ color: 'var(--cyan)' }}>your business forward.</span>
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: 1.7, maxWidth: '480px' }}>
            Each service is standalone or combinable. Most clients start with a website upgrade or IT audit, then add automation once they see how fast things move.
          </p>
        </div>
      </section>

      <div className="divider" />

      {/* ── Service blocks ── */}
      {SERVICES.map((s, i) => (
        <div key={s.title}>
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
                {/* Copy (alternates left/right on lg) */}
                <div style={{ order: i % 2 === 1 ? 2 : 1 }}>
                  <Badge variant={s.tagVariant} className="mb-6">
                    {s.tag}
                  </Badge>
                  <h2 className="font-h1" style={{ margin: '16px 0 12px' }}>
                    {s.title}
                  </h2>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono), monospace',
                      fontSize: '13px',
                      color: 'var(--cyan)',
                      marginBottom: '20px',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {s.headline}
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.8, marginBottom: '28px' }}>
                    {s.description}
                  </p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
                    {s.features.map((f) => (
                      <li
                        key={f}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          fontSize: '13px',
                          color: 'var(--white)',
                        }}
                      >
                        <span style={{ color: 'var(--cyan)', flexShrink: 0, marginTop: '1px' }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="btn-primary">
                    Get a Quote
                    <DiagArrow />
                  </Link>
                </div>

                {/* Terminal */}
                <div style={{ order: i % 2 === 1 ? 1 : 2 }}>
                  <div className="terminal">
                    <div className="terminal-header">
                      <span className="terminal-dot" style={{ background: 'oklch(0.55 0.22 25)' }} />
                      <span className="terminal-dot" style={{ background: 'oklch(0.80 0.16 75)' }} />
                      <span className="terminal-dot" style={{ background: 'oklch(0.72 0.18 145)' }} />
                      <span style={{ marginLeft: '8px', fontSize: '10px', color: 'var(--muted)' }}>
                        truu-cli
                      </span>
                    </div>
                    {s.terminal.map((line, j) => {
                      const isCmd = line.startsWith('$')
                      const isSuccess = line.startsWith('✓')
                      const isWarn = line.startsWith('⚠')
                      return (
                        <div
                          key={j}
                          style={{
                            color: isCmd
                              ? 'var(--white)'
                              : isSuccess
                              ? 'var(--green)'
                              : isWarn
                              ? 'var(--amber)'
                              : 'var(--muted)',
                          }}
                        >
                          {line}
                        </div>
                      )
                    })}
                    <span className="cursor-blink">▋</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {i < SERVICES.length - 1 && <div className="divider" />}
        </div>
      ))}

      {/* ── CTA ── */}
      <div className="divider" />
      <section className="section-sm" style={{ textAlign: 'center' }}>
        <div className="container">
          <p style={{ color: 'var(--muted)', fontSize: '13px', marginBottom: '8px', fontFamily: 'var(--font-code), monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Not sure which service you need?
          </p>
          <h2 className="font-h2" style={{ marginBottom: '24px' }}>
            Let's figure it out together.
          </h2>
          <Link href="/contact" className="btn-primary">
            Get in Touch
            <DiagArrow />
          </Link>
        </div>
      </section>
    </>
  )
}

function DiagArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
