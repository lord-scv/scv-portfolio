import React, { useState, useRef, useEffect } from 'react'

export default function Terminal() {
  const [history, setHistory] = useState<string[]>([
    'Welcome to SCV Interactive Terminal v1.0.0',
    'Type "help" to see available commands.',
    ''
  ])
  const [input, setInput] = useState('')
  const terminalEndRef = useRef<HTMLDivElement>(null)

  const commands: Record<string, string> = {
    help: 'Available commands: about, projects, skills, contact, clear',
    about: 'Sai Chaitanya Vukkalkar - B.Tech CS Student at CMRCET. Shipped 12+ projects in AI/ML, fullstack dev, and IoT hardware.',
    projects: 'Featured Projects:\n- MuseAI (AI Music Generation)\n- GeoSlide (AI Landslide Prediction prediction app)\n- AskMate (NLP Chatbot)\n- Nexus (Real-time WebSockets)\nType "cat <project_name>" for details (e.g. cat geoslide).',
    skills: 'Languages: Python, Java, SQL, Embedded C, JS\nFrameworks: Django, Node.js, ML, NLP\nTools: Arduino, Git, Anaconda',
    contact: 'Email: s.vukkalkar06@gmail.com\nLinkedIn: sai-chaitanya-vukkalkar\nGitHub: lord-scv',
    clear: 'clear'
  }

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    let output = ''

    if (trimmed === 'clear') {
      setHistory([])
      return
    }

    if (trimmed in commands) {
      output = commands[trimmed]
    } else if (trimmed.startsWith('cat ')) {
      const proj = trimmed.split(' ')[1]
      if (proj === 'geoslide') {
        output = 'GeoSlide: Django ML web app predicting landslide conditions. Deployed to Vercel.'
      } else if (proj === 'museai') {
        output = 'MuseAI: AI-powered audio style transfer and synthesis rest service.'
      } else if (proj === 'askmate') {
        output = 'AskMate: NLP conversational bot classified intent handling queries.'
      } else {
        output = `Project "${proj}" not found. Try cat geoslide, cat museai, or cat askmate.`
      }
    } else if (trimmed === '') {
      output = ''
    } else {
      output = `Command not recognized: "${trimmed}". Type "help" for a list of commands.`
    }

    setHistory(prev => [...prev, `scv-portfolio@guest:~$ ${cmd}`, ...output.split('\n'), ''])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleCommand(input)
    setInput('')
  }

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  return (
    <div className="w-full rounded-lg border border-white/5 bg-black/60 backdrop-blur-md overflow-hidden font-mono text-[11px] text-neutral-300 shadow-xl flex flex-col h-[280px]">
      {/* Title Bar */}
      <div className="bg-white/5 border-b border-white/5 px-4 py-2 flex items-center justify-between">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <div className="text-[10px] text-neutral-500">guest@scv-terminal:~</div>
        <div className="w-8" />
      </div>

      {/* Terminal Screen */}
      <div className="p-4 overflow-y-auto flex-1 flex flex-col gap-1 select-text scrollbar-none">
        {history.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap leading-relaxed">
            {line.startsWith('scv-portfolio@guest:~$') ? (
              <span>
                <span className="text-emerald-500">scv-portfolio@guest</span>
                <span className="text-neutral-400">:</span>
                <span className="text-cyan-400">~$</span> {line.replace('scv-portfolio@guest:~$ ', '')}
              </span>
            ) : line.includes('Available commands') || line.includes('Welcome') ? (
              <span className="text-neutral-400">{line}</span>
            ) : (
              <span className="text-neutral-200">{line}</span>
            )}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Command Input Form */}
      <form onSubmit={handleSubmit} className="bg-white/5 border-t border-white/5 px-4 py-2 flex items-center">
        <span className="text-emerald-500 mr-2 flex-shrink-0">scv-portfolio@guest:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-neutral-200 focus:ring-0 caret-emerald-500 p-0 text-[11px]"
          placeholder='Type command...'
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>
    </div>
  )
}
