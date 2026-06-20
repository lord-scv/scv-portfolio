import { useState, useRef, useMemo } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiStar } from 'react-icons/fi'
import { useProjects, type Project } from '../hooks/usePortfolioData'
import TiltCard from './ui/TiltCard'

// Sai's real projects from resume
const FALLBACK_PROJECTS: Project[] = [
  {
    id: 1, featured: true, sortOrder: 1,
    title: 'MuseAI — AI Music Generation Platform',
    description: 'End-to-end AI-powered music generation platform with full PRD, system architecture, and UI/UX design. Integrated ML models for audio synthesis and music style transfer; built Django REST backend and deployed to cloud.',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    techStack: ['Python', 'Django', 'AI/ML', 'Audio Processing', 'Full-Stack'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2, featured: true, sortOrder: 2,
    title: 'GeoSlide — AI Landslide Prediction',
    description: 'Django web app using trained ML models to predict landslide-prone conditions from environmental sensor data. Integrated model inference into server layer with reproducible Anaconda environments; deployed to Vercel with zero downtime.',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    techStack: ['Python', 'Django', 'Machine Learning', 'Anaconda', 'Vercel'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: 'https://geoslide-ai.vercel.app',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3, featured: true, sortOrder: 3,
    title: 'AskMate — Conversational AI Chatbot',
    description: 'Full-stack AI chatbot handling real user queries intelligently — built end-to-end from UI/UX through backend logic to cloud deployment. Demonstrates production-grade NLP integration and real-world deployment engineering.',
    thumbnail: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
    techStack: ['Python', 'NLP', 'Web Development', 'Vercel'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: 'https://askmate-green.vercel.app',
    createdAt: new Date().toISOString(),
  },
  {
    id: 4, featured: false, sortOrder: 4,
    title: 'Nexus — Real-Time Communication Platform',
    description: 'Live communication platform with WebSocket-based bidirectional messaging, channels, and real-time user presence detection. Architected for concurrent sessions and message persistence.',
    thumbnail: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&q=80',
    techStack: ['Node.js', 'WebSockets', 'Full-Stack', 'Real-Time'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 5, featured: false, sortOrder: 5,
    title: 'Pulse — Social Media Platform',
    description: 'Full-featured social media platform with user profiles, posts, follows, dynamic feeds, and notifications. Implemented content discovery algorithms, relational data modeling, and responsive UI with real-time content loading.',
    thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',
    techStack: ['Python', 'Django', 'MySQL', 'Full-Stack'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 6, featured: false, sortOrder: 6,
    title: 'ShopCore — E-Commerce Store',
    description: 'Complete e-commerce platform with product listings, cart, checkout, order management, and admin dashboard. Full database schema covering inventory, orders, and users with secure auth and search/filter features.',
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    techStack: ['Python', 'Django', 'MySQL', 'HTML/CSS/JS'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 7, featured: false, sortOrder: 7,
    title: 'Taskflow — Project Management Tool',
    description: 'SaaS-style project management app with Kanban boards, task assignments, drag-and-drop, and role-based access control. Built REST API with real-time status updates for multi-user team collaboration.',
    thumbnail: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
    techStack: ['Python', 'Django', 'REST API', 'JavaScript'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 8, featured: false, sortOrder: 8,
    title: 'LinguaSwift — Language Translation Tool',
    description: 'Multi-language translation web tool powered by NLP APIs with a clean, fast UI optimized for accuracy across language pairs.',
    thumbnail: 'https://images.unsplash.com/photo-1546953304-5d96f43c2e94?w=800&q=80',
    techStack: ['Python', 'NLP', 'Translation APIs', 'Web'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: 9, featured: false, sortOrder: 9,
    title: 'Harmony in Devotion — Arduino IoT Installation',
    description: 'Arduino-powered interactive installation with sensors, LEDs, and audio output; programmed firmware in Embedded C and built custom circuits end-to-end. Hardware and software engineering combined.',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    techStack: ['Arduino', 'IoT', 'Embedded C', 'Circuit Design'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    createdAt: new Date().toISOString(),
  },
]

function ProjectCard({ project, index, inView }: { project: Project; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="max-md:snap-start max-md:shrink-0 max-md:w-[300px]"
      layout
    >
      <TiltCard className={`card h-full ${project.featured ? 'card--featured animated-gradient-border' : ''}`}>
        {/* Thumbnail */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              loading="lazy"
              style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
              onMouseEnter={(e) => { (e.target as HTMLImageElement).style.transform = 'scale(1.05)' }}
              onMouseLeave={(e) => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
            />
          ) : (
            <div style={{ width: '100%', height: 200, background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)' }}>No preview</span>
            </div>
          )}
          {project.featured && (
            <div
              style={{
                position: 'absolute', top: 12, right: 12,
                background: 'rgba(8,9,10,0.85)', backdropFilter: 'blur(8px)',
                border: '1px solid rgba(191,239,90,0.3)', borderRadius: 6,
                padding: '4px 10px', display: 'flex', alignItems: 'center', gap: 5,
                fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.08em',
              }}
            >
              <FiStar size={10} /> FEATURED
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '24px' }}>
          <h3 style={{ fontSize: 17, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 10, lineHeight: 1.3 }}>
            {project.title}
          </h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>
            {project.description}
          </p>

          {/* Tech stack tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
            {project.techStack.map((tech) => (
              <span key={tech} className="tag tag-tech">{tech}</span>
            ))}
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: 16 }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)' }}
              >
                <FiGithub /> GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--accent)', textDecoration: 'none', fontWeight: 500 }}
              >
                <FiExternalLink /> Live Demo
              </a>
            )}
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}

export default function Projects() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { data, isLoading, isError } = useProjects()

  const projects   = (!isLoading && (!data?.data || data.data.length === 0)) ? FALLBACK_PROJECTS : (data?.data ?? [])
  const showLoading = isLoading && !isError && !projects.length

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    projects.forEach((p) => p.techStack.forEach((t) => tags.add(t)))
    return ['All', ...Array.from(tags).sort()]
  }, [projects])

  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = useMemo(
    () => activeFilter === 'All' ? projects : projects.filter((p) => p.techStack.includes(activeFilter)),
    [projects, activeFilter]
  )

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className={`blur-reveal ${inView ? 'revealed' : ''}`}
        >
          <p className="section-label">Projects</p>
          <h2 className="section-heading">Things I've built</h2>
        </motion.div>

        {/* Filter bar */}
        {!showLoading && allTags.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}
          >
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                style={{
                  fontFamily: 'var(--font-mono)', fontSize: 12,
                  padding: '6px 14px', borderRadius: 999,
                  border: `1px solid ${activeFilter === tag ? 'var(--accent)' : 'var(--border-subtle)'}`,
                  background: activeFilter === tag ? 'var(--accent-dim)' : 'transparent',
                  color: activeFilter === tag ? 'var(--accent)' : 'var(--text-secondary)',
                  cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '0.04em',
                }}
              >
                {tag}
              </button>
            ))}
          </motion.div>
        )}

        {/* Skeleton */}
        {showLoading && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="card">
                <div className="skeleton" style={{ height: 200 }} />
                <div style={{ padding: 24 }}>
                  <div className="skeleton" style={{ height: 20, width: '60%', marginBottom: 12 }} />
                  <div className="skeleton" style={{ height: 14, width: '100%', marginBottom: 8 }} />
                  <div className="skeleton" style={{ height: 14, width: '80%' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-md:flex max-md:overflow-x-auto max-md:scroll-smooth max-md:snap-x max-md:snap-mandatory max-md:pb-6 scrollbar-none"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} inView={inView} />
            ))}
          </motion.div>
        </AnimatePresence>

        {!showLoading && filtered.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '48px 0' }}>
            No projects match that filter.
          </p>
        )}
      </div>
    </section>
  )
}
