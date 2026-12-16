import { useRef, type ReactNode } from 'react'
import { motion, useInView } from 'motion/react'

// Content mounts once it scrolls into view, so each app's own entrance animations play on arrival.
export default function Section({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.15 })
  return (
    <motion.section ref={ref}
      initial={{ opacity: 0, y: 90, scale: 0.94 }}
      animate={seen ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ type: 'spring', stiffness: 90, damping: 18 }}
      className={`glass mx-auto mb-16 w-full max-w-4xl rounded-3xl sm:mb-28 ${seen ? '' : 'min-h-[50vh]'}`}>
      {seen && children}
    </motion.section>
  )
}
