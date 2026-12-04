'use client'

const ROW_TOP = [
  'PYTHON',
  'FASTAPI',
  'YOLOV8 & DEEPSORT',
  'PYTORCH & TENSORFLOW',
  'ONNX RUNTIME WEB',
  'RAG & NLP',
  'DJANGO & FLASK',
  'REACT & NEXT.JS',
  'TYPESCRIPT & MONGODB',
]

const ROW_BOTTOM = [
  'YUVAINTERN AI RESEARCH',
  'CODEALPHA JAVA INTERN',
  'COURSERA AI & ML',
  'ASKMATE RAG',
  'TRACKVISION CV',
  'DEEPGUARD WASM',
  'GEOSLIDE ML',
  'TASKFLOW SOCKET.IO',
]

export default function KineticMarquee() {
  return (
    <div className="relative py-5 sm:py-8 bg-black border-y border-emerald-500/10 overflow-hidden select-none marquee-track">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="space-y-3">
        {/* Top Track */}
        <div className="flex w-max animate-marquee-left">
          {[...ROW_TOP, ...ROW_TOP].map((item, idx) => (
            <div key={`top-${idx}`} className="flex items-center">
              <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-neutral-300 hover:text-emerald-400 transition-colors px-6">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 shadow-[0_0_8px_rgba(var(--p-rgb),0.7)]" />
            </div>
          ))}
        </div>

        {/* Bottom Track */}
        <div className="flex w-max animate-marquee-right">
          {[...ROW_BOTTOM, ...ROW_BOTTOM].map((item, idx) => (
            <div key={`bot-${idx}`} className="flex items-center">
              <span className="font-display text-xs md:text-sm font-semibold tracking-[0.2em] text-emerald-400/70 px-6">
                {item}
              </span>
              <span className="text-emerald-500/40 font-mono text-xs">{'//'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
