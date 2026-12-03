import SkillCard from '@/components/home/SkillCard'
import VerticalMarquee from '@/components/ui/VerticalMarquee'
import type { SkillGroup } from '@/data/skills'

// Seconds per loop for each column: all different, so the columns move at slightly different speeds and never line up
const DURATIONS = [34, 40, 30, 44, 37]

/**
 * Technical Expertise: one self-scrolling column per skill group under its stationary heading, directions
 * alternating (down, up, down, up, down). Five columns side by side on desktop, three on tablet and smaller
 * laptops, two on mobile (the last group then spans both).
 */
export default function TechnicalExpertise({ id, title, groups }: { id: string; title: string; groups: SkillGroup[] }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className='page-container scroll-mt-8 py-10 md:py-14'>
      <p className='type-eyebrow'>The tools behind my work</p>
      <h2 id={`${id}-title`} className='type-heading mt-3'>
        {title}
      </h2>
      <p className='type-subtitle mt-2 max-w-xl'>
        Technologies and tools I use to build scalable web and mobile applications.
      </p>

      <div className='mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:mt-10 md:grid-cols-3 xl:grid-cols-5'>
        {groups.map((group, index) => (
          // Each group spans two rows of the grid (heading, column) through a subgrid, so headings in a row share one
          // height and the columns beside each other start level even when a heading wraps
          <div key={group.id} className='row-span-2 grid min-w-0 grid-rows-subgrid gap-y-4 max-md:last:odd:col-span-2'>
            <h3 className='flex items-baseline gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase'>
              <span className='text-ea-accent'>{String(index + 1).padStart(2, '0')}</span>
              <span className='text-ea-muted'>{group.title}</span>
            </h3>
            <VerticalMarquee
              label={`${group.title} skills`}
              direction={index % 2 === 0 ? 'down' : 'up'}
              duration={DURATIONS[index % DURATIONS.length]}
              className='[--vm-height:20rem] md:[--vm-height:26rem]'
              items={group.skills.map(skill => ({ key: skill, node: <SkillCard skill={skill} /> }))}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
