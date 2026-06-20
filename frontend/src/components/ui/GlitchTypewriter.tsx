'use client'

import { useEffect, useState } from 'react'

const WORDS = [
  "AI Engineer",
  "Full-Stack Developer",
  "ML Researcher",
  "Problem Solver"
]

const GLITCH_CHARS = "$#@%&?*+=!<>[]{}XØÆ"

export default function GlitchTypewriter() {
  const [displayText, setDisplayText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [mode, setMode] = useState<'revealing' | 'holding' | 'glitching'>('revealing')

  useEffect(() => {
    const currentWord = WORDS[wordIndex]
    let intervalId: ReturnType<typeof setInterval> | undefined
    let timeoutId: ReturnType<typeof setTimeout> | undefined

    if (mode === 'revealing') {
      let charIndex = 0
      intervalId = setInterval(() => {
        if (charIndex <= currentWord.length) {
          setDisplayText(currentWord.slice(0, charIndex))
          charIndex++
        } else {
          if (intervalId) clearInterval(intervalId)
          setMode('holding')
        }
      }, 70)
    } else if (mode === 'holding') {
      timeoutId = setTimeout(() => {
        setMode('glitching')
      }, 2500)
    } else if (mode === 'glitching') {
      let iterations = 0
      const maxIterations = 10
      
      intervalId = setInterval(() => {
        if (iterations < maxIterations) {
          // Generate a glitched version of the current word
          const glitched = currentWord
            .split('')
            .map((char) => {
              if (char === ' ') return ' '
              return Math.random() > 0.4 
                ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] 
                : char
            })
            .join('')
          setDisplayText(glitched)
          iterations++
        } else {
          if (intervalId) clearInterval(intervalId)
          // Cycle to the next word and switch mode
          setWordIndex((prev) => (prev + 1) % WORDS.length)
          setMode('revealing')
        }
      }, 50)
    }

    return () => {
      if (intervalId) clearInterval(intervalId)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [wordIndex, mode])

  return (
    <span className="inline-flex items-center font-mono text-emerald-400 font-semibold select-none">
      {displayText}
      <span className="w-2 h-[1.1em] bg-emerald-500 ml-1.5 animate-[pulse_1s_infinite]" />
    </span>
  )
}
