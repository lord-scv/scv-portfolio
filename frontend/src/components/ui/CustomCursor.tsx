'use client'

import { useEffect, useRef, useState } from 'react'
import { usePortfolio } from '@/context/PortfolioContext'

export default function CustomCursor() {
  const { phosphorMeta } = usePortfolio()
  const rgbRef = useRef(phosphorMeta.rgb)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotDivRef = useRef<HTMLDivElement>(null)
  const ringDivRef = useRef<HTMLDivElement>(null)

  const dotPosRef = useRef({ x: -100, y: -100 })
  const ringRef = useRef({ x: -100, y: -100 })
  const ringTarget = useRef({ x: -100, y: -100 })

  const [isHovered, setIsHovered] = useState(false)
  const [hoverColor, setHoverColor] = useState(`rgba(${phosphorMeta.rgb}, 0.3)`)
  const [isClicked, setIsClicked] = useState(false)
  const isClickedRef = useRef(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  const trailParticles = useRef<Array<{ x: number; y: number; alpha: number; size: number }>>([])

  useEffect(() => {
    rgbRef.current = phosphorMeta.rgb
    setHoverColor(`rgba(${phosphorMeta.rgb}, 0.32)`)
  }, [phosphorMeta.rgb])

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

    let animationFrameId: number | null = null
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
      }
    }

    const tick = () => {
      const ring = ringRef.current
      const target = ringTarget.current
      const lerpFactor = 0.2

      const dx = target.x - ring.x
      const dy = target.y - ring.y
      ring.x += dx * lerpFactor
      ring.y += dy * lerpFactor

      if (dotDivRef.current) {
        dotDivRef.current.style.transform = `translate3d(${dotPosRef.current.x}px, ${dotPosRef.current.y}px, 0) scale(${isClickedRef.current ? 0 : 1})`
      }

      if (ringDivRef.current) {
        ringDivRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`
      }

      let hasActiveParticles = false
      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        const particles = trailParticles.current
        const rgb = rgbRef.current
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]
          p.alpha -= 0.06
          p.size -= 0.35

          if (p.alpha > 0 && p.size > 0) {
            hasActiveParticles = true
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(${rgb}, ${p.alpha * 0.35})`
            ctx.fill()
          } else {
            particles.splice(i, 1)
          }
        }
      }

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25 || hasActiveParticles) {
        animationFrameId = requestAnimationFrame(tick)
      } else {
        animationFrameId = null
      }
    }

    const wake = () => {
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(tick)
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e
      dotPosRef.current = { x, y }
      ringTarget.current = { x, y }

      trailParticles.current.push({
        x,
        y,
        alpha: 0.75,
        size: 4.5,
      })

      if (trailParticles.current.length > 7) {
        trailParticles.current.shift()
      }

      wake()
    }

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      const interactiveEl = target.closest('a, button, input, textarea, [role="button"], [data-interactive]')
      if (interactiveEl) {
        setIsHovered(true)
        setHoverColor(`rgba(${rgbRef.current}, 0.32)`)
      } else {
        setIsHovered(false)
      }
    }

    const handleMouseDown = () => {
      setIsClicked(true)
      isClickedRef.current = true
      wake()
    }
    const handleMouseUp = () => {
      setIsClicked(false)
      isClickedRef.current = false
      wake()
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseover', handlePointerOver, { passive: true })
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handlePointerOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('resize', resizeCanvas)
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId)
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
        className="fixed pointer-events-none z-[10000] rounded-full transition-[width,height,border-color,background-color,box-shadow] duration-200 ease-out border"
        style={{
          width: isHovered ? '52px' : '30px',
          height: isHovered ? '52px' : '30px',
          borderColor: isHovered ? 'transparent' : 'rgba(248, 250, 252, 0.4)',
          backgroundColor: isHovered ? hoverColor : 'transparent',
          left: 0,
          top: 0,
          transform: `translate3d(${ringRef.current.x}px, ${ringRef.current.y}px, 0)`,
          marginLeft: isHovered ? '-26px' : '-15px',
          marginTop: isHovered ? '-26px' : '-15px',
          boxShadow: isHovered ? `0 0 18px ${hoverColor}` : 'none',
        }}
      />
    </>
  )
}
