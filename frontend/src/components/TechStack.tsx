'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Skill {
  name: string
  level: number
  desc: string
}

const LANGUAGES: Skill[] = [
  { name: 'Python', level: 5, desc: 'Primary language for machine learning, AI model scripting, and backend Django servers.' },
  { name: 'Java', level: 4, desc: 'Object-oriented programming, data structures, and enterprise application patterns.' },
  { name: 'SQL', level: 4, desc: 'Relational database schema modeling, queries, optimization, and MySQL administration.' },
  { name: 'HTML/CSS/JS', level: 4, desc: 'Front-end development foundations, interactive scripts, and custom DOM design.' },
  { name: 'Embedded C', level: 3, desc: 'Low-level microcontroller firmware engineering and sensor registers mapping.' }
]

const FRAMEWORKS: Skill[] = [
  { name: 'Django', level: 4, desc: 'High-level Python MVC framework used to deliver production APIs and secure platforms.' },
  { name: 'ML / SciKit', level: 3, desc: 'Machine Learning algorithms, predictive analytics, clustering, and data preparation.' },
  { name: 'NLP / APIs', level: 3, desc: 'Natural Language Processing, translation integrations, and context indexing.' },
  { name: 'Node.js', level: 3, desc: 'JavaScript backend runtime environment for quick networking and service coordination.' },
  { name: 'WebSockets', level: 4, desc: 'Persistent real-time socket sessions handling concurrent messaging and updates.' }
]

const TOOLS: Skill[] = [
  { name: 'Git & GitHub', level: 4, desc: 'Repository code history ledger, branch operations, and CI/CD version control.' },
  { name: 'Arduino', level: 3, desc: 'Prototyping boards, analog-to-digital sensor nodes, and serial interfaces.' },
  { name: 'Anaconda', level: 3, desc: 'Data science environment manager ensuring package isolated environments.' },
  { name: 'NumPy', level: 3, desc: 'Multi-dimensional vector calculations, matrix operations, and math arrays.' },
  { name: 'Vercel', level: 4, desc: 'Optimized deployment platform for frontends, edge handlers, and serverless builds.' }
]

