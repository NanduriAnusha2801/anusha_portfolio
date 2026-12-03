'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

/**
 * Arrow Fill Button, recreated from Hyperiux Vault's 21st.dev component (hyperiux/arrow-fill-button) from its
 * rendered markup: a pill whose white circle on the right expands to cover the whole button on hover, while a twin
 * of the label (clipped to the circle) recolours with it and one arrow slides out as another slides in.
 *
 * Changes from the original: sizes are fixed px steps instead of viewport units, the colours come from the portfolio
 * theme, an "outline" tone swaps the colours for secondary actions, and keyboard focus plays the same fill as hover.
 */

type Tone = 'solid' | 'outline'

export type ArrowFillButtonProps = {
  href: string
  children: ReactNode
  /** solid: accent pill that fills white (the original); outline: page pill that fills with the accent */
  tone?: Tone
  /** Downloads the target; a string sets the saved file name. Not for the résumé, which opens in a new tab */
  download?: boolean | string
  /** Opens the target in a new tab (with rel=noopener noreferrer), e.g. the résumé PDF in the browser's viewer */
  newTab?: boolean
  /** Fuller accessible name, when the visible label needs context */
  ariaLabel?: string
  className?: string
}

// The colour slots of the original component, filled from the theme tokens
const TONES: Record<Tone, CSSProperties> = {
  solid: {
    '--btn-bg': 'var(--color-ea-accent)',
    '--btn-border': 'var(--color-ea-accent)',
    '--btn-text': '#ffffff',
    '--btn-fill-bg': 'var(--color-ea-page)',
    '--btn-fill-text': 'var(--color-ea-accent)',
    '--btn-arrow': 'var(--color-ea-accent)'
  } as CSSProperties,
  outline: {
    '--btn-bg': 'var(--color-ea-page)',
    '--btn-border': 'var(--color-ea-accent)',
    '--btn-text': 'var(--color-ea-ink)',
    '--btn-fill-bg': 'var(--color-ea-accent)',
    '--btn-fill-text': '#ffffff',
    '--btn-arrow': '#ffffff'
  } as CSSProperties
}

// The original's ease and timing
const MOTION = 'transition-all duration-450 ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none'

// Hover, keyboard focus and a touch press all open the fill
const OPEN = 'group-hover:inset-0 group-focus-visible:inset-0 group-data-[pressed=true]:inset-0'
const OPEN_CLIP =
  'group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)] group-data-[pressed=true]:[clip-path:inset(0_0_0_0)]'
const ARROW_IN =
  'group-hover:-translate-x-1/2 group-hover:scale-100 group-focus-visible:-translate-x-1/2 group-focus-visible:scale-100 group-data-[pressed=true]:-translate-x-1/2 group-data-[pressed=true]:scale-100'
const ARROW_OUT =
  'group-hover:translate-x-[70%] group-hover:scale-0 group-focus-visible:translate-x-[70%] group-focus-visible:scale-0 group-data-[pressed=true]:translate-x-[70%] group-data-[pressed=true]:scale-0'

// Label inset: the circle and its gap sit inside the right padding
const LABEL_PAD = 'pl-5 pr-[calc(var(--icon-circle)+var(--icon-right)+12px)]'
const CIRCLE_INSET = 'inset-[var(--circle-inset-y)_var(--icon-right)_var(--circle-inset-y)_calc(100%-var(--icon-right)-var(--icon-circle))]'
const CIRCLE_CLIP =
  '[clip-path:inset(var(--circle-inset-y)_var(--icon-right)_var(--circle-inset-y)_calc(100%-var(--icon-right)-var(--icon-circle)))]'

export default function ArrowFillButton({
  href,
  children,
  tone = 'solid',
  download,
  newTab = false,
  ariaLabel,
  className = ''
}: ArrowFillButtonProps) {
  // A touch press plays the hover state, as in the original
  const [pressed, setPressed] = useState(false)
  const release = () => setPressed(false)

  return (
    <a
      href={href}
      download={download}
      {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={ariaLabel}
      data-pressed={pressed}
      onPointerDown={event => event.pointerType !== 'mouse' && setPressed(true)}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
      style={TONES[tone]}
      className={`group relative inline-flex h-11 w-fit max-w-none cursor-pointer items-center justify-center overflow-hidden rounded-full border border-(--btn-border) bg-(--btn-bg) text-(--btn-text) text-[14px] leading-none font-semibold tracking-[0.01em] whitespace-nowrap outline-none [--circle-inset-y:calc((100%-var(--icon-circle))/2)] [--icon-circle:34px] [--icon-right:4px] [text-rendering:geometricPrecision] focus-visible:ring-2 focus-visible:ring-(--color-ea-ink) focus-visible:ring-offset-2 ${LABEL_PAD} ${className}`}
    >
      <span className='relative z-1 pb-px'>{children}</span>

      {/* The circle that expands to fill the pill */}
      <span aria-hidden className={`pointer-events-none absolute z-2 rounded-full bg-(--btn-fill-bg) ${CIRCLE_INSET} ${MOTION} ${OPEN}`} />

      {/* A twin of the label in the fill's colour, clipped to the circle, so the label recolours as the fill passes */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 z-2 flex items-center text-(--btn-fill-text) ${LABEL_PAD} ${CIRCLE_CLIP} ${MOTION} ${OPEN_CLIP}`}
      >
        <span className='relative z-1 pb-px whitespace-nowrap'>{children}</span>
      </span>

      {/* The arrow disc: one arrow leaves to the right as a fresh one grows in from the left */}
      <span
        aria-hidden
        className='pointer-events-none absolute top-1/2 right-(--icon-right) z-3 inline-flex size-(--icon-circle) shrink-0 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-(--btn-fill-bg) text-(--btn-arrow)'
      >
        <ArrowRight
          strokeWidth={1.8}
          className={`absolute top-1/2 left-1/2 size-4 origin-center translate-x-[-170%] -translate-y-1/2 scale-0 ${MOTION} ${ARROW_IN}`}
        />
        <ArrowRight
          strokeWidth={1.8}
          className={`absolute top-1/2 left-1/2 size-4 origin-center -translate-x-1/2 -translate-y-1/2 ${MOTION} ${ARROW_OUT}`}
        />
      </span>
    </a>
  )
}
