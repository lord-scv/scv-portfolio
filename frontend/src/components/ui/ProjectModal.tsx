'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react'
import { ALL_PROJECTS } from '@/data/portfolioData'
import { usePortfolio } from '@/context/PortfolioContext'
import { ArchitectureFlow, MuseAiVisualizer, NexusSocketSim } from '@/components/ui/ProjectSimulators'
import { soundEngine } from '@/lib/soundEngine'

export default function ProjectModal() {
  const { activeProjectSlug, setActiveProjectSlug, askAssistant } = usePortfolio()
  const project = ALL_PROJECTS.find((p) => p.slug === activeProjectSlug) || null

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProjectSlug(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, setActiveProjectSlug])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setActiveProjectSlug(null)}
          className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-4 md:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-emerald-500/30 bg-[#060907] shadow-[0_0_60px_rgba(var(--p-rgb),0.22)]"
          >
            {/* Hero Banner Image */}
            <div className="relative h-48 md:h-64 w-full overflow-hidden border-b border-emerald-500/15 bg-neutral-950">
              {project.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-70"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060907] via-[#060907]/50 to-transparent" />

              {/* Close Button */}
              <button
                onClick={() => {
                  soundEngine.playClick()
                  setActiveProjectSlug(null)
                }}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-10 h-10 rounded-full border border-emerald-500/30 bg-black/85 text-neutral-300 hover:text-white hover:border-emerald-400 flex items-center justify-center transition-colors"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Overlay */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-emerald-500/30 bg-black/70 font-mono text-[9px] uppercase tracking-widest text-emerald-400 mb-2">
                  {project.category}
                </div>
                <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight">
                  {project.title}
                </h3>
                <p className="font-mono text-[11px] sm:text-xs text-emerald-300/90 mt-1">{project.subtitle}</p>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-emerald-500/15 bg-neutral-950/80 px-4 py-3"
                  >
                    <div className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                      {m.label}
                    </div>
                    <div className="font-display text-sm font-bold text-emerald-400 mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-neutral-950/60 p-4 space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    01 // Problem
                  </div>
                  <p className="font-sans text-xs md:text-sm text-neutral-300 leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/15 bg-emerald-950/15 p-4 space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                    02 // Architecture &amp; Solution
                  </div>
                  <p className="font-sans text-xs md:text-sm text-neutral-200 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Interactive System Architecture Pipeline */}
              <ArchitectureFlow nodes={project.architecture} />

              {/* Project-Specific Interactive Playground */}
              {project.interactiveDemo === 'museai' && <MuseAiVisualizer />}
              {project.interactiveDemo === 'nexus' && <NexusSocketSim />}

              {/* Key Outcomes */}
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                  Key Highlights
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {project.impact.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-xs md:text-sm text-neutral-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-emerald-500/10">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const title = project.title
                    setActiveProjectSlug(null)
                    askAssistant(`Tell me more about the technical architecture and challenges of ${title}.`)
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-mono text-xs tracking-wider transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ASK SCV AI ABOUT THIS BUILD</span>
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 hover:border-emerald-500/40 text-neutral-200 hover:text-emerald-300 font-mono text-xs tracking-wider transition-colors"
                  >
                    <span>GITHUB</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-bold tracking-wider transition-colors"
                    >
                      <span>LIVE DEMO</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
