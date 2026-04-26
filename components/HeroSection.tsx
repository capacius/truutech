'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Badge } from './Badge'
import { MagneticButton } from './MagneticButton'

/* ── Tab content definitions ── */
type TabKey = 'website' | 'audit' | 'automation'

const TABS: { key: TabKey; label: string }[] = [
  { key: 'website',    label: 'Website'    },
  { key: 'audit',      label: 'IT Audit'   },
  { key: 'automation', label: 'Automation' },
]

const AUDIT_ROWS = [
  { status: 'CRIT', color: 'var(--red)',   label: 'Firmware',  detail: '3 devices outdated' },
  { status: 'WARN', color: 'var(--amber)', label: 'Open ports', detail: '2 critical found'   },
  { status: ' OK ', color: 'var(--green)', label: 'Antivirus',  detail: '22 / 24 devices'    },
  { status: ' OK ', color: 'var(--green)', label: 'Backups',    detail: 'Active & verified'  },
]

const AUTO_FLOWS = [
  { label: 'Booking flow',    done: true  },
  { label: 'Invoice triggers', done: true  },
  { label: 'Follow-up emails', done: true  },
  { label: 'Stock alerts',    done: false },
]

const TICKER_ITEMS = [
  'AI Websites',
  'IT Audits',
  'Workflow Automation',
  'Truu Tech',
  'Terminal Precision',
  'Local Business',
  'No Jargon',
  'Built Fast',
]

/* ── Score ring ── */
function ScoreRing({ score }: { score: number }) {
  const r = 46
  const circumference = 2 * Math.PI * r
  const progress = (score / 100) * circumference

  return (
    <div style={{ position: 'relative', width: '120px', height: '120px', flexShrink: 0 }}>
      <svg width="120" height="120" viewBox="0 0 120 120" aria-label={`Score: ${score} out of 100`}>
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--border)" strokeWidth="5" />
        <circle
          cx="60" cy="60" r={r}
          fill="none"
          stroke="var(--cyan)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          transform="rotate(-90 60 60)"
          className="score-ring-progress"
          style={{ filter: 'drop-shadow(0 0 6px oklch(0.78 0.19 195 / 0.6))' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono), monospace',
            fontSize: '1.75rem',
            fontWeight: 700,
            color: 'var(--cyan)',
            lineHeight: 1,
          }}
        >
          {score}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-code), monospace',
            fontSize: '9px',
            color: 'var(--muted)',
            letterSpacing: '0.08em',
          }}
        >
          / 100
        </span>
      </div>
    </div>
  )
}

/* ── Tab panels ── */
function WebsitePanel({ active }: { active: boolean }) {
  const [score, setScore] = useState(34)

  useEffect(() => {
    if (!active) return
    setScore(34)
    let current = 34
    const id = setInterval(() => {
      current += 1
      if (current >= 97) { setScore(97); clearInterval(id) }
      else setScore(current)
    }, 18)
    return () => clearInterval(id)
  }, [active])

  const checks = [
    'Mobile-first layout',
    'SEO fundamentals',
    'Load time: 0.8s',
    'Core Web Vitals: pass',
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div
        style={{
          fontFamily: 'var(--font-code), monospace',
          fontSize: '10px',
          color: 'var(--cyan-dim)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        Performance Score
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <ScoreRing score={score} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          {checks.map((c) => (
            <div
              key={c}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-code), monospace',
                fontSize: '11px',
                color: score >= 97 ? 'var(--white)' : 'var(--muted)',
                transition: 'color 300ms var(--ease-out)',
              }}
            >
              <span
                style={{
                  color: score >= 97 ? 'var(--green)' : 'var(--border)',
                  transition: 'color 300ms var(--ease-out)',
                  flexShrink: 0,
                }}
              >
                {score >= 97 ? '✓' : '○'}
              </span>
              {c}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '12px',
          fontFamily: 'var(--font-code), monospace',
          fontSize: '11px',
          color: 'var(--muted)',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        <span style={{ color: 'var(--cyan)' }}>→</span>
        {score >= 97
          ? <span style={{ color: 'var(--green)' }}>Live at joesplumbing.co.za</span>
          : 'Generating redesign with AI...'}
      </div>
    </div>
  )
}

function AuditPanel() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div
        style={{
          fontFamily: 'var(--font-code), monospace',
          fontSize: '10px',
          color: 'var(--cyan-dim)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: '4px',
        }}
      >
        Infrastructure Scan — 24 devices
      </div>

      {AUDIT_ROWS.map((row) => (
        <div
          key={row.label}
          style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-start',
            fontFamily: 'var(--font-code), monospace',
            fontSize: '11px',
          }}
        >
          <span
            style={{
              background: `${row.color}1a`,
              border: `1px solid ${row.color}59`,
              color: row.color,
              padding: '1px 6px',
              borderRadius: '2px',
              fontSize: '9px',
              letterSpacing: '0.08em',
              flexShrink: 0,
              marginTop: '1px',
            }}
          >
            {row.status}
          </span>
          <span style={{ color: 'var(--muted)' }}>
            <span style={{ color: 'var(--white)' }}>{row.label}</span>
            {' — '}
            {row.detail}
          </span>
        </div>
      ))}

      <div
        style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '12px',
          fontFamily: 'var(--font-code), monospace',
          fontSize: '11px',
          color: 'var(--muted)',
          display: 'flex',
          gap: '8px',
        }}
      >
        <span style={{ color: 'var(--cyan)' }}>→</span>
        <span style={{ color: 'var(--green)' }}>12-point action plan ready</span>
      </div>
    </div>
  )
}

