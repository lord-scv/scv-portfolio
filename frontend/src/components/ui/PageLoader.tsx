'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PageLoader() {
  const [progress, setProgress] = useState(0)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    const duration = 1800 // 1.8 seconds
    const intervalTime = 30
    const step = 100 / (duration / intervalTime)

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step
        if (next >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsDone(true), 400)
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
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black text-emerald-500 border-b border-emerald-500/20"
        >
          <div className="relative flex flex-col items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="80"
                className="stroke-neutral-900 fill-none"
                strokeWidth="3"
              />
              <circle
                cx="96"
                cy="96"
                r="80"
                className="stroke-emerald-500 fill-none"
                strokeWidth="3"
                strokeDasharray="502"
                strokeDashoffset={502 - (502 * progress) / 100}
                style={{
                  filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.7))',
                  transition: 'stroke-dashoffset 0.1s linear'
                }}
              />
            </svg>

            {/* Inner Content */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="font-display text-4xl font-bold tracking-widest text-emerald-400">
                SCV
              </span>
              <span className="font-mono text-xs mt-2 opacity-80 text-emerald-500">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#86efac]">
            <span className="animate-pulse">Loading WebGL Universe...</span>
            <span className="opacity-40">Sai Chaitanya Vukkalkar Portfolio v3.0</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
