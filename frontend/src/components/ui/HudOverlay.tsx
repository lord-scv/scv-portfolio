'use client'

import { useEffect, useState } from 'react'
import { Command, Sparkles, Zap } from 'lucide-react'
import { usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

const SECTIONS = [
  { id: 'hero', code: '01', label: 'HERO' },
  { id: 'about', code: '02', label: 'ABOUT' },
  { id: 'skills', code: '03', label: 'SKILLS' },
  { id: 'projects', code: '04', label: 'PROJECTS' },
  { id: 'experience', code: '05', label: 'JOURNEY' },
  { id: 'contact', code: '06', label: 'CONTACT' },
]

export default function HudOverlay() {
  const { setCommandPaletteOpen, askAssistant, triggerWarp, phosphorMeta } = usePortfolio()
  const [activeCode, setActiveCode] = useState('01')
  const [activeLabel, setActiveLabel] = useState('HERO')
  const [scrollPct, setScrollPct] = useState(0)
  const [istTime, setIstTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date()
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now)
        setIstTime(formatted)
      } catch {
        setIstTime('LIVE')
      }
    }
    updateClock()
    const timer = setInterval(updateClock, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total > 0) {
        setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))))
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observers = SECTIONS.map((sec) => {
      const el = document.getElementById(sec.id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveCode(sec.code)
            setActiveLabel(sec.label)
          }
        },
        { rootMargin: '-40% 0px -50% 0px' }
      )
      obs.observe(el)
      return obs
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observers.forEach((o) => o?.disconnect())
    }
  }, [])

  const scrollTo = (id: string) => {
    soundEngine.playClick()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Left Rail: Section Telemetry & Navigation Pips */}
      <aside className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-start gap-4 select-none pointer-events-auto">
        <div className="font-mono text-[9px] tracking-[0.22em] text-emerald-400/90 border border-emerald-500/20 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md">
          SEC // {activeCode} {activeLabel}
        </div>

        <div className="flex flex-col gap-2.5 pl-1.5 py-2 border-l border-emerald-500/15">
          {SECTIONS.map((sec) => {
            const isActive = activeCode === sec.code
            return (
              <button
                key={sec.id}
                onClick={() => scrollTo(sec.id)}
                className="group flex items-center gap-2 text-left"
                aria-label={`Jump to ${sec.label}`}
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-5 bg-emerald-400 shadow-[0_0_8px_rgba(var(--p-rgb),0.8)]'
                      : 'w-1.5 bg-neutral-700 group-hover:w-3 group-hover:bg-emerald-500/60'
                  }`}
                />
                <span
                  className={`font-mono text-[9px] tracking-widest transition-opacity duration-200 ${
                    isActive
                      ? 'text-emerald-300 opacity-100'
                      : 'text-neutral-500 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {sec.label}
                </span>
              </button>
            )
          })}
        </div>

        <div className="font-mono text-[9px] text-neutral-500 tracking-widest">
          DEPTH <span className="text-emerald-400">{String(scrollPct).padStart(2, '0')}%</span>
        </div>
      </aside>

      {/* Right Rail: Live Clock & Quick Actions */}
      <aside className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 select-none">
        <div className="border border-emerald-500/15 bg-black/70 backdrop-blur-md px-3 py-2 rounded-xl font-mono text-[9px] tracking-widest text-neutral-400 text-right space-y-1">
          <div className="text-emerald-400 flex items-center justify-end gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            HYD · IST {istTime || '--:--:--'}
          </div>
          <div className="text-neutral-600">{phosphorMeta.shortLabel} CRT</div>
        </div>

        <button
          onClick={() => {
            soundEngine.playOpen()
            setCommandPaletteOpen(true)
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/20 bg-black/80 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-400 font-mono text-[10px] tracking-wider transition-all"
          title="Open Command Palette (Ctrl+K)"
        >
          <Command className="w-3 h-3" />
          <span>K</span>
        </button>

        <button
          onClick={triggerWarp}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/20 bg-black/80 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-neutral-300 hover:text-emerald-400 font-mono text-[10px] tracking-wider transition-all"
          title="Engage Galaxy Warp"
        >
          <Zap className="w-3 h-3 text-emerald-400" />
          <span>WARP</span>
        </button>

        <button
          onClick={() => askAssistant()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/20 bg-black/80 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-neutral-300 hover:text-emerald-400 font-mono text-[10px] tracking-wider transition-all"
          title="Open Ask SCV AI Assistant"
        >
          <Sparkles className="w-3 h-3 text-emerald-400" />
          <span>AI</span>
        </button>
      </aside>
    </>
  )
}
