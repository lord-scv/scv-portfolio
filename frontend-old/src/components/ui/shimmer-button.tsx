import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
function cn(...inputs: any[]) { return twMerge(clsx(inputs)) }

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
  className?: string
}

export default function ShimmerButton({
  children = 'Shimmer',
  className,
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex h-12 animate-[shimmer2_2.5s_infinite_linear] items-center justify-center rounded-md border border-green-500/30 bg-[linear-gradient(110deg,#16a34a,45%,#4ade80,55%,#16a34a)] bg-[length:200%_100%] px-6 font-medium text-white shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-slate-900',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
