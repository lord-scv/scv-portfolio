'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

interface Skill {
  name: string
  level: number
  desc: string
}

const LANGUAGES: Skill[] = [
  { name: 'Python', level: 5, desc: 'Primary language for AI/ML, RAG pipelines, YOLOv8/OpenCV computer vision, FastAPI, Django, and Flask.' },
  { name: 'Java', level: 4, desc: 'Object-oriented programming, data structures, and production patterns applied during CodeAlpha internship.' },
  { name: 'SQL', level: 4, desc: 'Relational schema design, query optimization, and MySQL database administration.' },
  { name: 'JavaScript', level: 4, desc: 'Modern browser and Node.js development powering React, Next.js, and real-time Socket.IO apps.' },
  { name: 'TypeScript', level: 4, desc: 'End-to-end static typing across Next.js frontends, Express APIs, and full-stack apps like TaskFlow.' },
]

const FRAMEWORKS: Skill[] = [
  { name: 'FastAPI / Django', level: 5, desc: 'High-throughput async ML serving with FastAPI (AskMate, TrackVision) and full-stack Django (GeoSlide).' },
  { name: 'PyTorch / TF', level: 4, desc: 'Deep learning training, ONNX export, INT8 quantization, and TensorFlow inference integration.' },
  { name: 'YOLOv8 / OpenCV', level: 4, desc: 'Real-time object detection, DeepSORT tracking, bounding-box overlays, and video stream pipelines.' },
  { name: 'RAG / NLP', level: 4, desc: 'Embedding retrieval, cosine-similarity routing, TF-IDF, RapidFuzz matching, and OpenAI API integration.' },
  { name: 'React / Next.js', level: 4, desc: 'Interactive web interfaces with Tailwind CSS, Framer Motion, WebGL, and TypeScript.' },
]

const TOOLS: Skill[] = [
  { name: 'ONNX / WASM', level: 4, desc: 'Client-side browser ML inference using ONNX Runtime Web and WebAssembly (DeepGuard).' },
  { name: 'Node / Express', level: 4, desc: 'REST APIs, JWT authentication, and Socket.IO real-time synchronization.' },
  { name: 'MongoDB / MySQL', level: 4, desc: 'NoSQL document modeling and relational SQL datastores across full-stack builds.' },
  { name: 'Git & GitHub', level: 4, desc: 'Branch workflows, code reviews, and CI/CD repository management.' },
  { name: 'Vercel', level: 4, desc: 'Production deployments for Next.js frontends and live ML web apps (AskMate, GeoSlide).' },
]

