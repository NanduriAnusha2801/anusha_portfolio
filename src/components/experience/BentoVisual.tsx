import Image from 'next/image'
import { ArrowRight, Container, Database, Monitor, RotateCcw, Server, Smartphone, type LucideIcon } from 'lucide-react'
import type { BentoVisual as BentoVisualData } from '@/data/experience'

/**
 * The working visual at the top of a role's bento card, after Marketing Feature Bento's card visuals: real
 * screenshots for the applications, before/after bars for improvements, small diagrams for workflows and APIs,
 * stat tiles for collaboration, grouped tags for technologies and abstract viewports for responsive work.
 * Everything drawn here is a diagram of the stated facts; no application screen is invented.
 */

const PANEL = 'border-ea-ink/10 bg-ea-paper rounded-[14px] border'
const MONO = 'font-ea-mono text-[11px] tracking-[0.02em]'

export default function BentoVisual({ visual }: { visual: BentoVisualData }) {
  switch (visual.type) {
    case 'apps':
      return <Apps {...visual} />
    case 'compare':
      return <Compare {...visual} />
    case 'api':
      return <Api {...visual} />
    case 'flow':
      return <Flow {...visual} />
    case 'stats':
      return <Stats {...visual} />
    case 'tech':
      return <Tech {...visual} />
    case 'devices':
      return <Devices {...visual} />
    case 'releases':
      return <Releases {...visual} />
  }
}

/** The big figure a metric card leads with */
function Figure({ value }: { value: string }) {
  return (
    <p className='font-ea-display text-ea-accent text-[clamp(2.5rem,4vw,3.25rem)] leading-none font-black tracking-[-0.03em] tabular-nums'>
      {value}
    </p>
  )
}

