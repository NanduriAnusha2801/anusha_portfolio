import { CalendarDays, MapPin } from 'lucide-react'
import BentoVisual from '@/components/experience/BentoVisual'
import Reveal from '@/components/ui/Reveal'
import type { BentoCard, BentoSize, Experience, RoleBento } from '@/data/experience'

/**
 * The Experience page's roles as visual bento grids, after Marketing Feature Bento (21st.dev/@isaiahbjork): each
 * role opens with a two-column header (title and details beside a short overview), then an asymmetric grid of
 * cards of different widths, each a working visual over a short title and line. The main role gets the larger,
 * richer grid; the internships compact ones. Six columns on desktop, two on tablets, one on phones. Cards fade
 * and lift in as they enter (the site's Reveal, staggered like the reference) and darken their border on hover.
 */

// The reference's card widths in its six-column grid (two columns from md)
const SPAN: Record<BentoSize, string> = {
  sm: 'md:col-span-1 lg:col-span-2',
  md: 'md:col-span-1 lg:col-span-3',
  lg: 'md:col-span-2 lg:col-span-4',
  full: 'md:col-span-2 lg:col-span-6'
}

type ExperienceRolesProps = {
  id: string
  title: string
  roles: RoleBento[]
  experiences: Experience[]
}

export default function ExperienceRoles({ id, title, roles, experiences }: ExperienceRolesProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className='page-container scroll-mt-8 py-10 md:py-14'>
      <Reveal>
        <p className='type-eyebrow'>Professional roles</p>
        <h2 id={`${id}-title`} className='type-heading mt-3'>
          {title}
        </h2>
      </Reveal>

      <div className='mt-10 flex flex-col gap-16 md:mt-12 md:gap-20'>
        {roles.map((role, index) => {
          const experience = experiences.find(entry => entry.id === role.id)
          return experience ? <Role key={role.id} role={role} experience={experience} number={index + 1} /> : null
        })}
      </div>
    </section>
  )
}

function Role({ role, experience, number }: { role: RoleBento; experience: Experience; number: number }) {
  const headingId = `role-${role.id}`

  return (
    <article aria-labelledby={headingId}>
      {/* The reference's header: title on the left, the overview on the right */}
      <Reveal className='grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-16'>
        <div>
          <p className='type-eyebrow'>
            {String(number).padStart(2, '0')} · {experience.company}
          </p>
          <h3
            id={headingId}
            className='text-ea-ink mt-3 text-[1.625rem] leading-tight font-medium tracking-[-0.015em] md:text-[2rem]'
          >
            {experience.role}
          </h3>
          <p className='text-ea-muted mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px]'>
            <span className='inline-flex items-center gap-1.5'>
              <CalendarDays aria-hidden strokeWidth={1.75} className='size-4' />
              {experience.period}
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <MapPin aria-hidden strokeWidth={1.75} className='size-4' />
              {experience.location}
            </span>
          </p>
        </div>
        <div>
          <p className='type-body max-w-[52ch]'>{role.overview}</p>
          {role.technologies && (
            <ul aria-label='Technologies' className='mt-4 flex flex-wrap gap-1.5'>
              {role.technologies.map(tech => (
                <li
                  key={tech}
                  className='bg-ea-page text-ea-ink/80 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.08)]'
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Reveal>

      <ul className='mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6'>
        {role.cards.map((card, index) => (
          <li key={card.id} className={SPAN[card.size]}>
            <Reveal delay={Math.min(index, 4) * 0.05} y={14} className='h-full'>
              <Card card={card} />
            </Reveal>
          </li>
        ))}
      </ul>
    </article>
  )
}

function Card({ card }: { card: BentoCard }) {
  const titleId = `card-${card.id}`
  return (
    <article
      aria-labelledby={titleId}
      className='group/card border-ea-ink/10 bg-ea-page hover:border-ea-ink/20 flex h-full flex-col overflow-hidden rounded-[22px] border transition-colors duration-200 motion-reduce:transition-none'
    >
      {/* Visuals get the reference's minimum height; the technology architecture sizes to its content */}
      <div
        className={`flex flex-1 items-center px-5 pt-5 md:px-6 md:pt-6 ${
          card.visual.type === 'tech' ? '' : 'min-h-[190px] md:min-h-[210px]'
        }`}
      >
        <BentoVisual visual={card.visual} />
      </div>
      <div className='px-5 pt-5 pb-5 md:px-6 md:pb-6'>
        <h4 id={titleId} className='text-ea-ink text-[16px] font-semibold tracking-[-0.01em]'>
          {card.title}
        </h4>
        <p className='type-body mt-1.5 max-w-[48ch]'>{card.description}</p>
      </div>
    </article>
  )
}
