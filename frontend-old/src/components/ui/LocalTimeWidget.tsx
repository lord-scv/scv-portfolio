import { useState, useEffect } from 'react'

export default function LocalTimeWidget() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }
      setTime(new Date().toLocaleTimeString('en-US', options))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex flex-col justify-center h-full p-2">
      <div className="flex items-center gap-2 mb-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Hyderabad, India</span>
      </div>
      <div className="text-2xl font-mono font-medium text-emerald-400 select-none tracking-tight">{time}</div>
      <div className="text-[10px] text-neutral-500 mt-2 font-mono uppercase tracking-wider">Timezone (IST)</div>
    </div>
  )
}
