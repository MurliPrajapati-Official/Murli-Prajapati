import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'

/** Small dot (ring over links) that becomes a labelled disc over [data-cursor] targets. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)
  const [dark, setDark] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 600, damping: 42, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 600, damping: 42, mass: 0.35 })

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(t ? t.dataset.cursor ?? '' : null)
      setDark(!!(e.target as HTMLElement | null)?.closest('[data-dark]'))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [x, y])

  if (!enabled) return null
  const big = !!label
  const hover = label !== null
  const size = big ? 88 : hover ? 40 : 10

  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ x: sx, y: sy }}>
      <motion.div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${
          big
            ? dark ? 'bg-paper text-ink' : 'bg-ink text-paper'
            : hover
              ? `border ${dark ? 'border-paper' : 'border-ink'}`
              : dark ? 'bg-paper' : 'bg-ink'
        }`}
        animate={{ width: size, height: size, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
      >
        <AnimatePresence>
          {big && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="eyebrow"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
