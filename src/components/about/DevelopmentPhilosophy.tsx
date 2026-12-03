import type { LucideIcon } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'

type Principle = { icon: LucideIcon; title: string; description: string }

type DevelopmentPhilosophyProps = {
  id: string
  label: string
  heading: string
  intro: string
  principles: Principle[]
}

/**
 * My Development Philosophy, after Hirael's Feature 08 (21st.dev/@mohammadshehadeh/components/feature-08): a centred
 * header (outlined badge, heading, supporting text) over a grid of items drawn on hairline rails. Each item draws
 * its own four rails, running 16px past its corners, with crosshair marks at its top-left and bottom-right; the
 * gap between items turns those rails into the grid. Four columns on large screens, two on tablets, one on mobile.
 *
 * Adapted: the theme's colours and type; each icon sits in a small bordered square above its title; items reveal
 * as they scroll into view with the reference's 60ms stagger (the site's Reveal); the reference's tinted top glow
 * and pointer-following spotlight are left out, keeping only a quiet coral icon on hover.
 */
export default function DevelopmentPhilosophy({ id, label, heading, intro, principles }: DevelopmentPhilosophyProps) {
  const headingId = `${id}-title`
  const ends = heading.endsWith('.')

  return (
    // The rails run past the grid; the full-width section clips anything past the screen edge, not the container
    <section id={id} aria-labelledby={headingId} className='scroll-mt-8 overflow-x-clip'>
      <div className='page-container py-10 md:py-14'>
        <div className='mx-auto flex max-w-3xl flex-col items-center gap-2 text-center'>
          <Reveal className='mb-1'>
            <span className='type-eyebrow border-ea-accent/30 bg-ea-accent/10 inline-flex rounded-full border px-4 py-1.5'>
              {label}
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id={headingId}
              className='type-heading'
            >
              {ends ? heading.slice(0, -1) : heading}
              {ends && <span className='text-ea-accent'>.</span>}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className='type-subtitle'>{intro}</p>
          </Reveal>
        </div>

        <ul className='mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-8 md:mt-16 md:grid-cols-2 xl:grid-cols-4'>
          {principles.map(({ icon: Icon, title, description }, index) => (
            <li key={title}>
              <Reveal delay={0.18 + index * 0.06} y={16} className='h-full'>
                <div className='group relative flex h-full flex-col gap-5 px-6 pt-8 pb-7'>
                  {/* The hairline rails, each running past the item's corners */}
                  <span aria-hidden className='bg-ea-ink/12 absolute -inset-y-4 -left-px w-px' />
                  <span aria-hidden className='bg-ea-ink/12 absolute -inset-y-4 -right-px w-px' />
                  <span aria-hidden className='bg-ea-ink/12 absolute -inset-x-4 -top-px h-px' />
                  <span aria-hidden className='bg-ea-ink/12 absolute -inset-x-4 -bottom-px h-px' />
                  <Crosshair corner='top-left' />
                  <Crosshair corner='bottom-right' />

                  <span className='border-ea-ink/12 bg-ea-page relative grid size-10 place-items-center rounded-lg border'>
                    <Icon
                      aria-hidden
                      strokeWidth={1.5}
                      className='text-ea-muted group-hover:text-ea-accent size-[18px] transition-colors duration-200 motion-reduce:transition-none'
                    />
                  </span>
                  <div className='relative flex flex-col gap-2'>
                    <h3 className='text-ea-ink text-[17px] leading-snug font-semibold'>{title}</h3>
                    <p className='type-body'>{description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The reference's small plus marks where an item's rails cross */
function Crosshair({ corner }: { corner: 'top-left' | 'bottom-right' }) {
  return (
    <svg
      aria-hidden
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1'
      strokeLinecap='round'
      className={`text-ea-ink/45 pointer-events-none absolute z-10 size-3.5 ${
        corner === 'top-left' ? 'top-0 left-0 -translate-x-1/2 -translate-y-1/2' : 'right-0 bottom-0 translate-x-1/2 translate-y-1/2'
      }`}
    >
      <path d='M5 12h14' />
      <path d='M12 5v14' />
    </svg>
  )
}
