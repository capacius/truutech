'use client'

import { useEffect, useRef, ReactNode } from 'react'

interface AnimateInProps {
  children: ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
  tag?: keyof JSX.IntrinsicElements
}

export function AnimateIn({
  children,
  delay = 0,
  className = '',
  style,
  tag: Tag = 'div',
}: AnimateInProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Skip if reduced motion is preferred
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.remove('reveal-hidden')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.animationDelay = `${delay}ms`
          el.classList.add('reveal-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.08, rootMargin: '-32px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={`reveal-hidden ${className}`} style={style}>
      {children}
    </Tag>
  )
}
