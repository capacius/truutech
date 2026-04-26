import { Badge } from './Badge'
import { SpotlightCard } from './SpotlightCard'

type BadgeVariant = 'cyan' | 'green' | 'amber' | 'muted'

interface PortfolioCardProps {
  title: string
  client: string
  description: string
  tags: string[]
  outcome: string
  outcomeVariant?: BadgeVariant
  placeholder?: boolean
  href?: string
  featured?: boolean
}

export function PortfolioCard({
  title,
  client,
  description,
  tags,
  outcome,
  outcomeVariant = 'green',
  placeholder = false,
  href,
  featured = false,
}: PortfolioCardProps) {
  return (
    <SpotlightCard
      tag={href ? 'a' : 'div'}
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      style={{
        padding: featured ? '32px' : '24px',
        height: '100%',
        display: 'block',
        opacity: placeholder ? 0.6 : 1,
        textDecoration: 'none',
      }}
    >
      {/* Top row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: featured ? '20px' : '16px',
          gap: '12px',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-code), "JetBrains Mono", monospace',
              fontSize: '10px',
              color: 'var(--cyan-dim)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '4px',
            }}
          >
            {client}
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-mono), "Space Mono", monospace',
              fontSize: featured ? '17px' : '13px',
              fontWeight: 700,
              color: 'var(--white)',
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </h3>
        </div>
        <Badge variant={outcomeVariant}>{outcome}</Badge>
      </div>

      {/* Description */}
      <p
        style={{
          fontFamily: 'var(--font-sans), "Space Grotesk", sans-serif',
          fontSize: '13px',
          color: 'var(--muted)',
          lineHeight: 1.7,
          maxWidth: '52ch',
          marginBottom: '16px',
        }}
      >
        {description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {tags.map((tag) => (
          <Badge key={tag} variant="muted">
            {tag}
          </Badge>
        ))}
      </div>

      {href && (
        <div
          style={{
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border)',
            fontFamily: 'var(--font-code), "JetBrains Mono", monospace',
            fontSize: '10px',
            color: 'var(--cyan-dim)',
            letterSpacing: '0.1em',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span style={{ color: 'var(--cyan)' }}>→</span>
          {href.replace('https://', '')}
        </div>
      )}

      {placeholder && !href && (
        <div
          style={{
            marginTop: '16px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border)',
            fontFamily: 'var(--font-code), "JetBrains Mono", monospace',
            fontSize: '10px',
            color: 'var(--muted)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase' as const,
          }}
        >
          Case study coming soon
        </div>
      )}
    </SpotlightCard>
  )
}
