import type { ReactNode } from 'react'

export type AppId = 'terminal' | 'about' | 'experience' | 'projects' | 'skills' | 'wins' | 'contact' | 'resume'
export type AppDef = { id: AppId; label: string; emoji: string; title: string; w: number; h: number }

export const apps: AppDef[] = [
  { id: 'terminal', label: 'terminal', emoji: '💻', title: 'navya@os: ~', w: 680, h: 440 },
  { id: 'about', label: 'about', emoji: '🌸', title: 'about.md', w: 620, h: 520 },
  { id: 'projects', label: 'projects', emoji: '🚀', title: '~/projects', w: 900, h: 600 },
  { id: 'experience', label: 'experience', emoji: '💼', title: 'git log experience', w: 720, h: 500 },
  { id: 'skills', label: 'skills', emoji: '✨', title: 'neofetch', w: 720, h: 500 },
  { id: 'wins', label: 'wins', emoji: '🏆', title: '~/achievements', w: 680, h: 540 },
  { id: 'contact', label: 'contact', emoji: '💌', title: 'say-hello.sh', w: 520, h: 440 },
]

export function renderApp(_id: AppId, _open: (id: AppId) => void): ReactNode {
  return <p className="p-6 text-sm">coming up</p>
}
