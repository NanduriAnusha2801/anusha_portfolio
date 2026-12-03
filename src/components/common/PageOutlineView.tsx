import type { ReactNode } from 'react'
import type { PageOutline } from '@/data/pages'
import PageHeader from './PageHeader'
import SectionBand, { toneAt } from './SectionBand'

/**
 * Renders a page from its outline in src/data/pages.ts: the header (on cream), then each section in order on
 * alternating bands, starting with warm white. Each section renders as the component given for its id in `built`. `data-page-end` tells the footer which tone it follows.
 */
export default function PageOutlineView({
  outline,
  built
}: {
  outline: PageOutline
  built: Record<string, ReactNode>
}) {
  const lastTone = toneAt(outline.sections.length - 1)

  return (
    <div className='page-enter' data-page-end={outline.sections.length ? lastTone : 'cream'}>
      <PageHeader eyebrow={outline.eyebrow} title={outline.title} />
      {outline.sections.map((section, index) => (
        <SectionBand key={section.id} tone={toneAt(index)}>
          {built[section.id]}
        </SectionBand>
      ))}
    </div>
  )
}
