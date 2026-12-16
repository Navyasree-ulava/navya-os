import { useRef, type ReactNode } from 'react'
import { motion, useInView } from 'motion/react'

// Content mounts while still below the fold, so the work of rendering it doesn't land mid-reveal.
export default function Section({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const near = useInView(ref, { once: true, margin: '0px 0px 500px 0px' })
  const seen = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  return (
    <motion.section ref={ref}
      initial={{ opacity: 0, y: 56 }}
      animate={seen ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`mx-auto mb-16 w-full max-w-4xl rounded-3xl border border-[var(--line)] bg-[var(--glass)] sm:mb-28 ${near ? '' : 'min-h-[50vh]'}`}>
      {near && children}
    </motion.section>
  )
}