export default function TechStack() {
  const [filter, setFilter] = useState<'All' | 'Languages' | 'Frameworks' | 'Tools'>('All')
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null)

  const renderRing = (
    skills: Skill[], 
    radius: number, 
    category: 'Languages' | 'Frameworks' | 'Tools', 
    direction: 'clockwise' | 'counter'
  ) => {
    const isDimmed = filter !== 'All' && filter !== category
    const animationClass = direction === 'clockwise' ? 'animate-[spin_35s_linear_infinite]' : 'animate-[spin_40s_linear_infinite_reverse]'
    const counterClass = direction === 'clockwise' ? 'animate-[spin_35s_linear_infinite_reverse]' : 'animate-[spin_40s_linear_infinite]'

    return (
      <div 
        className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ring-wrapper pointer-events-none ${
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
            className="fill-none stroke-emerald-500/10 stroke-[1.5]"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Orbiting Container */}
        <div className={`w-full h-full relative pointer-events-none ${animationClass}`}>
          {skills.map((skill, index) => {
            const angle = (index / skills.length) * Math.PI * 2
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius

            return (
              <div
                key={skill.name}
                className="absolute pointer-events-none"
                style={{
                  left: `calc(50% + ${x}px - 50px)`,
                  top: `calc(50% + ${y}px - 20px)`,
                  width: '100px',
                  height: '40px',
                }}
              >
                {/* Counter rotate to hold text upright */}
                <div 
                  className={`w-full h-full flex items-center justify-center pointer-events-auto ${counterClass} badge-inner`}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <button 
                    className="px-3 py-1.5 w-full text-center border border-emerald-500/20 bg-black/90 hover:bg-emerald-950/20 text-neutral-300 hover:text-emerald-400 hover:border-emerald-500 hover:scale-110 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-300 rounded-full font-mono text-[9px] uppercase tracking-widest truncate cursor-none"
                    data-cursor-color="rgba(16, 185, 129, 0.2)"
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
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 font-mono text-[10px] tracking-widest uppercase rounded-full border transition-all duration-300 cursor-none ${
                filter === cat
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                  : 'border-emerald-500/10 bg-transparent text-neutral-400 hover:text-neutral-200 hover:border-emerald-500/30'
              }`}
              data-cursor-color="rgba(16, 185, 129, 0.2)"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Center Node + Orbital Rings Panel */}
        <div className="hidden md:flex relative w-full max-w-[600px] h-[600px] items-center justify-center scale-90 sm:scale-100">
          
          {/* Inner space grid overlay */}
          <div className="absolute inset-0 bg-radial-grid opacity-[0.015] pointer-events-none" />

          {/* Central Nucleus Node */}
          <div 
            className="absolute z-20 w-16 h-16 rounded-full border-2 border-emerald-500/30 bg-black flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.25)] select-none cursor-default group"
            data-cursor-color="rgba(16, 185, 129, 0.3)"
          >
            <span className="font-display text-sm font-black tracking-widest text-emerald-400 group-hover:scale-105 transition-transform">
              SCV
            </span>
          </div>

          {/* Rings */}
          {renderRing(LANGUAGES, 110, 'Languages', 'clockwise')}
          {renderRing(FRAMEWORKS, 190, 'Frameworks', 'counter')}
          {renderRing(TOOLS, 270, 'Tools', 'clockwise')}

        </div>

        {/* Tooltip Panel */}
        <div className="hidden md:flex h-20 max-w-md w-full text-center mt-12 px-6 items-center justify-center border border-emerald-500/10 bg-neutral-950/40 backdrop-blur-md rounded-2xl">
          <AnimatePresence mode="wait">
            {hoveredSkill ? (
              <motion.div 
                key={hoveredSkill.name}
                initial={{ opacity: 0, y: 5 }} 
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="space-y-1"
              >
                <div className="font-mono text-xs text-emerald-400 font-bold tracking-wide uppercase">
                  {hoveredSkill.name} · Level {hoveredSkill.level}/5
                </div>
                <p className="font-sans text-[11px] text-neutral-400 leading-relaxed line-clamp-2">
                  {hoveredSkill.desc}
                </p>
              </motion.div>
            ) : (
              <motion.span 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-mono text-[9px] text-neutral-600 tracking-wider uppercase select-none"
              >
                Hover over any node to inspect proficiency details
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile View: Grid Layout */}
        <div className="w-full max-w-2xl md:hidden px-4 space-y-8 relative z-20">
          {/* Languages Group */}
          {(filter === 'All' || filter === 'Languages') && (
            <div className="space-y-4">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 border-b border-emerald-500/10 pb-2">
                Languages
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {LANGUAGES.map((skill) => (
                  <div key={skill.name} className="p-4 rounded-xl border border-emerald-500/10 bg-neutral-950/40 backdrop-blur-sm space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs text-neutral-200 font-bold uppercase tracking-wider">{skill.name}</span>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full ${
                              i < skill.level ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' : 'bg-neutral-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="font-sans text-[11px] text-neutral-400 leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Frameworks Group */}
          {(filter === 'All' || filter === 'Frameworks') && (
            <div className="space-y-4">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 border-b border-emerald-500/10 pb-2">
                Frameworks &amp; Libraries
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {FRAMEWORKS.map((skill) => (
                  <div key={skill.name} className="p-4 rounded-xl border border-emerald-500/10 bg-neutral-950/40 backdrop-blur-sm space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs text-neutral-200 font-bold uppercase tracking-wider">{skill.name}</span>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full ${
                              i < skill.level ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' : 'bg-neutral-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="font-sans text-[11px] text-neutral-400 leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tools Group */}
          {(filter === 'All' || filter === 'Tools') && (
            <div className="space-y-4">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 border-b border-emerald-500/10 pb-2">
                Tools &amp; Technologies
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {TOOLS.map((skill) => (
                  <div key={skill.name} className="p-4 rounded-xl border border-emerald-500/10 bg-neutral-950/40 backdrop-blur-sm space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs text-neutral-200 font-bold uppercase tracking-wider">{skill.name}</span>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full ${
                              i < skill.level ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' : 'bg-neutral-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="font-sans text-[11px] text-neutral-400 leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Play/Pause control via CSS hover */}
      <style>{`
        .ring-wrapper:hover .animate-\\[spin_35s_linear_infinite\\],
        .ring-wrapper:hover .animate-\\[spin_40s_linear_infinite_reverse\\],
        .ring-wrapper:hover .badge-inner {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  )
}
