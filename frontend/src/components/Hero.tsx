'use client'

import HeroGalaxy from '@/components/ui/HeroGalaxy'
import GlitchTypewriter from '@/components/ui/GlitchTypewriter'
import MagneticButton from '@/components/ui/MagneticButton'

export default function Hero() {
  const handleScrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-black text-[#f0fdf4] px-6 py-20"
    >
      {/* Background WebGL Galaxy */}
      <HeroGalaxy />

      {/* Cybernetic Grid Overlay */}
      <div className="absolute inset-0 bg-radial-grid opacity-[0.03] pointer-events-none" />
      
      {/* Gradient Mask to fade edge of scene */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center select-none pointer-events-none">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-950/20 mb-6 backdrop-blur-md animate-[pulse_2s_infinite] pointer-events-auto">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-[10px] md:text-xs text-emerald-300 font-semibold tracking-widest uppercase">
            Seeking Internship · 2026
          </span>
        </div>

        {/* Large Display Title */}
        <h1 
          className="font-display text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-none mb-6 cursor-default transition-all duration-500 hover:scale-[1.01] pointer-events-auto group"
          data-cursor-color="rgba(16, 185, 129, 0.15)"
        >
          <span className="block text-neutral-400 group-hover:text-neutral-500 transition-colors">
            I am
          </span>
          <span className="block font-bold text-white bg-clip-text hover:text-transparent hover:bg-gradient-to-r hover:from-emerald-400 hover:via-green-500 hover:to-emerald-400 hover:bg-[length:200%_auto] hover:animate-[text-shimmer_3s_linear_infinite] transition-all duration-300">
            Sai Chaitanya
          </span>
        </h1>

        {/* Subtitle / Animated Typing Roles */}
        <div className="h-10 md:h-12 flex items-center justify-center font-mono text-base md:text-2xl text-neutral-400 tracking-wider mb-10 max-w-2xl">
          <span>&gt;&nbsp;</span>
          <GlitchTypewriter />
        </div>

        {/* Action Button */}
        <div className="pointer-events-auto">
          <MagneticButton 
            onClick={handleScrollToProjects}
            className="px-8 py-4 border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 hover:bg-emerald-500 hover:text-black font-mono text-xs tracking-[0.2em] rounded-xl hover:border-emerald-500 transition-colors duration-300 shadow-[0_0_15px_rgba(16,185,129,0.1)] hover:shadow-[0_0_25px_rgba(16,185,129,0.35)]"
          >
            EXPLORE WORK
          </MagneticButton>
        </div>

      </div>

      {/* Static Scanline Overlay to add vintage CRT look to hero */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-emerald-500/[0.005] to-transparent bg-[length:100%_6px]" />
    </section>
  )
}
