import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReduced } from './smooth'

/** Draws every [data-sh] header's rule and slides its labels up as it enters the viewport. */
export function useSectionHeaders(ready: boolean) {
  useEffect(() => {
    if (!ready) return
    const heads = gsap.utils.toArray<HTMLElement>('[data-sh]')
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      heads.forEach((h) => {
        const rule = h.querySelector('[data-sh-rule]')
        const items = h.querySelectorAll('[data-sh-item]')
        gsap.set(rule, { scaleX: 0 })
        gsap.set(items, { yPercent: 110 })
        ScrollTrigger.create({
          trigger: h,
          start: 'top 92%',
          once: true,
          onEnter: () => {
            gsap.to(rule, { scaleX: 1, duration: 1.6, ease: 'expo.inOut' })
            gsap.to(items, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 0.25 })
          },
        })
      })
    })
    return () => ctx.revert()
  }, [ready])
}
