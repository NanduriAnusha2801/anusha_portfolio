'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Starts every newly visited page at the top.
 *
 * Next.js keeps the scroll position across a client-side navigation as long as the new page is still visible at
 * that position (its documented default for <Link> and router.push). On a long site that means leaving the bottom
 * of Home opens About near its bottom. This resets the window to (0, 0) after any page change, from links, buttons
 * or code, and deliberately leaves alone:
 * - the first load (the browser handles reloads),
 * - back and forward, where the browser restores the position the visitor left,
 * - links to an #anchor, which should land on their section,
 * - scrolling within a page, which never changes the pathname.
 *
 * The jump is instant, so the site's smooth scrolling doesn't animate the whole page past the visitor.
 */
export default function RouteScrollReset() {
  const pathname = usePathname()
  const previous = useRef(pathname)
  const fromHistory = useRef(false)

  // Back / forward fire popstate before the new page renders: remember it so that change is left to the browser
  useEffect(() => {
    const onPopState = () => {
      fromHistory.current = true
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname

    if (fromHistory.current) {
      fromHistory.current = false
      return
    }
    if (window.location.hash) return

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
