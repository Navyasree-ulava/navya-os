import { useEffect, useRef, useState } from 'react'
import { me, projects, skills } from '../data'
import type { AppId } from '../apps'

type Line = { cmd?: string; out?: string }
const windows: AppId[] = ['about', 'projects', 'experience', 'skills', 'wins', 'contact', 'resume']

function run(raw: string, open: (id: AppId) => void): string {
  const [cmd = '', ...rest] = raw.trim().toLowerCase().split(/\s+/)
  const arg = rest.join(' ')
  if ((windows as string[]).includes(cmd)) { setTimeout(() => open(cmd as AppId), 250); return `opening ${cmd}...` }
  switch (cmd) {
    case '': return ''
    case 'help': return [
      'about        who i am', 'projects     things i have built', 'experience   where i have worked',
      'skills       my toolbox', 'wins         achievements', 'contact      say hello', 'resume       view my resume',
      'ls           list projects', 'open <name>  open a project (try: open prism)', 'whoami       the short version', 'clear        clean the screen',
      '', 'psst, there are a few hidden commands too',
    ].join('\n')
    case 'whoami': return `${me.name}\n${me.role}, ex-sde intern @ amazon`
    case 'ls': return projects.map(p => `${p.emoji}  ${p.id.padEnd(13)}${p.tagline}`).join('\n')
    case 'open': {
      const p = projects.find(p => p.id === arg)
      if (!p) return `open: no project called "${arg}". try ls`
      window.open(p.live ?? p.repo, '_blank', 'noopener')
      return `opening ${p.name} in a new tab...`
    }
    case 'neofetch': return skills.map(([g, l]) => `${g.padEnd(10)} ${l.join(', ')}`).join('\n')
    case 'sudo': return arg === 'hire navyasree' || arg === 'hire navya'
      ? `access granted ✨ excellent decision.\n→ ${me.email}`
      : 'nice try. the only sudo command here is: sudo hire navya'
    case 'meow': return '  /\\_/\\\n ( ^.^ )  meow. please hire my human.\n  > ^ <'
    case 'chai': return '   ( (\n    ) )\n ........\n |      |]  one cup of chai, compiled.\n \\      /\n  `----\''
    case 'rm': return 'the cat is watching you. i would not.'
    default: return `command not found: ${cmd}. try help`
  }
}

export default function Terminal({ open }: { open: (id: AppId) => void }) {
  const [lines, setLines] = useState<Line[]>([{ out: `welcome to NavyaOS ✿\ntype help, or click a command below.` }])
  const [val, setVal] = useState('')
  const hist = useRef<string[]>([])
  const pos = useRef(0)
  const end = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [lines])

  const exec = (c: string) => {
    if (c.trim()) hist.current.push(c)
    pos.current = hist.current.length
    setVal('')
    if (c.trim().toLowerCase() === 'clear') return setLines([])
    const out = run(c, open)
    setLines(l => [...l, { cmd: c }, { out }])
  }

  return (
    <div className="min-h-full p-4 text-[13px] leading-relaxed" onClick={() => !getSelection()?.toString() && input.current?.focus()}>
      {lines.map((l, i) => l.cmd !== undefined
        ? <p key={i} className="mt-2"><span className="text-[var(--pink)]">~ $</span> {l.cmd}</p>
        : <pre key={i} className="whitespace-pre-wrap break-words font-mono text-[var(--mint)]">{l.out}</pre>)}
      <form className="mt-2 flex items-center gap-2" onSubmit={e => { e.preventDefault(); exec(val) }}>
        <span className="text-[var(--pink)]">~ $</span>
        <input ref={input} value={val} onChange={e => setVal(e.target.value)} autoFocus={matchMedia('(pointer: fine)').matches}
          aria-label="Terminal input" spellCheck={false} autoCapitalize="off" autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-base caret-[var(--pink)] outline-none sm:text-[13px]"
          onKeyDown={e => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
            e.preventDefault()
            pos.current = Math.max(0, Math.min(hist.current.length, pos.current + (e.key === 'ArrowUp' ? -1 : 1)))
            setVal(hist.current[pos.current] ?? '')
          }} />
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        {['help', 'whoami', 'ls', 'neofetch', 'meow'].map(c => (
          <button key={c} onClick={() => exec(c)} className="rounded-full border border-[var(--line)] px-3 py-1 text-[11px] text-[var(--muted)] hover:border-[var(--pink)] hover:text-[var(--text)]">{c}</button>
        ))}
      </div>
      <div ref={end} />
    </div>
  )
}
