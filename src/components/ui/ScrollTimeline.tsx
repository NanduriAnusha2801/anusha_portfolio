'use client'

import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue
} from 'motion/react'

/**
 * A numbered vertical timeline whose line fills as the page scrolls, after Shadcn Studio's Timeline Component 07
 * (clevision on 21st.dev). Kept from the reference: the spring that smooths the line (stiffness 120, damping 20,
 * mass 0.5), the line drawn as segments that stop 28px short of each number, and the row's fade and rise.
 *
 * Adapted: the line is a light grey track that fills with coral up to a fixed point on screen, and each row (its
 * number and its content together) switches on exactly as the coral reaches its number, from faded to fully
 * visible, rather than on a separate trigger. Everything follows the scroll position, so scrolling back reverses it.
 * Under reduced motion the timeline is shown complete and still.
 */

export type TimelineItem = { id: string; content: ReactNode }

// Space between the line and each number, and how far the coral climbs while a row switches on (reference values
// where it has them)
const GAP = 28
const REVEAL = 80
// A row before it is reached: faded but still legible
const FADED = 0.35
// Where the coral tip sits on screen, as a share of the screen's height from the top
const TIP = 0.6

type Segment = { start: number; end: number }

export default function ScrollTimeline({ items, className = '' }: { items: TimelineItem[]; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const rowRefs = useRef<(HTMLLIElement | null)[]>([])
  const markerRefs = useRef<(HTMLDivElement | null)[]>([])
  const [segments, setSegments] = useState<Segment[]>([])
  const reduceMotion = useReducedMotion() ?? false

  // Measure where each number sits, and so the line segments between them
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const measure = () => {
      const top = list.getBoundingClientRect().top
      const next: Segment[] = []
      let from = 0
      items.forEach((_, i) => {
        const row = rowRefs.current[i]
        const marker = markerRefs.current[i]
        if (!row || !marker) return
        const markerTop = row.getBoundingClientRect().top - top
        next.push({ start: from, end: Math.max(from, markerTop - GAP) })
        from = markerTop + marker.getBoundingClientRect().height + GAP
      })
      setSegments(next)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [items])

  // The coral tip follows a fixed point on screen (60% down, where the reference's range ends), so every row
  // switches on at the same place as it scrolls up into view: pixels of line revealed from the top of the list
  const { scrollY } = useScroll()
  const lineEnd = segments.at(-1)?.end ?? 0
  const reached = useTransform(scrollY, () => {
    if (reduceMotion) return lineEnd
    // Also evaluated while rendering on the server, where nothing is measured yet
    if (typeof window === 'undefined' || !listRef.current) return 0
    const top = listRef.current.getBoundingClientRect().top
    return Math.min(lineEnd, Math.max(0, window.innerHeight * TIP - top))
  })
  const revealed = useSpring(reached, { stiffness: 120, damping: 20, mass: 0.5 })

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <ol ref={listRef} className='relative list-none'>
        {/* The line's lead-in above the first number */}
        <li aria-hidden className='h-12 sm:h-20' />
        {items.map((item, i) => (
          <TimelineRow
            key={item.id}
            index={i}
            isLast={i === items.length - 1}
            content={item.content}
            revealed={revealed}
            segment={segments[i]}
            still={reduceMotion}
            rowRef={el => {
              rowRefs.current[i] = el
            }}
            markerRef={el => {
              markerRefs.current[i] = el
            }}
          />
        ))}
        {segments.map((segment, i) => (
          <TimelineSegment key={i} segment={segment} revealed={revealed} />
        ))}
      </ol>
    </div>
  )
}

type TimelineRowProps = {
  index: number
  isLast: boolean
  content: ReactNode
  revealed: MotionValue<number>
  segment?: Segment
  still: boolean
  rowRef: Ref<HTMLLIElement>
  markerRef: Ref<HTMLDivElement>
}

function TimelineRow({ index, isLast, content, revealed, segment, still, rowRef, markerRef }: TimelineRowProps) {
  // 0 → 1 as the coral climbs the last stretch before this row's number
  const progress = useTransform(revealed, value => {
    if (still) return 1
    if (!segment) return 0
    const range = Math.min(REVEAL, Math.max(1, segment.end - segment.start))
    return Math.min(1, Math.max(0, (value - (segment.end - range)) / range))
  })
  const opacity = useTransform(progress, [0, 1], [FADED, 1])
  const y = useTransform(progress, [0, 1], [16, 0])
  const numberColor = useTransform(progress, [0, 1], ['rgba(31, 26, 23, 0.25)', 'rgba(232, 117, 90, 1)'])

  return (
    <li ref={rowRef} className={`relative ${isLast ? '' : 'pb-12 sm:pb-16'}`}>
      <motion.div
        ref={markerRef}
        aria-hidden
        style={{ color: numberColor, y: still ? 0 : y }}
        className='font-ea-display absolute left-6 -translate-x-1/2 text-lg leading-7 font-black tabular-nums sm:left-9 sm:text-xl'
      >
        {String(index + 1).padStart(2, '0')}
      </motion.div>
      <motion.div style={{ opacity, y: still ? 0 : y }} className='min-w-0 pl-14 sm:pl-20'>
        {content}
      </motion.div>
    </li>
  )
}

function TimelineSegment({ segment, revealed }: { segment: Segment; revealed: MotionValue<number> }) {
  const fill = useTransform(revealed, value => Math.min(Math.max(value - segment.start, 0), segment.end - segment.start))

  return (
    <li
      aria-hidden
      style={{ top: segment.start, height: segment.end - segment.start }}
      className='bg-ea-ink/10 absolute left-6 w-0.5 -translate-x-1/2 overflow-hidden rounded-full sm:left-9'
    >
      <motion.div style={{ height: fill }} className='bg-ea-accent absolute inset-x-0 top-0 rounded-full' />
    </li>
  )
}
