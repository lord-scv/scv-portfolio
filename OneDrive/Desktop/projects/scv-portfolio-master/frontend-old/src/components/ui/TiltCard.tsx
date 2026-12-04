import React, { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  maxTilt?: number // Maximum tilt in degrees
  glareOpacity?: number // Maximum glare opacity
}

export default function TiltCard({
  children,
  className = '',
  style = {},
  maxTilt = 7,
  glareOpacity = 0.16,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  
  // Normalized cursor coordinates inside card: 0 (left/top) to 1 (right/bottom)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  // Spring physics setups to damp movements smoothly
  const rotateX = useSpring(useTransform(y, [0, 1], [maxTilt, -maxTilt]), {
    damping: 25,
    stiffness: 240,
  })
  const rotateY = useSpring(useTransform(x, [0, 1], [-maxTilt, maxTilt]), {
    damping: 25,
    stiffness: 240,
  })

  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    
    x.set(px)
    y.set(py)

    setGlarePosition({
      x: px * 100,
      y: py * 100,
    })
  }

  const handlePointerEnter = () => {
    if (prefersReducedMotion) return
    setIsHovered(true)
  }

  const handlePointerLeave = () => {
    if (prefersReducedMotion) return
    setIsHovered(false)
    x.set(0.5)
    y.set(0.5)
  }

  if (prefersReducedMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{
        ...style,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className={`relative transition-shadow duration-300 ${className}`}
      whileHover={{ scale: 1.015 }}
    >
      {/* Spotlight shine gradient layer */}
      <div
        className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
        style={{
          opacity: isHovered ? glareOpacity : 0,
          background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.18) 0%, transparent 60%)`,
          borderRadius: 'inherit',
        }}
      />
      
      {/* Content wrapper with translateZ for layered 3D depth */}
      <div style={{ transform: 'translateZ(10px)', transformStyle: 'preserve-3d' }} className="h-full w-full">
        {children}
      </div>
    </motion.div>
  )
}
