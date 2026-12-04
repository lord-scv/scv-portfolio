'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, X, Send, ArrowUpRight } from 'lucide-react'
import { usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTIONS = [
  'Summarize his AI & CV projects',
  'Tell me about his internships',
  'FastAPI & Full-Stack skills?',
  'How can I contact Sai?',
]

export default function AskScvWidget() {
  const {
    assistantOpen,
    setAssistantOpen,
    assistantSeedPrompt,
    clearAssistantSeedPrompt,
    setActiveProjectSlug,
  } = usePortfolio()

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'assistant',
      content:
        "Hey! I'm Ask SCV — Sai's AI portfolio assistant. Ask me about TrackVision, DeepGuard, AskMate, his YuvaIntern & CodeAlpha internships, or his FastAPI / PyTorch / Full-Stack stack.",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(2)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading, assistantOpen])

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || loading) return

      soundEngine.playClick()
      const userMsg: ChatMessage = { id: idRef.current++, role: 'user', content: trimmed }
      const nextThread = [...messages, userMsg]
      setMessages(nextThread)
      setInput('')
      setLoading(true)

      try {
        const res = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: nextThread.map((m) => ({ role: m.role, content: m.content })),
          }),
        })
        const data = await res.json()
        const reply =
          data?.reply ||
          'Reach Sai directly at s.vukkalkar06@gmail.com for full details.'
        soundEngine.playSuccess()
        setMessages((prev) => [...prev, { id: idRef.current++, role: 'assistant', content: reply }])
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: idRef.current++,
            role: 'assistant',
            content: 'Connection hiccup. You can email Sai directly at s.vukkalkar06@gmail.com.',
          },
        ])
      } finally {
        setLoading(false)
      }
    },
    [loading, messages]
  )

  // Auto-dispatch seeded prompts from CRT Terminal / ProjectModal
  useEffect(() => {
    if (assistantOpen && assistantSeedPrompt) {
      const prompt = assistantSeedPrompt
      clearAssistantSeedPrompt()
      sendMessage(prompt)
    }
  }, [assistantOpen, assistantSeedPrompt, clearAssistantSeedPrompt, sendMessage])

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-5 sm:right-5 z-[95] flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {assistantOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto mb-3 w-full sm:w-[390px] max-h-[76dvh] rounded-2xl border border-emerald-500/30 bg-[#060907]/95 backdrop-blur-xl shadow-[0_0_45px_rgba(var(--p-rgb),0.22)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-emerald-500/15 flex items-center justify-between bg-emerald-950/20">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-mono text-xs font-bold text-white tracking-wide">
                    ASK SCV // AI
                  </div>
                  <div className="font-mono text-[9px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    PORTFOLIO &amp; RECRUITER AGENT
                  </div>
                </div>
              </div>
              <button
                onClick={() => setAssistantOpen(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Close Ask SCV"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Thread */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[220px]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-emerald-500 text-black font-medium'
                        : 'bg-neutral-950 border border-emerald-500/15 text-neutral-200 font-sans'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-xl px-3.5 py-2.5 bg-neutral-950 border border-emerald-500/15 font-mono text-[10px] text-emerald-400 animate-pulse">
                    Synthesizing response...
                  </div>
                </div>
              )}
            </div>

            {/* Quick Prompts & Deep Links */}
            <div className="px-3 py-2 border-t border-emerald-500/10 space-y-2 bg-black/50">
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => sendMessage(s)}
                    className="px-2 py-1 rounded-md border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-300 font-mono text-[9px] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-[9px] font-mono text-neutral-400">
                <button
                  type="button"
                  onClick={() => {
                    setAssistantOpen(false)
                    setActiveProjectSlug('trackvision')
                  }}
                  className="inline-flex items-center gap-0.5 hover:text-emerald-400 transition-colors"
                >
                  TrackVision <ArrowUpRight className="w-2.5 h-2.5" />
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => {
                    setAssistantOpen(false)
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="inline-flex items-center gap-0.5 hover:text-emerald-400 transition-colors"
                >
                  Contact <ArrowUpRight className="w-2.5 h-2.5" />
                </button>
                <span>·</span>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-emerald-400 transition-colors"
                >
                  Resume <ArrowUpRight className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendMessage(input)
              }}
              className="p-3 border-t border-emerald-500/15 flex items-center gap-2 bg-black"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, internships..."
                className="flex-1 min-w-0 bg-neutral-950 border border-emerald-500/20 rounded-xl px-3 py-2 text-base sm:text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-emerald-500 cursor-text"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black transition-colors"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <button
        onClick={() => {
          soundEngine.playOpen()
          setAssistantOpen(!assistantOpen)
        }}
        className="pointer-events-auto group flex items-center gap-2 px-4 py-3 rounded-full border border-emerald-500/40 bg-black/90 backdrop-blur-md text-emerald-300 hover:bg-emerald-500 hover:text-black font-mono text-xs font-bold tracking-wider shadow-[0_0_25px_rgba(var(--p-rgb),0.28)] transition-all duration-300"
      >
        <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
        <span>{assistantOpen ? 'CLOSE AI' : 'ASK SCV'}</span>
      </button>
    </div>
  )
}
