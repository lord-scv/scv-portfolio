import { useState } from 'react'

export default function GitHubContributions() {
  const columns = 22
  const days = 7
  
  const getContributionLevel = (col: number, day: number) => {
    const key = col * 7 + day
    if (key % 11 === 0) return 4
    if (key % 7 === 0) return 3
    if (key % 5 === 0) return 2
    if (key % 3 === 0) return 1
    return 0
  }

  const getTooltipText = (col: number, day: number, level: number) => {
    const commits = level === 4 ? '12 commits' : level === 3 ? '6 commits' : level === 2 ? '3 commits' : level === 1 ? '1 commit' : '0 commits'
    const date = new Date()
    date.setDate(date.getDate() - ((columns - col) * 7 + (6 - day)))
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    
    let work = ''
    if (level === 4) work = ' · Shipped AskMate AI Chatbot NLP models'
    else if (level === 3 && col % 3 === 0) work = ' · Deployed GeoSlide Landslide predictor'
    else if (level === 2 && col % 2 === 0) work = ' · Programmed Arduino firmware'
    
    return `${commits} on ${dateStr}${work}`
  }

  const [hoveredCell, setHoveredCell] = useState<{ col: number; day: number } | null>(null)

  return (
    <div className="flex flex-col h-full justify-between p-2">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Git Contributions</h4>
          <span className="text-[10px] font-mono text-emerald-400 font-medium">1,248 commits this year</span>
        </div>

        {/* Heatmap Grid */}
        <div className="flex gap-[3.5px] overflow-x-auto pb-1 scrollbar-none justify-center">
          {Array.from({ length: columns }).map((_, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-[3.5px] shrink-0">
              {Array.from({ length: days }).map((_, dayIdx) => {
                const level = getContributionLevel(colIdx, dayIdx)
                const isHovered = hoveredCell?.col === colIdx && hoveredCell?.day === dayIdx
                
                const colors = [
                  'bg-neutral-900 border border-white/5',
                  'bg-emerald-950/60 border border-emerald-900/20',
                  'bg-emerald-800/80 border border-emerald-700/20',
                  'bg-emerald-600 border border-emerald-500/20',
                  'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]',
                ]

                return (
                  <div
                    key={dayIdx}
                    onMouseEnter={() => setHoveredCell({ col: colIdx, day: dayIdx })}
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`w-[8px] h-[8px] rounded-[1px] cursor-crosshair transition-all duration-150 ${colors[level]} ${isHovered ? 'scale-125 z-10 border-white/30' : ''}`}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Tooltip Info Bar */}
      <div className="text-[9px] font-mono text-neutral-400 min-h-[14px] flex items-center justify-center mt-3 border-t border-white/5 pt-2">
        {hoveredCell ? (
          <span className="text-emerald-400 transition-opacity duration-200">
            ⚡ {getTooltipText(hoveredCell.col, hoveredCell.day, getContributionLevel(hoveredCell.col, hoveredCell.day))}
          </span>
        ) : (
          <span className="text-neutral-500">Hover over the matrix nodes to inspect commit history</span>
        )}
      </div>
    </div>
  )
}
