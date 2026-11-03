import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'motion/react'
import { Asterisk } from './Icons'
import { prefersReduced, scrollToTarget } from '../lib/smooth'

const TEXT = 'Open for projects · 2026 · '

/** Rotating circular-text seal with an ornament at its centre. Links to the contact section. */
export function Badge({ ready }: { ready: boolean }) {
  // CircularText behaviour (React Bits): steady spin, accelerating while hovered.
  const rotate = useMotionValue(0)
  const speed = useRef(1)
  const target = useRef(1)
  useAnimationFrame((_, delta) => {
    if (prefersReduced()) return
    speed.current += (target.current - speed.current) * 0.06
    rotate.set((rotate.get() + delta * 0.0164 * speed.current) % 360)
  })

  return (
    <motion.button
      onClick={() => scrollToTarget('#contact')}
      aria-label="Available for new projects — get in touch"
      data-cursor="Say hi"
      initial={{ scale: 0, rotate: -90 }}
      animate={ready ? { scale: 1, rotate: 0 } : {}}
      transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.9 }}
      whileTap={{ scale: 0.9 }}
      onHoverStart={() => (target.current = 6)}
      onHoverEnd={() => (target.current = 1)}
      className="group relative grid h-[104px] w-[104px] place-items-center md:h-[128px] md:w-[128px]"
    >
      <motion.svg viewBox="0 0 120 120" style={{ rotate }} className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-ink font-sans text-[12.5px] font-semibold uppercase">
          <textPath href="#badge-circle" textLength="286" lengthAdjust="spacing">
            {TEXT}
          </textPath>
        </text>
      </motion.svg>
      <span className="grid h-9 w-9 place-items-center rounded-full bg-oxblood text-paper transition-transform duration-700 ease-[var(--ease-expo)] group-hover:rotate-90 group-hover:scale-110 md:h-11 md:w-11">
        <Asterisk className="h-4 w-4 md:h-5 md:w-5" />
      </span>
    </motion.button>
  )
}
