import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { id: 'about',      label: 'About' },
  { id: 'skills',     label: 'Skills' },
  { id: 'projects',   label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact',    label: 'Contact' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled]           = useState(false)
  const [menuOpen, setMenuOpen]           = useState(false)
  const [visible, setVisible]             = useState(true)
  const [prevScrollY, setPrevScrollY]     = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [opacity, setOpacity]             = useState(0.05)
  const [bannerVisible, setBannerVisible] = useState(true)

  // Track scroll details for navbar visibility and styling
  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY
      
      // Determine if scrolled
      setScrolled(currentScrollY > 20)

      // Calculate opacity: starts at 0.05, reaches up to 0.88 at 300px scroll depth
      const targetOpacity = Math.min(0.05 + (currentScrollY / 300) * 0.83, 0.88)
      setOpacity(targetOpacity)

      // Smooth hide on scroll down (below 100px), show on scroll up
      if (currentScrollY > prevScrollY && currentScrollY > 100) {
        setVisible(false)
      } else {
        setVisible(true)
      }
      setPrevScrollY(currentScrollY)

      // Calculate scroll progress for progress bar
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        setScrollProgress(currentScrollY / totalHeight)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [prevScrollY])

  // IntersectionObserver for active section
  useEffect(() => {
    const observers: IntersectionObserver[] = []
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const borderOpacity = scrolled ? Math.min(0.05 + (prevScrollY / 300) * 0.05, 0.1) : 0.05

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: visible ? 0 : (bannerVisible ? -120 : -80), opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background 0.2s, border-color 0.2s',
        background: `rgba(10, 10, 15, ${opacity})`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: `1px solid rgba(255, 255, 255, ${borderOpacity})`,
      }}
    >
      {/* Top scroll progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: 'linear-gradient(90deg, #4ade80, #22c55e)',
          transformOrigin: '0%',
          transform: `scaleX(${scrollProgress})`,
          zIndex: 101,
          transition: 'transform 0.05s ease-out',
        }}
      />

      {/* Top Announcement Banner */}
      {bannerVisible && (
        <div className="bg-green-600/90 text-white text-[11px] md:text-xs font-mono py-1.5 px-4 flex items-center justify-between border-b border-green-500/20">
          <div className="flex-1 text-center">
            <span className="inline-block animate-pulse mr-2">🟢</span>
            Open to internships · Graduating 2026 · Hyderabad, IN
          </div>
          <button 
            onClick={() => setBannerVisible(false)}
            className="text-white/70 hover:text-white cursor-pointer ml-2 p-0.5 text-xs font-bold leading-none border-none bg-none outline-none"
            aria-label="Dismiss banner"
          >
            ×
          </button>
        </div>
      )}

      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 22,
            fontWeight: 400,
            color: 'var(--text-primary)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            letterSpacing: '-0.02em',
          }}
        >
          SCV<span style={{ color: 'var(--accent)' }}>.</span>
        </button>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="nav-desktop">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`nav-link ${activeSection === id ? 'active' : ''}`}
            >
              {label}
            </button>
          ))}
          <a href="/resume.pdf" download className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: 13 }}>
            Resume
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="hamburger-btn"
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 8,
            color: 'var(--text-primary)',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {menuOpen ? (
              <>
                <line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="18" y1="4" x2="4" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="3" y1="6"  x2="19" y2="6"  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              background: 'rgba(8,9,10,0.96)',
              backdropFilter: 'blur(12px)',
              borderTop: '1px solid var(--border-subtle)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {NAV_LINKS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 0',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 14,
                    color: activeSection === id ? 'var(--text-primary)' : 'var(--text-secondary)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  {label}
                </button>
              ))}
              <a
                href="/resume.pdf"
                download
                style={{ marginTop: 12 }}
                className="btn btn-primary"
                onClick={() => setMenuOpen(false)}
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 767px) {
          .nav-desktop { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}
