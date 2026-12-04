import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useSkills, type Skill } from '../hooks/usePortfolioData'
import { Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip'
import ScrambleText from './ui/scramble-text'
import TiltCard from './ui/TiltCard'

const TECH_DESCRIPTIONS: Record<string, string> = {
  'Python': 'High-level programming language widely used in AI, ML, backend services, and automation.',
  'Java': 'Object-oriented programming language popular for enterprise systems and mobile apps.',
  'SQL / MySQL': 'Relational database query language for retrieving and structuring system datasets.',
  'HTML/CSS/JS': 'The core standards used to structure, style, and script interactive frontends.',
  'Embedded C': 'Low-level dialect of C used to write microcode and firmware for hardware boards.',
  'Django': 'Robust Python backend web framework promoting secure, clean, rapid product deployments.',
  'Machine Learning': 'Data-driven mathematical models designed to recognize predictive patterns.',
  'Scikit-learn': 'Classical machine learning library in Python for regression, clustering, and analysis.',
  'NLP': 'Natural Language Processing algorithms enabling systems to parse human text and intent.',
  'Node.js': 'Cross-platform runtime compiling JavaScript on server layers for quick data transfers.',
  'WebSockets': 'Communication protocol establishing live, bidirectional sockets between client and hosts.',
  'Git & GitHub': 'Version control ledger and platform for tracking commits and hosting workspace files.',
  'Arduino': 'Open-source prototyping board and IDE mapping hardware outputs to environmental inputs.',
  'Anaconda': 'Environment manager ensuring package isolation and reproducible scientific setups.',
  'NumPy': 'Fundamental Python scientific package optimizing arrays and multi-dimensional matrices.',
  'Matplotlib': 'Graph plotting and mathematical figure rendering library in Python.',
  'Vercel': 'Frontend hosting platform built for speed and seamless Git deployments.',
  'REST APIs': 'Representational State Transfer protocol structuring web requests and endpoints.',
}

// Real skills from Sai's resume
const FALLBACK_SKILLS: Record<string, Skill[]> = {
  language: [
    { id: 1,  name: 'Python',      category: 'language', proficiency: 5, iconUrl: null, sortOrder: 1 },
    { id: 2,  name: 'Java',        category: 'language', proficiency: 4, iconUrl: null, sortOrder: 2 },
    { id: 3,  name: 'SQL / MySQL', category: 'language', proficiency: 4, iconUrl: null, sortOrder: 3 },
    { id: 4,  name: 'HTML/CSS/JS', category: 'language', proficiency: 3, iconUrl: null, sortOrder: 4 },
    { id: 5,  name: 'Embedded C',  category: 'language', proficiency: 3, iconUrl: null, sortOrder: 5 },
  ],
  framework: [
    { id: 6,  name: 'Django',         category: 'framework', proficiency: 4, iconUrl: null, sortOrder: 1 },
    { id: 7,  name: 'Machine Learning', category: 'framework', proficiency: 3, iconUrl: null, sortOrder: 2 },
    { id: 8,  name: 'Scikit-learn',   category: 'framework', proficiency: 3, iconUrl: null, sortOrder: 3 },
    { id: 9,  name: 'NLP',            category: 'framework', proficiency: 3, iconUrl: null, sortOrder: 4 },
    { id: 10, name: 'Node.js',        category: 'framework', proficiency: 3, iconUrl: null, sortOrder: 5 },
    { id: 11, name: 'WebSockets',     category: 'framework', proficiency: 3, iconUrl: null, sortOrder: 6 },
  ],
  tool: [
    { id: 12, name: 'Git & GitHub',  category: 'tool', proficiency: 4, iconUrl: null, sortOrder: 1 },
    { id: 13, name: 'Arduino',        category: 'tool', proficiency: 3, iconUrl: null, sortOrder: 2 },
    { id: 14, name: 'Anaconda',       category: 'tool', proficiency: 3, iconUrl: null, sortOrder: 3 },
    { id: 15, name: 'NumPy',          category: 'tool', proficiency: 3, iconUrl: null, sortOrder: 4 },
    { id: 16, name: 'Matplotlib',     category: 'tool', proficiency: 3, iconUrl: null, sortOrder: 5 },
  ],
  cloud: [
    { id: 17, name: 'Vercel',         category: 'cloud', proficiency: 4, iconUrl: null, sortOrder: 1 },
    { id: 18, name: 'REST APIs',      category: 'cloud', proficiency: 4, iconUrl: null, sortOrder: 2 },
  ],
}

const CATEGORY_META: Record<string, { label: string; className: string }> = {
  language:  { label: 'Languages',   className: 'tag-language' },
  framework: { label: 'Frameworks & AI', className: 'tag-framework' },
  tool:      { label: 'Tools',       className: 'tag-tool' },
  cloud:     { label: 'Cloud & APIs', className: 'tag-cloud' },
}

const CATEGORY_ORDER = ['language', 'framework', 'tool', 'cloud']

function ProficiencyDots({ level }: { level: number }) {
  return (
    <div style={{ display: 'flex', gap: 3, marginLeft: 8 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            width: 5,
            height: 5,
            borderRadius: '50%',
            background: i <= level ? 'var(--accent)' : 'rgba(255,255,255,0.12)',
            transition: 'background 0.2s',
          }}
        />
      ))}
    </div>
  )
}