function AutoPanel() {
  const [active, setActive] = useState<number>(-1)
  const [hours, setHours] = useState(0)

  useEffect(() => {
    let i = -1
    const seq = setInterval(() => {
      i++
      setActive(i)
      if (i >= AUTO_FLOWS.filter(f => f.done).length - 1) clearInterval(seq)
    }, 420)

    let h = 0
    const counter = setInterval(() => {
      h += 0.5
      if (h >= 14) { setHours(14); clearInterval(counter) }
      else setHours(h)
    }, 40)

    return () => { clearInterval(seq); clearInterval(counter) }
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '6px',
          marginBottom: '4px',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono), monospace',
            fontSize: '2rem',
            fontWeight: 700,
            color: 'var(--cyan)',
            lineHeight: 1,
          }}
        >
          {hours.toFixed(hours < 14 ? 1 : 0)}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-code), monospace',
            fontSize: '10px',
            color: 'var(--muted)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          hrs / week reclaimed
        </span>
      </div>

      {AUTO_FLOWS.map((flow, i) => (
        <div
          key={flow.label}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: 'var(--font-code), monospace',
            fontSize: '11px',
            color: active >= i ? 'var(--white)' : 'var(--muted)',
            transition: 'color 300ms var(--ease-out)',
          }}
        >
          <span style={{ color: active >= i ? 'var(--cyan)' : 'var(--border)', flexShrink: 0 }}>→</span>
          {flow.label}
          {active >= i && flow.done && (
            <span
              style={{
                marginLeft: 'auto',
                background: 'oklch(0.72 0.18 145 / 0.15)',
                border: '1px solid oklch(0.72 0.18 145 / 0.4)',
                color: 'var(--green)',
                borderRadius: '2px',
                padding: '1px 6px',
                fontSize: '9px',
                letterSpacing: '0.08em',
              }}
            >
              LIVE
            </span>
          )}
        </div>
      ))}

      <div
        style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '12px',
          fontFamily: 'var(--font-code), monospace',
          fontSize: '11px',
          color: 'var(--muted)',
        }}
      >
        8 workflows automated end-to-end
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   MAIN HERO
══════════════════════════════════════ */
export function HeroSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('website')
  const tabKey = useRef(0)

  // Re-mount panel on tab change to restart animations
  useEffect(() => {
    tabKey.current++
  }, [activeTab])

  const ticker = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ── Background elements ── */}
      <div className="grid-bg" />

      {/* Glow orb 1 — top right */}
      <div
        className="glow-orb"
        aria-hidden="true"
        style={{
          width: '680px',
          height: '680px',
          right: '-200px',
          top: '-120px',
          background: 'radial-gradient(circle, oklch(0.78 0.19 195) 0%, transparent 65%)',
          animationDelay: '0s',
        }}
      />
      {/* Glow orb 2 — bottom left, slower */}
      <div
        className="glow-orb"
        aria-hidden="true"
        style={{
          width: '500px',
          height: '500px',
          left: '-180px',
          bottom: '-100px',
          background: 'radial-gradient(circle, oklch(0.78 0.19 195) 0%, transparent 65%)',
          animationDelay: '3s',
          animationDuration: '9s',
          opacity: 0.04,
        }}
      />

      {/* Corner accent */}
      <svg
        width="200" height="200" viewBox="0 0 200 200" fill="none"
        aria-hidden="true"
        style={{ position: 'absolute', top: 0, right: 0, pointerEvents: 'none' }}
      >
        <polygon points="200,0 0,0 200,200" fill="var(--cyan)" opacity="0.04" />
        <polygon points="200,0 90,0 200,110" fill="none" stroke="var(--cyan)" strokeWidth="0.5" opacity="0.15" />
      </svg>

      {/* ── Main content ── */}
      <div
        className="container"
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          paddingTop: '96px',
          paddingBottom: '48px',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '48px',
            alignItems: 'center',
            width: '100%',
          }}
          className="lg:grid-cols-[1.1fr_0.9fr]"
        >

          {/* ════ LEFT: headline ════ */}
          <div>
            {/* Eyebrow */}
            <div
              className="hero-item hero-item-0"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '28px',
              }}
            >
              <Badge variant="green">Open for projects</Badge>
              <span
                style={{
                  fontFamily: 'var(--font-code), monospace',
                  fontSize: '10px',
                  color: 'var(--muted)',
                  letterSpacing: '0.12em',
                }}
              >
                // TRUU.TECH
              </span>
            </div>

            {/* Headline — LARGE */}
            <div style={{ marginBottom: '28px' }}>
              <h1
                className="hero-item hero-item-1"
                style={{
                  fontFamily: 'var(--font-mono), "Space Mono", monospace',
                  fontSize: 'clamp(3.2rem, 7vw, 5.5rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 0.95,
                  color: 'var(--white)',
                  marginBottom: '8px',
                }}
              >
                Precision
              </h1>
              <h1
                className="hero-item hero-item-2"
                style={{
                  fontFamily: 'var(--font-mono), "Space Mono", monospace',
                  fontSize: 'clamp(3.2rem, 7vw, 5.5rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 0.95,
                  color: 'var(--cyan)',
                  textShadow: '0 0 60px oklch(0.78 0.19 195 / 0.45)',
                  marginBottom: '8px',
                }}
              >
                tech
              </h1>
              <h1
                className="hero-item hero-item-3"
                style={{
                  fontFamily: 'var(--font-mono), "Space Mono", monospace',
                  fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                  color: 'var(--muted)',
                  marginTop: '12px',
                }}
              >
                for local business.
              </h1>
            </div>

            {/* Body */}
            <p
              className="hero-item hero-item-4"
              style={{
                fontSize: '15px',
                color: 'var(--muted)',
                lineHeight: 1.75,
                maxWidth: '400px',
                marginBottom: '36px',
              }}
            >
              AI websites, IT infrastructure audits, and workflow automation — built for businesses that want results, not jargon.
            </p>

            {/* CTAs */}
            <div
              className="hero-item hero-item-5"
              style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '48px' }}
            >
              <MagneticButton href="/portfolio" className="btn-primary" strength={0.35}>
                See My Work
                <DiagArrow />
              </MagneticButton>
              <MagneticButton href="/services" className="btn-ghost" strength={0.35}>
                View Services
              </MagneticButton>
            </div>

            {/* Stats row */}
            <div
              className="hero-item hero-item-5"
              style={{
                display: 'flex',
                gap: '0',
                borderTop: '1px solid var(--border)',
                paddingTop: '24px',
              }}
            >
              {[
                { value: '3',      label: 'Core services'  },
                { value: 'AI',     label: 'Powered builds' },
                { value: 'Fast',   label: 'Turnaround'    },
              ].map(({ value, label }, i) => (
                <div
                  key={label}
                  style={{
                    flex: 1,
                    paddingRight: i < 2 ? '24px' : 0,
                    borderRight: i < 2 ? '1px solid var(--border)' : 'none',
                    paddingLeft: i > 0 ? '24px' : 0,
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono), monospace',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: 'var(--cyan)',
                      letterSpacing: '-0.02em',
                      lineHeight: 1,
                    }}
                  >
                    {value}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-code), monospace',
                      fontSize: '10px',
                      color: 'var(--muted)',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginTop: '6px',
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ════ RIGHT: product preview panel ════ */}
          <div className="hero-item hero-item-terminal">
            {/* Window chrome */}
            <div
              style={{
                background: 'oklch(0.06 0.02 215)',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                overflow: 'hidden',
                boxShadow: '0 0 0 1px oklch(0.78 0.19 195 / 0.06), 0 24px 64px oklch(0 0 0 / 0.5)',
              }}
            >
              {/* Title bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border)',
                  background: 'oklch(0.08 0.02 215)',
                }}
              >
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'oklch(0.55 0.22 25)' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'oklch(0.80 0.16 75)' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'oklch(0.72 0.18 145)' }} />
                <span
                  style={{
                    marginLeft: '8px',
                    fontFamily: 'var(--font-code), monospace',
                    fontSize: '10px',
                    color: 'var(--muted)',
                    letterSpacing: '0.06em',
                  }}
                >
                  truu-cli — services
                </span>

                {/* Live badge */}
                <span
                  style={{
                    marginLeft: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontFamily: 'var(--font-code), monospace',
                    fontSize: '9px',
                    color: 'var(--green)',
                    letterSpacing: '0.1em',
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'var(--green)',
                      animation: 'blink 2s ease-in-out infinite',
                    }}
                  />
                  LIVE
                </span>
              </div>

              {/* Tabs */}
              <div
                style={{
                  display: 'flex',
                  gap: '4px',
                  padding: '10px 12px',
                  borderBottom: '1px solid var(--border)',
                  background: 'oklch(0.07 0.02 215)',
                }}
              >
                {TABS.map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className="tab-btn"
                    data-active={activeTab === key ? 'true' : 'false'}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Panel content */}
              <div style={{ padding: '20px', minHeight: '220px' }}>
                {activeTab === 'website' && (
                  <WebsitePanel key={`website-${tabKey.current}`} active={activeTab === 'website'} />
                )}
                {activeTab === 'audit' && (
                  <AuditPanel key={`audit-${tabKey.current}`} />
                )}
                {activeTab === 'automation' && (
                  <AutoPanel key={`auto-${tabKey.current}`} />
                )}
              </div>

              {/* Status bar */}
              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  padding: '8px 16px',
                  display: 'flex',
                  gap: '16px',
                  background: 'oklch(0.07 0.02 215)',
                }}
              >
                {[
                  { dot: 'var(--green)', text: 'website' },
                  { dot: 'var(--amber)', text: 'audit'   },
                  { dot: 'var(--cyan)',  text: 'auto'    },
                ].map(({ dot, text }) => (
                  <span
                    key={text}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontFamily: 'var(--font-code), monospace',
                      fontSize: '9px',
                      color: 'var(--muted)',
                      letterSpacing: '0.06em',
                    }}
                  >
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: dot }} />
                    {text}
                  </span>
                ))}
              </div>
            </div>

            {/* Subtle hint below panel */}
            <p
              style={{
                marginTop: '12px',
                textAlign: 'center',
                fontFamily: 'var(--font-code), monospace',
                fontSize: '9px',
                color: 'var(--muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                opacity: 0.6,
              }}
            >
              Click tabs to explore each service
            </p>
          </div>

        </div>
      </div>

      {/* ── Bottom ticker ── */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          padding: '14px 0',
          overflow: 'hidden',
          background: 'oklch(0.08 0.02 215 / 0.6)',
        }}
      >
        <div className="marquee-track" aria-hidden="true">
          {ticker.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: i % 4 === 0 ? 'var(--cyan)' : 'var(--muted)',
                padding: '0 32px',
                display: 'flex',
                alignItems: 'center',
                gap: '32px',
                whiteSpace: 'nowrap',
              }}
            >
              {item}
              <span style={{ color: 'var(--border)' }}>·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function DiagArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
