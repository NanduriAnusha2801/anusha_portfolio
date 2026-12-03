import type { CSSProperties, ReactNode } from 'react'
import './vertical-marquee.css'

type VerticalMarqueeProps = {
  /** One entry per item; each is rendered inside a list item */
  items: { key: string; node: ReactNode }[]
  direction: 'up' | 'down'
  /** Seconds for one full loop; give neighbouring columns different values so they move independently */
  duration: number
  /** Accessible name for the list */
  label: string
  className?: string
}

/**
 * A column of items that scrolls by itself, continuously and seamlessly (CSS only, linear, no pointer or page
 * scroll involvement). Under reduced motion it is a still list. The second copy of the items exists only to close
 * the loop, so it is hidden from assistive technology.
 */
export default function VerticalMarquee({ items, direction, duration, label, className = '' }: VerticalMarqueeProps) {
  const list = (copy: boolean) => (
    <ul aria-label={copy ? undefined : label} aria-hidden={copy || undefined} className={copy ? 'vm-copy' : undefined}>
      {items.map(item => (
        <li key={item.key} className='vm-item'>
          {item.node}
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className={`vm-window ${className}`}
      data-direction={direction}
      style={{ '--vm-duration': `${duration}s` } as CSSProperties}
    >
      <div className='vm-track'>
        {list(false)}
        {list(true)}
      </div>
    </div>
  )
}
