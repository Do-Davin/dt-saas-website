import { useEffect, useRef, useState } from 'react'

interface UseRevealOptions {
  rootMargin?: string
  threshold?: number
  once?: boolean
}

function computeInitialVisible(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof IntersectionObserver === 'undefined'
  ) {
    return true
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useReveal<T extends HTMLElement>(
  options: UseRevealOptions = {},
) {
  const { rootMargin = '0px 0px -10% 0px', threshold = 0.05, once = true } =
    options
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState<boolean>(computeInitialVisible)

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin, threshold, once, visible])

  return { ref, visible }
}
