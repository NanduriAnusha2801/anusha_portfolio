'use client'

// Adapted from Hyperiux Vault's Horizontal Feature Reveal (21st.dev/@hyperiux/components/horizontal-feature-reveal)
import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import ChapterVisual from '@/components/about/ChapterVisual'
import Reveal from '@/components/ui/Reveal'
import type { WhatIDoChapter } from '@/data/about'
import { gsap, ScrollTrigger, SplitText } from '@/lib/gsap'
import './what-i-do.css'

/**
 * What I Do as horizontal scroll storytelling, after Hyperiux's Horizontal Feature Reveal. Kept from the original:
 * vertical scroll drives a pinned, sideways-moving row of chapters, each a visual beside a large number, title and
 * text; the number rises character by character and the title and text rise line by line from masks (SplitText),
 * played forward and back as they are reached; the visual parallaxes in sideways; and below desktop it is a plain
 * vertical stack.
 *
 * Adapted: every trigger is worked out from where each chapter actually sits (the original hard-codes scroll
 * percentages per item); the parallax is subtle; the section introduction sits above the pinned row; under reduced
 * motion the row still follows the scroll but everything is shown at once.
 */

type WhatIDoProps = {
  id: string
  label: string
  heading: string
  intro: string
  chapters: WhatIDoChapter[]
}

// The reference's desktop breakpoint (1025px), and enough height for a chapter card
const HORIZONTAL_QUERY = '(min-width: 1025px) and (min-height: 640px)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
// How far, as a share of its width, the visual slides while its chapter moves in
const PARALLAX = 8

const subscribeTo = (query: string) => (onChange: () => void) => {
  const list = window.matchMedia(query)
  list.addEventListener('change', onChange)
  return () => list.removeEventListener('change', onChange)
}
const subscribeHorizontal = subscribeTo(HORIZONTAL_QUERY)
const subscribeReduced = subscribeTo(REDUCED_QUERY)

const number = (index: number) => String(index + 1).padStart(2, '0')

export default function WhatIDo(props: WhatIDoProps) {
  const horizontal = useSyncExternalStore(
    subscribeHorizontal,
    () => window.matchMedia(HORIZONTAL_QUERY).matches,
    () => false
  )
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED_QUERY).matches, () => false)

  return (
    <section id={props.id} aria-labelledby={`${props.id}-title`} className='scroll-mt-8'>
      <Intro {...props} />
      {horizontal ? (
        <HorizontalChapters chapters={props.chapters} reduced={reduced} />
      ) : (
        <StackedChapters chapters={props.chapters} />
      )}
    </section>
  )
}

function Intro({ id, label, heading, intro }: WhatIDoProps) {
  const ends = heading.endsWith('.')
  return (
    <div className='page-container pt-10 pb-4 md:pt-14'>
      <Reveal>
        <p className='type-eyebrow'>{label}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2
          id={`${id}-title`}
          className='type-heading mt-3 max-w-3xl'
        >
          {ends ? heading.slice(0, -1) : heading}
          {ends && <span className='text-ea-accent'>.</span>}
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className='type-subtitle mt-2 max-w-2xl'>{intro}</p>
      </Reveal>
    </div>
  )
}

