'use client'

export default function GrainOverlay() {
  // Static ultra-lightweight SVG noise data-URI tile (zero per-frame CPU/GPU turbulence cost)
  const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")`

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[900] opacity-[0.045]"
      style={{
        backgroundImage: noiseSvg,
        backgroundRepeat: 'repeat',
        backgroundSize: '160px 160px',
      }}
    />
  )
}
