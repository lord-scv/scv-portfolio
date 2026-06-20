'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Calendar } from 'lucide-react'

interface ExperienceItem {
  id: number
  role: string
  company: string
  companyUrl: string
  period: string
  bullets: string[]
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 1,
    role: 'B.Tech – Computer Science & Engineering',
    company: 'CMR College of Engineering & Technology',
    companyUrl: 'https://cmrcet.ac.in',
    period: 'Aug 2022 — Present',
    bullets: [
      'Focusing academic study on AI Foundations, Machine Learning, and relational data architecture.',
      'Shipped 12+ premium developer portfolio projects across AI applications, real-time websockets, and embedded systems.',
      'Deployed live models to server layers with custom Anaconda configurations on Vercel.',
      'Completed certifications in AI Fundamentals, Machine Learning Basics, Java, and DBMS.'
    ]
  },
  {
    id: 2,
    role: 'Independent Projects Builder',
    company: 'Open Source / GitHub',
    companyUrl: 'https://github.com/lord-scv',
    period: 'Jan 2023 — Present',
    bullets: [
      'Engineered MuseAI - a music synthesis platform covering systemic PRDs, tech designs, and live deployments.',
      'Built AskMate conversational NLP AI web bot and GeoSlide landslide sensor predictor.',
      'Created real-time bidirectional messaging channels using node sockets and persisting MySQL datastores.',
      'Developed custom firmware nodes using Embedded C for Arduino sensor arrays.'
    ]
  }
]

export function CgpaGauge() {
  const [progress, setProgress] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setProgress(84), 300)
        }
      },
      { threshold: 0.1 }
    )

    const el = ref.current
    if (el) observer.observe(el)

    return () => {
      if (el) observer.unobserve(el)
    }
  }, [])

  const radius = 56
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <div ref={ref} className="flex flex-col items-center gap-4 p-6 border border-emerald-500/10 bg-neutral-950/40 backdrop-blur-md rounded-2xl w-full max-w-[200px] mx-auto shadow-xl">
      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            className="stroke-neutral-900 fill-none"
            strokeWidth="5"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            className="stroke-emerald-500 fill-none transition-all duration-1000 ease-out"
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              filter: 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.4))'
            }}
          />
        </svg>

        <div className="absolute flex flex-col items-center justify-center">
          <span className="font-mono text-lg font-black text-emerald-400 leading-none">8.40</span>
          <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest mt-1">CGPA</span>
        </div>
      </div>
      <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest text-center leading-none">
        Academic Score
      </div>
    </div>
  )
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })

  return (
    <section id="experience" className="section bg-black text-[#f0fdf4] border-b border-emerald-500/5">
      <div className="container">
        
        {/* Title */}
        <div className="mb-16 md:mb-24">
          <p className="section-label">Journey</p>
          <h2 className="section-heading">Education &amp; Experience</h2>
        </div>

        {/* Layout split: Left is Timeline, Right is CGPA / stats summary */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Timeline Cards (Left 3 columns on large screens) */}
          <div ref={containerRef} className="lg:col-span-3 relative pl-8 md:pl-12 space-y-12">
            
            {/* Scroll-tracked Vertical Line */}
            <div className="absolute left-3.5 md:left-5 top-2 bottom-4 w-[2px] bg-neutral-900 rounded-full">
              <motion.div 
                className="w-full bg-gradient-to-b from-emerald-500 via-green-500 to-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)] origin-top rounded-full"
                style={{ 
                  scaleY: scrollYProgress, 
                  height: '100%' 
                }}
              />
            </div>

            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="relative group">
                
                {/* Node dot on timeline */}
                <div 
                  className="absolute -left-[30px] md:-left-[43px] top-1.5 w-3.5 h-3.5 rounded-full border border-emerald-500/30 bg-black z-10 flex items-center justify-center transition-all duration-300 group-hover:border-emerald-500 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                </div>

                {/* Experience Detail Card */}
                <div className="border border-emerald-500/5 bg-neutral-950/40 p-6 md:p-8 rounded-2xl hover:border-emerald-500/20 transition-all duration-300 shadow-2xl">
                  
                  {/* Period */}
                  <div className="flex items-center gap-2 text-neutral-500 font-mono text-[10px] uppercase tracking-wider mb-3">
                    <Calendar size={12} className="text-emerald-500/60" />
                    <span>{exp.period}</span>
                  </div>

                  {/* Title & Company */}
                  <h3 className="font-display text-lg md:text-xl font-bold text-white mb-1">
                    {exp.role}
                  </h3>
                  <a 
                    href={exp.companyUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-block font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors cursor-none mb-6"
                    data-cursor-color="rgba(16, 185, 129, 0.15)"
                  >
                    {exp.company} &rarr;
                  </a>

                  {/* Bullets */}
                  <ul className="space-y-3">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-3 text-xs md:text-sm text-neutral-400 leading-relaxed">
                        <span className="text-emerald-500 flex-shrink-0 mt-1">&#8227;</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </div>
            ))}
          </div>

          {/* Academic Info Panel (Right 1 column) */}
          <div className="lg:col-span-1 flex flex-col gap-6 w-full">
            <CgpaGauge />
            
            {/* Quick credentials card */}
            <div className="p-6 border border-emerald-500/5 bg-neutral-950/30 rounded-2xl font-mono text-[10px] tracking-wide text-neutral-400 space-y-3 shadow-lg">
              <div className="text-emerald-400 font-bold border-b border-emerald-500/10 pb-2 mb-2 uppercase">
                Academic Details
              </div>
              <div>CMRCET Hyderabad</div>
              <div>Dept: CSE (B.Tech)</div>
              <div>Graduation: June 2026</div>
              <div>Affiliated to JNTUH</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
