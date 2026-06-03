import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'

const SOCIAL_LINKS = [
  { href: 'https://github.com/lord-scv',                       icon: FiGithub,   label: 'GitHub' },
  { href: 'https://linkedin.com/in/sai-chaitanya-vukkalkar',  icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'mailto:s.vukkalkar06@gmail.com',                   icon: FiMail,     label: 'Email' },
]

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as any } },
}

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 80,
      }}
    >
      {/* Ambient gradient blobs */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '10%',
          left: '60%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(191,239,90,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(154,117,234,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ maxWidth: 820 }}
        >
          {/* Eyebrow */}
          <motion.p variants={itemVariants} className="section-label" style={{ marginBottom: 24 }}>
            👋 Hey, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(48px, 8vw, 86px)',
              fontWeight: 300,
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              marginBottom: 16,
            }}
          >
            Sai Chaitanya{' '}
            <span className="gradient-text">Vukkalkar</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(18px, 3.5vw, 28px)',
              fontWeight: 300,
              color: 'var(--text-secondary)',
              marginBottom: 20,
            }}
          >
            Software Developer · AI &amp; Web — Django · Python · ML · IoT
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            style={{
              fontSize: 18,
              color: 'var(--text-secondary)',
              maxWidth: 580,
              marginBottom: 40,
              lineHeight: 1.75,
            }}
          >
            B.Tech CS student with <strong style={{ color: 'var(--accent)' }}>12+ shipped projects</strong> — from live AI platforms on Vercel to Arduino-powered hardware. I don't just learn frameworks, I deploy real products.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 56 }}>
            <button onClick={scrollToProjects} className="btn btn-primary">
              View My Work
              <FiArrowDown />
            </button>
            <a href="/resume.pdf" download className="btn btn-secondary">
              Download Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 42,
                  height: 42,
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 10,
                  color: 'var(--text-secondary)',
                  transition: 'all 0.2s',
                  fontSize: 18,
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--accent)'
                  el.style.borderColor = 'rgba(191,239,90,0.4)'
                  el.style.background = 'var(--accent-dim)'
                  el.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.color = 'var(--text-secondary)'
                  el.style.borderColor = 'var(--border-subtle)'
                  el.style.background = 'transparent'
                  el.style.transform = 'none'
                }}
              >
                <Icon />
              </a>
            ))}

            {/* Location badge */}
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: '8px 14px',
                letterSpacing: '0.05em',
              }}
            >
              📍 Hyderabad, India
            </span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          style={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ color: 'var(--text-secondary)', fontSize: 20 }}
          >
            <FiArrowDown />
          </motion.div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>
            scroll
          </span>
        </motion.div>
      </div>
    </section>
  )
}
