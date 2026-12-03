'use client'

import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'
import type { ChapterDiagram } from '@/data/about'

/**
 * A What I Do chapter's visual: a layered diagram, read top to bottom, in the one style every chapter shares (first
 * drawn for the backend chapter). A warm white card holds small letter-spaced layer headings over rows of rounded
 * nodes, joined by coral arrows; the key layer's nodes carry a coral outline. A caption underneath names it an
 * illustration. Nodes wrap within their layer on narrow widths.
 *
 * As the diagram comes into view, its layers and arrows appear one after another, top to bottom: a short fade
 * and lift, played once. Under reduced motion the diagram is simply shown.
 */

const CAPTION = 'text-ea-muted mt-4 text-center text-[11px] font-semibold tracking-[0.2em] uppercase'
const FRAME_SHADOW = 'shadow-[0_28px_56px_-32px_rgb(var(--ea-shadow-rgb)/0.45)]'
// Seconds between one step (a layer's heading and nodes, or an arrow) and the next
const STEP = 0.09

export default function ChapterVisual({ diagram }: { diagram: ChapterDiagram }) {
  const reduceMotion = usePrefersReducedMotion()
  const description = diagram.layers.map(layer => `${layer.name}: ${layer.nodes.join(', ')}`).join(', then ')

  // Each step fades and lifts in turn once the diagram is in view
  const step = (index: number) =>
    reduceMotion
      ? {}
      : {
          variants: {
            hidden: { opacity: 0, y: 8 },
            shown: { opacity: 1, y: 0, transition: { duration: 0.45, delay: index * STEP, ease: [0.16, 1, 0.3, 1] as const } }
          }
        }

  return (
    <figure className='w-full'>
      <motion.div
        // Remounted when reduced motion is detected after hydration, so no hidden start state is left behind
        key={reduceMotion ? 'still' : 'animated'}
        role='img'
        aria-label={`Diagram. ${description}.`}
        initial={reduceMotion ? false : 'hidden'}
        whileInView='shown'
        viewport={{ once: true, amount: 0.4 }}
        // From lg every chapter's card is the same height (the tallest diagram's), with its layers centred
        className={`bg-ea-page border-ea-ink/10 flex flex-col justify-center rounded-xl border p-5 sm:p-6 lg:min-h-[26.5rem] ${FRAME_SHADOW}`}
      >
        {diagram.layers.map((layer, index) => (
          <div key={layer.name}>
            {index > 0 && (
              <motion.div {...step(index * 2 - 1)} aria-hidden className='flex justify-center py-1.5'>
                <span className='flex flex-col items-center'>
                  <span className='bg-ea-accent h-4 w-px' />
                  <span className='border-t-ea-accent size-0 border-x-4 border-t-[5px] border-x-transparent' />
                </span>
              </motion.div>
            )}
            <motion.div {...step(index * 2)}>
              <p className='text-ea-muted mb-2 text-center text-[10px] font-semibold tracking-[0.2em] uppercase'>
                {layer.name}
              </p>
              <div className='flex flex-wrap justify-center gap-2'>
                {layer.nodes.map(node => (
                  <span
                    key={node}
                    className={`rounded-lg border px-3 py-2 text-center text-[12px] leading-snug font-medium ${
                      layer.highlight
                        ? 'border-ea-accent/60 bg-ea-accent/8 text-ea-ink'
                        : 'border-ea-ink/10 bg-ea-paper text-ea-ink/85'
                    }`}
                  >
                    {node}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </motion.div>
      <figcaption className={CAPTION}>{diagram.caption}</figcaption>
    </figure>
  )
}
