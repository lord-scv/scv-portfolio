'use client'

import { useEffect, useRef, useState } from 'react'
import { usePortfolio } from '@/context/PortfolioContext'

export default function DotMatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { phosphorMeta } = usePortfolio()
  const rgbRef = useRef(phosphorMeta.rgb)
  const [disabled, setDisabled] = useState(false)

  useEffect(() => {
    rgbRef.current = phosphorMeta.rgb
  }, [phosphorMeta.rgb])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches
    if (reduced || touch) {
      setDisabled(true)
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    const spacing = 38
    const radius = 175
    const mouse = { x: -1000, y: -1000 }
    const smoothMouse = { x: -1000, y: -1000 }
    let rafId: number | null = null

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }

    const draw = () => {
      const dxM = mouse.x - smoothMouse.x
      const dyM = mouse.y - smoothMouse.y
      smoothMouse.x += dxM * 0.22
      smoothMouse.y += dyM * 0.22

      ctx.clearRect(0, 0, width, height)

      if (smoothMouse.x > -500 && smoothMouse.y > -500) {
        const minCol = Math.max(0, Math.floor((smoothMouse.x - radius) / spacing))
        const maxCol = Math.min(Math.ceil(width / spacing), Math.ceil((smoothMouse.x + radius) / spacing))
        const minRow = Math.max(0, Math.floor((smoothMouse.y - radius) / spacing))
        const maxRow = Math.min(Math.ceil(height / spacing), Math.ceil((smoothMouse.y + radius) / spacing))
        const rgb = rgbRef.current

        for (let r = minRow; r <= maxRow; r++) {
          const y = r * spacing
          for (let c = minCol; c <= maxCol; c++) {
            const x = c * spacing
            const dx = x - smoothMouse.x
            const dy = y - smoothMouse.y
            const distSq = dx * dx + dy * dy
            if (distSq < radius * radius) {
              const t = 1 - Math.sqrt(distSq) / radius
              const alpha = 0.04 + t * t * 0.36
              const dotSize = 1 + t * 1.4
              ctx.fillStyle = `rgba(${rgb}, ${alpha})`
              ctx.beginPath()
              ctx.arc(x, y, dotSize, 0, Math.PI * 2)
              ctx.fill()
            }
          }
        }
      }

      // Auto-sleep rAF loop once converged so idle CPU/GPU usage is 0%
      if (Math.abs(dxM) > 0.3 || Math.abs(dyM) > 0.3) {
        rafId = requestAnimationFrame(draw)
      } else {
        rafId = null
      }
    }

    const wake = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(draw)
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      wake()
    }

    const onMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
      wake()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseleave', onMouseLeave)

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  if (disabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[15] opacity-45"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
