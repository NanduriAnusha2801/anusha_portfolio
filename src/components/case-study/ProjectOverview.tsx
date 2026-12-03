import ShotFrame from '@/components/case-study/ShotFrame'
import Reveal from '@/components/ui/Reveal'
import type { CaseStudy } from '@/data/case-studies'
import type { Project } from '@/data/projects'

/**
 * Section 01: what the application is, at a glance. The summary in large type, Anusha's involvement, the category
 * and the key technologies, beside real screenshots: one browser window for a web app, or a short row of phones for
 * the mobile app, sized so the two columns are about the same height. The figures stay in Results.
 */
export default function ProjectOverview({ project, study }: { project: Project; study: CaseStudy }) {
  const mobile = study.device === 'mobile'
  return (
    <div
      className={`grid items-center gap-10 ${
        mobile ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14'
      }`}
    >
      <Reveal>
        <p className='text-ea-ink text-[clamp(1.25rem,2.1vw,1.625rem)] leading-snug font-medium tracking-[-0.015em]'>
          {study.summary}
        </p>

        <dl className='border-ea-ink/10 mt-8 grid gap-5 border-t pt-6 sm:grid-cols-2'>
          <div>
            <dt className='type-eyebrow'>My involvement</dt>
            <dd className='text-ea-ink mt-2 text-[15px] font-semibold'>{study.involvement.role}</dd>
            <dd className='text-ea-muted mt-0.5 text-[14px]'>{study.involvement.context}</dd>
          </div>
          <div>
            <dt className='type-eyebrow'>Category</dt>
            <dd className='text-ea-ink mt-2 text-[15px] font-semibold'>{project.category}</dd>
          </div>
        </dl>

        <p className='type-eyebrow mt-6'>Key technologies</p>
        <ul aria-label='Key technologies' className='mt-3 flex flex-wrap gap-1.5'>
          {project.stack.map(tech => (
            <li
              key={tech}
              className='bg-ea-page text-ea-ink/80 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.1)]'
            >
              {tech}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.15} y={20}>
        {mobile ? (
          // The middle phone leads; the two beside it are a little smaller
          <div className='mx-auto flex max-w-[27rem] items-center justify-center gap-3 sm:gap-4'>
            {study.preview.map((shot, index) => (
              <div key={shot.src} className={index === 1 ? 'w-[36%]' : 'w-[30%]'}>
                <ShotFrame
                  shot={shot}
                  device='mobile'
                  alt={`${project.name}: ${shot.title}. ${shot.caption}`}
                  sizes='160px'
                  priority
                  phoneWidth='none'
                />
              </div>
            ))}
          </div>
        ) : (
          <ShotFrame
            shot={study.preview[0]}
            device={study.device}
            alt={`${project.name}: ${study.preview[0].title}. ${study.preview[0].caption}`}
            sizes='(min-width: 1024px) 50vw, 100vw'
            priority
          />
        )}
      </Reveal>
    </div>
  )
}
