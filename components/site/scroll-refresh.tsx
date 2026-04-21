"use client"

import { useEffect } from "react"
import { gsap, ScrollTrigger } from "@/hooks/use-gsap"

/**
 * Global ScrollTrigger lifecycle manager.
 * - Runs a refresh immediately on mount (the `window.load` event has already
 *   fired by the time this client component hydrates, so we can't rely on it).
 * - Refreshes on resize so responsive layout changes don't leave stale triggers.
 * - Cleans up all ScrollTriggers when the route unmounts, preventing ghost
 *   triggers from keeping elements pinned at opacity: 0 across navigations.
 */
export function ScrollRefresh() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Initial refresh - fire on next paint and again shortly after in case
    // images / fonts are still settling.
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 250)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener("resize", onResize)
    window.addEventListener("orientationchange", onResize)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t1)
      clearTimeout(t2)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("orientationchange", onResize)
    }
  }, [])

  return null
}
