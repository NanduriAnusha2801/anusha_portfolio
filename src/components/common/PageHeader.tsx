import type { ReactNode } from 'react'
import SectionBand from './SectionBand'

type PageHeaderProps = {
  /** Small label above the title, in the hero's role-label style */
  eyebrow: string
  title: string
  /** Shown above the eyebrow, e.g. a back link */
  before?: ReactNode
  children?: ReactNode
}

/**
 * The top of every inner page: an accent eyebrow and a display title in the hero's type (Inter Black, uppercase),
 * on the same page container as the sections below it. It sits on a soft cream band, the first step of the warm
 * white / cream rhythm that runs down every inner page.
 */
export default function PageHeader({ eyebrow, title, before, children }: PageHeaderProps) {
  return (
    <SectionBand tone='cream' padded={false}>
      <header className='page-container pt-16 pb-10 md:pt-24 md:pb-14'>
        {before && <div className='-mt-6 mb-8 md:-mt-12 md:mb-10'>{before}</div>}
        <p className='type-eyebrow'>{eyebrow}</p>
        <h1 className='font-ea-display text-ea-ink mt-4 text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] font-black tracking-[-0.01em] uppercase'>
          {title}
        </h1>
        <hr className='bg-ea-accent mt-8 h-0.5 w-13 border-0' />
        {children}
      </header>
    </SectionBand>
  )
}
