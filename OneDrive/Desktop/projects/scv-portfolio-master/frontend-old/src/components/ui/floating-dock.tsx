import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'

export interface DockItem {
  href: string
  icon: React.ComponentType<{ className?: string }>
  label: string
}

export function FloatingDock({ items }: { items: DockItem[] }) {
  const mouseX = useMotionValue(Infinity)

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex h-16 items-end gap-4 rounded-2xl bg-neutral-950/60 border border-white/10 px-4 pb-3 backdrop-blur-md shadow-2xl"
    >
      {items.map((item, idx) => (
        <DockIcon key={idx} mouseX={mouseX} {...item} />
      ))}
    </motion.div>
  )
}

function DockIcon({
  mouseX,
  href,
  icon: Icon,
  label,
}: DockItem & { mouseX: any }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [isTooltipVisible, setIsTooltipVisible] = useState(false)

  // Track cursor distance from icon center
  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return val - bounds.x - bounds.width / 2
  })

  // Magnification scale mapping: 40px base, up to 70px on hover
  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 72, 40])
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 72, 40])

  const width = useSpring(widthTransform, { mass: 0.1, stiffness: 160, damping: 13 })
  const height = useSpring(heightTransform, { mass: 0.1, stiffness: 160, damping: 13 })

  return (
    <div className="relative">
      <motion.a
        ref={ref}
        href={href}
        style={{ width, height }}
        onMouseEnter={() => setIsTooltipVisible(true)}
        onMouseLeave={() => setIsTooltipVisible(false)}
        className="flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-colors shadow-inner"
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        download={href.endsWith('.pdf') ? true : undefined}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
      </motion.a>

      {/* Tooltip */}
      {isTooltipVisible && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-black/80 border border-white/10 text-[11px] font-mono text-white whitespace-nowrap pointer-events-none shadow-md z-50">
          {label}
        </div>
      )}
    </div>
  )
}
