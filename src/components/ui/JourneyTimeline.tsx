'use client'

// Adapted from Hyperiux Vault's Timeline (https://vault.hyperiux.com)
import { useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react'
import { gsap, ScrollTrigger, SplitText } from '@/lib/gsap'
import type { JourneyMilestone } from '@/data/about'
import './journey-timeline.css'

/**
 * A horizontal, scroll-driven journey timeline, after Hyperiux Vault's Timeline. Kept from the original: the
 * section pins while the page scrolls and the track slides sideways, a line draws across the track, each milestone
 * grows its stem and dot away from the line, and its text rises line by line from a mask (GSAP ScrollTrigger and
 * SplitText), with milestones alternating above and below the line.
 *
 * Adapted: it takes any number of milestones with free-text date ranges (no fixed seven slots or month/year
 * fields), places them from their own index, and works out every trigger from where things actually sit: the
 * line's tip travels at a fixed point on screen, and a milestone reveals exactly as the tip reaches it. The image
 * panel is dropped. Before the browser has measured, and on screens too short for two rows of text, it is a plain
 * stacked list; under reduced motion the track still follows the scroll but everything is shown at once.
 */

type JourneyTimelineProps = {
  id: string
  title: string
  periodLabel: string
  milestones: JourneyMilestone[]
}

// Two rows of milestone text need room: 640px tall on wider screens, more on narrow phones where the text wraps further
const HORIZONTAL_QUERY = '(min-width: 640px) and (min-height: 640px), (min-height: 780px)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
// Where the line's tip travels, as a share of the visible width
const TIP = 0.68

const subscribeTo = (query: string) => (onChange: () => void) => {
  const list = window.matchMedia(query)
  list.addEventListener('change', onChange)
  return () => list.removeEventListener('change', onChange)
}
const subscribeHorizontal = subscribeTo(HORIZONTAL_QUERY)
const subscribeReduced = subscribeTo(REDUCED_QUERY)

export default function JourneyTimeline(props: JourneyTimelineProps) {
  const horizontal = useSyncExternalStore(
    subscribeHorizontal,
    () => window.matchMedia(HORIZONTAL_QUERY).matches,
    () => false
  )
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  )

  return horizontal ? <HorizontalJourney {...props} reduced={reduced} /> : <StackedJourney {...props} />
}

/** One milestone's words; data-split marks what rises line by line */
function MilestoneText({ milestone }: { milestone: JourneyMilestone }) {
  return (
    <>
      <h3
        data-split
        className='text-ea-ink text-[clamp(1.3rem,2vw,1.85rem)] leading-tight font-medium tracking-[-0.01em]'
      >
        {milestone.period}
      </h3>
      <p data-split className='text-ea-ink mt-2.5 text-[15px] leading-snug font-semibold'>
        {milestone.role} <span className='text-ea-accent'>· {milestone.organization}</span>
      </p>
      <p data-split className='type-body mt-2 max-w-[44ch]'>
        {milestone.description}
      </p>
    </>
  )
}

function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={`${id}-title`} className='type-heading'>
      {title}
      <span className='text-ea-accent'>.</span>
    </h2>
  )
}

