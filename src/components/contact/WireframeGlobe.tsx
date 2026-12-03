'use client'

import { useEffect, useRef } from 'react'
import { geoOrthographic, geoPath } from 'd3-geo'
import { mesh } from 'topojson-client'
import type { Topology } from 'topojson-specification'

/**
 * The rotating wireframe globe from scrollxui's "Contact with Globe" (21st.dev), in its "wireframesolid" look: an
 * orthographic globe drawn as country outlines (0.6px) inside a sphere outline (1.5px), turning at the reference's
 * 0.45° a frame (27° a second). Kept lighter than the original: it draws on a canvas instead of rebuilding an SVG
 * and re-rendering React every frame, the map comes with the site (loaded only as the globe nears the screen)
 * rather than from a CDN, it only turns while visible, and it holds still under reduced motion. It starts facing
 * Hyderabad and is not draggable.
 */

const DEGREES_PER_SECOND = 27
// Centred on Hyderabad (78.5° E, 17.4° N), tilted a little to show the northern hemisphere
const START: [number, number] = [-78.5, -17.4]

type GlobeColors = { lines: string; outline: string }

export default function WireframeGlobe({
  className = '',
  colors = { lines: 'rgba(232, 117, 90, 0.55)', outline: 'rgba(232, 117, 90, 0.9)' }
}: {
  className?: string
  colors?: GlobeColors
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!wrap || !canvas || !context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const projection = geoOrthographic().precision(0.5).rotate(START)
    const path = geoPath(projection, context)
    let borders: ReturnType<typeof mesh> | null = null
    let size = 0
    let visible = false
    let frame = 0
    let last = 0
    let cancelled = false

    const draw = () => {
      if (!size) return
      context.clearRect(0, 0, size, size)
      if (borders) {
        context.beginPath()
        path(borders)
        context.lineWidth = 0.6
        context.strokeStyle = colors.lines
        context.stroke()
      }
      context.beginPath()
      path({ type: 'Sphere' })
      context.lineWidth = 1.5
      context.strokeStyle = colors.outline
      context.stroke()
    }

    const resize = () => {
      const width = wrap.clientWidth
      if (!width) return
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      size = width
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(width * ratio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${width}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      // The reference's globe fills 90% of its square
      projection.scale((width / 2) * 0.9).translate([width / 2, width / 2])
      draw()
    }

    const tick = (time: number) => {
      const elapsed = last ? Math.min(time - last, 100) : 0
      last = time
      const [lambda, phi] = projection.rotate()
      projection.rotate([(lambda + (elapsed / 1000) * DEGREES_PER_SECOND) % 360, phi])
      draw()
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      if (reduceMotion || frame || !borders || !visible) return
      last = 0
      frame = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    // Load the map once the globe is near the screen; turn only while it is on screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !borders) {
          import('world-atlas/countries-110m.json').then(module => {
            if (cancelled) return
            const world = (module.default ?? module) as unknown as Topology
            borders = mesh(world, world.objects.countries as Parameters<typeof mesh>[1])
            draw()
            start()
          })
        }
        if (visible) start()
        else stop()
      },
      { rootMargin: '200px' }
    )

    resize()
    observer.observe(wrap)
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(wrap)

    return () => {
      cancelled = true
      stop()
      observer.disconnect()
      resizeObserver.disconnect()
    }
  }, [colors.lines, colors.outline])

  return (
    <div ref={wrapRef} aria-hidden className={className}>
      <canvas ref={canvasRef} className='block' />
    </div>
  )
}
