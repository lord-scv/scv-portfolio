'use client'

import React, { useRef, useState } from 'react'

interface MagneticButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  style?: React.CSSProperties
}

export default function MagneticButton({ children, onClick, className = '', style = {} }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isPulled, setIsPulled] = useState(false)
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number; size: number }>>([])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const button = buttonRef.current
    if (!button) return
    const rect = button.getBoundingClientRect()
    const distanceX = e.clientX - (rect.left + rect.width / 2)
    const distanceY = e.clientY - (rect.top + rect.height / 2)
    setIsPulled(true)
    setPosition({
      x: distanceX * 0.28,
      y: distanceY * 0.28,
    })
  }

  const handleMouseLeave = () => {
    setIsPulled(false)
    setPosition({ x: 0, y: 0 })
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current
    if (button) {
      const rect = button.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const size = Math.max(rect.width, rect.height) * 2
      const newRipple = { id: Date.now(), x, y, size }
      setRipples((prev) => [...prev, newRipple])
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id))
      }, 600)
    }

    onClick?.()
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block sm:p-4 sm:-m-4"
    >
      <button
        ref={buttonRef}
        onClick={handleClick}
        className={`relative overflow-hidden select-none ${
          isPulled ? 'transition-transform duration-75 ease-out' : 'transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)]'
        } ${className}`}
        style={{
          ...style,
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        }}
      >
        <span className="relative z-10 pointer-events-none">{children}</span>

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
    </div>
  )
}
