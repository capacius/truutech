import Link from 'next/link'
import { ServiceCard } from '@/components/ServiceCard'
import { PortfolioCard } from '@/components/PortfolioCard'
import { AnimateIn } from '@/components/AnimateIn'
import { HeroSection } from '@/components/HeroSection'
import { SpotlightCard } from '@/components/SpotlightCard'

const SERVICES = [
  {
    tag: 'Vibe',
    title: 'Website Upgrades',
    description:
      'AI-powered redesigns and builds for local businesses. Modern, fast, mobile-ready sites — without the agency price tag.',
    icon: <WebIcon />,
  },
  {
    tag: 'Scan',
    title: 'IT Audit',
    description:
      'Full infrastructure review: network, devices, software, and security gaps. Clear report with a plain-English action plan.',
    icon: <ScanIcon />,
  },
  {
    tag: 'AI',
    title: 'Automation',
    description:
      'Connect your tools and cut repetitive work. Custom bots and workflows built around how your business actually runs.',
    icon: <AutoIcon />,
  },
]

const PORTFOLIO_PREVIEW = [
  {
    title: 'Easy4 — Disc Golf Club Website',
    client: 'Easy4 · Estonia',
    description: 'Full website built from scratch for Estonian disc golf club running two courses. Event scheduling, leaderboards, UDisc integration, sponsor pages, and Google Maps course view.',
    tags: ['Web', 'Estonia', 'Events', 'UDisc'],
    outcome: 'Live',
    outcomeVariant: 'green' as const,
    href: 'https://easy4.ee',
    placeholder: false,
  },
  {
    title: 'CTP Scoring — Tournament Webapp',
    client: 'Easy4 · Estonia',
    description: 'Custom Closest-to-Pin scoring webapp for disc golf tournaments. Real-time score entry, live leaderboard, and per-hole CTP tracking used at Easy4 club events.',
    tags: ['Webapp', 'Real-time', 'Disc Golf', 'CTP'],
    outcome: 'In use',
    outcomeVariant: 'cyan' as const,
    placeholder: false,
  },
  {
    title: 'More projects coming',
    client: 'Placeholder',
    description: 'Additional case studies from website upgrades, IT audits, and automation work will be published here as they complete.',
    tags: ['Soon'],
    outcome: 'WIP',
    outcomeVariant: 'muted' as const,
    placeholder: true,
  },
]

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <div className="divider" />

      {/* ════════════════════════
          SERVICES — asymmetric bento (DESIGN_VARIANCE: 8)
          Featured left (3fr) + stacked right (2fr).
          Banned: 3-col equal grid.
      ════════════════════════ */}
      <section className="section">
        <div className="container">
          <AnimateIn>
            <div className="section-label">Services</div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginBottom: '40px',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <h2 className="font-h1" style={{ maxWidth: '400px' }}>
                What I build<br />
                <span style={{ color: 'var(--cyan)' }}>for you.</span>
              </h2>
              <Link href="/services" className="btn-ghost btn-sm">
                Full details →
              </Link>
            </div>
          </AnimateIn>

          {/* Asymmetric: Website (featured tall left) + IT Audit + Automation stacked right */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gridTemplateRows: 'auto',
              gap: '12px',
            }}
            className="md:grid-cols-[3fr_2fr]"
          >
            {/* Featured card — spans full height on desktop */}
            <AnimateIn delay={0} style={{ gridRow: 'span 2' }}>
              <SpotlightCard style={{ padding: '32px', height: '100%', minHeight: '280px' }}>
                <div style={{ marginBottom: '20px', color: 'var(--cyan)' }}>
                  <WebIcon size={32} />
                </div>
                <div style={{ marginBottom: '14px' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'oklch(0.78 0.19 195 / 0.12)',
                      border: '1px solid oklch(0.78 0.19 195 / 0.35)',
                      color: 'var(--cyan)',
                      borderRadius: '2px',
                      padding: '3px 10px',
                      fontFamily: 'var(--font-mono), monospace',
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase' as const,
                    }}
                  >
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--cyan)' }} />
                    Featured
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '20px',
                    fontWeight: 700,
                    color: 'var(--white)',
                    marginBottom: '14px',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Website Upgrades
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: '14px',
                    color: 'var(--muted)',
                    lineHeight: 1.7,
                    maxWidth: '52ch',
                    marginBottom: '28px',
                  }}
                >
                  AI-powered redesigns and builds for local businesses. Modern, fast, mobile-ready sites — without the agency price tag. Delivered in days, not months.
                </p>
                <Link href="/services" className="btn-ghost btn-sm">
                  Learn more →
                </Link>
              </SpotlightCard>
            </AnimateIn>

            {/* Stacked smaller cards */}
            <AnimateIn delay={80}>
              <SpotlightCard style={{ padding: '24px' }}>
                <div style={{ marginBottom: '14px', color: 'var(--amber)' }}>
                  <ScanIcon size={24} />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: 'var(--white)',
                    marginBottom: '8px',
                  }}
                >
                  IT Audit
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: '13px',
                    color: 'var(--muted)',
                    lineHeight: 1.6,
                    maxWidth: '52ch',
                  }}
                >
                  Full infrastructure review: network, devices, software, security gaps. Plain-English action plan.
                </p>
              </SpotlightCard>
            </AnimateIn>

            <AnimateIn delay={140}>
              <SpotlightCard style={{ padding: '24px' }}>
                <div style={{ marginBottom: '14px', color: 'var(--green)' }}>
                  <AutoIcon size={24} />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: 'var(--white)',
                    marginBottom: '8px',
                  }}
                >
                  Automation
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans), sans-serif',
                    fontSize: '13px',
                    color: 'var(--muted)',
                    lineHeight: 1.6,
                    maxWidth: '52ch',
                  }}
                >
                  Connect your tools, cut repetitive work. Custom bots and workflows built around how your business runs.
                </p>
              </SpotlightCard>
            </AnimateIn>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ════════════════════════
          PORTFOLIO PREVIEW — asymmetric 2-col
          Featured project left (full height) +
          second + placeholder stacked right.
          Banned: 3 equal columns.
      ════════════════════════ */}
      <section className="section">
        <div className="container">
          <AnimateIn>
            <div className="section-label">Portfolio</div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginBottom: '40px',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <h2 className="font-h1">Recent work.</h2>
              <Link href="/portfolio" className="btn-ghost btn-sm">
                View all →
              </Link>
            </div>
          </AnimateIn>

          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}
            className="md:grid-cols-[1.4fr_1fr]"
          >
            {/* Featured — spans full height */}
            <AnimateIn delay={0} style={{ gridRow: 'span 2' }}>
              <PortfolioCard {...PORTFOLIO_PREVIEW[0]} featured />
            </AnimateIn>

            <AnimateIn delay={80}>
              <PortfolioCard {...PORTFOLIO_PREVIEW[1]} />
            </AnimateIn>

            <AnimateIn delay={140}>
              <PortfolioCard {...PORTFOLIO_PREVIEW[2]} />
            </AnimateIn>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ════════════════════════
          ABOUT
      ════════════════════════ */}
      <section className="section">
        <div className="container">
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px', alignItems: 'center' }}
            className="lg:grid-cols-2"
          >
            <AnimateIn>
              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}
              >
                {/* Profile header */}
                <div
                  style={{
                    padding: '24px',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: 'oklch(0.78 0.19 195 / 0.1)',
                      border: '1px solid oklch(0.78 0.19 195 / 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      fontFamily: 'var(--font-mono), monospace',
                      fontSize: '15px',
                      fontWeight: 700,
                      color: 'var(--cyan)',
                    }}
                  >
                    CT
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans), sans-serif',
                        fontSize: '14px',
                        fontWeight: 600,
                        color: 'var(--white)',
                        marginBottom: '2px',
                      }}
                    >
                      Caspar Truu
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono), monospace',
                        fontSize: '10px',
                        color: 'var(--cyan-dim)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Founder &amp; AI Engineer
                    </div>
                  </div>
                </div>

                {/* Details rows */}
                <div style={{ padding: '0 24px' }}>
                  {[
                    { label: 'Background', value: 'Senior Systems Administrator' },
                    { label: 'Stack', value: 'AI · Web · Infrastructure' },
                    { label: 'Company', value: 'Truu Tech OÜ' },
                    { label: 'Based in', value: 'Estonia' },
                  ].map(({ label, value }, i, arr) => (
                    <div
                      key={label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px 0',
                        borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
                        gap: '16px',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono), monospace',
                          fontSize: '10px',
                          color: 'var(--muted)',
                          flexShrink: 0,
                        }}
                      >
                        {label}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans), sans-serif',
                          fontSize: '12px',
                          color: 'var(--white)',
                          textAlign: 'right',
                        }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Status */}
                <div
                  style={{
                    margin: '16px 24px 24px',
                    padding: '10px 16px',
                    background: 'oklch(0.72 0.18 145 / 0.07)',
                    border: '1px solid oklch(0.72 0.18 145 / 0.2)',
                    borderRadius: '3px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--green)',
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'var(--font-mono), monospace',
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      color: 'var(--green)',
                    }}
                  >
                    Open for projects
                  </span>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={80}>
              <div>
                <div className="section-label">About</div>
                <h2 className="font-h1" style={{ marginBottom: '20px' }}>
                  Senior expertise.<br />
                  <span style={{ color: 'var(--cyan)' }}>Zero overhead.</span>
                </h2>
                <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.8, marginBottom: '16px' }}>
                  I'm a Senior Systems Administrator who builds AI-powered websites and automation tools on the side. I understand infrastructure, security, and code — which means I audit your IT, build your site, and automate your workflows without handing you off to a different team.
                </p>
                <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.8, marginBottom: '28px' }}>
                  No agency markup. No jargon. Just clean work delivered fast.
                </p>
                <Link href="/contact" className="btn-primary">
                  Work With Me
                  <DiagArrow />
                </Link>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ════════════════════════
          CTA STRIP — left/right split (DESIGN_VARIANCE: 8)
          Centered text is BANNED at variance > 4.
      ════════════════════════ */}
      <section
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="grid-bg" style={{ opacity: 0.4 }} />
        <div className="container" style={{ position: 'relative' }}>
          <AnimateIn>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '48px',
                flexWrap: 'wrap',
              }}
            >
              {/* Left: copy */}
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-code), monospace',
                    fontSize: '11px',
                    color: 'var(--cyan-dim)',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase' as const,
                    marginBottom: '16px',
                  }}
                >
                  // Ready to start?
                </div>
                <h2 className="font-h1" style={{ maxWidth: '420px' }}>
                  Let's build something<br />
                  <span style={{ color: 'var(--cyan)' }}>worth showing off.</span>
                </h2>
              </div>

              {/* Right: CTA */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <Link href="/contact" className="btn-primary">
                  Get in Touch
                  <DiagArrow />
                </Link>
                <span
                  style={{
                    fontFamily: 'var(--font-code), monospace',
                    fontSize: '10px',
                    color: 'var(--muted)',
                    letterSpacing: '0.06em',
                  }}
                >
                  Response within 1 business day
                </span>
              </div>
            </div>
          </AnimateIn>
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

function WebIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 8h20M8 4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function ScanIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="8" y="8" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function AutoIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
