'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { Command, Menu, X } from 'lucide-react'
import { usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const { setCommandPaletteOpen } = usePortfolio()
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const [bannerVisible, setBannerVisible] = useState(true)

  const prevScrollYRef = useRef(0)
  const scrolledRef = useRef(false)
  const visibleRef = useRef(true)
  const progressBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY

      // Update scroll progress bar directly via DOM without triggering React re-render
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0 && progressBarRef.current) {
        const progress = Math.min(1, Math.max(0, currentScroll / totalHeight))
        progressBarRef.current.style.transform = `scaleX(${progress})`
      }

      const nextScrolled = currentScroll > 30
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled
        setScrolled(nextScrolled)
      }

      const nextVisible = !(currentScroll > prevScrollYRef.current && currentScroll > 150)
      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible
        setVisible(nextVisible)
      }

      prevScrollYRef.current = currentScroll
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observers = NAV_LINKS.map(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return null
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id)
          }
        },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      observer.observe(el)
      return observer
    })

    return () => {
      observers.forEach((obs) => obs?.disconnect())
    }
  }, [])

  const scrollTo = (id: string) => {
    soundEngine.playClick()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: visible ? 0 : bannerVisible ? -130 : -90,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-black/85 backdrop-blur-md border-b border-emerald-500/10' : 'bg-transparent'
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div
        ref={progressBarRef}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-emerald-300 origin-left z-[51] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Top Banner */}
      {bannerVisible && (
        <div className="bg-emerald-950/95 text-emerald-300 text-[9px] sm:text-[10px] md:text-xs font-mono py-1.5 px-3 sm:px-4 flex items-center justify-between gap-2 border-b border-emerald-500/10">
          <div className="flex-1 text-center font-medium tracking-wide truncate">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5 sm:mr-2" />
            AI / ML &amp; SOFTWARE ENG. · HYDERABAD, IN
          </div>
          <button
            onClick={() => setBannerVisible(false)}
            className="text-emerald-500/70 hover:text-emerald-300 p-1 text-sm font-bold leading-none select-none transition-colors shrink-0"
            aria-label="Dismiss banner"
          >
            &times;
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => {
            soundEngine.playClick()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="font-display text-xl md:text-2xl font-bold tracking-widest text-white hover:text-emerald-400 transition-colors"
        >
          SCV<span className="text-emerald-500 font-extrabold animate-pulse">.</span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`font-mono text-xs tracking-widest uppercase transition-colors duration-200 relative py-1 ${
                activeSection === id
                  ? 'text-emerald-400 font-medium'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {label}
              {activeSection === id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-emerald-500"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                soundEngine.playOpen()
                setCommandPaletteOpen(true)
              }}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/15 hover:border-emerald-500/40 text-emerald-400 font-mono text-[10px] tracking-wider transition-all"
              title="Open Command Palette (Ctrl+K)"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>
            <ThemeToggle />
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => soundEngine.playClick()}
              className="px-4 py-2 border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/15 hover:border-emerald-500/40 text-emerald-400 font-mono text-xs tracking-wider rounded-lg transition-all duration-300"
            >
              RESUME
            </a>
          </div>
        </div>

        {/* Mobile Navbar trigger */}
        <div className="flex md:hidden items-center gap-2.5">
          <button
            onClick={() => {
              soundEngine.playOpen()
              setCommandPaletteOpen(true)
            }}
            className="p-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
            aria-label="Open command palette"
          >
            <Command size={16} />
          </button>
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-neutral-300 hover:text-emerald-400 p-1.5 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-black/95 backdrop-blur-lg border-t border-emerald-500/10"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {NAV_LINKS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`text-left py-2.5 font-mono text-sm tracking-wider uppercase border-b border-neutral-900 ${
                    activeSection === id ? 'text-emerald-400 font-medium' : 'text-neutral-400'
                  }`}
                >
                  {label}
                </button>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-black font-mono text-xs tracking-widest text-center uppercase rounded-lg font-bold transition-all"
              >
                View Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
