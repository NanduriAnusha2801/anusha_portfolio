import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/data/projects'

/**
 * A project's entry point: its name and category, linking to its case study. Used on the Projects page and the
 * Home page's featured projects. Room for a cover image and summary once that content exists.
 */
export default function ProjectCard({ project }: { project: Project }) {
  // The wrapper is a size container, so the name scales with the card and long names (SKILLORBIT360) always fit
  return (
    <div className='@container h-full'>
      <Link
        href={`/projects/${project.slug}`}
        className='group bg-ea-paper in-data-[tone=cream]:bg-ea-page focus-visible:outline-ea-accent flex h-full flex-col justify-between gap-10 rounded-xl p-6 shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.06)] transition-colors duration-300 outline-offset-4 hover:bg-ea-paper-hover focus-visible:outline-2 md:p-7'
      >
        <span className='flex items-start justify-between gap-4'>
          <span className='text-ea-muted text-[11px] font-semibold tracking-[0.2em] uppercase'>{project.category}</span>
          <span
            aria-hidden
            className='bg-ea-accent text-ea-on-accent grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none'
          >
            <ArrowUpRight className='size-4' />
          </span>
        </span>
        <span className='font-ea-display text-ea-ink text-[min(2.25rem,8.5cqi)] leading-none font-black uppercase'>
          {project.name}
        </span>
      </Link>
    </div>
  )
}
