import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useSkills, type Skill } from '../hooks/usePortfolioData'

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
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 16,
                    padding: 28,
                  }}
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
                    {skills.map((skill) => (
                      <div key={skill.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span className={`tag ${meta.className}`} style={{ fontSize: 12 }}>
                          {skill.name}
                        </span>
                        <ProficiencyDots level={skill.proficiency} />
                      </div>
                    ))}
                  </div>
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
