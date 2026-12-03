import Link from 'next/link'
import { Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import LinkedInMark from '@/components/icons/LinkedInMark'
import AnimatedWaveFooter from '@/components/ui/AnimatedWaveFooter'
import ArrowFillButton from '@/components/ui/ArrowFillButton'
import { CONTACT_EMAIL, CONTACT_LOCATION, CONTACT_PHONE, LINKEDIN_HREF, RESUME_HREF } from '@/data/site'

/**
 * The site footer on every page, on the Animated Wave Footer: the introduction, Explore links to the pages, contact
 * details and the résumé (opened in a new tab). Four columns on desktop, two on tablet, stacked on mobile.
 */

const EXPLORE = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' }
]

type ContactItem = {
  icon: LucideIcon | typeof LinkedInMark
  label: string
  href?: string
  external?: boolean
}

const CONTACT: ContactItem[] = [
  { icon: Mail, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Phone, label: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, '')}` },
  { icon: MapPin, label: CONTACT_LOCATION },
  { icon: LinkedInMark, label: 'LinkedIn', href: LINKEDIN_HREF, external: true }
]

const HEADING = 'type-eyebrow mb-5'
const LINK = 'hover:text-ea-accent focus-visible:outline-ea-accent rounded-sm transition-colors outline-offset-4 focus-visible:outline-2'

export default function Footer() {
  return (
    <AnimatedWaveFooter className='pb-28 lg:pb-0'>
      <div className='grid gap-10 md:grid-cols-2 md:gap-x-12 lg:grid-cols-[1.5fr_0.8fr_1.3fr_0.9fr] lg:gap-x-10'>
        {/* The introduction, kept prominent */}
        <div className='md:col-span-2 lg:col-span-1'>
          <p className='font-ea-display text-ea-ink text-[clamp(1.75rem,4vw,2.5rem)] leading-none font-black tracking-[-0.02em] uppercase'>
            Anusha Nanduri
          </p>
          <p className='type-eyebrow mt-3'>Full Stack Developer</p>
          <p className='type-body mt-4 max-w-sm'>
            Building web and mobile experiences with thoughtful engineering, clean architecture and AI-assisted
            development.
          </p>
        </div>

        <nav aria-labelledby='footer-explore'>
          <h2 id='footer-explore' className={HEADING}>
            Explore
          </h2>
          <ul className='text-ea-ink space-y-3 text-[14px]'>
            {EXPLORE.map(item => (
              <li key={item.href}>
                <Link href={item.href} className={LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={HEADING}>Get in touch</h2>
          <address className='text-ea-ink space-y-3 text-[14px] not-italic'>
            {CONTACT.map(({ icon: Icon, label, href, external }) => {
              const content = (
                <>
                  <Icon aria-hidden className='text-ea-muted size-4 shrink-0' />
                  <span className='min-w-0 break-all'>{label}</span>
                  {external && <span className='sr-only'> (opens in a new tab)</span>}
                </>
              )
              return (
                <p key={label}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={`inline-flex items-center gap-2.5 ${LINK}`}
                    >
                      {content}
                    </a>
                  ) : (
                    <span className='inline-flex items-center gap-2.5'>{content}</span>
                  )}
                </p>
              )
            })}
          </address>
        </div>

        <div>
          <h2 className={HEADING}>Resume</h2>
          <p className='type-body mb-5'>My full résumé as a PDF.</p>
          <ArrowFillButton href={RESUME_HREF} newTab ariaLabel='View Resume (PDF, opens in a new tab)'>
            View Resume
          </ArrowFillButton>
        </div>
      </div>

      <div className='border-ea-ink/10 mt-12 border-t py-8 text-center md:mt-16'>
        <p className='text-ea-muted text-[13px]'>© 2026 Anusha Nanduri. All rights reserved.</p>
      </div>
    </AnimatedWaveFooter>
  )
}
