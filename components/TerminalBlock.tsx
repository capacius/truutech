'use client'

import { useEffect, useState } from 'react'

interface TerminalLine {
  symbol: string
  text: string
  type: 'cmd' | 'info' | 'success' | 'warn' | 'error'
}

const SCRIPTS: TerminalLine[][] = [
  [
    { symbol: '$', text: ' truu upgrade --client "Joe\'s Plumbing" --full', type: 'cmd' },
    { symbol: ' ', text: ' → Auditing existing site...', type: 'info' },
    { symbol: ' ', text: ' → Generating new design with AI...', type: 'info' },
    { symbol: '✓', text: ' Performance score: 97/100', type: 'success' },
    { symbol: '✓', text: ' Mobile-ready, SEO optimised', type: 'success' },
    { symbol: ' ', text: ' → Live at joesplumbing.co.za', type: 'info' },
  ],
  [
    { symbol: '$', text: ' truu audit --client "Green Leaf Nursery"', type: 'cmd' },
    { symbol: ' ', text: ' → Scanning network infrastructure...', type: 'info' },
    { symbol: '⚠', text: ' Outdated firmware on 3 devices', type: 'warn' },
    { symbol: '✓', text: ' Generating plain-English report...', type: 'success' },
    { symbol: '✓', text: ' Action plan delivered', type: 'success' },
  ],
  [
    { symbol: '$', text: ' truu automate --client "City Auto Workshop"', type: 'cmd' },
    { symbol: ' ', text: ' → Mapping manual workflows...', type: 'info' },
    { symbol: ' ', text: ' → Building custom bot...', type: 'info' },
    { symbol: '✓', text: ' 14 hrs/week reclaimed', type: 'success' },
    { symbol: '✓', text: ' Integrated with existing tools', type: 'success' },
  ],
]

const SYMBOL_COLOR: Record<string, string> = {
  cmd: 'var(--cyan)',
  info: 'var(--muted)',
  success: 'var(--green)',
  warn: 'var(--amber)',
  error: 'var(--red)',
}

export function TerminalBlock() {
  const [scriptIdx, setScriptIdx] = useState(0)
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    let cancelled = false
    let lineIdx = 0
    const script = SCRIPTS[scriptIdx]

    function tick() {
      if (cancelled) return
      if (lineIdx < script.length) {
        lineIdx++
        setVisibleLines(lineIdx)
        setTimeout(tick, 700)
      } else {
        setTimeout(() => {
          if (cancelled) return
          setVisibleLines(0)
          lineIdx = 0
          setScriptIdx((i) => (i + 1) % SCRIPTS.length)
        }, 3000)
      }
    }

    const start = setTimeout(tick, 600)
    return () => {
      cancelled = true
      clearTimeout(start)
    }
  }, [scriptIdx])

  const script = SCRIPTS[scriptIdx]

  return (
    <div className="terminal" style={{ minHeight: '200px' }}>
      <div className="terminal-header">
        <span className="terminal-dot" style={{ background: 'oklch(0.55 0.22 25)' }} />
        <span className="terminal-dot" style={{ background: 'oklch(0.80 0.16 75)' }} />
        <span className="terminal-dot" style={{ background: 'oklch(0.72 0.18 145)' }} />
        <span
          style={{
            marginLeft: '8px',
            fontFamily: 'var(--font-code), monospace',
            fontSize: '10px',
            color: 'var(--muted)',
            letterSpacing: '0.05em',
          }}
        >
          truu-cli
        </span>
      </div>

      {script.slice(0, visibleLines).map((line, i) => (
        <div key={`${scriptIdx}-${i}`} style={{ display: 'flex', gap: '8px', color: SYMBOL_COLOR[line.type] }}>
          <span style={{ flexShrink: 0, userSelect: 'none' }}>{line.symbol}</span>
          <span style={{ color: line.type === 'cmd' ? 'var(--white)' : SYMBOL_COLOR[line.type] }}>
            {line.text}
          </span>
        </div>
      ))}

      {visibleLines <= script.length && (
        <span className="cursor-blink" style={{ marginLeft: '2px' }}>
          ▋
        </span>
      )}
    </div>
  )
}
