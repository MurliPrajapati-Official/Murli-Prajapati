import { useEffect, useState } from 'react'

export type NavTheme = 'light' | 'navy' | 'oxblood'

/**
 * Nav state from scroll position:
 * - theme: which section colour sits under the nav line (from [data-dark="navy|oxblood"])
 * - scrolled: past the very top, so the bar gets a solid background
 * - hidden: scrolling down — the bar tucks away; any upward scroll brings it back
 */
export function useNavState(y = 40) {
  const [state, setState] = useState<{ theme: NavTheme; scrolled: boolean; hidden: boolean }>({
    theme: 'light',
    scrolled: false,
    hidden: false,
  })

  useEffect(() => {
    let raf = 0
    let lastY = window.scrollY
    let hidden = false
    const check = () => {
      raf = 0
      const sy = window.scrollY
      const delta = sy - lastY
      if (Math.abs(delta) > 6) {
        hidden = delta > 0 && sy > window.innerHeight * 0.6
        lastY = sy
      }
      let theme: NavTheme = 'light'
      for (const el of document.querySelectorAll<HTMLElement>('[data-dark]')) {
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom >= y) theme = (el.dataset.dark as NavTheme) || 'navy'
      }
      const scrolled = sy > 60
      setState((s) => (s.theme === theme && s.scrolled === scrolled && s.hidden === hidden ? s : { theme, scrolled, hidden }))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [y])

  return state
}
