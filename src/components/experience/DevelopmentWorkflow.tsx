'use client'

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import Reveal from '@/components/ui/Reveal'
import './development-workflow.css'

/**
 * The development workflow as pinned notes, after chamaac's "How It Works" (21st.dev): cards
 * alternate left and right, each slightly rotated, with a pin at the top, a large number, a label, a title and a
 * line; curved paths join consecutive cards and small dots travel along them. On phones the cards stack, joined
 * by short dotted connectors.
 *
 * Kept from the reference: the card build (white card, pin, tinted inner panel), the ±8° alternating rotation,
 * the stepped left/right positions, the curve shapes and the hover lift. Adapted: six compact steps on a plain
 * background (no ruled paper), their rhythm tightened to match; coral pins and numbers in the site's type rather
 * than three colour themes; the curves are drawn from where the cards actually sit, so they stay attached at every
 * width; dots travel along the paths where the reference slides dashes; cards reveal as they scroll in.
 */

type Step = { label: string; title: string; description: string }

type DevelopmentWorkflowProps = {
  id: string
  label: string
  heading: string
  intro: string
  steps: Step[]
}

// The reference's rhythm, tightened for the compact cards: the next card sits lower on the other side, and each
// side repeats one row down. Set per breakpoint on the stage (--wf-row, --wf-offset); this is the fallback height
const FALLBACK_ROW = 320

export default function DevelopmentWorkflow({ id, label, heading, intro, steps }: DevelopmentWorkflowProps) {
  const stageRef = useRef<HTMLOListElement>(null)
  const [layout, setLayout] = useState<{ height: number; path: string; width: number } | null>(null)
  const headingId = `${id}-title`
  const ends = heading.endsWith('.')

  // Measure where the cards sit (desktop and tablet only), then draw the curves between them
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const measure = () => {
      const items = [...stage.querySelectorAll<HTMLElement>(':scope > li')]
      if (!items.length || getComputedStyle(items[0]).position !== 'absolute') {
        setLayout(null)
        return
      }
      const centres = items.map(item => ({
        x: item.offsetLeft + item.offsetWidth / 2,
        y: item.offsetTop + item.offsetHeight / 2
      }))
      const bottom = Math.max(...items.map(item => item.offsetTop + item.offsetHeight))
      // The reference's curve shapes: out of a left card level, into a right card level; a right card loops
      // outwards before sweeping back down to the left
      let path = `M ${centres[0].x} ${centres[0].y}`
      for (let i = 1; i < centres.length; i++) {
        const a = centres[i - 1]
        const b = centres[i]
        const dx = Math.abs(b.x - a.x)
        const dy = b.y - a.y
        path +=
          b.x > a.x
            ? ` C ${a.x + dx * 0.5} ${a.y}, ${b.x - dx * 0.38} ${b.y}, ${b.x} ${b.y}`
            : ` C ${a.x + dx / 3} ${a.y}, ${a.x - dx / 2} ${a.y + dy * 0.44}, ${b.x} ${b.y}`
      }
      setLayout({ height: bottom + 24, path, width: stage.clientWidth })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    stage.querySelectorAll(':scope > li').forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [steps])

  return (
    <section id={id} aria-labelledby={headingId} className='relative scroll-mt-8 overflow-x-clip'>
      <div className='page-container relative py-10 md:py-14'>
        <div className='mx-auto flex max-w-3xl flex-col items-center gap-2 text-center'>
          <Reveal className='mb-1'>
            <p className='type-eyebrow'>{label}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id={headingId} className='type-heading'>
              {ends ? heading.slice(0, -1) : heading}
              {ends && <span className='text-ea-accent'>.</span>}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className='type-subtitle'>{intro}</p>
          </Reveal>
        </div>

        <ol
          ref={stageRef}
          className='relative mx-auto mt-12 flex max-w-[900px] flex-col items-center md:mt-16 md:block md:h-(--wf-h) md:[--wf-offset:84px] md:[--wf-row:310px] lg:[--wf-row:280px]'
          style={{ '--wf-h': `${layout?.height ?? Math.ceil(steps.length / 2) * FALLBACK_ROW + 240}px` } as CSSProperties}
        >
          {layout && (
            <svg
              aria-hidden
              className='pointer-events-none absolute inset-0 z-0 h-full w-full'
              viewBox={`0 0 ${layout.width} ${layout.height}`}
              preserveAspectRatio='none'
            >
              <path d={layout.path} className='wf-dots' />
            </svg>
          )}

          {steps.map((step, index) => {
            const right = index % 2 === 1
            return (
              <li
                key={step.title}
                className={`relative z-10 w-full max-w-[16rem] md:absolute md:top-[calc(var(--wf-r)*var(--wf-row)+var(--wf-c)*var(--wf-offset))] md:w-46 lg:w-52 ${
                  right ? 'md:right-[8%] lg:right-[9%] xl:right-[17%]' : 'md:left-[8%] lg:left-[9%] xl:left-[17%]'
                }`}
                style={{ '--wf-r': Math.floor(index / 2), '--wf-c': right ? 1 : 0 } as CSSProperties}
              >
                <Reveal y={20} delay={0.05}>
                  <StepCard step={step} number={index + 1} tilt={right ? 'right' : 'left'} />
                </Reveal>
                {index < steps.length - 1 && <PhoneConnector />}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function StepCard({ step, number, tilt }: { step: Step; number: number; tilt: 'left' | 'right' }) {
  return (
    <div
      className={`transition-transform duration-300 hover:scale-[1.03] motion-reduce:transition-none ${
        tilt === 'left' ? 'rotate-2 md:rotate-[8deg]' : '-rotate-2 md:-rotate-[8deg]'
      }`}
    >
      <div className='bg-ea-page border-ea-ink/8 rounded-[20px] border p-1 shadow-[0_10px_20px_0_rgb(var(--ea-shadow-rgb)/0.08)]'>
        <Pin />
        <div className='bg-ea-paper border-ea-ink/8 flex flex-col rounded-[14px] border px-3 py-2.5'>
          <span
            aria-hidden
            className='font-ea-display text-ea-accent mb-1.5 text-[1.875rem] leading-none font-black tracking-[-0.03em] tabular-nums'
          >
            {String(number).padStart(2, '0')}
          </span>
          <p className='type-eyebrow'>{step.label}</p>
          <h3 className='text-ea-ink mt-0.5 text-[15px] leading-snug font-semibold tracking-[-0.01em]'>
            <span className='sr-only'>{String(number).padStart(2, '0')}. </span>
            {step.title}
          </h3>
          <p className='text-ea-ink/80 mt-1 text-[13px] leading-normal'>{step.description}</p>
        </div>
      </div>
    </div>
  )
}

/** The reference's thumbtack, in coral */
function Pin() {
  return (
    <svg aria-hidden viewBox='0 0 24 24' fill='currentColor' className='text-ea-accent mx-auto mt-0.5 mb-1.5 size-[18px]'>
      <path d='M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z' />
    </svg>
  )
}

/** On phones: a short curved, dotted link from one card down to the next */
function PhoneConnector() {
  return (
    <svg aria-hidden viewBox='0 0 40 56' className='mx-auto my-1 block h-9 w-7 md:hidden'>
      <path d='M 20 0 C 4 18, 36 38, 20 56' className='wf-dots' />
    </svg>
  )
}
