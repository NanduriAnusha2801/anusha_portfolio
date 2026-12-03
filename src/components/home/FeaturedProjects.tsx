'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import Link from 'next/link'
import FeaturedProjectCard from '@/components/projects/FeaturedProjectCard'
import type { Project } from '@/data/projects'
import './featured-projects.css'

/**
 * Featured Projects as scroll-controlled stacking cards. Each card pins near the top of the screen and the next one
 * scrolls up from below and settles over it; scrolling back up slides it down again and uncovers the one before.
 *
 * The movement is the page's own scroll (position: sticky), so it follows the scrollbar exactly in both
 * directions, with a wheel, a trackpad, touch or the keyboard, and never moves by itself or with the pointer. The
 * only script measures the cards so each pins where it is wholly visible; on a screen too short for a whole card
 * (a small phone) the cards scroll normally rather than pin with part of the active card off screen.
 */

// Where the first card pins, and how much of each covered card's top edge stays visible above the next
const PIN_TOP = { base: 24, wide: 32 }
const PEEK = 14
// Space kept clear below a pinned card: the mobile tab bar below lg, a small margin from lg
const BOTTOM_CLEAR = { base: 104, wide: 24 }
const WIDE_QUERY = '(min-width: 1024px)'

export default function FeaturedProjects({ id, title, projects }: { id: string; title: string; projects: Project[] }) {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const items = [...list.children] as HTMLElement[]
    const wide = window.matchMedia(WIDE_QUERY)

    const pin = () => {
      const top = wide.matches ? PIN_TOP.wide : PIN_TOP.base
      const clear = wide.matches ? BOTTOM_CLEAR.wide : BOTTOM_CLEAR.base
      // Cards share one height. Pin only where a whole card fits on screen; otherwise its top or bottom would stay
      // hidden while it is the active card, so the cards scroll normally instead
      const fits = window.innerHeight - clear - Math.max(...items.map(item => item.offsetHeight))
      list.dataset.pinned = String(fits >= 0)
      items.forEach((item, index) => {
        item.style.setProperty('--fp-top', `${Math.min(top + index * PEEK, fits)}px`)
      })
    }

    pin()
    const observer = new ResizeObserver(pin)
    items.forEach(item => observer.observe(item))
    window.addEventListener('resize', pin)
    wide.addEventListener('change', pin)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', pin)
      wide.removeEventListener('change', pin)
    }
  }, [projects])

  return (
    <section id={id} aria-labelledby={`${id}-title`} className='page-container scroll-mt-8 py-10 md:py-14'>
      <header className='mb-6 flex items-end justify-between gap-6 md:mb-8'>
        <h2 id={`${id}-title`} className='type-heading'>
          {title}
        </h2>
        <Link
          href='/projects'
          className='font-ea-mono text-ea-ink hover:bg-ea-ink/14 bg-ea-ink/7 shrink-0 rounded-[3px] px-[0.85em] py-[0.5em] text-[11px] tracking-[0.04em] uppercase transition-colors'
        >
          <span aria-hidden>↳</span> View all projects
        </Link>
      </header>

      <ol ref={listRef} className='fp-stack' style={{ '--fp-count': projects.length } as CSSProperties}>
        {projects.map((project, index) => (
          <li key={project.slug} className='fp-card' style={{ '--fp-index': index } as CSSProperties}>
            <FeaturedProjectCard project={project} index={index} reverse={index % 2 === 1} />
          </li>
        ))}
      </ol>
    </section>
  )
}
