import type { ReactNode } from 'react'
import Reveal from '@/components/ui/Reveal'

type CaseSectionProps = {
  id: string
  /** 1-based position, shown as 01, 02… */
  number: number
  label: string
  title: string
  intro?: string
  children: ReactNode
}

/**
 * One numbered section of a case study, with the Experience page's section header: a numbered eyebrow, the heading
 * and an optional one-line introduction, then the section's visual.
 */
export default function CaseSection({ id, number, label, title, intro, children }: CaseSectionProps) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={headingId} className='page-container scroll-mt-8 py-10 md:py-14'>
      <Reveal>
        <p className='type-eyebrow'>
          {String(number).padStart(2, '0')} · {label}
        </p>
        <h2 id={headingId} className='type-heading mt-3'>
          {title}
        </h2>
        {intro && <p className='type-subtitle mt-2 max-w-2xl'>{intro}</p>}
      </Reveal>
      <div className='mt-8 md:mt-10'>{children}</div>
    </section>
  )
}
