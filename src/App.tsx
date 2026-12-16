import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'motion/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Boot from './os/Boot'
import Section from './os/Section'
import Footer from './os/Footer'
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
  const { scrollY, scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0])
  const heroY = useTransform(scrollY, [0, 420], [0, -110])
  const [booting, setBooting] = useState(true)
  const [wins, setWins] = useState<Win[]>([])
  const [sakura, setSakura] = useState(() => { try { return localStorage.getItem('theme') === 'sakura' } catch { return false } })

  useEffect(() => {
    document.documentElement.dataset.theme = sakura ? 'sakura' : 'plum'
    try { localStorage.setItem('theme', sakura ? 'sakura' : 'plum') } catch { /* storage blocked */ }
  }, [sakura])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 })
    return () => lenis.destroy()
  }, [])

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
      <main className="relative min-h-full">
        <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="blob -left-[15vmax] -top-[20vmax]" style={{ background: 'radial-gradient(closest-side, var(--blob1), transparent)' }} />
          <div className="blob -bottom-[25vmax] -right-[15vmax]" style={{ background: 'radial-gradient(closest-side, var(--blob2), transparent)', animationDelay: '-9s' }} />
          <div className="blob left-[30%] top-[35%]" style={{ background: 'radial-gradient(closest-side, var(--blob3), transparent)', animationDelay: '-17s' }} />
          <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_42%_34%_at_50%_46%,transparent_60%,black)]">{stars.map((s, i) => <span key={i} className="twinkle absolute size-[3px] rounded-full bg-[var(--lav)]" style={{ left: s.x + '%', top: s.y + '%', animationDelay: s.d + 's' }} />)}</div>
        </div>

        <header className="glass fixed inset-x-0 top-0 z-[500] flex h-9 items-center justify-between border-x-0 border-t-0 px-4 text-xs">
          <span>✿ <b>NavyaOS</b></span>
          <div className="flex items-center gap-4">
            <a className="hover:text-[var(--pink)]" href={me.github} target="_blank" rel="noreferrer">github</a>
            <a className="hover:text-[var(--pink)]" href={me.linkedin} target="_blank" rel="noreferrer">linkedin</a>
            <Clock />
            <button onClick={() => setSakura(!sakura)} aria-label="Toggle theme" className="text-base">{sakura ? '☾' : '☀'}</button>
          </div>
        </header>
        <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-9 z-[500] h-0.5 origin-left bg-gradient-to-r from-[var(--lav)] via-[var(--pink)] to-[var(--gold)]" />

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative flex min-h-svh flex-col">
        <motion.section initial="hide" animate={booting ? 'hide' : 'show'}
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
          className="flex flex-1 flex-col items-center justify-center pb-10 pl-16 pr-6 pt-24 text-center md:px-28">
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
        <motion.p animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="pb-8 text-center text-[11px] text-[var(--muted)]">scroll ↓</motion.p>
        </motion.div>

        {!booting && <div className="relative pb-10 pl-16 pr-3 md:px-32">
          {(['about', 'projects', 'experience', 'skills', 'wins', 'contact'] as AppId[]).map(id => (
            <Section key={id}>{renderApp(id, open)}</Section>
          ))}
          <Footer />
        </div>}

        <nav aria-label="Apps" className="fixed left-1.5 top-14 z-[5] flex flex-col gap-1.5 md:left-4 md:gap-1">
          {apps.map(a => (
            <motion.button key={a.id} onClick={() => open(a.id)} aria-label={a.label} title={a.label}
              whileHover={{ scale: 1.1, x: 4 }} whileTap={{ scale: 0.92 }}
              className="relative grid size-11 place-items-center rounded-xl text-[11px] transition-colors hover:bg-[var(--line)] max-md:glass md:flex md:h-auto md:w-24 md:flex-col md:items-center md:gap-0.5 md:p-1.5">
              <span className="text-xl md:text-3xl">{a.emoji}</span><span className="hidden md:block">{a.label}</span>
              {wins.some(w => w.id === a.id) && <span className="absolute right-1 top-1 size-1.5 rounded-full bg-[var(--pink)]" />}
            </motion.button>
          ))}
        </nav>
        <button onClick={() => open('resume')} aria-label="resume.pdf" className="fixed left-1.5 top-[415px] z-[5] flex w-11 flex-col items-center gap-0.5 rounded-xl p-2 md:left-auto md:right-3 md:top-12 md:w-auto text-[10px] text-[var(--muted)] transition hover:bg-[var(--line)] hover:text-[var(--text)]">
          <span className="text-xl md:text-2xl">📄</span><span className="hidden md:block">resume.pdf</span>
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
      </main>
      <AnimatePresence>{booting && <Boot onDone={done} />}</AnimatePresence>
    </MotionConfig>
  )
}
