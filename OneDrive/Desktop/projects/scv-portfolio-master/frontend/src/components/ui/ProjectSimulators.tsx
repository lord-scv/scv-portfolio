'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Send, Activity, Cpu } from 'lucide-react'
import { ArchitectureNode } from '@/data/portfolioData'
import { usePortfolio } from '@/context/PortfolioContext'
import { soundEngine } from '@/lib/soundEngine'

/* -------------------------------------------------------
 * Interactive Architecture Pipeline Diagram
 * ----------------------------------------------------- */
export function ArchitectureFlow({ nodes }: { nodes: ArchitectureNode[] }) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id || '')
  const activeNode = nodes.find((n) => n.id === selectedId) || nodes[0]

  return (
    <div className="rounded-xl border border-emerald-500/15 bg-black/60 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5" />
          System Architecture Pipeline
        </span>
        <span className="font-mono text-[9px] text-neutral-500">Click node to inspect</span>
      </div>

      {/* Pipeline Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative">
        {nodes.map((node, idx) => {
          const isSelected = node.id === activeNode?.id
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => {
                soundEngine.playClick()
                setSelectedId(node.id)
              }}
              className={`relative text-left p-3 rounded-xl border transition-all duration-200 ${
                isSelected
                  ? 'border-emerald-500/60 bg-emerald-500/15 shadow-[0_0_20px_rgba(var(--p-rgb),0.15)]'
                  : 'border-white/10 bg-neutral-950/70 hover:border-emerald-500/30'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[9px] text-emerald-400">0{idx + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="font-display text-xs font-bold text-white truncate">{node.label}</div>
              <div className="font-mono text-[10px] text-neutral-400 truncate mt-0.5">{node.tech}</div>
            </button>
          )
        })}
      </div>

      {/* Selected Node Detail */}
      {activeNode && (
        <div className="px-3.5 py-2.5 rounded-lg border border-emerald-500/15 bg-emerald-950/20 font-mono text-[11px] text-neutral-300 flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-emerald-400 font-bold shrink-0">[{activeNode.label}]</span>
          <span>{activeNode.detail}</span>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------
 * MuseAI Interactive Audio Spectrum Visualizer
 * ----------------------------------------------------- */
const PRESETS = [
  { name: 'Lo-Fi Synth', bpm: 88, energy: 0.65, baseHz: 220 },
  { name: 'Neural Ambient', bpm: 72, energy: 0.45, baseHz: 174 },
  { name: 'Cyber Bass', bpm: 124, energy: 0.92, baseHz: 110 },
]

export function MuseAiVisualizer() {
  const { phosphorMeta } = usePortfolio()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [playing, setPlaying] = useState(true)
  const [presetIdx, setPresetIdx] = useState(0)
  const preset = PRESETS[presetIdx]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId: number
    let phase = 0
    const bars = 36

    const render = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      if (playing) {
        phase += 0.045 * (preset.bpm / 90)
      }

      const barWidth = w / bars
      for (let i = 0; i < bars; i++) {
        const wave =
          Math.sin(phase * 1.4 + i * 0.38) * 0.45 +
          Math.cos(phase * 0.9 - i * 0.22) * 0.35 +
          0.55
        const amp = Math.max(0.12, Math.min(1, wave * preset.energy))
        const barH = amp * (h - 16)
        const x = i * barWidth + 2
        const y = h - barH - 6

        ctx.fillStyle = i % 3 === 0 ? phosphorMeta.brightHex : phosphorMeta.hex
        ctx.globalAlpha = playing ? 0.85 : 0.35
        ctx.fillRect(x, y, Math.max(2, barWidth - 4), barH)
      }
      ctx.globalAlpha = 1

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [playing, preset, phosphorMeta])

  const triggerPreviewChord = () => {
    soundEngine.playOpen()
    setPlaying((p) => !p)
  }

  return (
    <div className="rounded-xl border border-emerald-500/20 bg-black/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerPreviewChord}
            className="w-8 h-8 rounded-lg bg-emerald-500 text-black flex items-center justify-center hover:bg-emerald-400 transition-colors"
            aria-label={playing ? 'Pause spectrum' : 'Play spectrum'}
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <div>
            <div className="font-mono text-[11px] font-bold text-white">
              MuseAI Stem Spectrum Preview
            </div>
            <div className="font-mono text-[9px] text-emerald-400">
              {preset.name} · {preset.bpm} BPM · Latent Audio Synth
            </div>
          </div>
        </div>

        <div className="flex gap-1.5">
          {PRESETS.map((p, idx) => (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                soundEngine.playClick()
                setPresetIdx(idx)
              }}
              className={`px-2.5 py-1 rounded-md font-mono text-[9px] uppercase tracking-wider border transition-colors ${
                idx === presetIdx
                  ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                  : 'border-white/10 text-neutral-400 hover:text-white'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={560}
        height={88}
        className="w-full h-[88px] rounded-lg bg-neutral-950 border border-emerald-500/10"
      />
    </div>
  )
}

/* -------------------------------------------------------
 * Nexus Interactive WebSocket Packet Simulator
 * ----------------------------------------------------- */
interface PacketLog {
  id: number
  dir: 'OUT' | 'IN'
  payload: string
  latencyMs: number
}

export function NexusSocketSim() {
  const [message, setMessage] = useState('')
  const [latency, setLatency] = useState(11)
  const [logs, setLogs] = useState<PacketLog[]>([
    { id: 1, dir: 'IN', payload: '{"event":"presence:join","room":"general","peers":3}', latencyMs: 9 },
    { id: 2, dir: 'IN', payload: '{"event":"channel:sync","status":"connected","ack":true}', latencyMs: 12 },
  ])

  const sendPacket = (e: React.FormEvent) => {
    e.preventDefault()
    const text = message.trim() || 'ping:heartbeat'
    const simLatency = Math.floor(8 + Math.random() * 14)
    soundEngine.playKey()
    setLatency(simLatency)

    const outId = Date.now()
    setLogs((prev) => [
      ...prev.slice(-4),
      {
        id: outId,
        dir: 'OUT',
        payload: JSON.stringify({ event: 'msg:send', room: 'general', body: text }),
        latencyMs: simLatency,
      },
    ])
    setMessage('')

    setTimeout(() => {
      soundEngine.playClick()
      setLogs((prev) => [
        ...prev.slice(-4),
        {
          id: outId + 1,
          dir: 'IN',
          payload: JSON.stringify({ event: 'msg:broadcast', peerCount: 3, delivered: true, echo: text }),
          latencyMs: simLatency,
        },
      ])
    }, simLatency * 8)
  }

  return (
    <div className="rounded-xl border border-emerald-500/20 bg-black/70 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="font-mono text-[11px] font-bold text-white flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          Nexus WebSocket Frame Simulator
        </div>
        <span className="font-mono text-[10px] text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
          RTT {latency}ms · 3 PEERS ONLINE
        </span>
      </div>

      <div className="rounded-lg bg-neutral-950 border border-emerald-500/10 p-3 space-y-1.5 font-mono text-[10px] max-h-32 overflow-y-auto">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2">
            <span
              className={`px-1.5 py-0.5 rounded text-[8px] font-bold shrink-0 ${
                log.dir === 'OUT'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-white/10 text-neutral-300'
              }`}
            >
              {log.dir}
            </span>
            <span className="text-neutral-300 break-all">{log.payload}</span>
          </div>
        ))}
      </div>

      <form onSubmit={sendPacket} className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Send a test WebSocket frame..."
          className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-neutral-950 border border-emerald-500/20 text-white font-mono text-base sm:text-xs focus:outline-none focus:border-emerald-500 cursor-text"
        />
        <button
          type="submit"
          className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-[10px] font-bold tracking-wider inline-flex items-center gap-1.5 transition-colors"
        >
          <Send className="w-3 h-3" />
          EMIT
        </button>
      </form>
    </div>
  )
}
