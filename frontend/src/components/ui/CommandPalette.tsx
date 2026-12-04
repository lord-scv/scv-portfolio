'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Search,
  Compass,
  FolderGit2,
  Palette,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
  Copy,
  Check,
  FileText,
  X,
} from 'lucide-react'
import { ALL_PROJECTS } from '@/data/portfolioData'
import { PHOSPHOR_THEMES, PhosphorTheme, usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

interface PaletteItem {
  id: string
  group: 'Navigate' | 'Case Studies' | 'Themes & FX' | 'Actions'
  label: string
  hint: string
  icon: React.ReactNode
  run: () => void
}

export default function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setPhosphor,
    soundEnabled,
    toggleSound,
    triggerWarp,
    askAssistant,
    setActiveProjectSlug,
  } = usePortfolio()

  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [commandPaletteOpen])

  const close = useCallback(() => {
    setCommandPaletteOpen(false)
  }, [setCommandPaletteOpen])

  const scrollToSection = useCallback(
    (id: string) => {
      close()
      soundEngine.playClick()
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    },
    [close]
  )

  const items: PaletteItem[] = useMemo(() => {
    const navItems: PaletteItem[] = [
      { id: 'nav-hero', group: 'Navigate', label: 'Hero — WebGL Galaxy', hint: '01', icon: <Compass className="w-4 h-4" />, run: () => scrollToSection('hero') },
      { id: 'nav-about', group: 'Navigate', label: 'About — 3D Card & CRT Shell', hint: '02', icon: <Compass className="w-4 h-4" />, run: () => scrollToSection('about') },
      { id: 'nav-skills', group: 'Navigate', label: 'Tech Stack & Orbitals', hint: '03', icon: <Compass className="w-4 h-4" />, run: () => scrollToSection('skills') },
      { id: 'nav-projects', group: 'Navigate', label: 'Projects & Case Studies', hint: '04', icon: <Compass className="w-4 h-4" />, run: () => scrollToSection('projects') },
      { id: 'nav-experience', group: 'Navigate', label: 'Education & Experience', hint: '05', icon: <Compass className="w-4 h-4" />, run: () => scrollToSection('experience') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact & Socials', hint: '06', icon: <Compass className="w-4 h-4" />, run: () => scrollToSection('contact') },
    ]

    const projectItems: PaletteItem[] = ALL_PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Case Studies',
      label: p.title,
      hint: p.category,
      icon: <FolderGit2 className="w-4 h-4" />,
      run: () => {
        close()
        soundEngine.playOpen()
        setActiveProjectSlug(p.slug)
      },
    }))

    const themeItems: PaletteItem[] = (Object.keys(PHOSPHOR_THEMES) as PhosphorTheme[]).map((key) => ({
      id: `theme-${key}`,
      group: 'Themes & FX',
      label: `Phosphor: ${PHOSPHOR_THEMES[key].label}`,
      hint: 'THEME',
      icon: <Palette className="w-4 h-4" />,
      run: () => {
        setPhosphor(key)
        close()
      },
    }))

    const actionItems: PaletteItem[] = [
      {
        id: 'act-ai',
        group: 'Actions',
        label: 'Ask SCV — Launch AI Recruiter Assistant',
        hint: 'AI',
        icon: <Sparkles className="w-4 h-4" />,
        run: () => {
          close()
          askAssistant()
        },
      },
      {
        id: 'act-warp',
        group: 'Actions',
        label: 'Engage HeroGalaxy Hyperspace Warp',
        hint: 'WEBGL',
        icon: <Zap className="w-4 h-4" />,
        run: () => {
          close()
          triggerWarp()
          document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'act-sound',
        group: 'Actions',
        label: soundEnabled ? 'Mute UI Synth Sound Effects' : 'Enable UI Synth Sound Effects',
        hint: soundEnabled ? 'ON' : 'MUTED',
        icon: soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />,
        run: () => {
          toggleSound()
          close()
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied s.vukkalkar06@gmail.com!' : 'Copy Email Address',
        hint: 'COPY',
        icon: copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />,
        run: () => {
          navigator.clipboard?.writeText('s.vukkalkar06@gmail.com').catch(() => {})
          setCopiedEmail(true)
          soundEngine.playSuccess()
          setTimeout(() => setCopiedEmail(false), 1600)
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open / Download Resume (PDF)',
        hint: 'PDF',
        icon: <FileText className="w-4 h-4" />,
        run: () => {
          soundEngine.playClick()
          window.open('/resume.pdf', '_blank', 'noopener,noreferrer')
          close()
        },
      },
    ]

    return [...actionItems, ...projectItems, ...themeItems, ...navItems]
  }, [askAssistant, close, copiedEmail, scrollToSection, setActiveProjectSlug, setPhosphor, soundEnabled, toggleSound, triggerWarp])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    )
  }, [items, query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault()
      filtered[selectedIndex].run()
    }
  }

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={close}
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-start justify-center pt-[6vh] sm:pt-[12vh] px-3 sm:px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-2xl rounded-2xl border border-emerald-500/30 bg-[#070a08]/95 shadow-[0_0_50px_rgba(var(--p-rgb),0.2)] overflow-hidden"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-emerald-500/15">
              <Search className="w-4 h-4 text-emerald-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or theme..."
                aria-label="Command palette search"
                className="w-full bg-transparent text-white placeholder:text-neutral-500 font-mono text-base sm:text-sm focus:outline-none cursor-text"
              />
              <button
                onClick={close}
                className="p-1 text-neutral-500 hover:text-white rounded-md transition-colors"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-neutral-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-colors ${
                        active
                          ? 'bg-emerald-500/15 border border-emerald-500/30 text-white'
                          : 'border border-transparent text-neutral-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={active ? 'text-emerald-400' : 'text-neutral-500'}>
                          {item.icon}
                        </span>
                        <div className="truncate">
                          <span className="font-sans text-sm font-medium">{item.label}</span>
                          <span className="ml-2 font-mono text-[10px] text-neutral-500 uppercase">
                            {item.group}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded bg-black/60 border border-emerald-500/20 text-emerald-400 shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-5 py-2.5 border-t border-emerald-500/10 flex items-center justify-between font-mono text-[10px] text-neutral-500">
              <span>↑↓ Navigate · ↵ Execute · ESC Close</span>
              <span className="text-emerald-400/80">SCV // COMMAND BUS</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
