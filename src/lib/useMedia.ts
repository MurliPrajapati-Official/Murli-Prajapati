import { useEffect, useState } from 'react'

export function useMedia(query: string) {
  // False on the server and first client render (keeps hydration consistent); corrected in the effect,
  // which runs while the preloader still covers the page.
  const [match, setMatch] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

/** Mouse/trackpad with real hover. Everything else gets the touch-first interactions. */
export const HOVER_QUERY = '(hover: hover) and (pointer: fine)'
/** Enough room to pin a horizontal scroller without cramping it. */
export const PIN_QUERY = '(min-width: 768px) and (min-height: 600px)'
