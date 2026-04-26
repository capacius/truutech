import Link from 'next/link'

interface LogoProps {
  size?: number
  showTagline?: boolean
  className?: string
}

export function Logo({ size = 32, showTagline = false, className = '' }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-3 no-underline ${className}`} style={{ textDecoration: 'none' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        style={{ color: 'var(--cyan)', flexShrink: 0 }}
      >
        {/* top row — all lit */}
        <circle cx="14" cy="14" r="7.5" fill="currentColor" />
        <circle cx="44" cy="14" r="7.5" fill="currentColor" />
        <circle cx="74" cy="14" r="7.5" fill="currentColor" />
        {/* middle row — center col lit */}
        <circle cx="14" cy="44" r="7.5" fill="currentColor" opacity="0.12" />
        <circle cx="44" cy="44" r="7.5" fill="currentColor" />
        <circle cx="74" cy="44" r="7.5" fill="currentColor" opacity="0.12" />
        {/* bottom row — center col lit */}
        <circle cx="14" cy="74" r="7.5" fill="currentColor" opacity="0.12" />
        <circle cx="44" cy="74" r="7.5" fill="currentColor" />
        <circle cx="74" cy="74" r="7.5" fill="currentColor" opacity="0.12" />
      </svg>

      <div>
        <div
          style={{
            fontFamily: 'var(--font-mono), "Space Mono", monospace',
            fontWeight: 700,
            fontSize: `${size * 0.5}px`,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            display: 'flex',
            alignItems: 'baseline',
            gap: `${size * 0.14}px`,
          }}
        >
          <span style={{ color: 'var(--white)' }}>Truu</span>
          <span style={{ color: 'var(--cyan)', fontWeight: 400, letterSpacing: '0.04em' }}>Tech</span>
        </div>

        {showTagline && (
          <div
            style={{
              fontFamily: 'var(--font-code), "JetBrains Mono", monospace',
              fontSize: '9px',
              color: 'var(--cyan-dim)',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginTop: '4px',
            }}
          >
            Websites · IT Audits · Automation
          </div>
        )}
      </div>
    </Link>
  )
}
