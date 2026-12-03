import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'
import type { CaseStudy } from '@/data/case-studies'

const STAGES = ['Challenge', 'Approach', 'Solution', 'Outcome'] as const

/**
 * Section 07: each challenge as a four-stage story, Challenge → Approach → Solution → Outcome, read left to right
 * from lg (two by two on tablets, a column on phones). The outcome is the coral stage.
 */
export default function ChallengeSolution({ challenges }: { challenges: CaseStudy['challenges'] }) {
  return (
    <ol className='flex flex-col gap-4'>
      {challenges.map((item, index) => {
        const text = [item.challenge, item.approach, item.solution, item.outcome]
        return (
          <li key={item.challenge}>
            <Reveal delay={Math.min(index, 3) * 0.06} y={12}>
              <article className='border-ea-ink/10 bg-ea-page rounded-[22px] border p-2'>
                <h3 className='sr-only'>{item.challenge}</h3>
                <ol className='grid gap-2 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))]'>
                  {STAGES.map((stage, s) => {
                    const outcome = stage === 'Outcome'
                    return (
                      <li
                        key={stage}
                        className={`relative rounded-2xl px-4 py-4 md:px-5 ${
                          outcome ? 'bg-ea-accent/10' : s === 0 ? 'bg-ea-paper' : 'bg-ea-paper/60'
                        }`}
                      >
                        <p className={`flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase ${outcome ? 'text-ea-accent' : 'text-ea-muted'}`}>
                          <span className='tabular-nums'>{s + 1}</span>
                          {stage}
                        </p>
                        <p className={`mt-1.5 text-[15px] leading-snug ${outcome ? 'text-ea-ink font-semibold' : s === 0 ? 'text-ea-ink font-semibold' : 'text-ea-ink/80'}`}>
                          {text[s]}
                        </p>
                        {s < 3 && (
                          <span
                            aria-hidden
                            className='bg-ea-page border-ea-ink/10 text-ea-ink/50 absolute top-1/2 -right-3.5 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full border lg:grid'
                          >
                            <ArrowRight className='size-3.5' />
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </article>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}
