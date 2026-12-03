'use client'

import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { getImageProps } from 'next/image'
import { useRouter } from 'next/navigation'
import GlassFolder, { type FolderFile } from '@/components/ui/glass-folder-cards'
import type { Project, ProjectScreenshot } from '@/data/projects'
import './project-folders.css'

/**
 * The Projects page's projects as Glass Folder Cards: each project is a milk-glass folder holding its real
 * screenshots. Hover or focus leans the glass forward; a click opens the folder and fans the screenshots out, and
 * each one leads to the project's case study. The ··· key holds Open/Close and the case study link; Escape or a
 * click elsewhere also closes. Left-aligned columns: three from xl (Vertex starts the second row, under
 * SkillOrbit360), two from md (three would make them too small to read at 1024), one on phones; each folder sizes to its column up to MAX_WIDTH. Each folder has its
 * own colour (a surface, a deeper accent for details, the glass's base behind the label, and a text colour that
 * reads on it), and while closed its screenshots peek out above the glass.
 */

type FolderColour = {
  /** The folder's surface colour */
  tint: string
  /** A deeper shade, for borders, the shadow and the key's glyph */
  deep: string
  /** The glass's colour behind the label; the surface itself unless a darker shade is needed for white text */
  base?: string
  /** Label colour; dark ink unless the folder is dark enough for light text */
  ink?: string
  /** The category line's colour, where the default (from ink or deep) would be too faint on this surface */
  inkSoft?: string
}

const INK = '#1f1a17'

// SkillOrbit360 is a muted blue with light text (its label sits on a slightly deeper shade, for contrast); Stikbook
// a soft coral-pink, too light for white text, so dark ink; StikExam and Vertex stay soft tints with dark text
const FOLDER_COLOURS: Record<string, FolderColour> = {
  skillorbit360: { tint: '#4D829E', deep: '#2F5A71', base: '#44758F', ink: '#FDFCFA' },
  stikbook: { tint: '#E8798F', deep: '#A3475B', inkSoft: '#47282B' },
  stikexam: { tint: '#E5EAF5', deep: '#5C6F99' },
  vertex: { tint: '#EEE7F4', deep: '#7C6892' }
}

/** A folder's colours as the CSS variables project-folders.css reads */
const colourVars = ({ tint, deep, base = tint, ink, inkSoft }: FolderColour) =>
  ({
    '--pf-tint': tint,
    '--pf-deep': deep,
    '--pf-base': base,
    '--pf-ink': ink ?? INK,
    '--pf-ink-soft':
      inkSoft ?? (ink ? `color-mix(in srgb, ${ink} 94%, transparent)` : `color-mix(in srgb, ${deep} 70%, ${INK})`)
  }) as CSSProperties

// The folder's widest size, and the room it keeps on its right for the fanned-out files (the cell's small left
// padding keeps them on screen at the page edge)
const MAX_WIDTH = 350
const SIDE_ROOM = 24

type ProjectFoldersProps = {
  projects: Project[]
  screenshots: Record<string, ProjectScreenshot[]>
}

export default function ProjectFolders({ projects, screenshots }: ProjectFoldersProps) {
  return (
    <div className='project-folders'>
      <ul className='grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 md:gap-y-8 xl:grid-cols-3'>
        {projects.map((project, index) => (
          <ProjectFolder
            key={project.slug}
            project={project}
            screenshots={screenshots[project.slug] ?? []}
            index={index}
          />
        ))}
      </ul>
    </div>
  )
}

function ProjectFolder({
  project,
  screenshots,
  index
}: {
  project: Project
  screenshots: ProjectScreenshot[]
  index: number
}) {
  const router = useRouter()
  const cellRef = useRef<HTMLLIElement>(null)
  const [width, setWidth] = useState(340)
  const [open, setOpen] = useState(false)
  const href = `/projects/${project.slug}`
  const colour = FOLDER_COLOURS[project.slug]

  // The folder is drawn at a fixed pixel width, so follow the column's width
  useLayoutEffect(() => {
    const cell = cellRef.current
    if (!cell) return
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.round(Math.min(MAX_WIDTH, entry.contentRect.width - SIDE_ROOM)))
    )
    observer.observe(cell)
    return () => observer.disconnect()
  }, [])

  // Each screenshot through Next's image optimiser, sized for a file in the folder (the originals are up to 1.2 MB)
  const files: FolderFile[] = screenshots.map(shot => ({
    name: shot.name,
    image: getImageProps({
      src: shot.src,
      alt: '',
      width: 340,
      height: Math.round((340 * shot.height) / shot.width)
    }).props.src,
    href
  }))

  // Screenshots go to the case study through the router; modified clicks keep the browser's own behaviour
  const selectFile = (_file: FolderFile, _index: number, event: MouseEvent<HTMLElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    router.push(href)
  }

  return (
    // Room above for the files to rise into; an open folder sits over its neighbours
    <li
      ref={cellRef}
      className={`relative flex justify-start pt-4 pl-2 ${open ? 'z-20' : 'z-0'}`}
      style={colour ? colourVars(colour) : undefined}
    >
      <GlassFolder
        label={project.name}
        meta={project.category}
        tone='light'
        art='none'
        files={files}
        action='more'
        menu={[{ label: 'View case study', onSelect: () => router.push(href) }]}
        open={open}
        onOpenChange={setOpen}
        onFileSelect={selectFile}
        width={width}
        followPointer={false}
        appearDelay={(index % 3) * 120}
      />
    </li>
  )
}
