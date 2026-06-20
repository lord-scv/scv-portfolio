import React from 'react'

const TECH_ITEMS = [
  'Python', 'Django', 'React', 'TypeScript', 'Node.js', 'Machine Learning', 
  'NLP', 'SQL & MySQL', 'Git & GitHub', 'Arduino', 'Embedded C', 'Vercel',
  'REST APIs', 'PyTorch', 'TensorFlow', 'Docker', 'HTML/CSS/JS'
]

export default function Marquee() {
  return (
    <div className="w-full bg-black border-y border-white/5 py-4 overflow-hidden relative select-none">
      {/* Gradients to fade edge points */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      
      <div className="flex w-max animate-marquee gap-8">
        {/* Double items for smooth wrap */}
        {TECH_ITEMS.concat(TECH_ITEMS).map((item, idx) => (
          <span 
            key={idx} 
            className="text-xs font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-3 whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            {item}
          </span>
        ))}
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  )
}
