'use client'

import { useEffect, useRef } from 'react'

export default function GrainOverlay() {
  const filterRef = useRef<SVGFETurbulenceElement>(null)

  useEffect(() => {
    let frameId: number
    let seed = 0

    const updateGrain = () => {
      seed = (seed + 1) % 1000
      if (filterRef.current) {
        filterRef.current.setAttribute('seed', seed.toString())
      }
      frameId = requestAnimationFrame(updateGrain)
    }

    frameId = requestAnimationFrame(updateGrain)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <>
      <svg className="absolute w-0 h-0 hidden" aria-hidden="true">
        <filter id="noiseFilter">
          <feTurbulence
            ref={filterRef}
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.05 0" />
        </filter>
      </svg>
      <div
        className="fixed inset-0 pointer-events-none z-[9999] opacity-50"
        style={{
          filter: 'url(#noiseFilter)',
        }}
      />
    </>
  )
}
