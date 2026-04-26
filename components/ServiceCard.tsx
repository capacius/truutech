import { Badge } from './Badge'

interface ServiceCardProps {
  tag: string
  title: string
  description: string
  features?: string[]
  icon: React.ReactNode
}

export function ServiceCard({ tag, title, description, features, icon }: ServiceCardProps) {
  return (
    <div className="card" style={{ padding: '24px', height: '100%' }}>
      {/* Icon — transitions color on card hover via CSS cascade */}
      <div
        style={{
          marginBottom: '16px',
          color: 'var(--cyan)',
          // Emil: specific transition, not all
          transition: 'color 200ms var(--ease-out), filter 200ms var(--ease-out)',
        }}
      >
        {icon}
      </div>

      <div style={{ marginBottom: '12px' }}>
        <Badge variant="cyan">{tag}</Badge>
      </div>

      <h3
        style={{
          fontFamily: 'var(--font-mono), "Space Mono", monospace',
          fontSize: '13px',
          fontWeight: 700,
          color: 'var(--white)',
          marginBottom: '10px',
          transition: 'color 200ms var(--ease-out)',
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontFamily: 'var(--font-sans), "Space Grotesk", sans-serif',
          fontSize: '13px',
          color: 'var(--muted)',
          lineHeight: 1.6,
          marginBottom: features ? '16px' : 0,
        }}
      >
        {description}
      </p>

      {features && features.length > 0 && (
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {features.map((f) => (
            <li
              key={f}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                fontFamily: 'var(--font-code), "JetBrains Mono", monospace',
                fontSize: '11px',
                color: 'var(--muted)',
              }}
            >
              <span style={{ color: 'var(--cyan)', flexShrink: 0, marginTop: '1px' }}>→</span>
              {f}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
