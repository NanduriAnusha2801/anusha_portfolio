import { ICONS } from '@/components/case-study/icons'
import Reveal from '@/components/ui/Reveal'
import type { CaseStudy } from '@/data/case-studies'

/**
 * Section 04: the technologies grouped by what they do, as a stack of layers joined by a dotted spine: each layer's
 * role and purpose on the left, its technologies on the right.
 */
export default function TechnologyArchitecture({ layers }: { layers: CaseStudy['stack'] }) {
  return (
    <ol className='relative'>
      {layers.map((layer, index) => {
        const Icon = ICONS[layer.icon]
        const last = index === layers.length - 1
        return (
          <li key={layer.label} className='relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 md:gap-x-6'>
            {/* the spine: an icon per layer, dots running down to the next */}
            <div className='flex flex-col items-center'>
              <span className='bg-ea-page border-ea-ink/10 text-ea-ink relative z-10 grid size-11 place-items-center rounded-xl border'>
                <Icon aria-hidden strokeWidth={1.75} className='size-5' />
              </span>
              {!last && <span aria-hidden className='cs-flow-y min-h-4 flex-1' />}
            </div>

            <Reveal delay={Math.min(index, 4) * 0.05} y={10} className={last ? '' : 'pb-4'}>
              <div className='border-ea-ink/10 bg-ea-page grid gap-3 rounded-2xl border px-5 py-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:items-center md:gap-6'>
                <div>
                  <h3 className='text-ea-ink text-[15px] font-semibold'>{layer.label}</h3>
                  <p className='text-ea-muted mt-0.5 text-[13px] leading-snug'>{layer.purpose}</p>
                </div>
                <ul aria-label={`${layer.label} technologies`} className='flex flex-wrap gap-1.5'>
                  {layer.items.map(item => (
                    <li
                      key={item}
                      className='bg-ea-paper text-ea-ink rounded-lg px-3 py-1.5 text-[13px] leading-none font-medium'
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}
