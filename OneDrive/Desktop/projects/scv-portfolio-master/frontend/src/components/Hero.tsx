'use client'

import HeroGalaxy from '@/components/ui/HeroGalaxy'
import GlitchTypewriter from '@/components/ui/GlitchTypewriter'
import MagneticButton from '@/components/ui/MagneticButton'
import { Command, Sparkles, Zap } from 'lucide-react'
import { usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

export default function Hero() {
  const { askAssistant, setCommandPaletteOpen, triggerWarp } = usePortfolio()

  const handleScrollToProjects = () => {
    soundEngine.playClick()
    const el = document.getElementById('projects')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full flex flex-col justify-center items-center overflow-hidden bg-black text-[#f0fdf4] px-4 sm:px-6 pt-28 pb-16 sm:py-20"
    >
      {/* Background WebGL Galaxy with Bloom & Warp */}
      <HeroGalaxy />

      {/* Cybernetic Grid Overlay */}
      <div className="absolute inset-0 bg-radial-grid opacity-[0.04] pointer-events-none" />

      {/* Gradient Mask to fade edge of scene */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center select-none pointer-events-none">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-950/25 mb-6 backdrop-blur-md pointer-events-auto">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono text-[10px] md:text-xs text-emerald-300 font-semibold tracking-widest uppercase">
            Seeking Internship · 2026
          </span>
        </div>

        {/* Large Display Title */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-none mb-6 cursor-default transition-all duration-500 hover:scale-[1.01] pointer-events-auto group">
          <span className="block text-neutral-400 group-hover:text-neutral-500 transition-colors">
            I am
          </span>
          <span className="block font-bold text-white bg-clip-text hover:text-transparent hover:bg-gradient-to-r hover:from-emerald-300 hover:via-emerald-500 hover:to-emerald-300 hover:bg-[length:200%_auto] hover:animate-[text-shimmer_3s_linear_infinite] transition-all duration-300">
            Sai Chaitanya
          </span>
        </h1>

        {/* Subtitle / Animated Typing Roles */}
        <div className="h-10 md:h-12 flex items-center justify-center font-mono text-sm sm:text-base md:text-2xl text-neutral-400 tracking-wider mb-8 sm:mb-10 max-w-2xl">
          <span>&gt;&nbsp;</span>
          <GlitchTypewriter />
        </div>

        {/* Primary & Interactive Action Buttons */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full max-w-md sm:max-w-none">
          <MagneticButton
            onClick={handleScrollToProjects}
            className="px-6 sm:px-7 py-3.5 sm:py-4 border border-emerald-500/40 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-500 hover:text-black font-mono text-[11px] sm:text-xs tracking-[0.18em] rounded-xl hover:border-emerald-500 transition-colors duration-300 shadow-[0_0_20px_rgba(var(--p-rgb),0.15)] hover:shadow-[0_0_30px_rgba(var(--p-rgb),0.4)]"
          >
            EXPLORE WORK
          </MagneticButton>

          <button
            onClick={() => askAssistant()}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-3.5 sm:py-4 border border-emerald-500/20 bg-black/60 backdrop-blur-md text-neutral-200 hover:text-emerald-300 hover:border-emerald-500/50 font-mono text-[11px] sm:text-xs tracking-widest rounded-xl transition-all duration-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>ASK SCV AI</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playOpen()
              setCommandPaletteOpen(true)
            }}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-3.5 sm:py-4 border border-white/10 bg-black/50 backdrop-blur-md text-neutral-400 hover:text-white hover:border-emerald-500/30 font-mono text-[11px] sm:text-xs tracking-wider rounded-xl transition-all duration-300"
            title="Open Command Palette"
          >
            <Command className="w-3.5 h-3.5 text-emerald-400" />
            <span>K</span>
          </button>

          <button
            onClick={triggerWarp}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-3.5 sm:py-4 border border-white/10 bg-black/50 backdrop-blur-md text-neutral-400 hover:text-emerald-300 hover:border-emerald-500/30 font-mono text-[11px] sm:text-xs tracking-wider rounded-xl transition-all duration-300"
            title="Engage Hyperspace Warp"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>WARP</span>
          </button>
        </div>
      </div>

      {/* Static Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-emerald-500/[0.006] to-transparent bg-[length:100%_6px]" />
    </section>
  )
}
