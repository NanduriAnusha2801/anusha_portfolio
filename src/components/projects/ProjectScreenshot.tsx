import Image from 'next/image'
import type { ProjectImage } from '@/data/projects'

type ProjectScreenshotProps = {
  image?: ProjectImage
  className?: string
}

/**
 * A project's screenshot in its warm-white frame: always the whole screenshot, at its own proportions, centred
 * (object-fit: contain), never cropped, zoomed or stretched; the frame's colour fills any space around it. The file
 * is served as supplied (unoptimized), so it is never recompressed or resized. Without an image the frame says a
 * screenshot is coming, so the card's layout is already final.
 */
export default function ProjectScreenshot({ image, className = '' }: ProjectScreenshotProps) {
  return (
    <div
      className={`bg-ea-page relative overflow-hidden rounded-xl shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.06)] ${className}`}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          unoptimized
          draggable={false}
          className='object-contain object-center'
        />
      ) : (
        <div className='border-ea-ink/15 absolute inset-4 flex items-center justify-center rounded-lg border border-dashed md:inset-6'>
          <span className='text-ea-muted text-[11px] font-semibold tracking-[0.2em] uppercase'>Screenshot coming soon</span>
        </div>
      )}
    </div>
  )
}