function HorizontalJourney({ id, title, periodLabel, milestones, reduced }: JourneyTimelineProps & { reduced: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    const track = trackRef.current
    const line = lineRef.current
    const fill = fillRef.current
    if (!section || !sticky || !track || !line || !fill) return

    let context: gsap.Context | undefined
    let disposed = false
    let resizeTimer = 0

    const build = () => {
      context?.revert()
      context = gsap.context(() => {
        const visibleWidth = sticky.clientWidth
        const distance = Math.max(0, track.scrollWidth - visibleWidth)
        // The section is as tall as the screen plus the sideways travel, so one pixel of scroll moves the track one pixel
        section.style.height = `${window.innerHeight + distance}px`
        const sectionTop = () => section.getBoundingClientRect().top + window.scrollY

        // 1. The track slides left while the section is pinned
        gsap.fromTo(
          track,
          { x: 0 },
          {
            x: -distance,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance}`, scrub: true }
          }
        )

        if (reduced) {
          gsap.set(fill, { scaleX: 1 })
          return
        }

        // 2. The line: its tip grows in from the left as the section arrives, reaching TIP on screen as the section
        // pins; while the track slides it carries on along the track, a little faster than the slide, so it reaches
        // the line's end just as the slide ends
        const lineLeft = (line.parentElement?.offsetLeft ?? 0) + line.offsetLeft
        const lineLength = line.offsetWidth
        const lineEnd = lineLeft + lineLength
        const tipLocal = Math.min(visibleWidth * TIP, lineEnd)
        const approach = window.innerHeight * 0.6
        const travel = Math.max(1, distance)
        const rate = (lineEnd - tipLocal) / travel
        const tipAt = (scroll: number, top: number) =>
          scroll >= top
            ? tipLocal + Math.min(scroll - top, travel) * rate
            : lineLeft + Math.max(0, (scroll - (top - approach)) / approach) * (tipLocal - lineLeft)
        // The scroll position at which the tip reaches a point on the track
        const scrollAt = (x: number, top: number) =>
          x <= tipLocal
            ? top - approach + (approach * Math.max(0, x - lineLeft)) / Math.max(1, tipLocal - lineLeft)
            : top + (x - tipLocal) / Math.max(rate, 1e-6)

        let top = sectionTop()
        const drawLine = (scroll: number) =>
          gsap.set(fill, { scaleX: Math.min(1, Math.max(0, (tipAt(scroll, top) - lineLeft) / lineLength)) })
        gsap.set(fill, { transformOrigin: 'left center' })
        drawLine(window.scrollY)
        ScrollTrigger.create({
          start: () => sectionTop() - approach,
          end: () => sectionTop() + distance,
          onRefresh: () => {
            top = sectionTop()
          },
          onUpdate: self => drawLine(self.scroll())
        })

        // 3. Each milestone: stem and dot grow away from the line, then its text rises line by line
        itemRefs.current.forEach(item => {
          if (!item) return
          const x = item.offsetLeft
          const isTop = item.dataset.side === 'top'
          const stem = item.querySelector('[data-stem]')
          const dot = item.querySelector('[data-dot]')
          const lines = [...item.querySelectorAll<HTMLElement>('[data-split]')].flatMap(
            element => SplitText.create(element, { type: 'lines', mask: 'lines' }).lines
          )

          gsap.set(stem, { scaleY: 0, transformOrigin: isTop ? 'center bottom' : 'center top' })
          gsap.set(dot, { scale: 0 })
          gsap.set(lines, { yPercent: 100 })

          const reveal = gsap
            .timeline({ defaults: { ease: 'none' } })
            .to(stem, { scaleY: 1, duration: 0.4 })
            .to(dot, { scale: 1, duration: 0.25 }, 0.3)
            .to(lines, { yPercent: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out' }, 0.15)

          // Every reveal finishes by the end of the slide, so the last milestone is always complete
          const range = () => {
            const top = sectionTop()
            const finish = top + distance
            const length = Math.min(window.innerHeight * 0.35, Math.max(80, distance * 0.5))
            const start = Math.min(scrollAt(x, top), finish - length)
            return { start, end: Math.min(start + length, finish) }
          }
          ScrollTrigger.create({
            animation: reveal,
            scrub: true,
            start: () => range().start,
            end: () => range().end
          })
        })
      }, section)
      ScrollTrigger.refresh()
    }

    // Split text only once the web fonts are in, so the line breaks are the real ones
    document.fonts.ready.then(() => {
      if (!disposed) build()
    })

    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(build, 200)
    }
    window.addEventListener('resize', onResize)

    return () => {
      disposed = true
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      context?.revert()
      section.style.height = ''
    }
  }, [reduced, milestones])

  return (
    <section ref={sectionRef} id={id} aria-labelledby={`${id}-title`} className='relative'>
      <div ref={stickyRef} className='sticky top-0 flex h-svh items-center overflow-hidden pt-6 pb-28 lg:pb-6'>
        <div
          ref={trackRef}
          className='journey-track relative h-full max-h-160 shrink-0'
          style={{ '--count': milestones.length } as CSSProperties}
        >
          {/* Title above the line, the period below it */}
          <div className='absolute top-0 left-(--pad) flex h-1/2 w-[calc(var(--start)-2*var(--pad))] items-start'>
            <SectionTitle id={id} title={title} />
          </div>
          <p className='type-subtitle absolute top-1/2 left-(--pad) pt-5'>
            {periodLabel}
          </p>

          {/* The line: a light track that fills with coral, between two end dots */}
          <div aria-hidden className='absolute top-1/2 right-(--pad) left-(--pad) flex -translate-y-1/2 items-center'>
            <span className='bg-ea-accent size-2.5 shrink-0 rounded-full' />
            <div ref={lineRef} className='bg-ea-ink/12 relative h-px flex-1'>
              <div ref={fillRef} className='bg-ea-accent absolute inset-0' />
            </div>
            <span className='bg-ea-ink/20 size-2.5 shrink-0 rounded-full' />
          </div>

          <ol>
            {milestones.map((milestone, index) => {
              const side = index % 2 === 0 ? 'top' : 'bottom'
              return (
                <li
                  key={milestone.id}
                  ref={element => {
                    itemRefs.current[index] = element
                  }}
                  className='journey-item'
                  data-side={side}
                  style={{ '--i': index } as CSSProperties}
                >
                  <span aria-hidden data-stem className='bg-ea-accent absolute top-0 bottom-0 left-0 w-px' />
                  <span
                    aria-hidden
                    data-dot
                    className={`bg-ea-accent absolute left-0 size-3 -translate-x-1/2 rounded-full ${
                      side === 'top' ? 'top-0' : 'bottom-0'
                    }`}
                  />
                  <div
                    className={`flex h-full flex-col pl-6 sm:pl-8 ${side === 'top' ? '-mt-1.5 justify-start' : 'justify-end pb-0'}`}
                  >
                    <MilestoneText milestone={milestone} />
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

/** The same milestones as a vertical list: before the browser measures, and on short screens */
function StackedJourney({ id, title, periodLabel, milestones }: JourneyTimelineProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className='page-container scroll-mt-8 py-10 md:py-14'>
      <SectionTitle id={id} title={title} />
      <p className='type-subtitle mt-2'>{periodLabel}</p>
      <ol className='border-ea-accent/40 mt-8 ml-1.5 space-y-10 border-l pl-8'>
        {milestones.map(milestone => (
          <li key={milestone.id} className='relative'>
            <span aria-hidden className='bg-ea-accent absolute top-2 -left-[calc(2rem+6.5px)] size-3 rounded-full' />
            <MilestoneText milestone={milestone} />
          </li>
        ))}
      </ol>
    </section>
  )
}
