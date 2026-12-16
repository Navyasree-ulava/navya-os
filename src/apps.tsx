import { useState, type ReactNode } from 'react'
import Terminal from './os/Terminal'
import { AnimatePresence, motion } from 'motion/react'
import { experience, me, projects, skills, wins, type Project } from './data'

export type AppId = 'terminal' | 'about' | 'experience' | 'projects' | 'skills' | 'wins' | 'contact' | 'resume'
export type AppDef = { id: AppId; label: string; emoji: string; title: string; w: number; h: number }

export const apps: AppDef[] = [
  { id: 'terminal', label: 'terminal', emoji: '💻', title: 'navya@os: ~', w: 680, h: 440 },
  { id: 'about', label: 'about', emoji: '🌸', title: 'about.md', w: 620, h: 540 },
  { id: 'projects', label: 'projects', emoji: '🚀', title: '~/projects', w: 900, h: 620 },
  { id: 'experience', label: 'experience', emoji: '💼', title: 'git log experience', w: 720, h: 540 },
  { id: 'skills', label: 'skills', emoji: '✨', title: 'neofetch', w: 720, h: 520 },
  { id: 'wins', label: 'wins', emoji: '🏆', title: '~/achievements', w: 680, h: 560 },
  { id: 'contact', label: 'contact', emoji: '💌', title: 'say-hello.sh', w: 520, h: 470 },
]

const h2 = 'font-serif text-4xl sm:text-5xl'
const chip = 'rounded-full border border-[var(--line)] bg-[var(--line)] px-2.5 py-1 text-[11px]'
const rise = (i: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.08 + i * 0.07 } })
const ext = { target: '_blank', rel: 'noreferrer' }

