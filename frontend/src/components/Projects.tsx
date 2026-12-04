'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ChevronDown, ChevronUp, ArrowUpRight, Layers } from 'lucide-react'
import { ACCORDION_PROJECTS, BENTO_PROJECTS, ProjectCategory } from '@/data/portfolioData'
import { usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'AI / ML', 'Computer Vision', 'Full-Stack', 'IoT / Hardware']

function TiltCard({
  children,
  className = '',
  onClick,
}: {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    setIsTouchDevice(
      'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches
    )
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice) return
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setCoords({ x, y })
  }

  const active = isHovered && !isTouchDevice

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !isTouchDevice && setIsHovered(true)}
      onMouseLeave={() => {
        if (isTouchDevice) return
        setIsHovered(false)
        setCoords({ x: 0, y: 0 })
      }}
      className={`transition-all duration-200 ease-out ${className}`}
      style={{
        transform: active
          ? `perspective(1000px) rotateY(${coords.x * 10}deg) rotateX(${-coords.y * 10}deg) scale3d(1.012, 1.012, 1.012)`
          : 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)',
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        className="w-full h-full flex flex-col justify-between"
        style={{
          transform: active ? 'translateZ(12px)' : 'translateZ(0px)',
          transition: 'transform 0.2s',
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default function Projects() {
  const { setActiveProjectSlug } = usePortfolio()
  const [isOpen, setIsOpen] = useState(false)
  const [category, setCategory] = useState<'All' | ProjectCategory>('All')

  const filteredBento =
    category === 'All'
      ? BENTO_PROJECTS
      : BENTO_PROJECTS.filter((p) => p.category === category)

  const filteredAccordion =
    category === 'All'
      ? ACCORDION_PROJECTS
      : ACCORDION_PROJECTS.filter((p) => p.category === category)

  const openModal = (slug: string) => {
    soundEngine.playOpen()
    setActiveProjectSlug(slug)
  }

  return (
    <section id="projects" className="section bg-black text-[#f0fdf4] border-b border-emerald-500/5">
      <div className="container">
        {/* Title & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="section-label">Projects</p>
            <h2 className="section-heading">Things I&apos;ve built</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  onClick={() => {
                    soundEngine.playClick()
                    setCategory(cat)
                    if (cat === 'IoT / Hardware') {
                      setIsOpen(true)
                    }
                  }}
                  className={`relative px-4 py-2 font-mono text-[10px] tracking-widest uppercase rounded-full border transition-colors ${
                    active
                      ? 'border-emerald-500 text-emerald-300 bg-emerald-500/15 shadow-[0_0_15px_rgba(var(--p-rgb),0.2)]'
                      : 'border-emerald-500/15 text-neutral-400 hover:text-white hover:border-emerald-500/35'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Bento Grid */}
        {filteredBento.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredBento.map((project) => (
              <TiltCard
                key={project.id}
                onClick={() => openModal(project.slug)}
                className={`group relative rounded-2xl border border-emerald-500/15 bg-gradient-to-br ${
                  project.gradient || 'from-emerald-950/70 via-neutral-950 to-black'
                } ${project.featured ? 'border-beam-card' : ''} ${
                  category === 'All' && project.gridSpan ? project.gridSpan : ''
                } p-5 sm:p-7 md:p-8 min-h-[250px] sm:min-h-[280px] overflow-hidden shadow-2xl hover:border-emerald-500/45 transition-colors cursor-pointer`}
              >
                {/* Artwork subtle backdrop */}
                {project.image && (
                  <div className="absolute inset-0 pointer-events-none opacity-15 group-hover:opacity-25 transition-opacity duration-500">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt=""
                      className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
                  </div>
                )}

                <div className="absolute inset-0 bg-radial-grid opacity-[0.03] pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-300 px-2.5 py-1 rounded-md border border-emerald-500/25 bg-black/60 backdrop-blur-sm">
                        {project.category}
                      </span>
                      {project.interactiveDemo && (
                        <span className="font-mono text-[8px] uppercase tracking-widest text-black bg-emerald-400 px-2 py-0.5 rounded font-bold">
                          Interactive
                        </span>
                      )}
                    </div>

                    <div
                      className="flex gap-3 items-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="text-neutral-400 hover:text-emerald-400 transition-colors"
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live site`}
                          className="text-neutral-400 hover:text-emerald-400 transition-colors"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold mb-2 tracking-wide text-white group-hover:text-emerald-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-neutral-300 leading-relaxed max-w-xl">
                    {project.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="relative z-10 mt-6 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[8px] tracking-wider text-neutral-400 bg-black/70 border border-white/10 px-2 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                    <Layers className="w-3 h-3" />
                    CASE STUDY
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
        )}

        {/* Expandable Accordion */}
        {filteredAccordion.length > 0 && (
          <div className="max-w-4xl mx-auto mt-12 text-center">
            <button
              onClick={() => {
                soundEngine.playClick()
                setIsOpen(!isOpen)
              }}
              className="inline-flex items-center gap-2 px-6 py-3 border border-emerald-500/20 bg-emerald-950/10 hover:bg-emerald-500/15 hover:border-emerald-500/45 text-emerald-400 font-mono text-xs tracking-wider rounded-xl transition-all duration-300"
            >
              <span>{isOpen ? 'COLLAPSE CATALOG' : 'EXPAND FULL CATALOG'}</span>
              {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden mt-8 text-left space-y-4"
                >
                  {filteredAccordion.map((project) => (
                    <div
                      key={project.id}
                      onClick={() => openModal(project.slug)}
                      className="border border-neutral-900 bg-neutral-950/70 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-emerald-500/35 transition-colors cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-display text-base font-bold text-white">
                            {project.title}
                          </h4>
                          <span className="font-mono text-[9px] text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                            {project.category}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-neutral-400 max-w-2xl leading-relaxed">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.techStack.map((t) => (
                            <span key={t} className="font-mono text-[8px] text-neutral-500">
                              · {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 w-full md:w-auto" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => openModal(project.slug)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500 hover:text-black text-emerald-300 font-mono text-[10px] tracking-wider rounded-lg transition-all"
                        >
                          CASE STUDY
                        </button>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/10 hover:border-emerald-500/40 text-neutral-300 hover:text-emerald-300 font-mono text-[10px] tracking-wider rounded-lg transition-all"
                        >
                          CODEBASE
                        </a>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  )
}
