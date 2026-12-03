/** The Home page's quick statistics. Values are exactly as provided; add no others without a source. */

export type Stat = {
  value: number
  /** Digits after the decimal point, e.g. 1 for 1.5 */
  decimals?: number
  suffix: string
  label: string
}

export const STATS: Stat[] = [
  { value: 1.5, decimals: 1, suffix: '+', label: 'Years of Experience' },
  { value: 3, suffix: '+', label: 'Production Applications' },
  { value: 25, suffix: '+', label: 'Reusable UI Components' },
  { value: 15, suffix: '+', label: 'REST APIs' }
]
