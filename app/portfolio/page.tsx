import type { Metadata } from 'next'
import Link from 'next/link'
import { PortfolioCard } from '@/components/PortfolioCard'

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Website upgrades, IT audits, and automation projects for local businesses.',
}

const PROJECTS = [
  {
    title: 'Easy4 — Disc Golf Club Website',
    client: 'Easy4 · Estonia',
    description:
      'Full website built from scratch for Easy4, an Estonian disc golf club running two courses — Järta Discgolfpark and Märjamaa Discgolfpark. Event scheduling, live leaderboards, UDisc integration, Google Maps course view, and sponsor management.',
    tags: ['Web', 'Estonia', 'Events', 'Leaderboards', 'UDisc'],
    outcome: 'Live',
    outcomeVariant: 'green' as const,
    href: 'https://easy4.ee',
    placeholder: false,
  },
  {
    title: 'CTP Scoring — Disc Golf Tournament Webapp',
    client: 'Easy4 · Estonia',
    description:
      'Custom Closest-to-Pin (CTP) scoring webapp built for Easy4 disc golf tournaments. Real-time score entry per hole, live leaderboard updates, and per-round CTP tracking. Used at club events to replace manual scorecards.',
    tags: ['Webapp', 'Real-time', 'Disc Golf', 'CTP', 'Tournaments'],
    outcome: 'In use',
    outcomeVariant: 'cyan' as const,
    placeholder: false,
  },
  {
    title: "Joe's Plumbing — Website Overhaul",
    client: 'Local SMB · Placeholder',
    description:
      'AI-assisted full redesign and rebuild. Old WordPress site swapped for a fast Next.js build. Performance up from 34 to 97/100. Mobile-first, SEO-optimised, live in 5 days.',
    tags: ['Next.js', 'AI Design', 'SEO', 'Mobile'],
    outcome: 'Example',
    outcomeVariant: 'muted' as const,
    placeholder: true,
  },
  {
    title: 'Bright Spark Electrical — Brand + Site',
    client: 'Local SMB · Placeholder',
    description:
      'Brand identity and website from scratch for a solo electrician. Single-page site with quote request form and Google Maps integration. Ranked page 1 for local search in 6 weeks.',
    tags: ['Branding', 'Next.js', 'Local SEO'],
    outcome: 'Example',
    outcomeVariant: 'muted' as const,
    placeholder: true,
  },
  {
    title: 'Coastal Coffee — IT + Automation',
    client: 'Local SMB · Placeholder',
    description:
      'Combined IT audit and workflow automation for a café chain. Secured POS network, automated stock alerts and supplier orders. Reduced manual admin by 60%.',
    tags: ['IT Audit', 'Automation', 'POS'],
    outcome: 'Example',
    outcomeVariant: 'muted' as const,
    placeholder: true,
  },
]

export default function PortfolioPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section style={{ position: 'relative', overflow: 'hidden', paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="grid-bg" />
        <div className="container" style={{ position: 'relative' }}>
          <div className="section-label">Portfolio</div>
          <h1 className="font-display" style={{ marginBottom: '20px', maxWidth: '560px' }}>
            Work that<br />
            <span style={{ color: 'var(--cyan)' }}>speaks for itself.</span>
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: 1.7, maxWidth: '440px', marginBottom: '24px' }}>
            Real projects at the top — example case studies below showing what's possible for local businesses.
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              background: 'oklch(0.72 0.18 145 / 0.08)',
              border: '1px solid oklch(0.72 0.18 145 / 0.2)',
              borderRadius: '2px',
              fontFamily: 'var(--font-code), monospace',
              fontSize: '11px',
              color: 'var(--green)',
              letterSpacing: '0.05em',
            }}
          >
            <span>✓</span>
            2 live projects · more coming
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Filter bar (static for now) ── */}
      <section style={{ padding: '32px 0', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-code), monospace', fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginRight: '8px' }}>
              Filter:
            </span>
            {['All', 'Website', 'IT Audit', 'Automation'].map((f) => (
              <span
                key={f}
                style={{
                  padding: '4px 14px',
                  borderRadius: '999px',
                  border: `1px solid ${f === 'All' ? 'var(--cyan)' : 'var(--border)'}`,
                  background: f === 'All' ? 'oklch(0.78 0.19 195 / 0.1)' : 'transparent',
                  color: f === 'All' ? 'var(--cyan)' : 'var(--muted)',
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '16px',
            }}
          >
            {PROJECTS.map((p) => (
              <PortfolioCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="divider" />
      <section className="section-sm" style={{ textAlign: 'center' }}>
        <div className="container">
          <p style={{ color: 'var(--muted)', fontSize: '13px', marginBottom: '8px', fontFamily: 'var(--font-code), monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Want to be next?
          </p>
          <h2 className="font-h2" style={{ marginBottom: '24px' }}>
            Let's build your case study.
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
