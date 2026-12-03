'use client'

/**
 * The one place GSAP's plugins are registered. Components import gsap, ScrollTrigger and SplitText from here so
 * the registration runs once, however many scroll-driven sections a page has.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, SplitText)

export { gsap, ScrollTrigger, SplitText }
