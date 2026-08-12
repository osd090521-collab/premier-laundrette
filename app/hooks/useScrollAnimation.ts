'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Reveals an element once it scrolls into view.
 * Returns a ref and `isVisible`; pair with the `.reveal` classes in globals.css.
 *
 * `threshold` and `rootMargin` are primitives rather than an options object so the
 * effect doesn't re-run every render when a caller passes a literal.
 */
export function useScrollAnimation(
  threshold = 0.15,
  rootMargin = '0px 0px -80px 0px'
) {
  const ref = useRef<any>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect the user's motion preference: show immediately, never animate.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return { ref, isVisible }
}

/** Counts from 0 to `target` once `start` flips true. Used by the stats banner. */
export function useCountUp(target: number, start: boolean, duration = 1400) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }

    let frame = 0
    const t0 = performance.now()

    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1)
      // easeOutExpo — fast, then settles; matches the site's motion curve
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
      setValue(target * eased)
      if (p < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, start, duration])

  return value
}
