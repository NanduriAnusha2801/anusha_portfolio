import Image from 'next/image'
import Reveal from '@/components/ui/Reveal'
import type { AboutIntroContent } from '@/data/about'

/**
 * The editorial introduction used by About (and the Experience page's opening): an asymmetric pair. The wider left
 * column carries the label (beside a small portrait, when given), the heading (its full stop in coral) and the
 * introduction; the narrower right column a soft cream "snapshot" panel of numbered rows with tags along its foot.
 * An optional closing line spans both columns underneath. Side by side from md, stacked below. Each part fades up
 * into view with the site's Reveal.
 */
export default function AboutIntro({
  id,
  label,
  heading,
  paragraphs,
  portrait,
  snapshot,
  closing
}: AboutIntroContent & { id: string }) {
  const headingId = `${id}-title`
  const snapshotId = `${id}-snapshot`

  return (
    <section id={id} aria-labelledby={headingId} className='page-container scroll-mt-8 py-10 md:py-14'>
      <div className='grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20'>
        <div className='max-w-2xl'>
          <Reveal className='flex items-center gap-4'>
            {portrait && (
              <span className='border-ea-ink/10 bg-ea-paper relative size-14 shrink-0 overflow-hidden rounded-full border'>
                <Image src={portrait.src} alt={portrait.alt} fill sizes='56px' className='object-cover object-[50%_30%]' />
              </span>
            )}
            <p className='type-eyebrow'>{label}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              id={headingId}
              className='type-heading mt-3'
            >
              {heading}
              <span className='text-ea-accent'>.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className='type-body mt-6 space-y-4'>
              {paragraphs.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3} y={20}>
          <section
            aria-labelledby={snapshotId}
            className='bg-ea-paper border-ea-ink/8 rounded-2xl border px-6 pt-6 pb-6 sm:px-8 sm:pt-7 sm:pb-7'
          >
            <h3 id={snapshotId} className='text-ea-muted text-[11px] font-semibold tracking-[0.2em] uppercase'>
              {snapshot.heading}
            </h3>
            <ol className='mt-2'>
              {snapshot.rows.map((row, index) => (
                <li
                  key={row}
                  className='border-ea-ink/10 flex items-baseline gap-5 border-t py-4 first:border-t-0 sm:py-5'
                >
                  <span aria-hidden className='font-ea-display text-ea-accent text-[13px] font-black tabular-nums'>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className='text-ea-ink text-[16px] leading-snug font-medium'>{row}</span>
                </li>
              ))}
            </ol>
            <ul aria-label='Main technologies' className='border-ea-ink/10 flex flex-wrap gap-1.5 border-t pt-5'>
              {snapshot.tags.map(tag => (
                <li
                  key={tag}
                  className='bg-ea-page text-ea-ink/75 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.08)]'
                >
                  {tag}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>

      {/* The closing line, across both columns (when the page has one) */}
      {closing && (
        <Reveal delay={0.1} className='border-ea-ink/10 mt-12 flex items-center gap-4 border-t pt-8 md:mt-14 md:pt-10'>
          <span aria-hidden className='bg-ea-accent h-0.5 w-10 shrink-0' />
          <p className='text-ea-ink/85 text-[clamp(1.125rem,2.2vw,1.5rem)] leading-snug font-medium tracking-[-0.01em]'>
            {closing}
          </p>
        </Reveal>
      )}
    </section>
  )
}
