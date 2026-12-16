import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const lines = ['mounting /projects', 'loading experience.log', 'warming up curiosity', 'brewing chai', 'waking up the cat']

export default function Boot({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (reduced) return onDone()
    const t = setTimeout(n > lines.length ? onDone : () => setN(n + 1), n === lines.length ? 800 : 380)
    return () => clearTimeout(t)
  }, [n, reduced, onDone])
  useEffect(() => {
    window.addEventListener('keydown', onDone)
    return () => window.removeEventListener('keydown', onDone)
  }, [onDone])

  return (
    <motion.div onClick={onDone} exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[1000] flex cursor-pointer flex-col items-center justify-center bg-[var(--bg)] p-6">
      <motion.h1 initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9 }} className="font-serif text-7xl sm:text-8xl">
        Navya<i className="text-[var(--pink)]">OS</i>
      </motion.h1>
      <div className="mt-8 h-36 w-72 text-sm">
        {lines.slice(0, n).map(l => (
          <motion.p key={l} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="py-0.5 text-[var(--muted)]">
            <span className="text-[var(--mint)]">[ ok ]</span> {l}
          </motion.p>
        ))}
      </div>
      <div className="h-1 w-72 overflow-hidden rounded-full bg-[var(--line)]">
        <motion.div className="h-full origin-left bg-gradient-to-r from-[var(--lav)] to-[var(--pink)]"
          animate={{ scaleX: Math.min(n / lines.length, 1) }} initial={{ scaleX: 0 }} />
      </div>
      <p className="mt-6 text-xs text-[var(--muted)]">click or press any key to skip</p>
    </motion.div>
  )
}
