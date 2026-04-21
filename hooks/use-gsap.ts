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
 * Automatically cleans up tweens and ScrollTriggers on unmount and refreshes
 * ScrollTrigger after images inside the container finish loading (which is the
 * most common cause of triggers pointing at the wrong scroll position).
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

    // Refresh once on the next frame so ScrollTrigger can measure the final
    // layout after the browser paints.
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())

    // Refresh again whenever images inside this section finish loading - this
    // is what usually pushes content down and invalidates trigger positions.
    const imgs = Array.from(container.querySelectorAll("img"))
    const onImg = () => ScrollTrigger.refresh()
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener("load", onImg, { once: true })
    })

    return () => {
      cancelAnimationFrame(raf)
      imgs.forEach((img) => img.removeEventListener("load", onImg))
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

export { gsap, ScrollTrigger }
