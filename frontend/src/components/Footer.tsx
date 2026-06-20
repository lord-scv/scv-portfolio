'use client'

import { useState } from 'react'

export default function Footer() {
  const [isFlying, setIsFlying] = useState(false)

  const handleReturnToTop = () => {
    if (isFlying) return
    setIsFlying(true)
    
    // Smooth scroll up after rocket launches off screen
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 400)

    // Reset rocket position after animation ends
    setTimeout(() => {
      setIsFlying(false)
    }, 1200)
  }

  return (
    <footer className="relative bg-black border-t border-emerald-500/5 py-12 text-[#f0fdf4] overflow-hidden select-none">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
        
        {/* Left - Branding & copyright */}
        <div className="text-center md:text-left space-y-1.5">
          <div className="font-display text-sm font-bold text-white tracking-widest">
            SAI CHAITANYA VUKKALKAR
          </div>
          <p className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} &middot; Shipped with Passion &amp; Shaders
          </p>
        </div>

        {/* Right - Rocket elevator return-to-top */}
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={handleReturnToTop}
            className={`text-lg w-10 h-10 border border-emerald-500/20 bg-emerald-950/20 hover:border-emerald-500 hover:bg-emerald-500/10 flex items-center justify-center rounded-full cursor-none transition-all ${
              isFlying 
                ? 'translate-y-[-100vh] scale-75 opacity-0 duration-1000 ease-[cubic-bezier(0.6,-0.28,0.735,0.045)]' 
                : 'duration-300'
            }`}
            data-cursor-color="rgba(16, 185, 129, 0.3)"
            aria-label="Return to top"
          >
            🚀
          </button>
          <span className="font-mono text-[8px] text-neutral-600 tracking-wider uppercase select-none">
            Launch to Top
          </span>
        </div>

      </div>
    </footer>
  )
}
