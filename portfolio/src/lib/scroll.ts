import { cancelFrame, frame } from 'framer-motion'
import Lenis from 'lenis'

let lenis: Lenis | null = null

export function initSmoothScroll() {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1, autoRaf: false })
  // Run Lenis inside framer-motion's own frame loop, so scroll position and every
  // scroll-linked animation update in the same frame (no double rAF, no jitter).
  const update = ({ timestamp }: { timestamp: number }) => lenis?.raf(timestamp)
  frame.update(update, true)

  return () => {
    cancelFrame(update)
    lenis?.destroy()
    lenis = null
  }
}

/** Scroll so `el` sits in the middle of the screen (or near the top if it is taller than the screen). */
export function scrollToCenter(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const gap = (window.innerHeight - rect.height) / 2
  const top = window.scrollY + rect.top - Math.max(gap, 88)
  if (lenis) lenis.scrollTo(top, { duration: 0.9 })
  else window.scrollTo({ top, behavior: 'smooth' })
}

export function scrollToTarget(target: string | number) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4 })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }
  document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}

/** Nudge the page scroll by `delta` pixels, smoothly when Lenis is running. */
let nudgeTarget = 0
let lastNudge = 0

export function scrollByDelta(delta: number) {
  const now = performance.now()
  // Build on our own target during a burst of input, so rapid events add up instead of resetting.
  const base = now - lastNudge < 250 ? nudgeTarget : lenis ? lenis.targetScroll : window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  nudgeTarget = Math.min(max, Math.max(0, base + delta))
  lastNudge = now
  if (lenis) lenis.scrollTo(nudgeTarget, { lerp: 0.1 })
  else window.scrollTo({ top: nudgeTarget })
}

export function setScrollLocked(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
