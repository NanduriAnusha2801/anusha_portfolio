import type { LucideIcon } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'

type CertificationsProps = {
  id: string
  label: string
  heading: string
  intro: string
  items: { icon: LucideIcon; topic: string; title: string; issuer?: string }[]
}

/**
 * Certifications: each one a compact ticket. A cream stub holds a seal (the topic's icon inside a dashed coral ring
 * that turns slowly on hover), a perforated edge with notches cut from the band colour, then the number and topic,
 * the certification and its issuer. Three across from lg, two on tablets, one on phones; the header matches the
 * About page's other centred sections, and tickets fade up with a slight stagger.
 */
export default function Certifications({ id, label, heading, intro, items }: CertificationsProps) {
  const headingId = `${id}-title`
  const ends = heading.endsWith('.')

  return (
    <section id={id} aria-labelledby={headingId} className='page-container scroll-mt-8 py-10 md:py-14'>
      <div className='mx-auto flex max-w-3xl flex-col items-center gap-2 text-center'>
        <Reveal className='mb-1'>
          <span className='type-eyebrow border-ea-accent/30 bg-ea-accent/10 inline-flex rounded-full border px-4 py-1.5'>
            {label}
          </span>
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

      <ol className='mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3'>
        {items.map(({ icon: Icon, topic, title, issuer }, index) => (
          <li key={title}>
            <Reveal delay={0.15 + index * 0.05} y={14} className='h-full'>
              <article className='group border-ea-ink/10 bg-ea-page hover:border-ea-ink/20 relative flex h-full overflow-hidden rounded-[20px] border transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgb(var(--ea-shadow-rgb)/0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0'>
                {/* Stub and seal */}
                <div className='bg-ea-paper in-data-[tone=cream]:bg-ea-paper/70 grid w-[5.25rem] shrink-0 place-items-center'>
                  <span className='relative grid size-12 place-items-center'>
                    <span
                      aria-hidden
                      className='border-ea-accent/55 absolute inset-0 rounded-full border border-dashed transition-transform duration-[1.6s] ease-out group-hover:rotate-90 motion-reduce:transition-none motion-reduce:group-hover:rotate-0'
                    />
                    <span className='bg-ea-page grid size-9 place-items-center rounded-full shadow-[0_0_0_1px_rgb(var(--ea-shadow-rgb)/0.06)]'>
                      <Icon aria-hidden strokeWidth={1.6} className='text-ea-accent size-[18px]' />
                    </span>
                  </span>
                </div>

                {/* Perforation: a dashed line with a notch top and bottom, cut in the section's own colour */}
                <span aria-hidden className='border-ea-ink/15 relative border-l border-dashed'>
                  <span className='bg-ea-page in-data-[tone=cream]:bg-ea-paper border-ea-ink/10 absolute -top-2 left-0 size-4 -translate-x-1/2 rounded-full border' />
                  <span className='bg-ea-page in-data-[tone=cream]:bg-ea-paper border-ea-ink/10 absolute -bottom-2 left-0 size-4 -translate-x-1/2 rounded-full border' />
                </span>

                <div className='flex min-w-0 flex-1 flex-col justify-center gap-1.5 px-5 py-5'>
                  <p className='text-ea-muted flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase'>
                    <span className='text-ea-accent tabular-nums'>{String(index + 1).padStart(2, '0')}</span>
                    {topic}
                  </p>
                  <h3 className='text-ea-ink text-[16px] leading-snug font-semibold tracking-[-0.01em]'>{title}</h3>
                  {issuer && <p className='text-ea-muted text-[13px]'>{issuer}</p>}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
