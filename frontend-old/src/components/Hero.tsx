import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import { Magnetic } from './ui/Magnetic'
import ShimmerButton from './ui/shimmer-button'
import ThreeCanvas from './ui/ThreeCanvas'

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

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Disable animation if reduced motion is requested
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
    }> = []

    const resizeCanvas = () => {
      if (!canvas) return
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight
      initParticles()
    }

    const initParticles = () => {
      particles = []
      const density = Math.floor((canvas.width * canvas.height) / 16000)
      const count = Math.min(Math.max(density, 30), 80) // Clamp count to avoid excessive drawing
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1,
        })
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw and update particles
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(16, 185, 129, 0.12)' // Dim Green nodes
        ctx.fill()
      })

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 100) {
            const alpha = (1 - dist / 100) * 0.12
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(34, 197, 94, ${alpha})` // Dim Green connections
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()
    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.6,
      }}
    />
  )
}

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  // Typewriter effect states
  const roles = ["Full Stack Dev", "AI/ML Engineer", "Django Developer"]
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(100)

  // Reduced motion preference tracking
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  // 3D Interactive Sandbox States
  const [geo, setGeo] = useState<'torusKnot' | 'sphere' | 'icosahedron' | 'dodecahedron'>('torusKnot')
  const [speedVal, setSpeedVal] = useState(1)
  const [particlesVal, setParticlesVal] = useState(400)
  const [wireframeVal, setWireframeVal] = useState(true)

  useEffect(() => {
    setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timer: any

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1))
        setTypingSpeed(45) // speed when deleting
      }, typingSpeed)
    } else {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1))
        setTypingSpeed(90) // speed when typing
      }, typingSpeed)
    }

    if (!isDeleting && displayText === currentRole) {
      // Pause before starting deletion
      timer = setTimeout(() => setIsDeleting(true), 1600)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
      setTypingSpeed(160) // Pause before starting typing next role
    }

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, roleIndex, typingSpeed])

  const nameWords = ["Sai", "Chaitanya", "Vukkalkar"]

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
        className="animate-float-blob-1"
        style={{
          position: 'absolute',
          top: '10%',
          left: '60%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
          zIndex: 0,
        }}
      />
      <div
        aria-hidden="true"
        className="animate-float-blob-2"
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '5%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34, 197, 94, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full relative z-10"
          >
            {/* Eyebrow */}
            <motion.p variants={itemVariants} className="section-label" style={{ marginBottom: 24 }}>
              👋 Hey, I'm
            </motion.p>

            {/* Name - word by word entry animation */}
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
              {nameWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: 'inline-block', marginRight: i === nameWords.length - 1 ? 0 : '0.22em' }}
                  className="bg-gradient-to-r from-green-500 to-emerald-400 bg-clip-text text-transparent font-medium"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Role - Tagline with typewriter cycling */}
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
              Software Developer · AI &amp; Web — <span style={{ color: 'var(--accent)' }}>{displayText}</span>
              <span className="typewriter-cursor">|</span>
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
            <motion.div variants={itemVariants} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', marginBottom: 56 }}>
              <Magnetic>
                <ShimmerButton onClick={scrollToProjects} className="h-12 px-6 font-medium text-white bg-green-600 rounded-md border border-green-500 shadow-lg flex items-center gap-2 cursor-pointer transition-transform duration-200">
                  View My Work
                  <FiArrowDown className="inline-block" />
                </ShimmerButton>
              </Magnetic>
              <Magnetic>
                <a
                  href="/resume.pdf"
                  download
                  className="btn btn-secondary flex items-center justify-center border border-white/20 hover:bg-white hover:text-black transition-all duration-300 h-12"
                >
                  Download Resume
                </a>
              </Magnetic>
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

          {/* 3D Canvas Column with Interactive Sandbox Control Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="relative w-full flex flex-col items-center justify-center order-last gap-4"
          >
            {/* Ambient backing glow */}
            <div className="absolute top-[20%] left-0 right-0 bottom-[30%] flex items-center justify-center pointer-events-none z-0">
              <div className="w-[300px] h-[300px] bg-green-500/10 rounded-full filter blur-[80px]" />
              <div className="w-[200px] h-[200px] bg-emerald-500/8 rounded-full filter blur-[60px]" />
            </div>
            
            {/* The 3D Canvas Container */}
            <div className="w-full h-[280px] md:h-[380px] relative z-10 flex items-center justify-center">
              <ThreeCanvas 
                geometryType={geo} 
                speed={speedVal} 
                particlesCount={particlesVal} 
                wireframe={wireframeVal} 
              />
            </div>

            {/* Sandbox Console Dashboard */}
            <div className="w-full max-w-[420px] bg-[#0c0c0c] border border-white/5 rounded-xl p-4 relative z-10 font-mono text-[10px] text-neutral-400 flex flex-col gap-3 shadow-lg select-none">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-emerald-400 font-bold uppercase tracking-wider">⚡ 3D Sandbox Controls</span>
                <span className="text-neutral-500 uppercase tracking-widest text-[9px]">Status: Active</span>
              </div>
              
              {/* Geometry Selector */}
              <div className="flex justify-between items-center">
                <span className="text-neutral-500">GEOMETRY:</span>
                <div className="flex gap-1.5">
                  {(['torusKnot', 'sphere', 'icosahedron', 'dodecahedron'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setGeo(t)}
                      className={`px-2 py-1 rounded-[4px] border border-white/5 cursor-pointer uppercase transition-all duration-150 ${geo === t ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' : 'hover:text-neutral-200'}`}
                    >
                      {t === 'torusKnot' ? 'KNOT' : t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Speed Control */}
              <div className="flex justify-between items-center">
                <span className="text-neutral-500">SPEED:</span>
                <div className="flex gap-1.5">
                  {([0, 0.5, 1, 2.5] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSpeedVal(s)}
                      className={`px-2 py-1 rounded-[4px] border border-white/5 cursor-pointer transition-all duration-150 ${speedVal === s ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' : 'hover:text-neutral-200'}`}
                    >
                      {s === 0 ? 'PAUSE' : s === 0.5 ? 'SLOW' : s === 1 ? '1X' : '2.5X'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Particles Density */}
              <div className="flex justify-between items-center">
                <span className="text-neutral-500">STARDUST:</span>
                <div className="flex gap-1.5">
                  {([150, 400, 800] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setParticlesVal(p)}
                      className={`px-2 py-1 rounded-[4px] border border-white/5 cursor-pointer transition-all duration-150 ${particlesVal === p ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' : 'hover:text-neutral-200'}`}
                    >
                      {p === 150 ? 'LOW' : p === 400 ? 'MID' : 'HIGH'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Wireframe Switch */}
              <div className="flex justify-between items-center">
                <span className="text-neutral-500">RENDER STYLE:</span>
                <button
                  onClick={() => setWireframeVal(!wireframeVal)}
                  className={`px-3 py-1 rounded-[4px] border border-white/5 cursor-pointer transition-all duration-150 ${wireframeVal ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' : 'text-neutral-300 bg-white/5'}`}
                >
                  {wireframeVal ? 'WIREFRAME MODEL' : 'SOLID SHADED'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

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
