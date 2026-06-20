import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Spring physics for the trailing ring to create a smooth lag effect
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 280, mass: 0.6 })
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 280, mass: 0.6 })

  const [isHovered, setIsHovered] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    // Check user preference for reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setIsReducedMotion(mediaQuery.matches)

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches)
    }

    mediaQuery.addEventListener('change', handleMediaChange)

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return

      // Detect links, buttons, navbar links, skill tags, or elements with cursor pointer style
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.classList.contains('tag') ||
        target.classList.contains('nav-link')

      setIsHovered(!!isInteractive)
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange)
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [mouseX, mouseY])

  // Disable custom cursor if reduced motion is requested
  if (isReducedMotion) {
    return null
  }

  return (
    <>
      {/* Small dot following mouse exactly */}
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: 8,
          height: 8,
          backgroundColor: isHovered ? '#22c55e' : 'var(--accent)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: isHovered ? '0 0 10px rgba(34, 197, 94, 0.5)' : 'none',
          transition: 'background-color 0.2s, box-shadow 0.2s',
        }}
      />
      {/* Trailing ring lagging behind */}
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: isHovered ? 44 : 32,
          height: isHovered ? 44 : 32,
          border: isHovered ? '1.5px solid #22c55e' : '1px solid var(--accent)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: isHovered ? '0 0 20px rgba(34, 197, 94, 0.45)' : 'none',
          transition: 'width 0.25s, height 0.25s, border 0.25s, box-shadow 0.25s',
        }}
      />
    </>
  )
}