function SkeletonGroup() {
  return (
    <div style={{ marginBottom: 40 }}>
      <div className="skeleton" style={{ height: 16, width: 80, marginBottom: 16 }} />
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {[120, 90, 110, 80, 140].map((w, i) => (
          <div key={i} className="skeleton" style={{ height: 32, width: w, borderRadius: 999 }} />
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { data, isLoading, isError } = useSkills()

  const groupedSkills = (!isLoading && (!data?.data || Object.keys(data.data).length === 0)) ? FALLBACK_SKILLS : (data?.data ?? {})

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }} ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className={`blur-reveal ${inView ? 'revealed' : ''}`}
          style={{ textAlign: 'center', marginBottom: 16 }}
        >
          <p className="section-label">Skills</p>
          <h2 className="section-heading" style={{ textAlign: 'center' }}>What I work with</h2>
          <div className="divider" />
        </motion.div>

        {isLoading && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 32 }}>
            {[1,2,3,4].map((i) => <SkeletonGroup key={i} />)}
          </div>
        )}

        {/* When API is unavailable, FALLBACK_SKILLS are used automatically */}

        {!isLoading && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 32 }}>
            {CATEGORY_ORDER.map((cat, ci) => {
              const meta   = CATEGORY_META[cat]
              const skills = groupedSkills[cat] ?? []
              if (!skills.length) return null

              return (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: ci * 0.1 }}
                >
                  <TiltCard
                    className="glass-card h-full"
                    style={{ padding: 28 }}
                  >
                    <h3
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--text-secondary)',
                        marginBottom: 20,
                      }}
                    >
                      {meta.label}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {skills.map((skill) => {
                        const desc = TECH_DESCRIPTIONS[skill.name] || `${skill.name} technology integration.`
                        return (
                          <div key={skill.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span 
                                  className={`tag ${meta.className} cursor-help`} 
                                  style={{ fontSize: 12 }}
                                >
                                  <ScrambleText 
                                    text={skill.name} 
                                    autoStart={false} 
                                    scrambleOnHover={true} 
                                    speed={75} 
                                  />
                                </span>
                              </TooltipTrigger>
                              <TooltipContent className="bg-neutral-900 border border-white/10 text-white font-sans text-xs px-3 py-1.5 max-w-[220px]">
                                {desc}
                              </TooltipContent>
                            </Tooltip>
                            <ProficiencyDots level={skill.proficiency} />
                          </div>
                        )
                      })}
                    </div>
                  </TiltCard>
                </motion.div>
              )
            })}
          </div>
        )}

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ marginTop: 40, textAlign: 'center' }}
        >
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>
            Certifications
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            {['AI Fundamentals', 'Machine Learning Basics', 'DBMS', 'Java Programming'].map((cert) => (
              <span key={cert} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                padding: '6px 16px',
                borderRadius: 999,
                border: '1px solid rgba(191,239,90,0.25)',
                color: 'var(--accent)',
                background: 'rgba(191,239,90,0.06)',
              }}>
                🏆 {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
