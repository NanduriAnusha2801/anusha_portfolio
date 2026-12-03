import { ICONS } from '@/components/case-study/icons'
import Reveal from '@/components/ui/Reveal'
import type { ArchNode, CaseStudy } from '@/data/case-studies'

/**
 * System Architecture: how the product is built, in two cards that share the case study's card language. On the
 * left, the system's layers top to bottom, joined by one dotted spine that names each connection, with the parts
 * Anusha built marked in coral and anything that runs alongside at the foot. On the right, one path through the
 * system (a request or a workflow) as a numbered vertical timeline. Side by side from lg, stacked below.
 */
export default function SystemArchitecture({ architecture }: { architecture: CaseStudy['architecture'] }) {
  const { layers, links, alongside, path } = architecture
  const card = 'border-ea-ink/10 bg-ea-page h-full rounded-[28px] border p-5 sm:p-7'

  return (
    <div className='grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-5'>
      <Reveal y={16}>
        <figure className={card}>
          <figcaption className='flex flex-wrap items-center justify-between gap-3'>
            <span className='text-ea-ink text-[16px] font-semibold'>System layers</span>
            <span className='text-ea-muted flex items-center gap-2 text-[12px]'>
              <span aria-hidden className='bg-ea-accent size-2 rounded-full' />
              My work
            </span>
          </figcaption>

          <ol aria-label='System layers, top to bottom' className='mt-6'>
            {layers.map((layer, index) => (
              <li key={layer.label}>
                <div className='bg-ea-paper/70 grid gap-3 rounded-2xl p-3 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-center sm:p-3.5'>
                  <p className='text-ea-muted px-1 text-[11px] font-semibold tracking-[0.2em] uppercase'>{layer.label}</p>
                  <ul className='flex flex-wrap gap-2'>
                    {layer.nodes.map(node => (
                      <Node key={node.name} node={node} />
                    ))}
                  </ul>
                </div>
                {index < links.length && <Connection label={links[index]} />}
              </li>
            ))}
          </ol>

          {alongside && (
            <div className='border-ea-ink/10 mt-6 flex flex-wrap items-center gap-2 border-t border-dashed pt-5'>
              <span className='text-ea-muted mr-1 text-[11px] font-semibold tracking-[0.2em] uppercase'>{alongside.label}</span>
              {alongside.items.map(item => (
                <span key={item} className='border-ea-ink/10 text-ea-ink rounded-lg border px-2.5 py-1.5 text-[13px] font-medium'>
                  {item}
                </span>
              ))}
            </div>
          )}
        </figure>
      </Reveal>

      <Reveal y={16} delay={0.1}>
        <figure className={card}>
          <figcaption className='text-ea-ink text-[16px] font-semibold'>{path.title}</figcaption>
          <ol className='mt-6'>
            {path.steps.map((step, index) => {
              const last = index === path.steps.length - 1
              return (
                <li key={step.label} className='relative flex gap-4 pb-5 last:pb-0'>
                  {!last && <span aria-hidden className='cs-flow-y absolute top-8 bottom-0 left-[12px]' />}
                  <span className='border-ea-accent/40 text-ea-accent bg-ea-page relative grid size-7 shrink-0 place-items-center rounded-full border text-[12px] font-bold tabular-nums'>
                    {index + 1}
                  </span>
                  <span className='min-w-0 pt-0.5'>
                    <span className='text-ea-ink block text-[15px] leading-snug font-semibold'>{step.label}</span>
                    <span className='text-ea-muted mt-0.5 block text-[13px] leading-snug'>{step.detail}</span>
                  </span>
                </li>
              )
            })}
          </ol>
        </figure>
      </Reveal>
    </div>
  )
}

function Node({ node }: { node: ArchNode }) {
  const Icon = ICONS[node.icon]
  return (
    <li
      className={`bg-ea-page relative flex min-w-0 items-center gap-2.5 rounded-xl border px-3 py-2.5 ${
        node.mine ? 'border-ea-accent/45' : 'border-ea-ink/10'
      }`}
    >
      <Icon aria-hidden strokeWidth={1.75} className={`size-4 shrink-0 ${node.mine ? 'text-ea-accent' : 'text-ea-ink/60'}`} />
      <span className='min-w-0'>
        <span className='text-ea-ink block text-[14px] leading-tight font-semibold'>
          {node.name}
          {node.mine && <span className='sr-only'> (my work)</span>}
        </span>
        {node.detail && <span className='text-ea-muted mt-0.5 block text-[12px] leading-snug'>{node.detail}</span>}
      </span>
      {node.mine && <span aria-hidden className='bg-ea-accent absolute -top-1 -right-1 size-2.5 rounded-full ring-2 ring-ea-page' />}
    </li>
  )
}

/** The connection between two layers: a short dotted line with the protocol named beside it */
function Connection({ label }: { label: string }) {
  return (
    <div className='flex h-11 items-stretch gap-3 pl-[1.4rem] sm:pl-[8.1rem]'>
      <span aria-hidden className='cs-flow-y' />
      <span className='text-ea-ink/70 self-center text-[12px] font-medium'>{label}</span>
    </div>
  )
}
