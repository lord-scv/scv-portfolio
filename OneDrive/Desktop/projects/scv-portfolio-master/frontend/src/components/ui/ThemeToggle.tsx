'use client'

import { useState, useRef, useEffect } from 'react'
import { Monitor, Volume2, VolumeX } from 'lucide-react'
import { PHOSPHOR_THEMES, PhosphorTheme, usePortfolio } from '@/context/PortfolioContext'

export default function ThemeToggle() {
  const { phosphor, setPhosphor, soundEnabled, toggleSound } = usePortfolio()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    window.addEventListener('mousedown', handleClickOutside)
    return () => window.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const themes = Object.values(PHOSPHOR_THEMES)

  return (
    <div ref={containerRef} className="relative flex items-center gap-2">
      {/* Audio SFX Toggle */}
      <button
        onClick={toggleSound}
        className="p-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 hover:bg-emerald-500/15 hover:border-emerald-500/40 transition-all duration-300 flex items-center justify-center"
        aria-label={soundEnabled ? 'Mute UI SFX' : 'Enable UI SFX'}
        title={soundEnabled ? 'UI Audio: ON' : 'UI Audio: MUTED'}
      >
        {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-70" />}
      </button>

      {/* CRT Phosphor Palette Picker */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="px-2.5 py-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 hover:bg-emerald-500/15 hover:border-emerald-500/40 transition-all duration-300 flex items-center gap-1.5 font-mono text-[10px] tracking-wider"
        aria-label="Switch CRT phosphor palette"
        title="Switch CRT Phosphor Theme"
      >
        <Monitor className="w-3.5 h-3.5" />
        <span
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: PHOSPHOR_THEMES[phosphor].brightHex }}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-48 rounded-xl border border-emerald-500/25 bg-black/95 backdrop-blur-xl p-2 shadow-2xl z-[80] space-y-1">
          <div className="px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-neutral-500">
            CRT Phosphor Mode
          </div>
          {themes.map((t) => {
            const active = t.id === phosphor
            return (
              <button
                key={t.id}
                onClick={() => {
                  setPhosphor(t.id as PhosphorTheme)
                  setOpen(false)
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg font-mono text-[11px] transition-colors ${
                  active
                    ? 'bg-emerald-500/15 text-white border border-emerald-500/30'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      backgroundColor: t.brightHex,
                      boxShadow: `0 0 8px ${t.hex}`,
                    }}
                  />
                  {t.label}
                </span>
                {active && <span className="text-[9px] text-emerald-400">ON</span>}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
