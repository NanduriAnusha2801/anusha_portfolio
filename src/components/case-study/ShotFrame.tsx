import Image from 'next/image'
import type { CaseShot } from '@/data/case-studies'

type ShotFrameProps = {
  shot: CaseShot
  device: 'desktop' | 'mobile'
  alt: string
  sizes: string
  priority?: boolean
  className?: string
  /** The phone frame's maximum width; 'none' lets the parent size it */
  phoneWidth?: string
}

/**
 * A real screenshot in a light device frame: a browser window for the web apps, a phone for the mobile app. The
 * picture keeps its own proportions (never cropped or stretched).
 */
export default function ShotFrame({ shot, device, alt, sizes, priority, className = '', phoneWidth = '15rem' }: ShotFrameProps) {
  const image = (
    <Image
      src={shot.src}
      alt={alt}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className='block h-auto w-full'
    />
  )

  if (device === 'mobile') {
    return (
      <div
        className={`bg-[#1f1a17] dark:ring-1 dark:ring-white/12 mx-auto w-full rounded-[2rem] p-1.5 shadow-[0_24px_48px_-20px_rgb(var(--ea-shadow-rgb)/0.45)] ${className}`}
        style={{ maxWidth: phoneWidth }}
      >
        <div className='overflow-hidden rounded-[1.6rem]'>{image}</div>
      </div>
    )
  }

  return (
    <div
      className={`border-ea-ink/10 bg-ea-page overflow-hidden rounded-xl border shadow-[0_20px_44px_-24px_rgb(var(--ea-shadow-rgb)/0.35)] ${className}`}
    >
      <div aria-hidden className='border-ea-ink/8 flex items-center gap-1.5 border-b px-3 py-2'>
        <span className='bg-ea-ink/15 size-2 rounded-full' />
        <span className='bg-ea-ink/15 size-2 rounded-full' />
        <span className='bg-ea-ink/15 size-2 rounded-full' />
      </div>
      {image}
    </div>
  )
}
