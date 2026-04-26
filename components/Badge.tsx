type BadgeVariant = 'cyan' | 'green' | 'amber' | 'red' | 'muted'

const VARIANTS: Record<BadgeVariant, { bg: string; border: string; color: string }> = {
  cyan: {
    bg: 'oklch(0.78 0.19 195 / 0.12)',
    border: 'oklch(0.78 0.19 195 / 0.35)',
    color: 'var(--cyan)',
  },
  green: {
    bg: 'oklch(0.72 0.18 145 / 0.12)',
    border: 'oklch(0.72 0.18 145 / 0.35)',
    color: 'oklch(0.72 0.18 145)',
  },
  amber: {
    bg: 'oklch(0.80 0.16 75 / 0.12)',
    border: 'oklch(0.80 0.16 75 / 0.35)',
    color: 'oklch(0.80 0.16 75)',
  },
  red: {
    bg: 'oklch(0.65 0.22 25 / 0.12)',
    border: 'oklch(0.65 0.22 25 / 0.35)',
    color: 'oklch(0.65 0.22 25)',
  },
  muted: {
    bg: 'var(--surface2)',
    border: 'var(--border)',
    color: 'var(--muted)',
  },
}

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

export function Badge({ variant = 'cyan', children, className = '' }: BadgeProps) {
  const v = VARIANTS[variant]
  return (
    <span
      className={`inline-flex items-center gap-2 ${className}`}
      style={{
        background: v.bg,
        border: `1px solid ${v.border}`,
        color: v.color,
        borderRadius: '2px',
        padding: '3px 10px',
        fontFamily: 'var(--font-mono), "Space Mono", monospace',
        fontSize: '10px',
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '5px',
          height: '5px',
          borderRadius: '50%',
          background: v.color,
          flexShrink: 0,
        }}
      />
      {children}
    </span>
  )
}
