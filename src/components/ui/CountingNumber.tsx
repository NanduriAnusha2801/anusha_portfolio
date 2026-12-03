'use client'

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type ValueAnimationTransition
} from 'motion/react'

/**
 * Counting Number, after cnippet-dev's component on 21st.dev: a motion value tweens from `from` to `target`
 * (3s, easeInOut by default) and is rendered through a transform, so counting never re-renders React.
 *
 * Additions to the original: `decimals` (so 1.5 counts as 0.0 → 1.5 instead of rounding to 2), a fixed en-US
 * format so server and browser render the same text, and an instant jump to the target under reduced motion.
 */

export type CountingNumberHandle = { startAnimation: () => void }

type CountingNumberProps = {
  className?: string
  'aria-hidden'?: boolean
  from?: number
  target?: number
  /** Digits after the decimal point, kept fixed while counting */
  decimals?: number
  transition?: ValueAnimationTransition<number>
  onStart?: () => void
  onComplete?: () => void
  /** Start as soon as this is true; false leaves it to the `startAnimation` handle */
  autoStart?: boolean
}

// The original's defaults, kept at module level so the start callback stays stable between renders
const DEFAULT_TRANSITION: ValueAnimationTransition<number> = { duration: 3, ease: 'easeInOut', type: 'tween' }

const CountingNumber = forwardRef<CountingNumberHandle, CountingNumberProps>(function CountingNumber(
  {
    from = 0,
    target = 100,
    decimals = 0,
    transition = DEFAULT_TRANSITION,
    className,
    onStart,
    onComplete,
    autoStart = true,
    ...props
  },
  ref
) {
  const value = useMotionValue(from)
  const text = useTransform(value, (latest) =>
    latest.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  )
  const controls = useRef<AnimationPlaybackControls | null>(null)
  const reduceMotion = useReducedMotion()

  const startAnimation = useCallback(() => {
    controls.current?.stop()
    onStart?.()

    if (reduceMotion) {
      value.set(target)
      onComplete?.()
      return
    }

    value.set(from)
    controls.current = animate(value, target, { ...transition, onComplete: () => onComplete?.() })
  }, [from, target, transition, onStart, onComplete, value, reduceMotion])

  useImperativeHandle(ref, () => ({ startAnimation }))

  useEffect(() => {
    if (autoStart) startAnimation()
    return () => controls.current?.stop()
  }, [autoStart, startAnimation])

  return (
    <motion.span className={className ? `tabular-nums ${className}` : 'tabular-nums'} {...props}>
      {text}
    </motion.span>
  )
})

export default CountingNumber
