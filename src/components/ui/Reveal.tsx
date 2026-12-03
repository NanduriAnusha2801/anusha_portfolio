'use client'

import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'

/**
 * Fades and lifts its content in the first time it scrolls into view (the "Contact with Globe" reveal: 0.8–1s on
 * an ease-out curve, staggered by `delay`). Under reduced motion the content is simply shown.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 14,
  className
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const reduceMotion = usePrefersReducedMotion()

  // Reduced motion: a plain wrapper, shown at once
  if (reduceMotion) return <div className={className}>{children}</div>

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
