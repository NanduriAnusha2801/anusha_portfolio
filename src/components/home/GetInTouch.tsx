import { Mail } from 'lucide-react'
import ContactForm from '@/components/contact/ContactForm'
import LinkedInMark from '@/components/icons/LinkedInMark'
import WireframeGlobe from '@/components/contact/WireframeGlobe'
import Reveal from '@/components/ui/Reveal'
import { CONTACT_EMAIL, LINKEDIN_HREF } from '@/data/site'

/**
 * Get in Touch, after scrollxui's "Contact with Globe": a centred introduction, then the contact details with the
 * rotating wireframe globe beside a message form card. Side by side from lg, stacked below (where the globe is
 * shorter, so it never outweighs the form).
 */

const CHANNELS = [
  { icon: Mail, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false },
  { icon: LinkedInMark, label: 'LinkedIn', href: LINKEDIN_HREF, external: true }
]

export default function GetInTouch({ id, title }: { id: string; title: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className='page-container scroll-mt-8 py-10 md:py-14'>
      <div className='mx-auto mb-10 flex max-w-xl flex-col items-center gap-2 text-center md:mb-12'>
        <Reveal y={-12} className='mb-1'>
          <span className='type-eyebrow border-ea-accent/30 bg-ea-accent/10 inline-flex rounded-full border px-4 py-1.5'>
            Contact
          </span>
        </Reveal>
        <Reveal delay={0.15}>
          <h2
            id={`${id}-title`}
            className='type-heading'
          >
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.3}>
          <p className='type-subtitle'>
            Have a role, a project or a question in mind? Send me a message and it will come straight to my inbox.
          </p>
        </Reveal>
      </div>

      <div className='mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-2'>
        <Reveal delay={0.2} y={28} className='flex flex-col gap-6'>
          <div className='flex flex-col gap-1.5'>
            <h3 className='text-ea-ink text-xl font-medium'>Contact details</h3>
            <p className='type-subtitle max-w-xs'>
              Email me directly or connect on LinkedIn.
            </p>
          </div>

          <ul className='flex flex-col gap-3'>
            {CHANNELS.map(({ icon: Icon, label, href, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className='group text-ea-muted hover:text-ea-ink focus-visible:outline-ea-accent flex w-fit items-center gap-3 rounded-lg text-[14px] break-all transition-colors duration-200 outline-offset-4 focus-visible:outline-2'
                >
                  <span className='bg-ea-page border-ea-ink/10 group-hover:border-ea-accent/40 group-hover:bg-ea-accent/10 grid size-9 shrink-0 place-items-center rounded-lg border transition-colors duration-200'>
                    <Icon aria-hidden className='text-ea-muted group-hover:text-ea-accent size-4 transition-colors duration-200' />
                  </span>
                  {label}
                  {external && <span className='sr-only'> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>

          {/* The globe rises from below a soft fade, as in the reference */}
          <div className='relative h-40 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_45%,transparent)] sm:h-52 lg:h-64'>
            <WireframeGlobe className='absolute top-0 left-1/2 w-full max-w-md -translate-x-1/2 lg:left-0 lg:translate-x-0' />
          </div>
        </Reveal>

        <Reveal
          delay={0.35}
          y={28}
          className='bg-ea-page border-ea-ink/10 relative flex flex-col gap-5 rounded-2xl border p-6 sm:p-8'
        >
          <div>
            <h3 className='text-ea-ink text-lg font-medium'>Send a message</h3>
            <p className='text-ea-muted mt-0.5 text-[14px]'>All fields are required.</p>
          </div>
          {/* The reference's dotted divider */}
          <div
            aria-hidden
            className='text-ea-ink/25 h-4 w-full [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]'
            style={{ backgroundImage: 'radial-gradient(circle, currentColor 0.8px, transparent 0.8px)', backgroundSize: '6px 100%' }}
          />
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
