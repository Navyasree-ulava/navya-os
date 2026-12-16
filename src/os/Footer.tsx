import { motion } from 'motion/react'
import { me } from '../data'

export default function Footer() {
  return (
    <motion.footer initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-4xl pb-16 pt-2 text-center">
      <div aria-hidden className="flex justify-center gap-4 text-lg">
        {[0, 1, 2, 3, 4].map(i => (
          <motion.span key={i} animate={{ opacity: [0.15, 1, 0.15] }} transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity }}
            style={{ rotate: i % 2 ? 110 : 70, y: i % 2 ? 8 : 0 }}>🐾</motion.span>
        ))}
      </div>
      <p className="mt-6 font-serif text-3xl sm:text-4xl">thanks for <i className="text-[var(--pink)]">stopping by</i></p>
      <p className="mt-3 text-xs text-[var(--muted)]">
        made with{' '}
        <motion.span className="inline-block" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>💙</motion.span>
        , chai and a little cat supervision
      </p>
      <motion.button whileHover={{ y: -4 }} whileTap={{ scale: 0.95 }} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
        className="mt-6 rounded-full border border-[var(--line)] bg-[var(--glass)] px-4 py-2 text-[11px]">take me back up ↑</motion.button>
      <p className="mt-8 text-[10px] text-[var(--muted)]">© {new Date().getFullYear()} {me.name}</p>
    </motion.footer>
  )
}
