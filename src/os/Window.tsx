import type { ReactNode } from 'react'
import { motion, useDragControls } from 'motion/react'

type Props = {
  title: string; index: number; z: number; minimized: boolean; mobile: boolean
  width: number; height: number; children: ReactNode
  maximized: boolean; onFocus: () => void; onClose: () => void; onMin: () => void; onMax: () => void
}

export default function Window(p: Props) {
  const drag = useDragControls()
  const full = p.mobile || p.maximized
  const w = Math.min(p.width, window.innerWidth - 32)
  const h = Math.min(p.height, window.innerHeight - 140)
  const left = Math.max(16, Math.min((window.innerWidth - w) / 2 + p.index * 28, window.innerWidth - w - 16))
  const top = Math.max(48, Math.min((window.innerHeight - h) / 2 - 20 + p.index * 24, window.innerHeight - h - 84))
  const btn = 'group/b grid size-6 place-items-center'
  const dot = 'grid size-3.5 place-items-center rounded-full text-[9px] leading-none text-transparent transition group-hover/b:text-black/70 group-hover/b:scale-110'

  return (
    <div className="pointer-events-none fixed inset-0" style={{ zIndex: p.z, visibility: p.minimized ? 'hidden' : 'visible', transition: p.minimized ? 'visibility 0s 0.25s' : undefined }}>
      <motion.div
        key={full ? 'full' : 'float'}
        role="dialog" aria-label={p.title}
        drag={!full} dragControls={drag} dragListener={false} dragMomentum={false}
        dragConstraints={{ left: -left - w + 120, right: window.innerWidth - left - 120, top: 40 - top, bottom: window.innerHeight - top - 120 }}
        dragElastic={0.08}
        onPointerDownCapture={p.onFocus}
        initial={{ opacity: 0, scale: 0.88 }}
        animate={p.minimized ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.16 } }}
        transition={{ type: 'spring', stiffness: 360, damping: 27 }}
        className="glass pointer-events-auto absolute flex flex-col overflow-hidden rounded-2xl shadow-2xl shadow-black/30"
        style={full
          ? { left: p.mobile ? 6 : 12, right: p.mobile ? 6 : 12, top: 42, bottom: 12 }
          : { left, top, width: w, height: h }}
      >
        <div onPointerDown={e => !full && drag.start(e)} onDoubleClick={p.onMax}
          className={`flex touch-none select-none items-center border-b border-[var(--line)] px-2 py-1.5 ${full ? '' : 'cursor-grab active:cursor-grabbing'}`}>
          <div className="flex" onPointerDown={e => e.stopPropagation()}>
            <button className={btn} onClick={p.onClose} aria-label="Close"><span className={`${dot} bg-[#ff7eaa]`}>×</span></button>
            <button className={btn} onClick={p.onMin} aria-label="Minimize"><span className={`${dot} bg-[#ffd27a]`}>−</span></button>
            {!p.mobile && <button className={btn} onClick={p.onMax} aria-label="Maximize"><span className={`${dot} bg-[#7fe3b5]`}>+</span></button>}
          </div>
          <span className="flex-1 pr-16 text-center text-xs text-[var(--muted)]">{p.title}</span>
        </div>
        <div data-lenis-prevent className="scroll-thin min-h-0 flex-1 overflow-y-auto overscroll-contain">{p.children}</div>
      </motion.div>
    </div>
  )
}
