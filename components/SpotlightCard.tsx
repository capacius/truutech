'use client'

import { useRef, ReactNode, CSSProperties } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  tag?: 'div' | 'a' | 'article'
  href?: string
  target?: string
  rel?: string
}

export function SpotlightCard({
  children,
  className = '',
  style,
  tag: Tag = 'div',
  href,
  target,
  rel,
}: SpotlightCardProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--sx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--sy', `${e.clientY - rect.top}px`)
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--sx', '-9999px')
    el.style.setProperty('--sy', '-9999px')
  }

  const linkProps = href ? { href, target, rel } : {}

  return (
    <Tag
      ref={ref}
      className={`spotlight-card ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...linkProps}
    >
      {children}
    </Tag>
  )
}
