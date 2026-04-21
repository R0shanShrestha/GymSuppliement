"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register ScrollTrigger plugin once on client
let registered = false
function registerGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
}

// SSR-safe layout effect
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

/**
 * useGsap - runs a gsap setup inside a gsap.context scoped to the returned ref.
 * Automatically cleans up tweens and ScrollTriggers on unmount.
 */
export function useGsap<T extends HTMLElement = HTMLDivElement>(
  setup: (self: { gsap: typeof gsap; container: T }) => void,
  deps: unknown[] = [],
) {
  const ref = useRef<T | null>(null)

  useIsomorphicLayoutEffect(() => {
    registerGsap()
    if (!ref.current) return
    const container = ref.current
    const ctx = gsap.context(() => {
      setup({ gsap, container })
    }, container)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

export { gsap, ScrollTrigger }