export default function TechStack() {
  const { askAssistant } = usePortfolio()
  const [filter, setFilter] = useState<'All' | 'Languages' | 'Frameworks' | 'Tools'>('All')
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null)
  const [pinnedSkill, setPinnedSkill] = useState<Skill | null>(null)
  const [pausedCategory, setPausedCategory] = useState<string | null>(null)

  const activeSkill = hoveredSkill || pinnedSkill

  const renderRing = (
    skills: Skill[],
    radius: number,
    category: 'Languages' | 'Frameworks' | 'Tools',
    direction: 'clockwise' | 'counter'
  ) => {
    const isDimmed = filter !== 'All' && filter !== category
    const isPaused = pausedCategory === category
    const spinDuration = direction === 'clockwise' ? '36s' : '42s'
    const spinDir = direction === 'clockwise' ? 'normal' : 'reverse'
    const counterDir = direction === 'clockwise' ? 'reverse' : 'normal'

    return (
      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-500 pointer-events-none ${
          isDimmed ? 'opacity-20 blur-[1px]' : 'opacity-100'
        }`}
        style={{
          width: radius * 2,
          height: radius * 2,
          left: `calc(50% - ${radius}px)`,
          top: `calc(50% - ${radius}px)`,
        }}
      >
        {/* SVG Concentric Ring */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <circle
            cx={radius}
            cy={radius}
            r={radius - 1}
            className="fill-none stroke-emerald-500/15 stroke-[1.5]"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Orbiting Container */}
        <div
          className="w-full h-full relative pointer-events-none"
          style={{
            animation: `orbit-spin ${spinDuration} linear infinite`,
            animationDirection: spinDir,
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        >
          {skills.map((skill, index) => {
            const angle = (index / skills.length) * Math.PI * 2
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius
            const isSelected = activeSkill?.name === skill.name

            return (
              <div
                key={skill.name}
                className="absolute pointer-events-none"
                style={{
                  left: `calc(50% + ${x}px - 52px)`,
                  top: `calc(50% + ${y}px - 18px)`,
                  width: '104px',
                  height: '36px',
                }}
              >
                <div
                  className="w-full h-full flex items-center justify-center pointer-events-auto"
                  style={{
                    animation: `orbit-spin ${spinDuration} linear infinite`,
                    animationDirection: counterDir,
                    animationPlayState: isPaused ? 'paused' : 'running',
                  }}
                  onMouseEnter={() => {
                    setPausedCategory(category)
                    setHoveredSkill(skill)
                  }}
                  onMouseLeave={() => {
                    setPausedCategory(null)
                    setHoveredSkill(null)
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick()
                      setPinnedSkill((prev) => (prev?.name === skill.name ? null : skill))
                    }}
                    className={`px-3 py-1.5 w-full text-center border transition-all duration-300 rounded-full font-mono text-[9px] uppercase tracking-widest truncate ${
                      isSelected
                        ? 'border-emerald-400 bg-emerald-950/80 text-emerald-300 scale-110 shadow-[0_0_16px_rgba(var(--p-rgb),0.45)]'
                        : 'border-emerald-500/20 bg-black/90 hover:bg-emerald-950/30 text-neutral-300 hover:text-emerald-400 hover:border-emerald-500 hover:scale-110'
                    }`}
                  >
                    {skill.name}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <section id="skills" className="section bg-black overflow-hidden py-24 border-b border-emerald-500/5">
      <div className="container relative z-10 flex flex-col items-center">
        {/* Title */}
        <div className="text-center mb-16">
          <p className="section-label">Skills</p>
          <h2 className="section-heading">Tech Stack &amp; Orbitals</h2>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-3 mb-12 flex-wrap justify-center relative z-20">
          {(['All', 'Languages', 'Frameworks', 'Tools'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundEngine.playClick()
                setFilter(cat)
              }}
              className={`px-4 py-2 font-mono text-[10px] tracking-widest uppercase rounded-full border transition-all duration-300 ${
                filter === cat
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 shadow-[0_0_12px_rgba(var(--p-rgb),0.25)]'
                  : 'border-emerald-500/10 bg-transparent text-neutral-400 hover:text-neutral-200 hover:border-emerald-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Center Node + Orbital Rings Panel */}
        <div className="hidden md:flex relative w-full max-w-[600px] h-[600px] items-center justify-center scale-90 sm:scale-100">
          <div className="absolute inset-0 bg-radial-grid opacity-[0.02] pointer-events-none" />

          {/* Central Nucleus Node */}
          <div className="absolute z-20 w-16 h-16 rounded-full border-2 border-emerald-500/30 bg-black flex items-center justify-center shadow-[0_0_20px_rgba(var(--p-rgb),0.25)] select-none cursor-default group">
            <span className="font-display text-sm font-black tracking-widest text-emerald-400 group-hover:scale-105 transition-transform">
              SCV
            </span>
          </div>

          {renderRing(LANGUAGES, 110, 'Languages', 'clockwise')}
          {renderRing(FRAMEWORKS, 190, 'Frameworks', 'counter')}
          {renderRing(TOOLS, 270, 'Tools', 'clockwise')}
        </div>

        {/* Tooltip / Inspector Panel */}
        <div className="hidden md:flex min-h-[88px] max-w-lg w-full text-center mt-10 px-6 py-3 items-center justify-center border border-emerald-500/15 bg-neutral-950/60 backdrop-blur-md rounded-2xl">
          <AnimatePresence mode="wait">
            {activeSkill ? (
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="space-y-1.5 w-full"
              >
                <div className="flex items-center justify-center gap-3">
                  <span className="font-mono text-xs text-emerald-400 font-bold tracking-wide uppercase">
                    {activeSkill.name} · Level {activeSkill.level}/5
                  </span>
                  {pinnedSkill?.name === activeSkill.name && (
                    <button
                      type="button"
                      onClick={() =>
                        askAssistant(`What projects has Sai built using ${activeSkill.name}?`)
                      }
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[9px] hover:bg-emerald-500/25 transition-colors"
                    >
                      <Sparkles className="w-2.5 h-2.5" />
                      Ask AI
                    </button>
                  )}
                </div>
                <p className="font-sans text-[11px] text-neutral-300 leading-relaxed">
                  {activeSkill.desc}
                </p>
              </motion.div>
            ) : (
              <motion.span
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-mono text-[9px] text-neutral-500 tracking-wider uppercase select-none"
              >
                Hover or click any orbital node to inspect proficiency
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile View: Grid Layout */}
        <div className="w-full max-w-2xl md:hidden space-y-8 relative z-20">
          {[
            { title: 'Languages', items: LANGUAGES, cat: 'Languages' as const },
            { title: 'Frameworks & Libraries', items: FRAMEWORKS, cat: 'Frameworks' as const },
            { title: 'Tools & Technologies', items: TOOLS, cat: 'Tools' as const },
          ].map(
            (group) =>
              (filter === 'All' || filter === group.cat) && (
                <div key={group.cat} className="space-y-3.5">
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 border-b border-emerald-500/10 pb-2">
                    {group.title}
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-4 rounded-xl border border-emerald-500/15 bg-neutral-950/60 space-y-2"
                      >
                        <div className="flex justify-between items-center gap-2">
                          <span className="font-mono text-xs text-neutral-100 font-bold uppercase tracking-wider">
                            {skill.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                askAssistant(`What projects has Sai built using ${skill.name}?`)
                              }
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-mono text-[9px]"
                            >
                              <Sparkles className="w-2.5 h-2.5" />
                              AI
                            </button>
                            <div className="flex gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    i < skill.level
                                      ? 'bg-emerald-400 shadow-[0_0_8px_rgba(var(--p-rgb),0.5)]'
                                      : 'bg-neutral-800'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                          {skill.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )
          )}
        </div>
      </div>

      <style>{`
        @keyframes orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}
