'use client'

import { useRef } from 'react'
import { useInView } from 'motion/react'
import CountingNumber from '@/components/ui/CountingNumber'
import type { Stat } from '@/data/stats'

type StatsSectionProps = {
  id: string
  title: string
  stats: Stat[]
}

/**
 * The Home page's quick statistics. Every number counts up together the first time the row scrolls into view,
 * and stays at its final value after that.
 */
export default function StatsSection({ id, title, stats }: StatsSectionProps) {
  const listRef = useRef<HTMLDListElement>(null)
  // once: the count plays a single time, never again on scrolling back
  const inView = useInView(listRef, { once: true, amount: 0.5 })
  return (
    // No visible heading: the cards open the section, and the title stays as its accessible name
    <section id={id} aria-label={title} className='page-container scroll-mt-8 py-4 md:py-6'>
      <dl
        ref={listRef}
        className='bg-ea-paper grid grid-cols-2 rounded-xl shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.06)] lg:grid-cols-4'
      >
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={[
              'flex flex-col-reverse justify-end gap-3 px-5 py-7 sm:px-7 md:py-9',
              // Hairlines between cells: a 2 × 2 grid below lg, one row of four from lg
              index % 2 === 1 ? 'border-ea-ink/10 border-l' : '',
              index >= 2 ? 'border-ea-ink/10 border-t lg:border-t-0' : '',
              index === 2 ? 'lg:border-l' : ''
            ].join(' ')}
          >
            <dt className='text-ea-muted text-[11px] font-semibold tracking-[0.2em] uppercase sm:text-xs'>
              {stat.label}
            </dt>
            <dd className='font-ea-display text-ea-accent text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-black tracking-[-0.03em]'>
              {/* Screen readers get the final value once, not every frame of the count */}
              <span className='sr-only'>
                {stat.value.toFixed(stat.decimals ?? 0)}
                {stat.suffix}
              </span>
              <span aria-hidden className='inline-flex items-baseline'>
                <CountingNumber target={stat.value} decimals={stat.decimals} autoStart={inView} />
                <span>{stat.suffix}</span>
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
