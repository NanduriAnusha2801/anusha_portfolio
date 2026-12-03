import { SKILL_ICONS } from '@/data/skills'

/**
 * One skill in a Technical Expertise column: a warm-white card with a fine border, the coral bullet, the name (up
 * to two lines, so every card keeps the same height) and, where one fits, a small muted line icon. Hovering lifts
 * it slightly.
 */
export default function SkillCard({ skill }: { skill: string }) {
  const Icon = SKILL_ICONS[skill]

  return (
    <span className='bg-ea-page text-ea-ink border-ea-ink/10 flex h-14 items-center gap-3 rounded-xl border px-3.5 transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-12px_rgb(var(--ea-shadow-rgb)/0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-4'>
      <span aria-hidden className='bg-ea-accent size-1.5 shrink-0 rounded-full' />
      <span className='line-clamp-2 min-w-0 flex-1 text-[14px] leading-tight font-medium'>{skill}</span>
      {Icon && <Icon aria-hidden strokeWidth={1.75} className='text-ea-muted/70 size-4 shrink-0' />}
    </span>
  )
}
