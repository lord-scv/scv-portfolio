'use client'

import React, { useRef, useState, useEffect } from 'react'

interface MagneticButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  style?: React.CSSProperties
}

export default function MagneticButton({ children, onClick, className = "", style = {} }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isPulled, setIsPulled] = useState(false)
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number; size: number }>>([])

  useEffect(() => {
    const button = buttonRef.current
    if (!button) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect()
      const buttonCenterX = rect.left + rect.width / 2
      const buttonCenterY = rect.top + rect.height / 2
      const distanceX = e.clientX - buttonCenterX
      const distanceY = e.clientY - buttonCenterY
      const distance = Math.hypot(distanceX, distanceY)

      const magneticRadius = 80 // Radius of magnetic pull
      if (distance < magneticRadius) {
        setIsPulled(true)
        // Move button 35% towards the cursor position
        setPosition({
          x: distanceX * 0.35,
          y: distanceY * 0.35
        })
      } else {
        setIsPulled(false)
        // Return to center
        setPosition({ x: 0, y: 0 })
      }
    }

    const handleMouseLeave = () => {
      setIsPulled(false)
      setPosition({ x: 0, y: 0 })
    }

    window.addEventListener('mousemove', handleMouseMove)
    button.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      button.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current
    if (!button) return

    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const size = Math.max(rect.width, rect.height) * 2

    const newRipple = {
      id: Date.now(),
      x,
      y,
      size
    }

    setRipples((prev) => [...prev, newRipple])
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id))
    }, 600)

    if (onClick) {
      onClick()
    }
  }

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={`relative overflow-hidden cursor-none select-none ${
        isPulled ? '' : 'transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]'
      } ${className}`}
      style={{
        ...style,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      data-cursor-color="rgba(34, 197, 94, 0.4)"
    >
      <span className="relative z-10 pointer-events-none">{children}</span>
      
      {/* Ripple Animation */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-emerald-400/30 pointer-events-none transform -translate-x-1/2 -translate-y-1/2 animate-[ripple_0.6s_ease-out]"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
      
      <style>{`
        @keyframes ripple {
          from {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          to {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0;
          }
        }
      `}</style>
    </button>
  )
}
