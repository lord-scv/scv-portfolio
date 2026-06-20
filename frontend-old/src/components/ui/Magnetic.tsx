import React, { useRef, useState, useEffect } from 'react'

export function Magnetic({ children }: { children: React.ReactElement }) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const bounds = el.getBoundingClientRect()
      const x = clientX - (bounds.left + bounds.width / 2)
      const y = clientY - (bounds.top + bounds.height / 2)
      // Pull element up to 35% of the mouse offset distance
      setPosition({ x: x * 0.35, y: y * 0.35 })
    }

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 })
    }

    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)
    
    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: 'transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)',
      }}
      className="inline-block"
    >
      {children}
    </div>
  )
}
