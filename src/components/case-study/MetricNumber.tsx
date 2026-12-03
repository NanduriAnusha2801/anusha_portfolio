'use client'

import CountingNumber from '@/components/ui/CountingNumber'
import type { CaseMetric } from '@/data/case-studies'

// Module level, so the counter's start callback stays stable between renders
const COUNT = { duration: 1.8, ease: 'easeOut', type: 'tween' } as const

/**
 * A case study figure that counts up once it's in view: the prefix (e.g. "<"), the number, the suffix ("%", "ms").
 * Screen readers get the final value once, not every frame of the count.
 */
export default function MetricNumber({
  metric,
  inView,
  className = ''
}: {
  metric: CaseMetric
  inView: boolean
  className?: string
}) {
  const { value, prefix = '', suffix = '', decimals = 0 } = metric
  return (
    <span className={`font-ea-display text-ea-accent leading-none font-black tracking-[-0.03em] ${className}`}>
      <span className='sr-only'>
        {prefix}
        {value.toFixed(decimals)}
        {suffix}
      </span>
      <span aria-hidden className='inline-flex items-baseline tabular-nums'>
        {prefix && <span>{prefix}</span>}
        <CountingNumber target={value} decimals={decimals} autoStart={inView} transition={COUNT} />
        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  )
}
