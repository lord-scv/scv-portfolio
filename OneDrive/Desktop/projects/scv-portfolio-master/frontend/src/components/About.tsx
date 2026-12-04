'use client'

import { useRef, useEffect, useState } from 'react'
import CrtTerminal from './ui/CrtTerminal'

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.15 }
    )

    const el = sectionRef.current
    if (el) observer.observe(el)

    return () => {
      if (el) observer.unobserve(el)
    }
  }, [])

  return (
    <section 
      ref={sectionRef} 
      id="about" 
      className="section bg-black text-[#f0fdf4]"
    >
      <div className="container">
        
        {/* Title Block */}
        <div className="mb-10 sm:mb-16 md:mb-24">
          <p className="section-label">About</p>
          <h2 className="section-heading">A little about me</h2>
        </div>

        {/* Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          
          {/* Left - 3D Perspective Card */}
          <div className="flex flex-col justify-center items-center gap-3">
            <div
              onClick={() => setFlipped((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setFlipped((prev) => !prev)
                }
              }}
              aria-label="Flip portrait card to view system metrics"
              className="group w-full max-w-[320px] sm:max-w-[340px] h-[390px] sm:h-[440px] perspective-1000 cursor-pointer"
            >
              <div
                className={`relative w-full h-full transition-transform duration-700 transform-style-3d group-hover:rotate-y-180 ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                
                {/* Front Side - Portrait Photo */}
                <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden border border-emerald-500/20 bg-neutral-950 flex flex-col justify-end shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src="/images/sai_portrait.png" 
                    alt="Sai Chaitanya Vukkalkar" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  {/* Bottom Text Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 text-center">
                    <h3 className="font-display text-lg font-bold text-white tracking-wide">Sai Chaitanya V.</h3>
                    <p className="font-mono text-[10px] text-emerald-400 mt-1 uppercase tracking-wider">AI / ML &amp; Software Engineering</p>
                  </div>
                </div>

                {/* Back Side - Holographic Stats */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-emerald-500/30 bg-neutral-950/90 backdrop-blur-xl p-8 flex flex-col justify-between shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                  
                  {/* Stats Title */}
                  <div>
                    <div className="flex items-center justify-between border-b border-emerald-500/10 pb-4 mb-6">
                      <h4 className="font-mono text-xs uppercase tracking-[0.15em] text-emerald-400 font-semibold">
                        System Metrics
                      </h4>
                      <span className="font-mono text-[10px] text-emerald-500/60">ONLINE</span>
                    </div>

                    {/* Stats List */}
                    <div className="space-y-4 font-mono text-xs text-neutral-300">
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500">DEGREE:</span>
                        <span className="text-emerald-400 font-bold">B.Tech · CMRCET</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500">INTERNSHIPS:</span>
                        <span className="text-emerald-400">YuvaIntern · CodeAlpha</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500">FOCUS:</span>
                        <span className="text-emerald-400 text-right">Applied AI, CV, Backend</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500">CV / ML:</span>
                        <span className="text-emerald-400 text-right">YOLOv8, PyTorch, RAG</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-500">WEB / API:</span>
                        <span className="text-emerald-400 text-right">FastAPI, Django, Next.js</span>
                      </div>
                    </div>
                  </div>

                  {/* Glassmorphic Badge / Callout */}
                  <div className="border border-emerald-500/10 bg-emerald-950/20 rounded-xl p-4 text-center font-mono text-[9px] uppercase tracking-widest text-emerald-400">
                    🏆 Coursera Foundations of AI &amp; ML · 2026
                  </div>

                </div>

              </div>
            </div>
            <span className="md:hidden font-mono text-[10px] tracking-widest uppercase text-emerald-400/75">
              Tap card to flip metrics
            </span>
          </div>

          {/* Right - CRT Terminal */}
          <div className="h-[420px] sm:h-[450px]">
            <CrtTerminal inView={inView} />
          </div>

        </div>

      </div>
    </section>
  )
}
