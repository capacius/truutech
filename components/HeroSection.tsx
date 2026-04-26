'use client'

import { MagneticButton } from './MagneticButton'

export function HeroSection() {
  return (
    <section
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >

      {/* Main content — flex: 1 so it fills space and pushes stats to bottom */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <div
          className="container"
          style={{ width: '100%', paddingTop: '96px', paddingBottom: '48px' }}
        >
          <div
            className="hero-grid"
            style={{ display: 'grid', gap: '56px', alignItems: 'center' }}
          >
            {/* ── Left column ── */}
            <div>
              {/* Eyebrow */}
              <div
                className="hero-item hero-item-0"
                style={{
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--cyan-dim)',
                  marginBottom: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
                <span
                  style={{
                    width: '28px',
                    height: '1px',
                    background: 'var(--cyan-dim)',
                    display: 'inline-block',
                    flexShrink: 0,
                  }}
                />
                Truu Tech · Precision &amp; Craft
              </div>

              {/* Headline */}
              <h1
                className="hero-item hero-item-1"
                style={{
                  fontFamily: 'var(--font-mono), "Space Mono", monospace',
                  fontSize: 'clamp(2.6rem, 5.5vw, 5rem)',
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  marginBottom: '28px',
                }}
              >
                <span style={{ display: 'block', color: 'var(--white)' }}>
                  We engineer
                </span>
                <span style={{ display: 'block', color: 'var(--cyan)' }}>
                  digital clarity
                </span>
                <span
                  style={{
                    display: 'block',
                    color: 'var(--muted)',
                    fontSize: '46%',
                    fontFamily: 'var(--font-sans), "Space Grotesk", sans-serif',
                    fontWeight: 400,
                    letterSpacing: '0.01em',
                    lineHeight: 1.5,
                    marginTop: '14px',
                  }}
                >
                  for local businesses.
                </span>
              </h1>

              {/* Body */}
              <p
                className="hero-item hero-item-2"
                style={{
                  fontFamily: 'var(--font-sans), "Space Grotesk", sans-serif',
                  fontSize: '1rem',
                  color: 'var(--muted)',
                  lineHeight: 1.75,
                  maxWidth: '44ch',
                  marginBottom: '36px',
                }}
              >
                Precision-built websites, IT infrastructure reviews, and intelligent
                automation. Agency quality — without the agency overhead.
              </p>

              {/* CTAs */}
              <div
                className="hero-item hero-item-3"
                style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
              >
                <MagneticButton href="/portfolio" className="btn-primary" strength={0.3}>
                  See Our Work
                  <DiagArrow />
                </MagneticButton>
                <MagneticButton href="/services" className="btn-ghost" strength={0.3}>
                  View Services
                </MagneticButton>
              </div>
            </div>

            {/* ── Right column — glass card ── */}
            <div
              className="hero-item hero-item-4 hero-card-right"
              style={{
                background: 'rgba(255,255,255,0.025)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.07)',
                borderRadius: '20px',
                padding: '32px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Ambient glow in corner */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-48px',
                  right: '-48px',
                  width: '220px',
                  height: '220px',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, oklch(0.78 0.19 195 / 0.09) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Card header */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '9px',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--cyan-dim)',
                  }}
                >
                  Recent Work
                </span>
                <span
                  style={{
                    background: 'oklch(0.72 0.18 145 / 0.12)',
                    color: 'oklch(0.72 0.18 145)',
                    fontSize: '9px',
                    fontFamily: 'var(--font-mono), monospace',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    border: '1px solid oklch(0.72 0.18 145 / 0.25)',
                  }}
                >
                  2 live
                </span>
              </div>

              {/* Divider */}
              <div
                style={{
                  height: '1px',
                  background: 'rgba(255,255,255,0.06)',
                  marginBottom: '4px',
                }}
              />

              {/* Project: Easy4 */}
              <a
                href="https://easy4.ee"
                target="_blank"
                rel="noopener noreferrer"
                className="project-row"
                style={{
                  display: 'block',
                  textDecoration: 'none',
                  padding: '16px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  transition: 'opacity 160ms var(--ease-out)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans), sans-serif',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: 'var(--white)',
                        marginBottom: '4px',
                      }}
                    >
                      easy4.ee
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans), sans-serif',
                        fontSize: '11px',
                        color: 'var(--muted)',
                      }}
                    >
                      Disc Golf Club Website
                    </div>
                  </div>
                  <ExternalArrow />
                </div>
              </a>

              {/* Project: CTP */}
              <a
                href="/portfolio"
                className="project-row"
                style={{
                  display: 'block',
                  textDecoration: 'none',
                  padding: '16px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  transition: 'opacity 160ms var(--ease-out)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans), sans-serif',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: 'var(--white)',
                        marginBottom: '4px',
                      }}
                    >
                      CTP Scoring
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans), sans-serif',
                        fontSize: '11px',
                        color: 'var(--muted)',
                      }}
                    >
                      Tournament Management App
                    </div>
                  </div>
                  <ExternalArrow />
                </div>
              </a>

              {/* Card footer link */}
              <a
                href="/portfolio"
                className="portfolio-link"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginTop: '20px',
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--cyan-dim)',
                  textDecoration: 'none',
                  transition: 'color 160ms var(--ease-out)',
                }}
              >
                Full Portfolio
                <span style={{ color: 'var(--cyan)', fontSize: '14px', lineHeight: 1 }}>
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats strip — pinned to section bottom ── */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '18px',
            paddingBottom: '18px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '32px',
              flexWrap: 'wrap',
            }}
          >
            <Stat value="2" label="Live Projects" />
            <div
              style={{ width: '1px', height: '28px', background: 'rgba(255,255,255,0.08)' }}
            />
            <Stat value="100%" label="Client Satisfaction" />
            <div
              style={{ width: '1px', height: '28px', background: 'rgba(255,255,255,0.08)' }}
            />
            <Stat value="Estonia" label="Based In" />
          </div>

          {/* Scroll indicator */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              opacity: 0.38,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '9px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}
            >
              Scroll
            </span>
            <div
              style={{
                width: '1px',
                height: '28px',
                background: 'linear-gradient(to bottom, var(--cyan-dim), transparent)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function DiagArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ExternalArrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      style={{ color: 'var(--cyan-dim)', flexShrink: 0, marginTop: '1px' }}
    >
      <path
        d="M3 11L11 3M11 3H6.5M11 3V7.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div
        style={{
          fontFamily: 'var(--font-mono), "Space Mono", monospace',
          fontSize: '17px',
          fontWeight: 700,
          color: 'var(--white)',
          lineHeight: 1,
          marginBottom: '3px',
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: 'var(--font-mono), monospace',
          fontSize: '9px',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--muted)',
        }}
      >
        {label}
      </div>
    </div>
  )
}
