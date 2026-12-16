import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Boot from './os/Boot'
import Dock from './os/Dock'
import Window from './os/Window'
import Cat from './os/Cat'
import Sparkles from './os/Sparkles'
import { apps, renderApp, type AppDef, type AppId } from './apps'
import { me } from './data'

type Win = { id: AppId; z: number; min: boolean; max: boolean }
const resumeApp: AppDef = { id: 'resume', label: 'resume.pdf', emoji: '📄', title: 'resume.pdf', w: 760, h: 700 }
const all = [...apps, resumeApp]
let zTop = 10

function useMobile() {
  const q = '(max-width: 767px)'
  const [m, setM] = useState(() => matchMedia(q).matches)
  useEffect(() => {
    const mq = matchMedia(q), f = () => setM(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return m
}

function Clock() {
  const [t, setT] = useState(new Date())
  useEffect(() => { const i = setInterval(() => setT(new Date()), 10000); return () => clearInterval(i) }, [])
  return <span>{t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
}

const stars = Array.from({ length: 45 }, (_, i) => ({ x: (i * 61.8) % 100, y: (i * 37.3) % 100, d: (i % 7) * 0.5 }))

export default function App() {
  const mobile = useMobile()
  const [booting, setBooting] = useState(true)
  const [wins, setWins] = useState<Win[]>([])
  const [sakura, setSakura] = useState(() => { try { return localStorage.getItem('theme') === 'sakura' } catch { return false } })

  useEffect(() => {
    document.documentElement.dataset.theme = sakura ? 'sakura' : 'plum'
    try { localStorage.setItem('theme', sakura ? 'sakura' : 'plum') } catch { /* storage blocked */ }
  }, [sakura])

  const done = useCallback(() => setBooting(false), [])
  const open = useCallback((id: AppId) => setWins(ws => {
    const z = ++zTop
    return ws.some(w => w.id === id)
      ? ws.map(w => w.id === id ? { ...w, z, min: false } : w)
      : [...ws, { id, z, min: false, max: false }]
  }), [])
  const patch = (id: AppId, p: Partial<Win>) => setWins(ws => ws.map(w => w.id === id ? { ...w, ...p } : w))
  const close = useCallback((id: AppId) => setWins(ws => ws.filter(w => w.id !== id)), [])

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const top = wins.filter(w => !w.min).sort((a, b) => b.z - a.z)[0]
      if (top) close(top.id)
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [wins, close])

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative h-full overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="blob -left-[15vmax] -top-[20vmax]" style={{ background: 'var(--blob1)' }} />
          <div className="blob -bottom-[25vmax] -right-[15vmax]" style={{ background: 'var(--blob2)', animationDelay: '-9s' }} />
          <div className="blob left-[30%] top-[35%]" style={{ background: 'var(--blob3)', animationDelay: '-17s' }} />
          <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_42%_34%_at_50%_46%,transparent_60%,black)]">{stars.map((s, i) => <span key={i} className="twinkle absolute size-[3px] rounded-full bg-[var(--lav)]" style={{ left: s.x + '%', top: s.y + '%', animationDelay: s.d + 's' }} />)}</div>
        </div>

        <header className="glass absolute inset-x-0 top-0 z-[500] flex h-9 items-center justify-between border-x-0 border-t-0 px-4 text-xs">
          <span>✿ <b>NavyaOS</b></span>
          <div className="flex items-center gap-4">
            <a className="hover:text-[var(--pink)]" href={me.github} target="_blank" rel="noreferrer">github</a>
            <a className="hover:text-[var(--pink)]" href={me.linkedin} target="_blank" rel="noreferrer">linkedin</a>
            <Clock />
            <button onClick={() => setSakura(!sakura)} aria-label="Toggle theme" className="text-base">{sakura ? '☾' : '☀'}</button>
          </div>
        </header>

        <motion.section initial="hide" animate={booting ? 'hide' : 'show'}
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-20 text-center">
          {[
            <p key="a" className="text-sm text-[var(--mint)]">~ $ whoami</p>,
            <h1 key="b" className="mt-2 font-serif text-6xl leading-[0.95] sm:text-8xl">
              hi, i'm <i className="bg-gradient-to-r from-[var(--lav)] via-[var(--pink)] to-[var(--gold)] bg-clip-text pr-2 text-transparent">{me.first}</i>
            </h1>,
            <p key="c" className="mt-4 text-sm text-[var(--muted)] sm:text-base">{me.role} · ex-sde intern @ amazon</p>,
            <div key="d" className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
              <button onClick={() => open('projects')} className="rounded-full bg-gradient-to-r from-[var(--lav)] to-[var(--pink)] px-5 py-2.5 font-semibold text-[var(--bg)] transition hover:scale-105">see my projects →</button>
              <button onClick={() => open('terminal')} className="glass rounded-full px-5 py-2.5 transition hover:scale-105">open terminal</button>
            </div>,
          ].map((el, i) => (
            <motion.div key={i} variants={{ hide: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } }}>{el}</motion.div>
          ))}
        </motion.section>

        {!mobile && <div className="absolute left-4 top-14 flex flex-col gap-3">
          {apps.filter(a => a.id !== 'terminal').map(a => (
            <button key={a.id} onClick={() => open(a.id)} className="flex w-24 flex-col items-center gap-1 rounded-xl p-2 text-[11px] transition hover:bg-[var(--line)]">
              <span className="text-3xl">{a.emoji}</span>{a.label}
            </button>
          ))}
        </div>}
        <button onClick={() => open('resume')} className="absolute right-3 top-12 flex flex-col items-center gap-0.5 rounded-xl p-2 text-[10px] text-[var(--muted)] transition hover:bg-[var(--line)] hover:text-[var(--text)]">
          <span className="text-2xl">📄</span>resume.pdf
        </button>

        <Cat />
        <Sparkles />
        <AnimatePresence>
          {wins.map((w, i) => {
            const a = all.find(x => x.id === w.id)!
            return (
              <Window key={w.id} title={a.title} index={i} z={w.z} width={a.w} height={a.h} mobile={mobile}
                minimized={w.min} maximized={w.max}
                onFocus={() => { if (w.z !== zTop) patch(w.id, { z: ++zTop }) }}
                onClose={() => close(w.id)} onMin={() => patch(w.id, { min: true })} onMax={() => patch(w.id, { max: !w.max })}>
                {renderApp(w.id, open)}
              </Window>
            )
          })}
        </AnimatePresence>

        <Dock apps={apps} mobile={mobile} open={wins.map(w => w.id)} onOpen={open} />
      </main>
      <AnimatePresence>{booting && <Boot onDone={done} />}</AnimatePresence>
    </MotionConfig>
  )
}
