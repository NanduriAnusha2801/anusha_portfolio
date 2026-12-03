import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import ProjectScreenshot from '@/components/projects/ProjectScreenshot'
import { FEATURED_CONTRIBUTIONS, type Project } from '@/data/projects'

type FeaturedProjectCardProps = {
  project: Project
  /** 0-based position, shown as 01, 02, … */
  index: number
  /** Content on the left and image on the right (cards alternate) */
  reverse: boolean
  className?: string
}

/**
 * One Featured Projects card: the screenshot on one side, and on the other the number, name, category, intro, key
 * contributions and stack. Cards alternate sides. The layout follows the card's own width (a size container), so
 * it is side by side when wide and image above content when narrow. The number, name and case study link share the
 * top row, the edge that stays visible above the next card in the stack.
 */
export default function FeaturedProjectCard({ project, index, reverse, className = '' }: FeaturedProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')
  const headingId = `featured-${project.slug}-title`

  return (
    <article
      aria-labelledby={headingId}
      className={`@container bg-ea-paper h-full rounded-2xl shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.06),0_18px_40px_-22px_rgb(var(--ea-shadow-rgb)/0.35)] ${className}`}
    >
      <div
        className={`grid h-full gap-3 p-3 @3xl:gap-0 @3xl:p-0 ${
          reverse ? '@3xl:grid-cols-[58fr_42fr]' : '@3xl:grid-cols-[42fr_58fr]'
        }`}
      >
        <ProjectScreenshot
          image={project.image}
          className={`aspect-[16/10] @3xl:m-3 @3xl:aspect-auto ${reverse ? '@3xl:order-last' : ''}`}
        />

        <div className='flex min-w-0 flex-col gap-4 px-3 pt-2 pb-4 @3xl:gap-[clamp(0.75rem,1.6cqi,1.125rem)] @3xl:px-[clamp(1.5rem,3.5cqi,2.75rem)] @3xl:py-[clamp(1.25rem,2.6cqi,2rem)]'>
          {/* The top row: the strip that stays visible while the card is filed behind another */}
          <div className='flex items-start justify-between gap-4'>
            <div className='flex min-w-0 flex-col gap-x-4 gap-y-2 @3xl:flex-row @3xl:items-baseline'>
              <span
                aria-hidden
                className='font-ea-display text-ea-accent text-[2.25rem] leading-none font-black tracking-[-0.03em] @3xl:text-[clamp(2rem,3.4cqi,2.75rem)]'
              >
                {number}
              </span>
              <h3
                id={headingId}
                className='font-ea-display text-ea-ink text-[min(2.5rem,9cqi)] leading-none font-black tracking-[-0.02em] uppercase @3xl:text-[clamp(1.75rem,3.4cqi,2.75rem)]'
              >
                {project.name}
              </h3>
            </div>
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`${project.name} case study`}
              className='group text-ea-ink focus-visible:outline-ea-accent flex shrink-0 items-center gap-3 rounded-full text-[13px] font-medium outline-offset-4 focus-visible:outline-2'
            >
              <span className='hidden @md:inline'>Case study</span>
              <span className='bg-ea-accent text-ea-on-accent grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none'>
                <ArrowUpRight aria-hidden className='size-4' />
              </span>
            </Link>
          </div>

          <div>
            <p className='type-eyebrow'>{project.category}</p>
            <p className='text-ea-ink/80 mt-2 max-w-[62ch] text-[15px] leading-relaxed @3xl:text-[clamp(0.875rem,1.3cqi,1rem)]'>
              {project.intro}
            </p>
          </div>

          <div>
            <h4 className='text-ea-muted text-[11px] font-semibold tracking-[0.2em] uppercase'>Key contributions</h4>
            <ul className='mt-2.5 space-y-2 @3xl:space-y-[clamp(0.25rem,0.7cqi,0.5rem)]'>
              {project.contributions.slice(0, FEATURED_CONTRIBUTIONS).map(item => (
                <li
                  key={item}
                  className='text-ea-ink/85 relative pl-5 text-[14px] leading-snug @3xl:text-[clamp(0.8125rem,1.2cqi,0.9375rem)]'
                >
                  <span aria-hidden className='bg-ea-accent absolute top-[0.6em] left-0 h-px w-2.5' />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className='mt-auto'>
            <h4 className='sr-only'>Technology stack</h4>
            <ul className='flex flex-wrap gap-1.5'>
              {project.stack.map(tech => (
                <li
                  key={tech}
                  className='bg-ea-page text-ea-ink/80 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.1)]'
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}
