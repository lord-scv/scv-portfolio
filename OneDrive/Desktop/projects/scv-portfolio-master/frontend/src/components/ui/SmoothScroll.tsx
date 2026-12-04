'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.matchMedia('(max-width: 768px)').matches

    gsap.registerPlugin(ScrollTrigger)

    let lenis: Lenis | null = null
    let tickerCallback: ((time: number) => void) | null = null

    if (!isMobile && !prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })

      lenis.on('scroll', ScrollTrigger.update)

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(tickerCallback)
      gsap.ticker.lagSmoothing(0)
    }

    // GSAP ScrollTrigger Choreography for section headings & labels
    const ctx = gsap.context(() => {
      if (prefersReduced) return

      gsap.utils.toArray<HTMLElement>('.section-label').forEach((el) => {
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>('.section-heading').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        })
      })
    })

    return () => {
      ctx.revert()
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback)
      }
      lenis?.destroy()
    }
  }, [])

  return <>{children}</>
}