function Apps({ apps }: Extract<BentoVisualData, { type: 'apps' }>) {
  return (
    <ul className='grid w-full grid-cols-1 gap-3 sm:grid-cols-3'>
      {apps.map(app => (
        <li key={app.name} className='flex flex-col gap-2.5'>
          {/* The whole screenshot, never cropped, on the warm white of its frame */}
          <div
            className={`${PANEL} bg-ea-page relative aspect-[4/3] overflow-hidden transition-transform duration-300 group-hover/card:-translate-y-0.5 motion-reduce:transition-none`}
          >
            <Image src={app.image} alt={app.alt} fill unoptimized sizes='(min-width: 1024px) 20vw, 90vw' className='object-contain p-2' />
          </div>
          <div>
            <p className='text-ea-ink text-[14px] leading-tight font-semibold'>{app.name}</p>
            <p className='text-ea-muted mt-0.5 text-[12px]'>{app.category}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Before/after bars, the "after" bar drawn at the stated proportion of "before" */
function Compare({ value, measure, before, after }: Extract<BentoVisualData, { type: 'compare' }>) {
  const rows = [
    { label: 'Before', share: 100, tone: 'bg-ea-ink/18' },
    { label: 'After', share: (after / before) * 100, tone: 'bg-ea-accent' }
  ]
  return (
    <div className='flex w-full flex-col gap-4'>
      <Figure value={value} />
      <div className={`${PANEL} flex flex-col gap-2.5 p-3.5`}>
        <p className={`${MONO} text-ea-muted`}>{measure}</p>
        {rows.map(row => (
          <div key={row.label} className='grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-2'>
            <span className={`${MONO} text-ea-muted`}>{row.label}</span>
            <span className='bg-ea-ink/5 h-2.5 rounded-full'>
              <span className={`block h-full rounded-full ${row.tone}`} style={{ width: `${row.share}%` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Clients call the REST APIs, which serve the named areas */
function Api({ value, client, api, endpoints }: Extract<BentoVisualData, { type: 'api' }>) {
  return (
    <div className='flex w-full flex-col gap-4'>
      <Figure value={value} />
      <div className={`${PANEL} flex flex-col items-start gap-2 p-3.5`}>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='border-ea-ink/10 bg-ea-page text-ea-ink/85 rounded-md border px-2 py-1 text-[12px] font-medium'>{client}</span>
          <ArrowRight aria-hidden className='text-ea-accent size-3.5' />
          <span className='border-ea-accent/60 bg-ea-accent/8 text-ea-ink rounded-md border px-2 py-1 text-[12px] font-medium'>{api}</span>
        </div>
        <ul className='flex flex-wrap gap-1.5 pl-1'>
          {endpoints.map(endpoint => (
            <li key={endpoint} className={`${MONO} text-ea-ink/75 bg-ea-page rounded px-1.5 py-0.5`}>
              {endpoint}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Steps joined by coral arrows; a loop marks a cycle that repeats */
function Flow({ value, steps, loop }: Extract<BentoVisualData, { type: 'flow' }>) {
  return (
    <div className='flex w-full flex-col gap-4'>
      {value && <Figure value={value} />}
      <ol className='flex flex-wrap items-center gap-x-1.5 gap-y-2'>
        {steps.map((step, index) => (
          <li key={step} className='flex items-center gap-1.5'>
            <span
              className={`rounded-lg border px-2.5 py-1.5 text-[12px] leading-snug font-medium ${
                index === 0 ? 'border-ea-accent/60 bg-ea-accent/8 text-ea-ink' : 'border-ea-ink/10 bg-ea-paper text-ea-ink/85'
              }`}
            >
              {step}
            </span>
            {index < steps.length - 1 && <ArrowRight aria-hidden className='text-ea-accent size-3.5 shrink-0' />}
          </li>
        ))}
        {loop && (
          <li className={`${MONO} text-ea-muted flex items-center gap-1.5 pl-1`}>
            <RotateCcw aria-hidden className='text-ea-accent size-3.5' />
            repeat
          </li>
        )}
      </ol>
    </div>
  )
}

function Stats({ stats }: Extract<BentoVisualData, { type: 'stats' }>) {
  return (
    <dl className='grid w-full grid-cols-2 gap-3'>
      {stats.map(stat => (
        <div key={stat.label} className={`${PANEL} flex flex-col-reverse gap-1.5 p-4`}>
          <dt className='text-ea-muted text-[12px] leading-snug'>{stat.label}</dt>
          <dd className='font-ea-display text-ea-ink text-[2.25rem] leading-none font-black tracking-[-0.03em] tabular-nums'>
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

// A minimal icon for each technology group, by name
const GROUP_ICONS: Record<string, LucideIcon> = {
  Frontend: Monitor,
  Mobile: Smartphone,
  Backend: Server,
  Data: Database,
  Tooling: Container
}

/**
 * The technology stack as a small architecture: the client groups (frontend, mobile) stacked on the left, joined
 * by coral connectors to the backend and on to data, with tooling as a slim strip beneath that supports them all.
 * The groups are taken in order: the first two are the clients, the third the backend, the fourth data, any more
 * tooling. On tablets the groups wrap into a two-column grid; on phones they stack.
 */
function Tech({ groups }: Extract<BentoVisualData, { type: 'tech' }>) {
  const numbered = groups.map((group, index) => ({ ...group, number: index + 1 }))
  const [frontend, mobile, backend, data, ...tooling] = numbered

  return (
    <div className='flex w-full flex-col gap-3'>
      <div className='grid gap-3 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_2.25rem_minmax(0,1.3fr)_2.25rem_minmax(0,1fr)] lg:items-center lg:gap-0'>
        <div className='grid gap-3 sm:grid-cols-2 md:col-span-2 lg:col-span-1 lg:grid-cols-1'>
          {frontend && <TechGroup group={frontend} />}
          {mobile && <TechGroup group={mobile} />}
        </div>
        <Connector />
        {backend && <TechGroup group={backend} />}
        <Connector />
        {data && <TechGroup group={data} />}
      </div>
      {tooling.map(group => (
        <TechGroup key={group.name} group={group} strip />
      ))}
    </div>
  )
}

function TechGroup({ group, strip }: { group: { name: string; items: string[]; number: number }; strip?: boolean }) {
  const Icon = GROUP_ICONS[group.name]
  return (
    <section
      aria-label={`${group.name} technologies`}
      className={`${PANEL} flex gap-3 p-3.5 ${strip ? 'flex-row flex-wrap items-center' : 'flex-col'}`}
    >
      <div className='flex items-center gap-2.5'>
        {Icon && (
          <span className='border-ea-ink/12 bg-ea-page grid size-7 shrink-0 place-items-center rounded-md border'>
            <Icon aria-hidden strokeWidth={1.5} className='text-ea-muted size-3.5' />
          </span>
        )}
        <p className='type-eyebrow'>
          {String(group.number).padStart(2, '0')}
          <span className='text-ea-ink/70'> · {group.name}</span>
        </p>
      </div>
      <ul className='flex flex-wrap gap-1.5'>
        {group.items.map(item => (
          <li
            key={item}
            className='bg-ea-page text-ea-ink/80 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium shadow-[inset_0_0_0_1px_rgb(var(--ea-line-rgb)/0.08)]'
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** A coral line with an arrowhead, joining one column of the architecture to the next (desktop only) */
function Connector() {
  return (
    <span aria-hidden className='hidden items-center px-1.5 lg:flex'>
      <span className='bg-ea-accent/60 h-px flex-1' />
      <span className='border-l-ea-accent size-0 border-y-4 border-l-[5px] border-y-transparent' />
    </span>
  )
}

/** Desktop, tablet and phone viewports as abstract layouts (not application screens) */
function Devices({ browsers, focus }: Extract<BentoVisualData, { type: 'devices' }>) {
  const block = 'bg-ea-ink/8 rounded-[3px]'
  return (
    <div className='flex w-full flex-col gap-4'>
      <div aria-hidden className='flex items-end justify-center gap-3 sm:gap-4'>
        {/* Desktop: header, wide hero, three columns */}
        <div className='border-ea-ink/15 bg-ea-page w-[52%] rounded-lg border p-2'>
          <div className='mb-2 flex gap-1'>
            <span className='bg-ea-ink/15 size-1.5 rounded-full' />
            <span className='bg-ea-ink/15 size-1.5 rounded-full' />
            <span className='bg-ea-ink/15 size-1.5 rounded-full' />
          </div>
          <div className={`${block} mb-1.5 h-2.5`} />
          <div className='bg-ea-accent/25 mb-1.5 h-9 rounded-[3px]' />
          <div className='grid grid-cols-3 gap-1.5'>
            <div className={`${block} h-6`} />
            <div className={`${block} h-6`} />
            <div className={`${block} h-6`} />
          </div>
        </div>
        {/* Tablet: two columns */}
        <div className='border-ea-ink/15 bg-ea-page w-[26%] rounded-lg border p-1.5'>
          <div className={`${block} mb-1.5 h-2`} />
          <div className='bg-ea-accent/25 mb-1.5 h-7 rounded-[3px]' />
          <div className='grid grid-cols-2 gap-1.5'>
            <div className={`${block} h-6`} />
            <div className={`${block} h-6`} />
          </div>
        </div>
        {/* Phone: one column */}
        <div className='border-ea-ink/15 bg-ea-page w-[14%] rounded-lg border p-1'>
          <div className={`${block} mb-1 h-1.5`} />
          <div className='bg-ea-accent/25 mb-1 h-6 rounded-[3px]' />
          <div className={`${block} mb-1 h-4`} />
          <div className={`${block} h-4`} />
        </div>
      </div>
      <div className='flex flex-wrap items-center justify-center gap-1.5'>
        {browsers.map(browser => (
          <span key={browser} className={`${MONO} border-ea-ink/10 bg-ea-page text-ea-ink/75 rounded-full border px-2 py-0.5`}>
            {browser}
          </span>
        ))}
        {focus.map(item => (
          <span key={item} className={`${MONO} border-ea-accent/50 text-ea-ink/80 rounded-full border px-2 py-0.5`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/** A release line with one marker per feature release */
function Releases({ count }: Extract<BentoVisualData, { type: 'releases' }>) {
  return (
    <div className='flex w-full flex-col gap-5'>
      <Figure value={String(count)} />
      <div aria-hidden className='relative flex items-center justify-between px-1'>
        <span className='bg-ea-ink/15 absolute inset-x-1 top-1/2 h-px -translate-y-1/2' />
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className='relative flex flex-col items-center gap-2'>
            <span className='bg-ea-accent ring-ea-page size-3 rounded-full ring-4' />
          </span>
        ))}
      </div>
      <div aria-hidden className='flex justify-between px-1'>
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className={`${MONO} text-ea-muted`}>
            Release {index + 1}
          </span>
        ))}
      </div>
    </div>
  )
}
