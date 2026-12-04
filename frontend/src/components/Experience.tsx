'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Calendar, Award } from 'lucide-react'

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
    role: 'Virtual Artificial Intelligence Research Intern',
    company: 'YuvaIntern',
    companyUrl: 'https://github.com/lord-scv',
    period: 'Completed · 2026',
    bullets: [
      'Conducted applied AI research spanning retrieval-augmented generation (RAG), semantic embeddings, and computer vision pipelines.',
      'Prototyped and evaluated inference workflows from model experimentation through REST API serving.',
    ],
  },
  {
    id: 2,
    role: 'Java Programming Intern',
    company: 'CodeAlpha',
    companyUrl: 'https://github.com/lord-scv',
    period: 'May — June 2026',
    bullets: [
      'Engineered object-oriented Java applications emphasizing clean data structures, modular design, and algorithmic problem solving.',
      'Delivered tested software modules following version-controlled Git workflows.',
    ],
  },
  {
    id: 3,
    role: 'Bachelor of Technology (B.Tech) — Computer Science',
    company: 'CMR College of Engineering & Technology',
    companyUrl: 'https://cmrcet.ac.in',
    period: 'Hyderabad, India · Class of 2026',
    bullets: [
      'Focused on applied AI, Computer Vision (YOLOv8, DeepSORT, OpenCV, ONNX), and backend web engineering (FastAPI, Django, Express).',
      'Shipped production-deployed AI and full-stack applications including AskMate, TrackVision, DeepGuard, GeoSlide, TaskFlow, and AskBot.',
    ],
  },
]

const CERTIFICATIONS = [
  {
    title: 'Foundations of AI and Machine Learning',
    issuer: 'Coursera',
    date: 'July 2026',
  },
  {
    title: 'Virtual AI Research Internship',
    issuer: 'YuvaIntern',
    date: '2026',
  },
  {
    title: 'Java Programming Internship',
    issuer: 'CodeAlpha',
    date: 'May–June 2026',
  },
]

export function ReadinessGauge() {
  const [progress, setProgress] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setProgress(92), 200)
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
    <div
      ref={ref}
      className="flex flex-col items-center gap-4 p-6 border border-emerald-500/15 bg-neutral-950/50 backdrop-blur-md rounded-2xl w-full max-w-[230px] mx-auto shadow-xl"
    >
      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="64" cy="64" r={radius} className="stroke-neutral-900 fill-none" strokeWidth="5" />
          <circle
            cx="64"
            cy="64"
            r={radius}
            className="stroke-emerald-500 fill-none transition-all duration-1000 ease-out"
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              filter: 'drop-shadow(0 0 6px rgba(var(--p-rgb), 0.45))',
            }}
          />
        </svg>

        <div className="absolute flex flex-col items-center justify-center">
          <span className="font-mono text-lg font-black text-emerald-400 leading-none">2026</span>
          <span className="font-mono text-[8px] text-neutral-400 uppercase tracking-widest mt-1">
            2 Internships
          </span>
        </div>
      </div>
      <div className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest text-center leading-relaxed">
        AI / ML &amp; Software Eng.
      </div>
    </div>
  )
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  return (
    <section id="experience" className="section bg-black text-[#f0fdf4] border-b border-emerald-500/5">
      <div className="container">
        {/* Title */}
        <div className="mb-10 sm:mb-16 md:mb-24">
          <p className="section-label">Journey</p>
          <h2 className="section-heading">Internships, Education &amp; Certs</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-12 items-start max-w-6xl mx-auto">
          {/* Timeline Cards */}
          <div ref={containerRef} className="lg:col-span-3 relative pl-8 md:pl-12 space-y-8 sm:space-y-10">
            <div className="absolute left-3.5 md:left-5 top-2 bottom-4 w-[2px] bg-neutral-900 rounded-full">
              <motion.div
                className="w-full bg-gradient-to-b from-emerald-500 via-green-500 to-emerald-400 shadow-[0_0_10px_rgba(var(--p-rgb),0.5)] origin-top rounded-full"
                style={{
                  scaleY: scrollYProgress,
                  height: '100%',
                }}
              />
            </div>

            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="relative group">
                <div className="absolute -left-6 md:-left-[40px] top-2 w-3.5 h-3.5 rounded-full border border-emerald-500/30 bg-black z-10 flex items-center justify-center transition-all duration-300 group-hover:border-emerald-500 group-hover:shadow-[0_0_8px_rgba(var(--p-rgb),0.8)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                </div>

                <div className="border border-emerald-500/10 bg-neutral-950/50 p-5 sm:p-6 md:p-8 rounded-2xl hover:border-emerald-500/25 transition-all duration-300 shadow-2xl">
                  <div className="flex items-center gap-2 text-neutral-500 font-mono text-[10px] uppercase tracking-wider mb-3">
                    <Calendar size={12} className="text-emerald-500/70" />
                    <span>{exp.period}</span>
                  </div>

                  <h3 className="font-display text-lg md:text-xl font-bold text-white mb-1">
                    {exp.role}
                  </h3>
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors mb-5"
                  >
                    {exp.company} &rarr;
                  </a>

                  <ul className="space-y-2.5">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-3 text-xs md:text-sm text-neutral-300 leading-relaxed">
                        <span className="text-emerald-500 flex-shrink-0 mt-1">&#8227;</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar: Gauge & Certifications */}
          <div className="lg:col-span-1 flex flex-col gap-6 w-full">
            <ReadinessGauge />

            <div className="p-5 border border-emerald-500/15 bg-neutral-950/50 rounded-2xl font-mono text-[10px] tracking-wide text-neutral-300 space-y-3 shadow-lg">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold border-b border-emerald-500/15 pb-2 uppercase">
                <Award className="w-3.5 h-3.5" />
                <span>Certifications</span>
              </div>
              <div className="space-y-3">
                {CERTIFICATIONS.map((c) => (
                  <div key={c.title} className="space-y-0.5">
                    <div className="text-white font-semibold leading-snug">{c.title}</div>
                    <div className="text-neutral-500">
                      {c.issuer} · {c.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 border border-emerald-500/10 bg-neutral-950/30 rounded-2xl font-mono text-[10px] tracking-wide text-neutral-400 space-y-2 shadow-lg">
              <div className="text-emerald-400 font-bold border-b border-emerald-500/10 pb-2 uppercase">
                Education
              </div>
              <div className="text-white">CMRCET Hyderabad</div>
              <div>Bachelor of Technology (B.Tech)</div>
              <div>Applied AI · CV · Backend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
