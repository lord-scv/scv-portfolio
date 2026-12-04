'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PageLoader() {
  const [progress, setProgress] = useState(0)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    const alreadySeen = window.sessionStorage.getItem('scv-loader-seen') === '1'
    const duration = alreadySeen ? 280 : 750
    const intervalTime = 25
    const step = 100 / (duration / intervalTime)

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step
        if (next >= 100) {
          clearInterval(timer)
          window.sessionStorage.setItem('scv-loader-seen', '1')
          setTimeout(() => setIsDone(true), 120)
          return 100
        }
        return next
      })
    }, intervalTime)

    return () => clearInterval(timer)
  }, [])

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setIsDone(true)}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black text-emerald-500 border-b border-emerald-500/20 cursor-pointer"
        >
          <div className="relative flex flex-col items-center justify-center">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="66"
                className="stroke-neutral-900 fill-none"
                strokeWidth="3"
              />
              <circle
                cx="80"
                cy="80"
                r="66"
                className="stroke-emerald-500 fill-none"
                strokeWidth="3"
                strokeDasharray="415"
                strokeDashoffset={415 - (415 * progress) / 100}
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(var(--p-rgb), 0.7))',
                  transition: 'stroke-dashoffset 0.08s linear',
                }}
              />
            </svg>

            <div className="absolute flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-bold tracking-widest text-emerald-400">
                SCV
              </span>
              <span className="font-mono text-xs mt-1.5 opacity-80 text-emerald-500">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-1 font-mono text-[9px] uppercase tracking-[0.2em] text-emerald-300">
            <span className="animate-pulse">Initializing WebGL Universe...</span>
            <span className="opacity-45">Click anywhere to skip</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
