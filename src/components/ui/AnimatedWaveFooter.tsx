import type { ReactNode } from 'react'
import './animated-wave-footer.css'

/**
 * Animated Wave Footer (21st.dev), as a reusable shell: a warm white to soft cream background with two translucent
 * coral waves drifting slowly along the bottom, and the content above them. The original's newsletter form and
 * generic business columns are left to the caller (see components/common/Footer.tsx).
 *
 * Changes from the original: the waves are drawn twice side by side, with their ends matched in slope, so the
 * loop is seamless at any screen width; the colours come from the portfolio theme; the drift is slow (60s a loop)
 * and stops under reduced motion; the background reaches under the desktop side nav so it spans the full width.
 */

// The original's two wave paths, with the last control point of each mirrored so a tile's end flows into the next
// tile's start without a corner
const WAVES = [
  {
    d: 'M0 250C200 150 400 50 600 100C800 150 1000 350 1200 300C1400 250 1600 350 1800 250V500H0V250Z',
    className: 'text-ea-accent/[0.06]'
  },
  {
    d: 'M0 250C200 200 400 100 600 150C800 200 1000 350 1200 300C1400 250 1600 300 1800 250V500H0V250Z',
    className: 'text-ea-accent/[0.1]'
  }
]

function WaveTile() {
  return (
    <svg className='h-full w-[1800px] shrink-0' viewBox='0 0 1800 500' preserveAspectRatio='none' aria-hidden>
      {WAVES.map(wave => (
        <path key={wave.d} d={wave.d} fill='currentColor' className={wave.className} />
      ))}
    </svg>
  )
}

export default function AnimatedWaveFooter({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <footer
      className={`awf-root relative overflow-hidden pt-16 md:pt-20 lg:-ml-side-nav lg:pl-side-nav ${className}`}
    >
      <div aria-hidden className='pointer-events-none absolute inset-0 overflow-hidden'>
        <div className='absolute bottom-0 left-0 h-[300px] md:h-[380px]'>
          <div className='awf-track'>
            <WaveTile />
            <WaveTile />
          </div>
        </div>
      </div>
      <div className='page-container relative z-10'>{children}</div>
    </footer>
  )
}
