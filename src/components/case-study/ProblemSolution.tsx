import { ICONS } from '@/components/case-study/icons'
import Reveal from '@/components/ui/Reveal'
import type { CaseStudy } from '@/data/case-studies'

/**
 * Section 02: each problem the application answers, flowing into its solution. A muted problem card, a dotted
 * connector with drifting dots, then the solution card with a coral edge. Side by side from md, stacked below.
 */
export default function ProblemSolution({ pairs }: { pairs: CaseStudy['problem'] }) {
  return (
    <ol className='flex flex-col gap-4'>
      {pairs.map((pair, index) => {
        const Icon = ICONS[pair.icon]
        return (
          <li key={pair.problem}>
            <Reveal delay={Math.min(index, 3) * 0.06} y={12}>
              <div className='grid items-stretch md:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)]'>
                <div className='border-ea-ink/10 flex gap-4 rounded-2xl border border-dashed px-5 py-4 md:px-6 md:py-5'>
                  <span className='bg-ea-ink/5 text-ea-ink/70 grid size-9 shrink-0 place-items-center rounded-full'>
                    <Icon aria-hidden strokeWidth={1.75} className='size-4' />
                  </span>
                  <div>
                    <p className='text-ea-muted text-[11px] font-semibold tracking-[0.2em] uppercase'>Problem</p>
                    <p className='text-ea-ink/85 mt-1 text-[15px] leading-relaxed'>{pair.problem}</p>
                  </div>
                </div>

                {/* the connector: across from md, down below it */}
                <div aria-hidden className='flex items-center justify-center py-1 md:py-0'>
                  <span className='cs-flow-y h-6 md:hidden' />
                  <span className='cs-flow-x hidden w-full md:block' />
                </div>

                <div className='bg-ea-page border-ea-ink/10 relative flex gap-4 overflow-hidden rounded-2xl border px-5 py-4 md:px-6 md:py-5'>
                  <span aria-hidden className='bg-ea-accent absolute inset-y-0 left-0 w-1' />
                  <div>
                    <p className='type-eyebrow'>Solution</p>
                    <p className='text-ea-ink mt-1 text-[15px] leading-relaxed font-medium'>{pair.solution}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}
