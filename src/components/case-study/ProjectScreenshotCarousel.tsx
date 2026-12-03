'use client'

import { getImageProps } from 'next/image'
import FocusPullCarousel, { type Slide } from '@/components/ui/focus-pull-carousel'
import type { CaseStudy } from '@/data/case-studies'

type ProjectScreenshotCarouselProps = {
  projectName: string
  shots: CaseStudy['gallery']
  device: CaseStudy['device']
}

/**
 * Section 09: the project's real screenshots in the Focus Pull Carousel. The centred screen is sharp and full size,
 * its neighbours soften and shrink; native scrolling, snapping, touch, drag, arrow keys and the previous/next buttons
 * all work, and autoplay runs only while it's on screen (never under reduced motion). Each screenshot is shown
 * whole at its own proportions, served through Next's image optimiser, with its title, caption and position.
 */
export default function ProjectScreenshotCarousel({ projectName, shots, device }: ProjectScreenshotCarouselProps) {
  const mobile = device === 'mobile'
  const slides: Slide[] = shots.map(shot => ({
    image: getImageProps({
      src: shot.src,
      alt: '',
      width: mobile ? 300 : 960,
      height: Math.round(((mobile ? 300 : 960) * shot.height) / shot.width)
    }).props.src,
    title: shot.title,
    caption: shot.caption,
    alt: `${projectName}: ${shot.title}. ${shot.caption}`
  }))

  return (
    <FocusPullCarousel
      slides={slides}
      className='cs-carousel'
      height='auto'
      cardWidth={mobile ? 'min(58vw, 15.5rem)' : 'min(max(66vw, 280px), 860px)'}
      aspect={mobile ? '9 / 20' : '2 / 1'}
      fit='contain'
      // A gentle focus pull: neighbours shrink and soften but stay recognisable, on any background
      blur={2.5}
      depth={0.3}
      background='transparent'
      ink='var(--color-ea-ink)'
      ariaLabel={`${projectName} screenshots`}
      style={{ paddingBlock: '8px' }}
    />
  )
}
