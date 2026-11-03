import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReduced } from './smooth'

/** Skews [data-skew] type with scroll velocity, then springs it back. Works with touch flicks too. */
export function useScrollSkew(ready: boolean) {
  useEffect(() => {
    if (!ready || prefersReduced()) return
    const els = gsap.utils.toArray<HTMLElement>('[data-skew]')
    if (!els.length) return
    const set = gsap.quickSetter(els, 'skewY', 'deg')
    const clamp = gsap.utils.clamp(-5, 5)
    const proxy = { skew: 0 }
    gsap.set(els, { transformOrigin: 'left center', force3D: true })

    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const skew = clamp(self.getVelocity() / -380)
        if (Math.abs(skew) > Math.abs(proxy.skew)) {
          proxy.skew = skew
          gsap.to(proxy, {
            skew: 0,
            duration: 0.9,
            ease: 'power3',
            overwrite: true,
            onUpdate: () => set(proxy.skew),
          })
        }
      },
    })
    return () => {
      st.kill()
      gsap.killTweensOf(proxy)
      gsap.set(els, { skewY: 0 })
    }
  }, [ready])
}
