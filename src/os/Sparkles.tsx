import { useEffect, useRef } from 'react'

export default function Sparkles() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let last = 0
    const move = (e: PointerEvent) => {
      const box = ref.current
      if (!box || e.timeStamp - last < 55) return
      last = e.timeStamp
      const s = document.createElement('span')
      s.textContent = Math.random() > 0.5 ? '✦' : '✧'
      s.style.cssText = `position:absolute;left:${e.clientX + 8}px;top:${e.clientY + 8}px;font-size:${8 + Math.random() * 8}px;color:var(--${['pink', 'lav', 'gold'][Math.floor(Math.random() * 3)]})`
      box.appendChild(s)
      s.animate([{ opacity: 0.9, transform: 'none' }, { opacity: 0, transform: `translate(${Math.random() * 30 - 15}px,26px) rotate(90deg) scale(.3)` }], { duration: 750, easing: 'ease-out' })
        .onfinish = () => s.remove()
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[900] overflow-hidden" />
}
