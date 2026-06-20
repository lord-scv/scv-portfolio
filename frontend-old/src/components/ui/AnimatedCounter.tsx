import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  duration?: number // in seconds
  suffix?: string
}

export function AnimatedCounter({ value, duration = 1.8, suffix = '' }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (!inView) return
    
    // Bypass animation if reduced motion is requested
    if (prefersReducedMotion) {
      setCount(value)
      return
    }

    let start = 0
    const end = value
    if (start === end) return

    const totalDurationMs = duration * 1000
    let animationFrameId: number
    const startTime = performance.now()

    const updateCount = (timestamp: number) => {
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / totalDurationMs, 1)
      
      // Easing function: easeOutQuad
      const easeProgress = progress * (2 - progress)
      
      const current = Math.floor(easeProgress * value)
      setCount(current)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount)
      }
    }

    animationFrameId = requestAnimationFrame(updateCount)

    return () => cancelAnimationFrame(animationFrameId)
  }, [value, duration, inView, prefersReducedMotion])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}
