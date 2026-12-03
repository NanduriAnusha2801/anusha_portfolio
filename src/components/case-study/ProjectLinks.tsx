import { ArrowUpRight, FileText, FolderGit2, Globe, Store, type LucideIcon } from 'lucide-react'
import ProjectCard from '@/components/projects/ProjectCard'
import Reveal from '@/components/ui/Reveal'
import type { CaseStudy } from '@/data/case-studies'
import type { Project } from '@/data/projects'
import { RESUME_HREF } from '@/data/site'

const KIND_ICONS: Record<CaseStudy['links'][number]['kind'], LucideIcon> = {
  website: Globe,
  store: Store,
  repository: FolderGit2
}

/** "https://www.stikbook.com/" → "stikbook.com", for the line under each link's label */
const host = (href: string) => new URL(href).hostname.replace(/^www\./, '')

/**
 * The last section: the project's own links (website, store listing or repository, whichever really exist; a
 * project with none shows none), then the next case study and the résumé. Every external link opens in a new tab.
 */
export default function ProjectLinks({ links, next }: { links: CaseStudy['links']; next: Project }) {
  const tile =
    'group border-ea-ink/10 bg-ea-page hover:border-ea-ink/25 focus-visible:outline-ea-accent flex h-full flex-col justify-between gap-8 rounded-[22px] border p-6 transition-colors duration-200 outline-offset-4 focus-visible:outline-2'
  const arrow =
    'text-ea-ink/50 group-hover:text-ea-accent size-5 transition-[color,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none'

  return (
    <div className='flex flex-col gap-8'>
      {links.length > 0 && (
        <Reveal y={12}>
          <p className='type-eyebrow mb-3'>Visit the project</p>
          <ul className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
            {links.map(link => {
              const Icon = KIND_ICONS[link.kind]
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={`${link.label} (opens in a new tab)`}
                    className={tile}
                  >
                    <span className='flex items-start justify-between gap-3'>
                      <span className='bg-ea-accent/10 text-ea-accent grid size-10 place-items-center rounded-xl'>
                        <Icon aria-hidden strokeWidth={1.75} className='size-5' />
                      </span>
                      <ArrowUpRight aria-hidden className={arrow} />
                    </span>
                    <span>
                      <span className='text-ea-ink block text-[16px] font-semibold'>{link.label}</span>
                      <span className='text-ea-muted mt-1 block truncate text-[13px]'>{host(link.href)}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </Reveal>
      )}

      <Reveal y={12}>
        <div className='grid gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'>
          <div role='group' aria-label='Next case study' className='flex flex-col'>
            <p className='type-eyebrow mb-3'>Next case study</p>
            <div className='flex-1'>
              <ProjectCard project={next} />
            </div>
          </div>
          <div className='flex flex-col'>
            <p className='type-eyebrow mb-3'>Résumé</p>
            <a
              href={RESUME_HREF}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Résumé (PDF, opens in a new tab)'
              className={`${tile} flex-1`}
            >
              <span className='flex items-start justify-between gap-3'>
                <FileText aria-hidden className='text-ea-accent size-5' />
                <ArrowUpRight aria-hidden className={arrow} />
              </span>
              <span>
                <span className='text-ea-ink block text-[16px] font-semibold'>Read my résumé</span>
                <span className='text-ea-muted mt-1 block text-[13px]'>PDF, opens in a new tab</span>
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
