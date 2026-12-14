import { useEffect } from 'react'
import type { RefObject } from 'react'

export function useSectionMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!root.current || typeof IntersectionObserver === 'undefined') return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches) return

    const elements = root.current.querySelectorAll<HTMLElement>('[data-motion]')
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const element = entry.target as HTMLElement
        element.dataset.reveal = 'visible'
        observer.unobserve(element)
      }
    }, { rootMargin: '0px 0px -28px', threshold: 0.04 })

    for (const element of elements) {
      element.dataset.reveal = 'pending'
      observer.observe(element)
    }

    return () => {
      observer.disconnect()
      for (const element of elements) delete element.dataset.reveal
    }
  }, [root])
}
