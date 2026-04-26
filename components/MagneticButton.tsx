'use client'

import { useRef, ReactNode } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
  strength?: number
}

export function MagneticButton({
  children,
  className = 'btn-primary',
  href,
  onClick,
  strength = 0.4,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  // Raw mouse offset values
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  // Spring physics — smooth, weighted pull
  const x = useSpring(rawX, { stiffness: 150, damping: 18, mass: 0.1 })
  const y = useSpring(rawY, { stiffness: 150, damping: 18, mass: 0.1 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    rawX.set((e.clientX - centerX) * strength)
    rawY.set((e.clientY - centerY) * strength)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const inner = (
    <motion.div
      ref={ref}
      style={{ x, y, display: 'inline-flex' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {href ? (
        <a href={href} className={className}>
          {children}
        </a>
      ) : (
        <button className={className} onClick={onClick} type="button">
          {children}
        </button>
      )}
    </motion.div>
  )

  return inner
}
