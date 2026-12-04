'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { ALL_PROJECTS } from '@/data/portfolioData'
import { PHOSPHOR_THEMES, PhosphorTheme, usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

const BOOT_SEQUENCE = [
  { cmd: 'whoami', output: 'Sai Chaitanya Vukkalkar — AI / ML & Software Engineering' },
  { cmd: 'locate', output: 'Hyderabad, India (B.Tech @ CMRCET)' },
  { cmd: 'experience', output: 'YuvaIntern (AI Research) · CodeAlpha (Java) · Coursera AI/ML' },
  { cmd: 'status', output: 'Applied AI, Computer Vision & Backend. Type "help" below.' },
]

interface TerminalEntry {
  id: number
  text: string
  kind: 'cmd' | 'output' | 'accent' | 'error'
}

const QUICK_CMDS = ['help', 'projects', 'skills', 'matrix', 'warp', 'theme amber', 'ask']

export default function CrtTerminal({ inView }: { inView: boolean }) {
  const { setPhosphor, setSoundEnabled, triggerWarp, askAssistant, setActiveProjectSlug, phosphorMeta } = usePortfolio()

  const [entries, setEntries] = useState<TerminalEntry[]>([])
  const [bootIndex, setBootIndex] = useState(0)
  const [bootTyped, setBootTyped] = useState('')
  const [bootDone, setBootDone] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [matrixMode, setMatrixMode] = useState(false)

  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null)
  const entryIdRef = useRef(1)

  const pushEntry = useCallback((text: string, kind: TerminalEntry['kind'] = 'output') => {
    const id = entryIdRef.current++
    setEntries((prev) => [...prev, { id, text, kind }])
  }, [])

  // Auto-boot typing effect on first view
  useEffect(() => {
    if (!inView || bootDone) return
    if (bootIndex >= BOOT_SEQUENCE.length) {
      setBootDone(true)
      return
    }

    const line = BOOT_SEQUENCE[bootIndex]
    let charIdx = 0
    let timeoutId: ReturnType<typeof setTimeout> | undefined

    const timer = setInterval(() => {
      if (charIdx <= line.cmd.length) {
        setBootTyped(line.cmd.slice(0, charIdx))
        charIdx++
      } else {
        clearInterval(timer)
        pushEntry(`$ ${line.cmd}`, 'cmd')
        setBootTyped('')
        timeoutId = setTimeout(() => {
          pushEntry(line.output, 'output')
          setBootIndex((prev) => prev + 1)
        }, 200)
      }
    }, 32)

    return () => {
      clearInterval(timer)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [inView, bootIndex, bootDone, pushEntry])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [entries, bootTyped, bootDone])

  // Matrix rain Easter egg canvas inside CRT
  useEffect(() => {
    if (!matrixMode) return
    const canvas = matrixCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const parent = canvas.parentElement
    canvas.width = parent?.clientWidth || 480
    canvas.height = parent?.clientHeight || 380

    const cols = Math.floor(canvas.width / 14)
    const drops = Array.from({ length: cols }, () => Math.random() * -20)
    const chars = '01SCVAI#MW*+='

    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(2, 2, 2, 0.16)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = phosphorMeta.brightHex
      ctx.font = '12px monospace'

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(text, i * 14, drops[i] * 14)
        if (drops[i] * 14 > canvas.height && Math.random() > 0.96) {
          drops[i] = 0
        }
        drops[i]++
      }
    }, 55)

    return () => clearInterval(interval)
  }, [matrixMode, phosphorMeta.brightHex])

  const executeCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim()
      if (!trimmed) return

      soundEngine.playClick()
      pushEntry(`$ ${trimmed}`, 'cmd')
      setHistory((prev) => [trimmed, ...prev.slice(0, 24)])
      setHistoryIdx(-1)

      const parts = trimmed.split(/\s+/)
      const cmd = parts[0].toLowerCase()
      const arg = parts.slice(1).join(' ').toLowerCase()

      switch (cmd) {
        case 'help':
          pushEntry('Available commands:', 'accent')
          pushEntry('  whoami       — Developer profile & academic summary')
          pushEntry('  projects     — List featured builds (or: open <slug>)')
          pushEntry('  skills       — Core AI/ML, Full-Stack & IoT stack')
          pushEntry('  theme <name> — emerald | amber | cyan | crimson')
          pushEntry('  warp         — Engage 3D HeroGalaxy hyperspace warp')
          pushEntry('  matrix       — Toggle CRT phosphor rain overlay')
          pushEntry('  sound on|off — Toggle Web Audio UI sound effects')
          pushEntry('  ask <query>  — Launch Ask SCV AI Assistant')
          pushEntry('  resume       — Open / download resume.pdf')
          pushEntry('  contact      — Jump to Contact section')
          pushEntry('  clear        — Clear terminal buffer')
          break

        case 'whoami':
        case 'about':
          pushEntry('Sai Chaitanya Vukkalkar · B.Tech @ CMRCET, Hyderabad', 'accent')
          pushEntry('Internships: YuvaIntern (AI Research Intern) & CodeAlpha (Java Intern).')
          pushEntry('Focus: Applied AI, RAG, Computer Vision (YOLOv8/ONNX), FastAPI & Full-Stack.')
          break

        case 'projects':
        case 'ls':
          pushEntry('Shipped builds (type "open <name>" to inspect):', 'accent')
          ALL_PROJECTS.forEach((p) => {
            pushEntry(`  [${p.slug}] ${p.title} (${p.category})`)
          })
          break

        case 'open': {
          if (!arg) {
            pushEntry('Usage: open <slug> (e.g. open museai, open nexus)', 'error')
            break
          }
          const match = ALL_PROJECTS.find(
            (p) => p.slug.includes(arg) || p.title.toLowerCase().includes(arg)
          )
          if (match) {
            pushEntry(`Opening case study: ${match.title}...`, 'accent')
            setActiveProjectSlug(match.slug)
          } else {
            pushEntry(`Project "${arg}" not found. Try "projects" to list slugs.`, 'error')
          }
          break
        }

        case 'skills':
          pushEntry('Languages : Python, Java, SQL, JavaScript, TypeScript, HTML/CSS', 'accent')
          pushEntry('AI / ML   : RAG, NLP, Computer Vision, TensorFlow, PyTorch, scikit-learn, OpenCV, YOLOv8, NumPy')
          pushEntry('Web/Tools : FastAPI, Django, Flask, React, Next.js, Node.js, Express, MongoDB, MySQL, Git, Vercel')
          break

        case 'theme': {
          const valid = Object.keys(PHOSPHOR_THEMES) as PhosphorTheme[]
          if (!arg) {
            pushEntry(`Current theme: ${phosphorMeta.label}. Options: ${valid.join(', ')}`, 'accent')
          } else if (valid.includes(arg as PhosphorTheme)) {
            setPhosphor(arg as PhosphorTheme)
            pushEntry(`CRT phosphor switched to ${PHOSPHOR_THEMES[arg as PhosphorTheme].label}.`, 'accent')
          } else {
            pushEntry(`Unknown theme "${arg}". Use: ${valid.join(' | ')}`, 'error')
          }
          break
        }

        case 'warp':
          triggerWarp()
          pushEntry('Engaging WebGL HeroGalaxy hyperspace warp...', 'accent')
          document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
          break

        case 'matrix':
          setMatrixMode((prev) => {
            const next = !prev
            pushEntry(next ? 'Matrix phosphor rain: ACTIVE' : 'Matrix phosphor rain: OFF', 'accent')
            return next
          })
          break

        case 'sound':
          if (arg === 'on') {
            setSoundEnabled(true)
            pushEntry('Web Audio UI SFX enabled.', 'accent')
          } else if (arg === 'off') {
            setSoundEnabled(false)
            pushEntry('Web Audio UI SFX muted.', 'accent')
          } else {
            pushEntry('Usage: sound on | sound off', 'error')
          }
          break

        case 'ask':
          pushEntry(arg ? `Routing "${arg}" to Ask SCV AI...` : 'Opening Ask SCV AI Assistant...', 'accent')
          askAssistant(arg || undefined)
          break

        case 'resume':
          pushEntry('Opening resume.pdf...', 'accent')
          window.open('/resume.pdf', '_blank', 'noopener,noreferrer')
          break

        case 'contact':
          pushEntry('Email: s.vukkalkar06@gmail.com | GitHub: github.com/lord-scv', 'accent')
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          break

        case 'clear':
          setEntries([])
          break

        default:
          pushEntry(`Command not found: "${cmd}". Type "help" for available commands.`, 'error')
      }
    },
    [askAssistant, phosphorMeta.label, pushEntry, setActiveProjectSlug, setPhosphor, setSoundEnabled, triggerWarp]
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      executeCommand(inputValue)
      setInputValue('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length > 0) {
        const nextIdx = Math.min(history.length - 1, historyIdx + 1)
        setHistoryIdx(nextIdx)
        setInputValue(history[nextIdx])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1
        setHistoryIdx(nextIdx)
        setInputValue(history[nextIdx])
      } else {
        setHistoryIdx(-1)
        setInputValue('')
      }
    } else if (e.key.length === 1) {
      soundEngine.playKey()
    }
  }

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="relative w-full h-full min-h-[340px] flex flex-col crt-screen rounded-xl text-emerald-400 font-mono p-3.5 sm:p-5 text-xs md:text-[13px] border border-emerald-500/20 cursor-text"
    >
      {/* Matrix Easter Egg Layer */}
      {matrixMode && (
        <canvas
          ref={matrixCanvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none z-[1]"
        />
      )}

      {/* Window Titlebar */}
      <div className="relative z-10 flex items-center justify-between border-b border-emerald-500/15 pb-3 mb-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/40 border border-red-400/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40 border border-yellow-400/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40 border border-emerald-400/50" />
          <span className="text-[10px] text-emerald-400/80 ml-2 tracking-wider">
            SAI@PORTFOLIO:~ [INTERACTIVE]
          </span>
        </div>
        <span className="text-[9px] uppercase tracking-widest text-emerald-500/70">
          {bootDone ? 'SHELL READY' : 'BOOTING...'}
        </span>
      </div>

      {/* Terminal Output Stream */}
      <div
        ref={scrollRef}
        className="relative z-10 flex-1 overflow-y-auto space-y-2 scrollbar-none pr-1"
      >
        {entries.map((entry) => (
          <div
            key={entry.id}
            className={`whitespace-pre-wrap break-words leading-relaxed ${
              entry.kind === 'cmd'
                ? 'text-emerald-300 font-semibold'
                : entry.kind === 'accent'
                  ? 'text-emerald-400 pl-3 border-l border-emerald-500/40'
                  : entry.kind === 'error'
                    ? 'text-red-400 pl-3 border-l border-red-500/40'
                    : 'text-neutral-300 pl-3 border-l border-emerald-500/15'
            }`}
          >
            {entry.text}
          </div>
        ))}

        {!bootDone && bootIndex < BOOT_SEQUENCE.length && (
          <div className="text-emerald-300 font-semibold flex items-center gap-1">
            <span>$ {bootTyped}</span>
            <span className="w-1.5 h-3.5 bg-emerald-400 animate-pulse" />
          </div>
        )}

        {bootDone && (
          <div className="flex items-center gap-2 pt-1">
            <span className="text-emerald-400 font-bold shrink-0">sai@scv:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help'..."
              aria-label="Interactive CRT terminal input"
              spellCheck={false}
              autoComplete="off"
              className="w-full bg-transparent text-white placeholder:text-neutral-600 focus:outline-none font-mono text-base sm:text-xs md:text-[13px] cursor-text"
            />
          </div>
        )}
      </div>

      {/* Quick Command Chips */}
      <div className="relative z-10 pt-3 mt-3 border-t border-emerald-500/10 flex flex-wrap gap-1.5">
        {QUICK_CMDS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              if (!bootDone) setBootDone(true)
              executeCommand(q)
              inputRef.current?.focus()
            }}
            className="px-2 py-1 rounded-md border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/20 hover:border-emerald-500/50 text-emerald-300 font-mono text-[9px] tracking-wider transition-colors"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}
