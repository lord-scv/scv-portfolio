'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'

interface Project {
  id: number
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl: string | null
  gradient: string // CSS Mesh Gradient without blue/purple
  gridSpan: string // Tailwind grid span class
}

const BENTO_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'MuseAI — AI Music Platform',
    description: 'End-to-end AI music generation platform with ML models for audio synthesis and music style transfer; built Django REST backend with a custom React audio player.',
    techStack: ['Python', 'Django', 'AI/ML', 'Audio Processing', 'React'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    gradient: 'from-emerald-950/80 via-emerald-900/40 to-black',
    gridSpan: 'md:col-span-2 lg:col-span-2 lg:row-span-1'
  },
  {
    id: 2,
    title: 'GeoSlide — Landslide Prediction',
    description: 'Django web application leveraging trained ML models to predict landslide conditions from environmental sensor streams with Anaconda deployments.',
    techStack: ['Python', 'Django', 'Machine Learning', 'Anaconda', 'Vercel'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: 'https://geoslide-ai.vercel.app',
    gradient: 'from-green-950/80 via-green-900/40 to-black',
    gridSpan: 'md:col-span-1 lg:col-span-1 lg:row-span-1'
  },
  {
    id: 3,
    title: 'AskMate — Conversational AI',
    description: 'Full-stack conversational chatbot handling user queries intelligently with production-grade NLP APIs and context indexing.',
    techStack: ['Python', 'NLP', 'APIs', 'Web Development', 'Vercel'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: 'https://askmate-green.vercel.app',
    gradient: 'from-teal-950/80 via-teal-900/40 to-black',
    gridSpan: 'md:col-span-1 lg:col-span-1 lg:row-span-1'
  },
  {
    id: 4,
    title: 'Nexus — Real-Time Sockets',
    description: 'Bidirectional chat communication platform utilizing WebSockets with active channel persistence and user presence discovery.',
    techStack: ['Node.js', 'WebSockets', 'Full-Stack', 'Real-Time'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    gradient: 'from-emerald-950/80 via-green-950/40 to-black',
    gridSpan: 'md:col-span-1 lg:col-span-1 lg:row-span-1'
  },
  {
    id: 5,
    title: 'Pulse — Social Platform',
    description: 'Django social media server mapping relational profiles, feed logic, active notifications, and content discovery.',
    techStack: ['Python', 'Django', 'MySQL', 'Full-Stack'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    gradient: 'from-emerald-950/70 via-teal-950/30 to-black',
    gridSpan: 'md:col-span-1 lg:col-span-1 lg:row-span-1'
  },
  {
    id: 6,
    title: 'ShopCore — E-Commerce Store',
    description: 'Complete e-commerce API schema handling cart checkouts, inventory transactions, secure customer authentication, and dashboard metrics.',
    techStack: ['Python', 'Django', 'MySQL', 'JavaScript'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    gradient: 'from-[#0d1f12] via-[#051107] to-black',
    gridSpan: 'md:col-span-2 lg:col-span-2 lg:row-span-1'
  }
]

const ACCORDION_PROJECTS: Omit<Project, 'gridSpan' | 'gradient'>[] = [
  {
    id: 7,
    title: 'Taskflow — Kanban Project Manager',
    description: 'SaaS-style project management app with Kanban boards, drag-and-drop mechanics, and role-based access control.',
    techStack: ['Python', 'Django', 'REST API', 'JavaScript'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null
  },
  {
    id: 8,
    title: 'LinguaSwift — NLP Language Translator',
    description: 'Clean, fast translation tool powered by translation and text classification NLP models.',
    techStack: ['Python', 'NLP', 'Translation APIs', 'Web'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null
  },
  {
    id: 9,
    title: 'Harmony in Devotion — Arduino IoT',
    description: 'Arduino-powered hardware installation reading ambient sensors and triggering synchronized LEDs and audio.',
    techStack: ['Arduino', 'IoT', 'Embedded C', 'Circuit Design'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null
  }
]

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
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

  const handleMouseEnter = () => {
    if (isTouchDevice) return
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    if (isTouchDevice) return
    setIsHovered(false)
    setCoords({ x: 0, y: 0 })
  }

  const active = isHovered && !isTouchDevice

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`transition-all duration-200 ease-out ${className}`}
      style={{
        transform: active 
          ? `perspective(1000px) rotateY(${coords.x * 12}deg) rotateX(${-coords.y * 12}deg) scale3d(1.015, 1.015, 1.015)` 
          : 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)',
        transformStyle: 'preserve-3d',
      }}
    >
      <div 
        className="w-full h-full"
        style={{ 
          transform: active ? 'translateZ(15px)' : 'translateZ(0px)', 
          transition: 'transform 0.2s' 
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default function Projects() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section id="projects" className="section bg-black text-[#f0fdf4] border-b border-emerald-500/5">
      <div className="container">
        
        {/* Title */}
        <div className="mb-16 md:mb-24">
          <p className="section-label">Projects</p>
          <h2 className="section-heading">Things I&apos;ve built</h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {BENTO_PROJECTS.map((project) => (
            <TiltCard 
              key={project.id} 
              className={`group relative rounded-2xl border border-emerald-500/10 bg-gradient-to-br ${project.gradient} p-8 flex flex-col justify-between min-h-[260px] overflow-hidden shadow-2xl hover:border-emerald-500/40 transition-colors`}
            >
              {/* Dynamic Glow Overlay */}
              <div className="absolute inset-0 bg-radial-grid opacity-[0.02] pointer-events-none" />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  {/* Badge */}
                  <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 px-2.5 py-1 rounded-md border border-emerald-500/20 bg-emerald-500/5">
                    {project.techStack[0]}
                  </span>
                  
                  {/* Action Links */}
                  <div className="flex gap-4 items-center">
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-neutral-400 hover:text-emerald-400 transition-colors cursor-none"
                      data-cursor-color="rgba(16, 185, 129, 0.2)"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                    </a>
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-neutral-400 hover:text-emerald-400 transition-colors cursor-none"
                        data-cursor-color="rgba(16, 185, 129, 0.2)"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title and details */}
                <h3 className="font-display text-xl font-bold mb-3 tracking-wide text-white group-hover:text-emerald-300 transition-colors">
                  {project.title}
                </h3>
                <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed max-w-xl">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Footer */}
              <div className="relative z-10 mt-8 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="font-mono text-[8px] tracking-wider text-neutral-500 bg-neutral-950 border border-neutral-900 px-2 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Expandable Accordion */}
        <div className="max-w-4xl mx-auto mt-12 text-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-2 px-6 py-3 border border-emerald-500/10 bg-emerald-950/5 hover:bg-emerald-500/10 hover:border-emerald-500/40 text-emerald-400 font-mono text-xs tracking-wider rounded-xl transition-all duration-300 cursor-none"
            data-cursor-color="rgba(16, 185, 129, 0.2)"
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
                {ACCORDION_PROJECTS.map((project) => (
                  <div 
                    key={project.id}
                    className="border border-neutral-900 bg-neutral-950/60 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-emerald-500/20 transition-colors"
                  >
                    <div className="space-y-1">
                      <h4 className="font-display text-base font-bold text-white">
                        {project.title}
                      </h4>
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
                    
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 border border-emerald-500/20 hover:border-emerald-500 text-emerald-400 hover:text-black hover:bg-emerald-500 font-mono text-[10px] tracking-wider rounded-lg transition-all cursor-none"
                      data-cursor-color="rgba(16, 185, 129, 0.25)"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                      CODEBASE
                    </a>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}
