import { CalendarDays, MapPin } from 'lucide-react'
import type { Experience } from '@/data/experience'

/**
 * One role in the experience timeline, in the reference's order: company label, role, dates and place,
 * introduction, highlights and stack. No logos: the company is a typographic label. The featured (main) role gets
 * a larger title.
 */
export default function ExperienceEntry({ experience }: { experience: Experience }) {
  const { company, role, period, location, intro, highlights, stack, featured } = experience

  return (
    <article className='max-w-3xl'>
      <p className='type-eyebrow'>{company}</p>
      <h3
        className={`text-ea-ink mt-2 font-medium tracking-[-0.01em] ${
          featured ? 'text-2xl md:text-[30px]' : 'text-xl md:text-2xl'
        }`}
      >
        {role}
      </h3>

      <p className='text-ea-muted mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px]'>
        <span className='inline-flex items-center gap-1.5'>
          <CalendarDays aria-hidden strokeWidth={1.75} className='size-4' />
          {period}
        </span>
        <span className='inline-flex items-center gap-1.5'>
          <MapPin aria-hidden strokeWidth={1.75} className='size-4' />
          {location}
        </span>
      </p>

      <p className='type-body mt-4 max-w-[62ch]'>{intro}</p>

      <ul aria-label='Highlights' className='mt-4 space-y-2'>
        {highlights.map(item => (
          <li key={item} className='type-body relative pl-5'>
            <span aria-hidden className='bg-ea-accent absolute top-[0.6em] left-0 h-px w-2.5' />
            {item}
          </li>
        ))}
      </ul>

      <ul aria-label='Technologies' className='mt-5 flex flex-wrap gap-1.5'>
        {stack.map(tech => (
          <li
            key={tech}
            className='bg-ea-paper text-ea-ink/80 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.08)]'
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  )
}
