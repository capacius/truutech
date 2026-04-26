'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './Logo'

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
          background: scrolled ? 'oklch(0.07 0.02 215 / 0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
          // Emil: specific transitions, not all
          transition: 'background 250ms var(--ease-out), border-color 250ms var(--ease-out), backdrop-filter 250ms var(--ease-out)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '64px',
          }}
        >
          <Logo size={28} />

          {/* Desktop links */}
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '32px' }}
            className="hidden md:flex"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`nav-link ${
                  pathname === href || pathname.startsWith(href + '/') ? 'active' : ''
                }`}
              >
                {label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary btn-sm">
              Get in Touch
              <ArrowIcon />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex md:hidden"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              color: 'var(--white)',
              // Emil: specific, fast
              transition: 'color 150ms var(--ease-out)',
            }}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99,
          background: 'var(--bg)',
          display: 'flex',
          flexDirection: 'column',
          padding: '96px 32px 48px',
          gap: '8px',
          // Emil: scale(0.98) + opacity, not scale(0) — nothing appears from nothing
          opacity: open ? 1 : 0,
          transform: open ? 'scale(1)' : 'scale(0.98)',
          pointerEvents: open ? 'auto' : 'none',
          transition: open
            ? 'opacity 220ms var(--ease-out), transform 220ms var(--ease-out)'
            : 'opacity 180ms var(--ease-out), transform 180ms var(--ease-out)',
        }}
        className="md:hidden"
      >
        {NAV_LINKS.map(({ href, label }, i) => (
          <Link
            key={href}
            href={href}
            style={{
              fontFamily: 'var(--font-mono), "Space Mono", monospace',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: pathname === href ? 'var(--cyan)' : 'var(--white)',
              textDecoration: 'none',
              padding: '16px 0',
              borderBottom: '1px solid var(--border)',
              letterSpacing: '-0.01em',
              // Emil: stagger each nav item entry
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0)' : 'translateY(8px)',
              transition: `opacity 280ms var(--ease-out) ${i * 40 + 60}ms,
                           transform 280ms var(--ease-out) ${i * 40 + 60}ms,
                           color 150ms var(--ease-out)`,
            }}
          >
            {label}
          </Link>
        ))}
        <div
          style={{
            marginTop: '32px',
            opacity: open ? 1 : 0,
            transform: open ? 'translateY(0)' : 'translateY(8px)',
            transition: `opacity 280ms var(--ease-out) ${NAV_LINKS.length * 40 + 80}ms,
                         transform 280ms var(--ease-out) ${NAV_LINKS.length * 40 + 80}ms`,
          }}
        >
          <Link href="/contact" className="btn-primary">
            Get in Touch
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </>
  )
}

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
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

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
