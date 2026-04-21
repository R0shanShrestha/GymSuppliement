"use client"

import { useEffect } from "react"
import { gsap, ScrollTrigger } from "@/hooks/use-gsap"

/**
 * Ensures ScrollTrigger is registered and refreshes after mount / on resize
 * so animations recalculate positions on responsive changes.
 */
export function ScrollRefresh() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const refresh = () => ScrollTrigger.refresh()
    // Refresh after fonts/images load
    window.addEventListener("load", refresh)
    const t = setTimeout(refresh, 300)
    return () => {
      window.removeEventListener("load", refresh)
      clearTimeout(t)
    }
  }, [])
  return null
}