/** A chapter's words: number, title, description and technologies; data-* marks what animates */
function ChapterText({ chapter, index }: { chapter: WhatIDoChapter; index: number }) {
  const headingId = `wid-${chapter.id}`
  return (
    <div className='flex flex-col justify-center'>
      <p
        data-number
        aria-hidden
        className='font-ea-display text-ea-accent text-[clamp(3.5rem,7vw,7rem)] leading-none font-black tracking-[-0.03em]'
      >
        {number(index)}
      </p>
      <h3
        id={headingId}
        data-title
        className='text-ea-ink mt-5 text-[clamp(1.875rem,3.2vw,3rem)] leading-[1.1] font-medium tracking-[-0.02em] lg:mt-7'
      >
        {chapter.title}
      </h3>
      <p data-content className='type-body mt-4 max-w-[52ch] lg:mt-5'>
        {chapter.description}
      </p>
      <ul data-tags aria-label='Technologies' className='mt-6 flex flex-wrap gap-1.5'>
        {chapter.technologies.map(tech => (
          <li
            key={tech}
            className='bg-ea-paper text-ea-ink/80 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.08)]'
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  )
}

function HorizontalChapters({ chapters, reduced }: { chapters: WhatIDoChapter[]; reduced: boolean }) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    const sticky = stickyRef.current
    const track = trackRef.current
    if (!scroller || !sticky || !track) return

    let context: gsap.Context | undefined
    let disposed = false
    let resizeTimer = 0

    const build = () => {
      context?.revert()
      context = gsap.context(() => {
        const stage = sticky.clientWidth
        const distance = Math.max(0, track.scrollWidth - stage)
        // One pixel of scroll moves the row one pixel
        scroller.style.height = `${window.innerHeight + distance}px`
        const top = () => scroller.getBoundingClientRect().top + window.scrollY

        gsap.fromTo(
          track,
          { x: 0 },
          {
            x: -distance,
            ease: 'none',
            scrollTrigger: { trigger: scroller, start: 'top top', end: () => `+=${distance}`, scrub: true }
          }
        )

        if (reduced) return

        const cards = [...track.querySelectorAll<HTMLElement>('[data-chapter]')]
        const gutter = cards[0]?.offsetLeft ?? 0

        cards.forEach(card => {
          const x = card.offsetLeft
          // Text reveals once the chapter's left edge reaches the middle of the stage (or as the section arrives)
          const revealAt = () => {
            const start = top() + x - stage * 0.5
            return start > top() ? start : top() - window.innerHeight * 0.3
          }

          const numberSplit = SplitText.create(card.querySelector('[data-number]'), { type: 'chars,lines', mask: 'lines' })
          const titleSplit = SplitText.create(card.querySelector('[data-title]'), { type: 'lines', mask: 'lines' })
          const contentSplit = SplitText.create(card.querySelector('[data-content]'), { type: 'lines', mask: 'lines' })
          const tags = card.querySelectorAll('[data-tags] li')

          // The reference's moves: number chars rise and straighten, title and copy lines rise from their masks
          const reveal = gsap
            .timeline({ paused: true })
            .from(numberSplit.chars, { yPercent: 110, rotate: 10, stagger: 0.1, duration: 0.7, ease: 'power2.out' })
            .from(titleSplit.lines, { yPercent: 100, stagger: 0.08, duration: 0.7, ease: 'power2.out' }, 0.1)
            .from(contentSplit.lines, { yPercent: 100, stagger: 0.08, duration: 0.7, ease: 'power2.out' }, 0.3)
            .from(tags, { opacity: 0, y: 8, stagger: 0.03, duration: 0.4, ease: 'power2.out' }, 0.5)

          ScrollTrigger.create({
            start: revealAt,
            animation: reveal,
            toggleActions: 'play none none reverse'
          })

          // The visual slides in a little as its chapter travels from the stage's right edge to its resting place
          const visual = card.querySelector('[data-parallax]')
          // (the last chapters may still be travelling when the row stops, so they settle by the end of the scroll)
          const settle = () => Math.min(top() + x - gutter, top() + distance)
          ScrollTrigger.create({
            animation: gsap.fromTo(visual, { xPercent: -PARALLAX }, { xPercent: 0, ease: 'none' }),
            scrub: true,
            start: () => Math.max(top() + x - stage, settle() - window.innerHeight * 0.6, 0),
            end: () => Math.max(settle(), top() - window.innerHeight * 0.1)
          })
        })
      }, scroller)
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
      scroller.style.height = ''
    }
  }, [reduced, chapters])

  return (
    <div ref={scrollerRef} className='relative'>
      <div ref={stickyRef} className='sticky top-0 flex h-svh items-center overflow-hidden'>
        <div ref={trackRef} className='wid-track'>
          {chapters.map((chapter, index) => (
            <article key={chapter.id} data-chapter aria-labelledby={`wid-${chapter.id}`} className='wid-card'>
              <div className='bg-ea-paper border-ea-ink/8 relative flex items-center justify-center overflow-hidden rounded-2xl border px-[7%]'>
                <div data-parallax className='w-full'>
                  <ChapterVisual diagram={chapter.diagram} />
                </div>
              </div>
              <ChapterText chapter={chapter} index={index} />
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Tablet and mobile (and before the browser measures): the chapters one under another, text above its visual */
function StackedChapters({ chapters }: { chapters: WhatIDoChapter[] }) {
  return (
    <ol className='page-container space-y-16 pt-8 pb-10 md:space-y-20 md:pb-14'>
      {chapters.map((chapter, index) => (
        <li key={chapter.id} aria-labelledby={`wid-${chapter.id}`}>
          <Reveal>
            <ChapterText chapter={chapter} index={index} />
          </Reveal>
          <Reveal delay={0.15} className='mt-8'>
            <div className='bg-ea-paper border-ea-ink/8 flex justify-center rounded-2xl border px-5 py-8 sm:px-10 sm:py-12'>
              <div className='w-full max-w-xl'>
                <ChapterVisual diagram={chapter.diagram} />
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