function About() {
  return (
    <div className="p-6 sm:p-8">
      <h2 className={h2}>a little <i className="text-[var(--pink)]">about me</i></h2>
      {me.bio.map((t, i) => <motion.p key={t} {...rise(i)} className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{t}</motion.p>)}
      <div className="mt-7 grid grid-cols-2 gap-3">
        {me.stats.map(([n, l], i) => (
          <motion.div key={l} {...rise(i + 3)} whileHover={{ y: -4 }} className="rounded-2xl border border-[var(--line)] bg-[var(--line)] p-4">
            <div className="font-serif text-4xl text-[var(--lav)]">{n}</div>
            <div className="mt-1 text-[11px] text-[var(--muted)]">{l}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ProjectDetail({ p, back }: { p: Project; back: () => void }) {
  return (
    <motion.div {...rise(0)} className="p-6 sm:p-8">
      <button onClick={back} className="text-xs text-[var(--mint)] hover:underline">← cd ..</button>
      <div className="mt-4 text-5xl">{p.emoji}</div>
      <h2 className={`${h2} mt-3`}>{p.name}</h2>
      <p className="mt-1 font-serif text-2xl italic text-[var(--pink)]">{p.tagline}</p>
      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{p.about}</p>
      <ul className="mt-5 space-y-2 text-sm">
        {p.points.map((t, i) => <motion.li key={t} {...rise(i + 1)} className="flex gap-2"><span className="text-[var(--gold)]">✦</span>{t}</motion.li>)}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">{p.stack.map(s => <span key={s} className={chip}>{s}</span>)}</div>
      <div className="mt-7 flex flex-wrap gap-3 text-sm">
        {p.live && <a {...ext} href={p.live} className="rounded-full bg-gradient-to-r from-[var(--lav)] to-[var(--pink)] px-5 py-2.5 font-semibold text-[var(--bg)] transition hover:scale-105">live demo ↗</a>}
        <a {...ext} href={p.repo} className="rounded-full border border-[var(--line)] px-5 py-2.5 transition hover:scale-105">source code ↗</a>
      </div>
    </motion.div>
  )
}

function Projects() {
  const [sel, setSel] = useState<Project | null>(null)
  if (sel) return <ProjectDetail key={sel.id} p={sel} back={() => setSel(null)} />
  return (
    <div className="p-6 sm:p-8">
      <h2 className={h2}>things i've <i className="text-[var(--pink)]">built</i></h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <AnimatePresence>
          {projects.map((p, i) => (
            <motion.button key={p.id} {...rise(i)} whileHover={{ y: -5 }} onClick={() => setSel(p)}
              className={`group rounded-2xl border border-[var(--line)] bg-[var(--line)] p-5 text-left transition-colors hover:border-[var(--pink)] ${i === 0 ? 'sm:col-span-2' : ''}`}>
              <div className="flex items-start justify-between">
                <span className="text-4xl transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">{p.emoji}</span>
                <span className="text-[10px] text-[var(--muted)]">{String(i + 1).padStart(2, '0')}{p.live && <span className="ml-2 text-[var(--mint)]">● live</span>}</span>
              </div>
              <h3 className="mt-3 font-serif text-3xl">{p.name}</h3>
              <p className="mt-1 text-xs text-[var(--muted)]">{p.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.slice(0, 4).map(s => <span key={s} className={chip}>{s}</span>)}</div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      <a {...ext} href={me.github + '?tab=repositories'} className="mt-6 inline-block text-xs text-[var(--mint)] hover:underline">ls -a → more on github ↗</a>
    </div>
  )
}

function Experience() {
  return (
    <div className="p-6 sm:p-8">
      <h2 className={h2}>{experience.company}, <i className="text-[var(--pink)]">summer '25</i></h2>
      <p className="mt-2 text-xs text-[var(--muted)]">{experience.role} · {experience.when} · {experience.where}</p>
      <div className="relative mt-7 space-y-5 pl-7">
        <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.1 }}
          className="absolute bottom-2 left-[6px] top-2 w-0.5 origin-top bg-gradient-to-b from-[var(--lav)] to-[var(--pink)]" />
        {experience.commits.map(([hash, kind, msg], i) => (
          <motion.div key={hash} {...rise(i + 1)} className="relative">
            <span className="absolute -left-7 top-1 size-3.5 rounded-full border-2 border-[var(--pink)] bg-[var(--bg)]" />
            <p className="text-[11px]"><span className="text-[var(--gold)]">commit {hash}</span> <span className="text-[var(--mint)]">({kind})</span></p>
            <p className="mt-1 text-sm leading-relaxed">{msg}</p>
          </motion.div>
        ))}
      </div>
      <a {...ext} href={experience.link} className="mt-7 inline-block text-xs text-[var(--mint)] hover:underline">view internship proof ↗</a>
    </div>
  )
}

function Skills() {
  return (
    <div className="grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
      <pre className="hidden self-center text-xs leading-tight text-[var(--pink)] sm:block">{`
      .--.
   .-(    ).
  (___.__)__)
     .  *  .
   *   ✿   .
     .  *
   navya@os`}</pre>
      <div>
        <h2 className={h2}>my <i className="text-[var(--pink)]">toolbox</i></h2>
        <div className="mt-5 space-y-5">
          {skills.map(([group, list], i) => (
            <motion.div key={group} {...rise(i)}>
              <p className="text-xs text-[var(--mint)]">{group}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {list.map(s => <motion.span key={s} whileHover={{ scale: 1.12, rotate: -3 }} className={chip}>{s}</motion.span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Wins() {
  return (
    <div className="p-6 sm:p-8">
      <h2 className={h2}>achievements <i className="text-[var(--pink)]">unlocked</i></h2>
      <div className="mt-6 space-y-3">
        {wins.map((w, i) => (
          <motion.div key={w.title} {...rise(i)} whileHover={{ x: 6 }} className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--line)] p-4">
            <span className="text-4xl">{w.emoji}</span>
            <div>
              <h3 className="text-sm font-semibold">{w.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{w.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Contact() {
  const links = [
    ['💌', 'email', me.email, 'mailto:' + me.email],
    ['🔗', 'linkedin', 'navya-sree-ulava', me.linkedin],
    ['🐙', 'github', 'Navyasree-ulava', me.github],
    ['🧩', 'leetcode', 'Navya_sree_12345', me.leetcode],
  ]
  return (
    <div className="p-6 sm:p-8">
      <h2 className={h2}>let's <i className="text-[var(--pink)]">talk</i></h2>
      <p className="mt-2 text-xs text-[var(--muted)]">roles, projects, or just to say hi.</p>
      <div className="mt-6 space-y-3">
        {links.map(([icon, label, value, href], i) => (
          <motion.a key={label} {...rise(i)} {...ext} href={href} className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--line)] p-4 transition-colors hover:border-[var(--pink)]">
            <span className="text-2xl">{icon}</span>
            <span className="min-w-0"><span className="block text-[11px] text-[var(--mint)]">{label}</span><span className="block truncate text-sm">{value}</span></span>
          </motion.a>
        ))}
      </div>
    </div>
  )
}

function Resume() {
  return (
    <div className="flex h-full flex-col">
      <iframe title="Resume" src={me.resume} className="hidden min-h-0 w-full flex-1 bg-white md:block" />
      <div className="flex justify-center gap-4 p-3 text-xs max-md:my-auto">
        <a {...ext} href={me.resume} className="text-[var(--mint)] hover:underline">open in new tab ↗</a>
        <a href={me.resume} download="Navyasree_Ulava_Resume.pdf" className="text-[var(--mint)] hover:underline">download ↓</a>
      </div>
    </div>
  )
}

export function renderApp(id: AppId, open: (id: AppId) => void): ReactNode {
  switch (id) {
    case 'terminal': return <Terminal open={open} />
    case 'about': return <About />
    case 'projects': return <Projects />
    case 'experience': return <Experience />
    case 'skills': return <Skills />
    case 'wins': return <Wins />
    case 'contact': return <Contact />
    case 'resume': return <Resume />
    default: return null
  }
}
