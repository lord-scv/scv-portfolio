import { useRef } from 'react'
import { motion, useInView, useScroll } from 'framer-motion'
import { FiCalendar } from 'react-icons/fi'
import { useExperience, type Experience } from '../hooks/usePortfolioData'

function formatDateRange(startDate: string, endDate: string | null): string {
  const opts: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' }
  const start = new Date(startDate).toLocaleDateString('en-US', opts)
  const end   = endDate ? new Date(endDate).toLocaleDateString('en-US', opts) : 'Present'
  return `${start} — ${end}`
}

const FALLBACK_EXPERIENCE: Experience[] = [
  {
    id: 1,
    company: 'CMR College of Engineering & Technology',
    role: 'B.Tech – Computer Science',
    startDate: '2022-08-01',
    endDate: null,
    description: [
      'Studying Computer Science with a focus on AI, Machine Learning, and full-stack web development.',
      'Built 12+ real-world projects spanning AI platforms, full-stack web apps, IoT installations, and ML models.',
      'Deployed live applications to Vercel — GeoSlide (AI landslide prediction) and AskMate (AI chatbot).',
      'Developed expertise in Python, Django, Java, SQL, and embedded systems (Arduino, Embedded C).',
      'Completed certifications in AI Fundamentals, Machine Learning Basics, DBMS, and Java Programming.',
    ],
    companyUrl: 'https://cmrcet.ac.in',
    sortOrder: 1,
  },
  {
    id: 2,
    company: 'Independent Projects',
    role: 'Software Developer · AI & Web',
    startDate: '2023-01-01',
    endDate: null,
    description: [
      'Engineered MuseAI — an end-to-end AI music generation platform covering the full product lifecycle: ideation → PRD → technical design → UI → deployment.',
      'Built Nexus, a real-time WebSocket communication platform with channels and user presence detection.',
      'Developed Pulse (social media), ShopCore (e-commerce), and Taskflow (project management) — full-stack Django/MySQL applications.',
      'Created AI & NLP tools: LinguaSwift (translation) and AskBot (FAQ chatbot with intent classification).',
      'Designed and built Arduino IoT hardware installations with custom firmware in Embedded C.',
    ],
    companyUrl: 'https://github.com/lord-scv',
    sortOrder: 2,
  },
]

function ExperienceCard({ exp, index, inView }: { exp: Experience; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -32 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{ position: 'relative', paddingBottom: 40 }}
    >
      {/* Node Dot centered on timeline tracker */}
      <div
        style={{
          position: 'absolute',
          left: 10,
          top: 8,
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: 'var(--accent)',
          border: '2px solid var(--bg-primary)',
          boxShadow: '0 0 12px var(--accent-glow)',
          zIndex: 10,
        }}
      />

      {/* Content wrapper */}
      <div style={{ paddingLeft: 40 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 6 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <FiCalendar size={11} />
            {formatDateRange(exp.startDate, exp.endDate)}
          </span>
        </div>

        <h3 style={{ fontSize: 20, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>
          {exp.role}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          {exp.companyUrl ? (
            <a
              href={exp.companyUrl}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: 15, color: 'var(--accent)', textDecoration: 'none', fontWeight: 500 }}
            >
              {exp.company} ↗
            </a>
          ) : (
            <span style={{ fontSize: 15, color: 'var(--accent)', fontWeight: 500 }}>{exp.company}</span>
          )}
        </div>

        <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {exp.description.map((bullet, i) => (
            <li key={i} style={{ display: 'flex', gap: 12, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}>▸</span>
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const timelineRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { data, isLoading, isError } = useExperience()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  })

  const experiences = (!isLoading && (!data?.data || data.data.length === 0)) ? FALLBACK_EXPERIENCE : (data?.data ?? [])

  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }} ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">Education & Experience</p>
          <h2 className="section-heading">My journey so far</h2>
        </motion.div>

        {isLoading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 48, paddingLeft: 40, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 15, top: 12, bottom: 12, width: 2, background: 'var(--border-subtle)' }} />
            {[1, 2].map((i) => (
              <div key={i} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: -30, top: 4, width: 12, height: 12, borderRadius: '50%', background: 'var(--border-subtle)' }} />
                <div style={{ flex: 1 }}>
                  <div className="skeleton" style={{ height: 14, width: 140, marginBottom: 10 }} />
                  <div className="skeleton" style={{ height: 22, width: 240, marginBottom: 8 }} />
                  <div className="skeleton" style={{ height: 16, width: 180, marginBottom: 16 }} />
                  {[1,2,3].map((j) => <div key={j} className="skeleton" style={{ height: 14, width: '80%', marginBottom: 8 }} />)}
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && (
          <div ref={timelineRef} style={{ position: 'relative', paddingLeft: 0, maxWidth: 800, margin: '0 auto' }}>
            {/* The vertical tracking line */}
            <div style={{ position: 'absolute', left: 15, top: 12, bottom: 20, width: 2, background: 'rgba(255,255,255,0.03)', zIndex: 0 }}>
              <motion.div 
                style={{ scaleY: scrollYProgress, transformOrigin: 'top', height: '100%' }}
                className="w-full bg-gradient-to-b from-emerald-500 via-green-500 to-emerald-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
              />
            </div>

            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} inView={inView} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
