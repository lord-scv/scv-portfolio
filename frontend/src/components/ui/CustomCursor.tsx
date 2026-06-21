'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotDivRef = useRef<HTMLDivElement>(null)
  const ringDivRef = useRef<HTMLDivElement>(null)
  
  const dotPosRef = useRef({ x: -100, y: -100 })
  const ringRef = useRef({ x: -100, y: -100 })
  const ringTarget = useRef({ x: -100, y: -100 })

  const [isHovered, setIsHovered] = useState(false)
  const [hoverColor, setHoverColor] = useState('rgba(34, 197, 94, 0.3)') // Default Green Accent
  const [isClicked, setIsClicked] = useState(false)
  const isClickedRef = useRef(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  const trailParticles = useRef<Array<{ x: number; y: number; alpha: number; size: number }>>([])

  useEffect(() => {
    const checkTouch = () => {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches
    }
    setIsTouchDevice(checkTouch())
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    
    if (mediaQuery.matches || isTouchDevice) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e
      dotPosRef.current = { x, y }
      ringTarget.current = { x, y }

      trailParticles.current.push({
        x,
        y,
        alpha: 0.8,
        size: 5
      })

      if (trailParticles.current.length > 8) {
        trailParticles.current.shift()
      }
    }

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return

      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.getAttribute('role') === 'button'

      if (isInteractive) {
        setIsHovered(true)
        const themeColor = target.getAttribute('data-cursor-color')
        if (themeColor) {
          setHoverColor(themeColor)
        } else {
          setHoverColor('rgba(34, 197, 94, 0.35)') // Primary green transparent fill
        }
      } else {
        setIsHovered(false)
      }
    }

    const handleMouseDown = () => {
      setIsClicked(true)
      isClickedRef.current = true
    }
    const handleMouseUp = () => {
      setIsClicked(false)
      isClickedRef.current = false
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handlePointerOver)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    let animationFrameId: number
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
      }
    }
    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()

    const tick = () => {
      const ring = ringRef.current
      const target = ringTarget.current
      const lerpFactor = 0.12

      ring.x += (target.x - ring.x) * lerpFactor
      ring.y += (target.y - ring.y) * lerpFactor

      // Update dot div directly in DOM for lag-free cursor tracking
      if (dotDivRef.current) {
        dotDivRef.current.style.transform = `translate3d(${dotPosRef.current.x}px, ${dotPosRef.current.y}px, 0) scale(${isClickedRef.current ? 0 : 1})`
      }

      // Update ring div directly in DOM
      if (ringDivRef.current) {
        ringDivRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`
      }

      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        
        const particles = trailParticles.current
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          p.alpha -= 0.04
          p.size -= 0.25

          if (p.alpha > 0 && p.size > 0) {
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(34, 197, 94, ${p.alpha * 0.35})` // Glow color (green) for trailing tail
            ctx.fill()
          }
        }
      }

      animationFrameId = requestAnimationFrame(tick)
    }

    tick()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handlePointerOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [prefersReducedMotion, isTouchDevice])

  if (prefersReducedMotion || isTouchDevice) return null

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9999]"
        style={{ mixBlendMode: 'screen' }}
      />
      <div
        ref={dotDivRef}
        className="fixed pointer-events-none z-[10001] rounded-full transition-transform duration-75 ease-out"
        style={{
          width: '8px',
          height: '8px',
          backgroundColor: '#F8FAFC',
          left: 0,
          top: 0,
          transform: `translate3d(${dotPosRef.current.x}px, ${dotPosRef.current.y}px, 0) scale(${isClicked ? 0 : 1})`,
          transformOrigin: 'center center',
          marginLeft: '-4px',
          marginTop: '-4px',
        }}
      />
      <div
        ref={ringDivRef}
        className="fixed pointer-events-none z-[10000] rounded-full transition-[width,height,border-color,background-color,box-shadow] duration-300 ease-out border"
        style={{
          width: isHovered ? '60px' : '32px',
          height: isHovered ? '60px' : '32px',
          borderColor: isHovered ? 'transparent' : 'rgba(248, 250, 252, 0.4)',
          backgroundColor: isHovered ? hoverColor : 'transparent',
          left: 0,
          top: 0,
          transform: `translate3d(${ringRef.current.x}px, ${ringRef.current.y}px, 0)`,
          marginLeft: isHovered ? '-30px' : '-16px',
          marginTop: isHovered ? '-30px' : '-16px',
          boxShadow: isHovered ? `0 0 20px ${hoverColor}` : 'none',
        }}
      />
    </>
  )
}
