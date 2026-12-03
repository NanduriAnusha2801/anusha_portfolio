'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import MetricNumber from '@/components/case-study/MetricNumber'
import type { CaseMetric, CaseStudy } from '@/data/case-studies'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'

const EASE = [0.16, 1, 0.3, 1] as const

// Full class names, so Tailwind generates them
const COLUMNS: Record<number, string> = { 2: '', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

/**
 * Section 08: the measurable results as large counting numbers, each with a compact visual: a before/after bar for
 * a reduction (relative lengths only, since only the percentage is known), a ring for coverage, a ceiling marker for
 * "under" figures, or the things a count counts.
 */
export default function ResultsMetrics({ results }: { results: NonNullable<CaseStudy['results']> }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduceMotion = usePrefersReducedMotion()
  const animate = inView || reduceMotion

  return (
    <div ref={ref} className='flex flex-col gap-4'>
      <ul className={`grid gap-4 sm:grid-cols-2 ${COLUMNS[Math.min(results.metrics.length, 4)] ?? ''}`}>
        {results.metrics.map(metric => (
          <li key={metric.label} className='border-ea-ink/10 bg-ea-page flex flex-col rounded-[22px] border p-6 md:p-7'>
            <MetricNumber metric={metric} inView={animate} className='text-[clamp(2.5rem,4.2vw,3.5rem)]' />
            <p className='text-ea-ink mt-3 text-[14px] leading-snug font-medium'>{metric.label}</p>
            <div className='mt-auto pt-6'>
              <Visual metric={metric} play={animate} instant={reduceMotion} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Visual({ metric, play, instant }: { metric: CaseMetric; play: boolean; instant: boolean }) {
  const visual = metric.visual
  if (!visual) return null
  const transition = { duration: instant ? 0 : 1.4, ease: EASE, delay: instant ? 0 : 0.2 }

  if (visual.type === 'reduction') {
    const after = 100 - metric.value
    return (
      <div aria-hidden className='space-y-2.5'>
        {[
          { label: visual.before, width: 100, tone: 'bg-ea-ink/15' },
          { label: visual.after, width: after, tone: 'bg-ea-accent' }
        ].map(bar => (
          <div key={bar.label} className='grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-3'>
            <span className='text-ea-muted truncate text-[12px]'>{bar.label}</span>
            <span className='bg-ea-ink/5 h-2 overflow-hidden rounded-full'>
              <motion.span
                className={`block h-full rounded-full ${bar.tone}`}
                initial={{ width: 0 }}
                animate={{ width: play ? `${bar.width}%` : 0 }}
                transition={transition}
              />
            </span>
          </div>
        ))}
        <p className='text-ea-muted text-[11px]'>Relative length</p>
      </div>
    )
  }

  if (visual.type === 'ring') {
    const r = 26
    const c = 2 * Math.PI * r
    return (
      <svg aria-hidden viewBox='0 0 64 64' className='size-16 -rotate-90'>
        <circle cx='32' cy='32' r={r} fill='none' strokeWidth='6' className='stroke-ea-ink/8' />
        <motion.circle
          cx='32'
          cy='32'
          r={r}
          fill='none'
          strokeWidth='6'
          strokeLinecap='round'
          className='stroke-ea-accent'
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: play ? c * (1 - metric.value / 100) : c }}
          transition={transition}
        />
      </svg>
    )
  }

  if (visual.type === 'threshold') {
    // Only the ceiling is known, so the visual marks the ceiling and nothing more
    return (
      <div aria-hidden>
        <div className='relative h-2'>
          <motion.span
            className='bg-ea-accent/20 absolute inset-y-0 left-0 rounded-l-full'
            initial={{ width: 0 }}
            animate={{ width: play ? '100%' : 0 }}
            transition={transition}
          />
          <span className='bg-ea-accent absolute -top-1.5 right-0 h-5 w-0.5 rounded-full' />
        </div>
        <p className='text-ea-muted mt-2 flex justify-between text-[11px] tabular-nums'>
          <span>Under</span>
          <span className='text-ea-ink font-semibold'>
            {metric.value}
            {visual.unit}
          </span>
        </p>
      </div>
    )
  }

  return (
    <ul aria-label={metric.label} className='flex flex-wrap gap-1.5'>
      {visual.items.map(item => (
        <li key={item} className='bg-ea-paper text-ea-ink rounded-lg px-2.5 py-1.5 text-[12px] leading-none font-medium'>
          {item}
        </li>
      ))}
    </ul>
  )
}
