'use client'

import { useEffect, useState, useRef } from 'react'

const TERMINAL_LINES = [
  { cmd: "whoami", output: "Sai Chaitanya Vukkalkar" },
  { cmd: "locate", output: "Hyderabad, Telangana, India" },
  { cmd: "education", output: "B.Tech CSE @ CMR College of Engineering & Technology" },
  { cmd: "projects", output: "12+ Shipped (Django REST, WebSockets, Three.js, Embedded C)" },
  { cmd: "skills", output: "Python, Java, Django, NLP, Machine Learning, WebSockets, Arduino" },
  { cmd: "status", output: "Seeking Internship 2026. Ready to build and scale." }
]

export default function CrtTerminal({ inView }: { inView: boolean }) {
  const [lines, setLines] = useState<Array<{ text: string; isCmd: boolean }>>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [currentTyped, setCurrentTyped] = useState("")
  const [isTypingCmd, setIsTypingCmd] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!inView) return

    if (currentLineIndex >= TERMINAL_LINES.length) return

    const line = TERMINAL_LINES[currentLineIndex]
    let timer: ReturnType<typeof setInterval> | undefined

    if (isTypingCmd) {
      let index = 0
      timer = setInterval(() => {
        if (index <= line.cmd.length) {
          setCurrentTyped("> " + line.cmd.slice(0, index))
          index++
        } else {
          if (timer) clearInterval(timer)
          setLines((prev) => [...prev, { text: "> " + line.cmd, isCmd: true }])
          setCurrentTyped("")
          setIsTypingCmd(false)
          
          setTimeout(() => {
            setLines((prev) => [...prev, { text: line.output, isCmd: false }])
            setCurrentLineIndex((prev) => prev + 1)
            setIsTypingCmd(true)
          }, 300)
        }
      }, 40)
    }

    return () => {
      if (timer) clearInterval(timer)
    }
  }, [inView, currentLineIndex, isTypingCmd])

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [lines, currentTyped])

  return (
    <div className="w-full h-full min-h-[300px] flex flex-col crt-screen rounded-xl text-emerald-500 font-mono p-6 text-xs md:text-sm select-none border border-emerald-500/20">
      <div className="flex items-center gap-1.5 border-b border-emerald-500/10 pb-3 mb-4 opacity-75">
        <div className="w-2.5 h-2.5 rounded-full bg-red-950/40 border border-red-900/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-950/40 border border-yellow-900/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-950/40 border border-emerald-900/50" />
        <span className="text-[10px] text-emerald-600/70 ml-2 tracking-wider">SAI@PORTFOLIO:~</span>
      </div>

      <div ref={containerRef} className="flex-1 overflow-y-auto space-y-3.5 scrollbar-none pr-2">
        {lines.map((line, idx) => (
          <div 
            key={idx} 
            className={`${line.isCmd ? 'text-emerald-400 font-semibold' : 'text-emerald-500/80 pl-3 border-l border-emerald-500/10'}`}
          >
            {line.text}
          </div>
        ))}
        {currentLineIndex < TERMINAL_LINES.length && (
          <div className="text-emerald-400 font-semibold flex items-center gap-0.5">
            {currentTyped}
            <span className="w-1.5 h-3.5 bg-emerald-500 animate-[pulse_1s_infinite]" />
          </div>
        )}
      </div>
    </div>
  )
}
