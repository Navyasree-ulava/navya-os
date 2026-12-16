import { useEffect, useRef, useState } from 'react'

// Original 16x14 pixel cat. o outline, b body, p pink.
const art = [
  '..o..........o..', '..oo........oo..', '..opo......opo..', '..oppoooooopppo.',
  '..obbbbbbbbbbbo.', '.obbbbbbbbbbbbbo', '.obbbbbbbbbbbbbo', '.obbbbbbbbbbbbbo',
  '.opbbbbbppbbbbpo', '.obbbbbbbbbbbbbo', '..obbbbbbbbbbbo.', '...ooooooooooo..',
]
const fill: Record<string, string> = { o: '#24406e', b: '#e3f0ff', p: '#7cc4ff' }

export default function Cat() {
  const ref = useRef<HTMLButtonElement>(null)
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [blink, setBlink] = useState(false)
  const [asleep, setAsleep] = useState(false)
  const [love, setLove] = useState(0)

  useEffect(() => {
    let idle = window.setTimeout(() => setAsleep(true), 15000)
    let open = 0
    const wake = () => { setAsleep(false); clearTimeout(idle); idle = window.setTimeout(() => setAsleep(true), 15000) }
    const move = (e: PointerEvent) => {
      wake()
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const c = (v: number) => Math.max(-1, Math.min(1, Math.round(v / 120)))
      const x = c(e.clientX - r.x - r.width / 2), y = c(e.clientY - r.y - r.height / 2)
      setLook(p => p.x === x && p.y === y ? p : { x, y })
    }
    const t = window.setInterval(() => { setBlink(true); open = window.setTimeout(() => setBlink(false), 160) }, 3800)
    window.addEventListener('pointermove', move)
    window.addEventListener('keydown', wake)
    return () => { clearTimeout(idle); clearTimeout(open); clearInterval(t); window.removeEventListener('pointermove', move); window.removeEventListener('keydown', wake) }
  }, [])

  const shut = blink || asleep
  return (
    <button ref={ref} aria-label="Pet the cat" onClick={() => { setAsleep(false); setLove(love + 1) }}
      className="fixed bottom-3 right-3 z-[5] w-16 transition-transform hover:-translate-y-1 md:bottom-5 md:right-6 md:w-24">
      {asleep && <span className="twinkle absolute -top-6 right-0 text-sm text-[var(--lav)]">z z z</span>}
      {love > 0 && <span key={love} className="heart pointer-events-none absolute -top-5 left-1/2 text-xl">💗</span>}
      <svg viewBox="0 0 17 12" shapeRendering="crispEdges" className="w-full drop-shadow-lg">
        {art.flatMap((row, y) => [...row].map((ch, x) => fill[ch] && <rect key={x + '-' + y} x={x} y={y} width="1.02" height="1.02" fill={fill[ch]} />))}
        {[5, 11].map(x => shut
          ? <rect key={x} x={x - 0.5} y={7} width="2" height="0.6" fill="#24406e" />
          : <rect key={x} x={x + look.x * 0.6} y={5.6 + look.y * 0.6} width="1.2" height="2" fill="#24406e" />)}
      </svg>
    </button>
  )
}
