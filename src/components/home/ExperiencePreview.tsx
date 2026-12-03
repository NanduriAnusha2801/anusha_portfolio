import ExperienceEntry from '@/components/experience/ExperienceEntry'
import ArrowFillButton from '@/components/ui/ArrowFillButton'
import ScrollTimeline from '@/components/ui/ScrollTimeline'
import type { Experience } from '@/data/experience'

/**
 * The Home page's Experience preview: a short version of each role on the scroll timeline, then the way through to
 * the full Experience page.
 */
export default function ExperiencePreview({
  id,
  title,
  experiences
}: {
  id: string
  title: string
  experiences: Experience[]
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className='page-container scroll-mt-8 py-10 md:py-14'>
      <h2 id={`${id}-title`} className='type-heading'>
        {title}
      </h2>

      <ScrollTimeline
        className='mt-4 md:mt-6'
        items={experiences.map(experience => ({
          id: experience.id,
          content: <ExperienceEntry experience={experience} />
        }))}
      />

      {/* Lined up with the entries' text */}
      <div className='mt-12 pl-14 sm:mt-16 sm:pl-20'>
        <ArrowFillButton href='/experience'>Explore My Experience</ArrowFillButton>
      </div>
    </section>
  )
}
