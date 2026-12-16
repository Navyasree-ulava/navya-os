import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'
import type { AppDef, AppId } from '../apps'

function Icon({ app, x, open, onClick, mobile }: { app: AppDef; x: MotionValue<number>; open: boolean; onClick: () => void; mobile: boolean }) {
  const ref = useRef<HTMLButtonElement>(null)
  const dist = useTransform(x, v => {
    const b = ref.current?.getBoundingClientRect()
    return b ? v - b.x - b.width / 2 : Infinity
  })
  const scale = useSpring(useTransform(dist, [-120, 0, 120], [1, 1.4, 1]), { stiffness: 300, damping: 20 })
  return (
    <motion.button ref={ref} onClick={onClick} style={{ scale: mobile ? 1 : scale }} whileTap={{ y: -8 }}
      aria-label={app.label} title={app.label}
      className="relative grid size-10 origin-bottom place-items-center rounded-xl bg-[var(--line)] text-xl sm:size-11">
      {app.emoji}
      {open && <span className="absolute -bottom-1 size-1 rounded-full bg-[var(--pink)]" />}
    </motion.button>
  )
}

export default function Dock({ apps, open, onOpen, mobile }: { apps: AppDef[]; open: AppId[]; onOpen: (id: AppId) => void; mobile: boolean }) {
  const x = useMotionValue(Infinity)
  return (
    <nav onMouseMove={e => x.set(e.clientX)} onMouseLeave={() => x.set(Infinity)}
      className="glass absolute bottom-3 left-1/2 z-[500] flex -translate-x-1/2 items-end gap-1.5 rounded-2xl p-2 sm:gap-2.5">
      {apps.map(a => <Icon key={a.id} app={a} x={x} mobile={mobile} open={open.includes(a.id)} onClick={() => onOpen(a.id)} />)}
    </nav>
  )
}
