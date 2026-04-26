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
      'English or Estonian report — no jargon',
      'Prioritised action plan with cost estimates',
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

                {/* Result panel */}
                <div style={{ order: i % 2 === 1 ? 1 : 2 }}>
                  <ServicePanel index={i} service={s} />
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

function ServicePanel({ index, service }: { index: number; service: typeof SERVICES[0] }) {
  const panels = [
    // Website Upgrades — score comparison
    <div key="web" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <PanelLabel>Performance Score</PanelLabel>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '16px', alignItems: 'center' }}>
        <ScoreBlock value="34" label="Before" dim />
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 10h12M12 5l5 5-5 5" stroke="var(--cyan-dim)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <ScoreBlock value="97" label="After" />
      </div>
      <div style={{ height: '1px', background: 'var(--border)' }} />
      <ResultRow icon="ok" text="12 issues resolved" />
      <ResultRow icon="ok" text="Mobile-first layout" />
      <ResultRow icon="ok" text="SEO fundamentals built in" />
    </div>,

    // IT Audit — scan results
    <div key="audit" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <PanelLabel>Infrastructure Scan</PanelLabel>
      <div style={{
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '28px',
        fontWeight: 700,
        color: 'var(--white)',
        letterSpacing: '-0.03em',
        lineHeight: 1,
      }}>
        24 <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 400, letterSpacing: 0 }}>devices reviewed</span>
      </div>
      <div style={{ height: '1px', background: 'var(--border)' }} />
      <ResultRow icon="warn" text="3 firmware alerts" />
      <ResultRow icon="warn" text="2 open ports flagged" />
      <ResultRow icon="ok" text="Plain-English report ready" />
      <ResultRow icon="ok" text="12-point action plan" />
    </div>,

    // Automation — time recovered
    <div key="auto" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <PanelLabel>Time Recovered</PanelLabel>
      <div style={{
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '28px',
        fontWeight: 700,
        color: 'var(--cyan)',
        letterSpacing: '-0.03em',
        lineHeight: 1,
      }}>
        14 hrs<span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 400, letterSpacing: 0 }}> / week</span>
      </div>
      <div style={{ height: '1px', background: 'var(--border)' }} />
      <ResultRow icon="ok" text="Booking flow automated" />
      <ResultRow icon="ok" text="Invoice triggers active" />
      <ResultRow icon="ok" text="CRM integrations running" />
      <ResultRow icon="ok" text="8 manual tasks eliminated" />
    </div>,
  ]

  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '4px',
        padding: '28px',
      }}
    >
      {panels[index]}
    </div>
  )
}

function PanelLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontFamily: 'var(--font-mono), monospace',
      fontSize: '9px',
      fontWeight: 700,
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      color: 'var(--cyan-dim)',
    }}>
      {children}
    </div>
  )
}

function ScoreBlock({ value, label, dim }: { value: string; label: string; dim?: boolean }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '36px',
        fontWeight: 700,
        color: dim ? 'var(--muted)' : 'var(--white)',
        letterSpacing: '-0.03em',
        lineHeight: 1,
        marginBottom: '4px',
      }}>
        {value}
      </div>
      <div style={{
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '9px',
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--muted)',
      }}>
        {label}
      </div>
    </div>
  )
}

function ResultRow({ icon, text }: { icon: 'ok' | 'warn'; text: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
      <span style={{
        color: icon === 'ok' ? 'var(--green)' : 'var(--amber)',
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '11px',
        flexShrink: 0,
      }}>
        {icon === 'ok' ? '✓' : '⚠'}
      </span>
      <span style={{ color: 'var(--muted)' }}>{text}</span>
    </div>
  )
}

function DiagArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
