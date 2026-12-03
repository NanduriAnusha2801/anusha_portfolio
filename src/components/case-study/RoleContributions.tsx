import { Users } from 'lucide-react'
import { ICONS } from '@/components/case-study/icons'
import Reveal from '@/components/ui/Reveal'
import type { CaseStudy } from '@/data/case-studies'

/**
 * Section 03: Anusha's own contributions as responsibility cards (area and what she did; the figures live in Results), kept visibly apart from the work she shared with the team, which sits in a dashed panel below.
 */
export default function RoleContributions({ role }: { role: CaseStudy['role'] }) {
  return (
    <div>
      <p className='text-ea-ink flex items-center gap-2 text-[13px] font-semibold'>
        <span aria-hidden className='bg-ea-accent size-2 rounded-full' />
        My contributions
      </p>
      <ul className='mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
        {role.mine.map((item, index) => {
          const Icon = ICONS[item.icon]
          return (
            <li key={item.area}>
              <Reveal delay={Math.min(index, 4) * 0.05} y={14} className='h-full'>
                <article className='border-ea-ink/10 bg-ea-page hover:border-ea-ink/20 flex h-full flex-col rounded-[22px] border p-5 transition-colors duration-200 md:p-6'>
                  <span className='bg-ea-accent/10 text-ea-accent grid size-10 place-items-center rounded-xl'>
                    <Icon aria-hidden strokeWidth={1.75} className='size-5' />
                  </span>
                  <h3 className='text-ea-ink mt-5 text-[16px] font-semibold tracking-[-0.01em]'>{item.area}</h3>
                  <p className='type-body mt-1.5'>{item.did}</p>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>

      {role.team && (
        <Reveal y={12}>
          <div className='border-ea-ink/15 mt-6 rounded-[22px] border border-dashed p-5 md:p-6'>
            <p className='text-ea-muted flex items-center gap-2 text-[13px] font-semibold'>
              <Users aria-hidden strokeWidth={1.75} className='size-4' />
              With the team
            </p>
            <ul className='mt-3 space-y-1.5'>
              {role.team.map(line => (
                <li key={line} className='text-ea-ink/75 flex gap-2.5 text-[15px] leading-relaxed'>
                  <span aria-hidden className='bg-ea-ink/25 mt-2.5 size-1 shrink-0 rounded-full' />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}
    </div>
  )
}
