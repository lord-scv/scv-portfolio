import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const STATS = [
  { value: '12+', label: 'Projects Shipped' },
  { value: '2026', label: 'B.Tech Graduating' },
  { value: '5+',  label: 'Languages Spoken (code)' },
]

export default function About() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">About</p>
          <h2 className="section-heading">A little about me</h2>
        </motion.div>

        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {/* Status Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 12,
                padding: '8px 16px',
                marginBottom: 24,
              }}
            >
              <div style={{
                width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)',
                boxShadow: '0 0 8px var(--accent)',
                animation: 'pulse 2s ease-in-out infinite',
              }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-primary)', fontWeight: 500 }}>
                Seeking Internship · Available 2026
              </span>
            </div>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 20, fontSize: 16 }}>
              I'm a results-driven B.Tech Computer Science student at <strong style={{ color: 'var(--text-primary)' }}>CMR College of Engineering &amp; Technology, Hyderabad</strong>, with a builder's mindset and a portfolio of <strong style={{ color: 'var(--accent)' }}>12+ shipped projects</strong> spanning AI, full-stack web, IoT, and embedded systems.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, marginBottom: 20, fontSize: 16 }}>
              I don't just learn frameworks — I deploy real products. My work ranges from <strong style={{ color: 'var(--text-primary)' }}>live AI platforms on Vercel</strong> (GeoSlide, AskMate, MuseAI) to <strong style={{ color: 'var(--text-primary)' }}>Arduino-powered hardware installations</strong>, demonstrating depth across the full engineering stack.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, fontSize: 16 }}>
              My core interests are <strong style={{ color: 'var(--text-primary)' }}>AI &amp; Machine Learning</strong>, full-stack web development with Django and Node.js, and building systems that solve real-world problems. Currently looking for internship opportunities to grow fast and ship meaningful work.
            </p>

            {/* Core strengths */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24, marginBottom: 8 }}>
              {['Analytical Thinking', 'Fast Learner', 'Team Collaboration', 'AI & ML Passion', 'Full-Stack Mindset'].map((s) => (
                <span key={s} style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  padding: '5px 12px',
                  borderRadius: 999,
                  border: '1px solid rgba(191,239,90,0.25)',
                  color: 'var(--accent)',
                  background: 'rgba(191,239,90,0.06)',
                  letterSpacing: '0.04em',
                }}>
                  {s}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 32, marginTop: 28, flexWrap: 'wrap' }}>
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 300, color: 'var(--accent)', lineHeight: 1 }}>
                    {value}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', marginTop: 6, letterSpacing: '0.05em' }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 8px var(--accent); }
          50% { opacity: 0.6; box-shadow: 0 0 20px var(--accent); }
        }
      `}</style>
    </section>
  )
}
