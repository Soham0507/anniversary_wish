import { useEffect, useRef } from 'react'
// Canvas layer: mode "stars" = drifting gold motes, mode "confetti" = golden confetti fall.
export default function Sparkles({ mode = 'stars', className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, raf, dpr = Math.min(devicePixelRatio || 1, 2)
    const size = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    size(); addEventListener('resize', size)
    const gold = ['#d9b877', '#ecd9aa', '#b8923f', '#f4cfd0', '#c98f86']
    const n = mode === 'stars' ? (w < 640 ? 45 : 90) : (w < 640 ? 70 : 140)
    const mk = (top) => ({ x: Math.random() * w, y: top ? -10 - Math.random() * h : Math.random() * h, r: mode === 'stars' ? Math.random() * 1.6 + .3 : Math.random() * 5 + 3,
      vy: mode === 'stars' ? -(Math.random() * .25 + .05) : Math.random() * 1.2 + .7, vx: (Math.random() - .5) * (mode === 'stars' ? .15 : 1),
      t: Math.random() * 6, ts: Math.random() * .04 + .01, col: gold[(Math.random() * gold.length) | 0], rot: Math.random() * 6 })
    const ps = Array.from({ length: n }, () => mk(mode === 'confetti'))
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.t += p.ts; p.x += p.vx + (mode === 'confetti' ? Math.sin(p.t) * .6 : 0); p.y += p.vy; p.rot += .05
        if (p.y > h + 10) { Object.assign(p, mk(true), { y: -10 }) } if (p.y < -10 && mode === 'stars') p.y = h + 10
        ctx.globalAlpha = mode === 'stars' ? .35 + Math.sin(p.t) * .35 : .95
        ctx.fillStyle = p.col
        if (mode === 'stars') { ctx.shadowColor = '#d9b877'; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); ctx.shadowBlur = 0 }
        else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.t * 3)); ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore() }
      }
      if (!still) raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [mode])
  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
