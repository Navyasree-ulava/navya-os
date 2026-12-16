import { useEffect, useRef } from 'react'

export default function Sparkles() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lx = 0, ly = 0
    const move = (e: PointerEvent) => {
      const box = ref.current
      // spawn by distance travelled, so the trail is evenly spaced at any cursor speed
      if (!box || Math.hypot(e.clientX - lx, e.clientY - ly) < 26 || box.childElementCount > 40) return
      lx = e.clientX; ly = e.clientY
      const s = document.createElement('span')
      s.textContent = Math.random() > 0.5 ? '✦' : '✧'
      s.style.cssText = `position:absolute;left:0;top:0;will-change:transform,opacity;font-size:${8 + Math.random() * 7}px;color:var(--${['pink', 'lav', 'gold'][Math.floor(Math.random() * 3)]})`
      box.appendChild(s)
      const x = lx + 8, y = ly + 8
      s.animate([
        { opacity: 0, transform: `translate(${x}px,${y}px) scale(.5)` },
        { opacity: 0.85, offset: 0.2 },
        { opacity: 0, transform: `translate(${x + Math.random() * 24 - 12}px,${y + 26}px) rotate(80deg) scale(.3)` },
      ], { duration: 950, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = () => s.remove()
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[900] overflow-hidden" />
}
