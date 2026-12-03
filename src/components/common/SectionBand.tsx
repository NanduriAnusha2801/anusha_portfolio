import type { ReactNode } from 'react'

export type BandTone = 'white' | 'cream'

const TONES: Record<BandTone, string> = {
  white: 'bg-ea-page',
  cream: 'bg-ea-paper'
}

/** Alternating tones for a run of sections, starting from `first` */
export const toneAt = (index: number, first: BandTone = 'white'): BandTone =>
  index % 2 === 0 ? first : first === 'white' ? 'cream' : 'white'

/**
 * A full-width background band behind a page section, for alternating warm white and soft cream down every page.
 * From lg it reaches back under the side nav's column so the colour runs edge to edge; the section inside keeps
 * its usual container and spacing. `data-tone` lets content adapt to the band (e.g. cream cards turn white on cream).
 */
export default function SectionBand({
  tone,
  padded = true,
  children
}: {
  tone: BandTone
  /** Adds the bands' standard vertical padding around the section */
  padded?: boolean
  children: ReactNode
}) {
  return (
    <div data-tone={tone} className={`${TONES[tone]} ${padded ? 'py-6 md:py-10' : ''} lg:-ml-side-nav lg:pl-side-nav`}>
      {children}
    </div>
  )
}
