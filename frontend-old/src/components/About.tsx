import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { AnimatedCounter } from './ui/AnimatedCounter'
import TiltCard from './ui/TiltCard'
import Terminal from './ui/Terminal'
import LocalTimeWidget from './ui/LocalTimeWidget'
import GitHubContributions from './ui/GitHubContributions'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className={`blur-reveal ${inView ? 'revealed' : ''}`}
          style={{ marginBottom: 48 }}
        >
          <p className="section-label">About</p>
          <h2 className="section-heading">A little about me</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 lg:row-span-2 h-full"
          >
            <TiltCard className="glass-card h-full p-8 flex flex-col justify-between">
              <div>
                {/* Status Badge */}
                <div className="inline-flex items-center gap-2 bg-[#050505] border border-white/5 rounded-xl px-4 py-2 mb-6">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
                  <span className="font-mono text-xs text-neutral-300 font-medium">
                    Seeking Internship · Available 2026
                  </span>
                </div>

                <p className="text-neutral-400 leading-relaxed mb-4 text-base">
                  I'm a results-driven B.Tech Computer Science student at <strong className="text-neutral-200">CMR College of Engineering &amp; Technology, Hyderabad</strong>, with a builder's mindset and a portfolio of <strong className="text-emerald-400">12+ shipped projects</strong> spanning AI, full-stack web, IoT, and embedded systems.
                </p>
                <p className="text-neutral-400 leading-relaxed mb-4 text-base">
                  I don't just learn frameworks — I deploy real products. My work ranges from <strong className="text-neutral-200">live AI platforms on Vercel</strong> (GeoSlide, AskMate, MuseAI) to <strong className="text-neutral-200">Arduino-powered hardware installations</strong>, demonstrating depth across the full engineering stack.
                </p>
                <p className="text-neutral-400 leading-relaxed text-base">
                  My core interests are <strong className="text-neutral-200">AI &amp; Machine Learning</strong>, full-stack web development with Django and Node.js, and building systems that solve real-world problems. Currently looking for internship opportunities to grow fast and ship meaningful work.
                </p>
              </div>

              {/* Core strengths tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {['Analytical Thinking', 'Fast Learner', 'Team Collaboration', 'AI & ML Passion', 'Full-Stack Mindset'].map((s) => (
                  <span key={s} className="font-mono text-[10px] px-3 py-1.5 rounded-full border border-emerald-500/20 text-emerald-400 bg-emerald-500/5 tracking-wider uppercase">
                    {s}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>

          {/* Interactive Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 h-full"
          >
            <TiltCard className="h-full bg-transparent">
              <Terminal />
            </TiltCard>
          </motion.div>

          {/* Local Time Clock Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1 h-full"
          >
            <TiltCard className="glass-card p-6 h-full flex flex-col justify-center min-h-[140px]">
              <LocalTimeWidget />
            </TiltCard>
          </motion.div>

          {/* GitHub Contributions Heatmap Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="lg:col-span-2 h-full"
          >
            <TiltCard className="glass-card p-6 h-full flex flex-col justify-center min-h-[140px]">
              <GitHubContributions />
            </TiltCard>
          </motion.div>

          {/* Stats Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-full"
          >
            <TiltCard className="glass-card p-6 h-full flex flex-col justify-between min-h-[140px]">
              <div className="font-display text-4xl font-light text-emerald-400 leading-none">
                <AnimatedCounter value={12} suffix="+" />
              </div>
              <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mt-4">
                Projects Shipped
              </div>
            </TiltCard>
          </motion.div>

          {/* Stats Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="h-full"
          >
            <TiltCard className="glass-card p-6 h-full flex flex-col justify-between min-h-[140px]">
              <div className="font-display text-4xl font-light text-emerald-400 leading-none">
                <AnimatedCounter value={2026} />
              </div>
              <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mt-4">
                B.Tech Graduating
              </div>
            </TiltCard>
          </motion.div>

          {/* Stats Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="h-full"
          >
            <TiltCard className="glass-card p-6 h-full flex flex-col justify-between min-h-[140px]">
              <div className="font-display text-4xl font-light text-emerald-400 leading-none">
                <AnimatedCounter value={5} suffix="+" />
              </div>
              <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mt-4">
                Languages Spoken
              </div>
            </TiltCard>
          </motion.div>

          {/* Certifications Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="h-full"
          >
            <TiltCard className="glass-card p-6 h-full flex flex-col justify-between min-h-[140px]">
              <div>
                <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-3">Certifications</h4>
                <div className="flex flex-col gap-1.5 font-mono text-[9px] text-neutral-400">
                  <div className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors duration-150">
                    🏆 AI FUNDAMENTALS
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors duration-150">
                    🏆 MACHINE LEARNING BASICS
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors duration-150">
                    🏆 DBMS CORE PRINCIPLES
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors duration-150">
                    🏆 JAVA SE PROGRAMMING
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
