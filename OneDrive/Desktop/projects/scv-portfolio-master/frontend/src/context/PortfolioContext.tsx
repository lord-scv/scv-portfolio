'use client'

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { soundEngine } from '@/lib/soundEngine'

export type PhosphorTheme = 'emerald' | 'amber' | 'cyan' | 'crimson'

export interface PhosphorMeta {
  id: PhosphorTheme
  label: string
  shortLabel: string
  hex: string
  brightHex: string
  deepHex: string
  rgb: string
}

export const PHOSPHOR_THEMES: Record<PhosphorTheme, PhosphorMeta> = {
  emerald: {
    id: 'emerald',
    label: 'Emerald Matrix',
    shortLabel: 'EMERALD',
    hex: '#10b981',
    brightHex: '#34d399',
    deepHex: '#022c22',
    rgb: '16, 185, 129',
  },
  amber: {
    id: 'amber',
    label: 'Amber Phosphor',
    shortLabel: 'AMBER',
    hex: '#f59e0b',
    brightHex: '#fbbf24',
    deepHex: '#2d1802',
    rgb: '245, 158, 11',
  },
  cyan: {
    id: 'cyan',
    label: 'Cyber Cyan',
    shortLabel: 'CYAN',
    hex: '#06b6d4',
    brightHex: '#22d3ee',
    deepHex: '#04252e',
    rgb: '6, 182, 212',
  },
  crimson: {
    id: 'crimson',
    label: 'Crimson Protocol',
    shortLabel: 'CRIMSON',
    hex: '#ef4444',
    brightHex: '#f87171',
    deepHex: '#2b0606',
    rgb: '239, 68, 68',
  },
}

interface PortfolioContextValue {
  phosphor: PhosphorTheme
  phosphorMeta: PhosphorMeta
  setPhosphor: (theme: PhosphorTheme) => void
  cyclePhosphor: () => void
  soundEnabled: boolean
  toggleSound: () => void
  setSoundEnabled: (enabled: boolean) => void
  commandPaletteOpen: boolean
  setCommandPaletteOpen: (open: boolean) => void
  assistantOpen: boolean
  setAssistantOpen: (open: boolean) => void
  assistantSeedPrompt: string | null
  askAssistant: (prompt?: string) => void
  clearAssistantSeedPrompt: () => void
  activeProjectSlug: string | null
  setActiveProjectSlug: (slug: string | null) => void
  warpActive: boolean
  triggerWarp: () => void
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null)

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [phosphor, setPhosphorState] = useState<PhosphorTheme>('emerald')
  const [soundEnabled, setSoundEnabledState] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [assistantSeedPrompt, setAssistantSeedPrompt] = useState<string | null>(null)
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(null)
  const [warpActive, setWarpActive] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem('scv-phosphor') as PhosphorTheme | null
    if (saved && PHOSPHOR_THEMES[saved]) {
      setPhosphorState(saved)
      document.documentElement.setAttribute('data-phosphor', saved)
    } else {
      document.documentElement.setAttribute('data-phosphor', 'emerald')
    }
  }, [])

  const setPhosphor = useCallback((theme: PhosphorTheme) => {
    setPhosphorState(theme)
    document.documentElement.setAttribute('data-phosphor', theme)
    window.localStorage.setItem('scv-phosphor', theme)
    soundEngine.playClick()
  }, [])

  const cyclePhosphor = useCallback(() => {
    const order: PhosphorTheme[] = ['emerald', 'amber', 'cyan', 'crimson']
    setPhosphorState((prev) => {
      const next = order[(order.indexOf(prev) + 1) % order.length]
      document.documentElement.setAttribute('data-phosphor', next)
      window.localStorage.setItem('scv-phosphor', next)
      soundEngine.playClick()
      return next
    })
  }, [])

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setSoundEnabledState(enabled)
    soundEngine.setEnabled(enabled)
    if (enabled) {
      soundEngine.playSuccess()
    }
  }, [])

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev
      soundEngine.setEnabled(next)
      if (next) {
        soundEngine.playSuccess()
      }
      return next
    })
  }, [])

  const askAssistant = useCallback((prompt?: string) => {
    if (prompt) {
      setAssistantSeedPrompt(prompt)
    }
    setAssistantOpen(true)
    soundEngine.playOpen()
  }, [])

  const clearAssistantSeedPrompt = useCallback(() => {
    setAssistantSeedPrompt(null)
  }, [])

  const triggerWarp = useCallback(() => {
    setWarpActive(true)
    soundEngine.playWarp()
    setTimeout(() => setWarpActive(false), 1800)
  }, [])

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandPaletteOpen((prev) => {
          const next = !prev
          if (next) soundEngine.playOpen()
          return next
        })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <PortfolioContext.Provider
      value={{
        phosphor,
        phosphorMeta: PHOSPHOR_THEMES[phosphor],
        setPhosphor,
        cyclePhosphor,
        soundEnabled,
        toggleSound,
        setSoundEnabled,
        commandPaletteOpen,
        setCommandPaletteOpen,
        assistantOpen,
        setAssistantOpen,
        assistantSeedPrompt,
        askAssistant,
        clearAssistantSeedPrompt,
        activeProjectSlug,
        setActiveProjectSlug,
        warpActive,
        triggerWarp,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider')
  }
  return ctx
}
