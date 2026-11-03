import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useScroll, useVelocity, useSpring, useTransform } from 'motion/react'

const wrap = (min: number, max: number, v: number) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/** Single line of type that drifts, speeds up with scroll velocity and flips with scroll direction. */
export function Marquee({ text, base = 2.2 }: { text: string; base?: number }) {
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  const dir = useRef(-1)
  const track = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (dragging.current) return
    const f = factor.get()
    if (f < -0.05) dir.current = 1
    else if (f > 0.05) dir.current = -1
    const move = dir.current * base * (delta / 1000) * (1 + Math.abs(f))
    x.set(x.get() + move)
  })

  const item = (
    <span className="flex shrink-0 items-center">
      {text}
      <span className="mx-[0.35em] inline-block h-[0.12em] w-[0.12em] rounded-full bg-oxblood" />
    </span>
  )

  return (
    <motion.div
      className="cursor-grab select-none overflow-hidden border-y border-ink/15 py-6 active:cursor-grabbing md:py-8"
      aria-label={text}
      style={{ touchAction: 'pan-y' }}
      onPanStart={() => (dragging.current = true)}
      onPan={(_, info) => {
        const w = track.current?.offsetWidth || 1
        x.set(x.get() + (info.delta.x / w) * 100)
        if (info.delta.x !== 0) dir.current = info.delta.x > 0 ? 1 : -1
      }}
      onPanEnd={() => (dragging.current = false)}
    >
      <motion.div
        ref={track}
        aria-hidden
        style={{ x: pos }}
        className="flex w-max whitespace-nowrap font-display text-d-lg italic leading-none tracking-[-0.03em]"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="flex">{item}</span>
        ))}
      </motion.div>
    </motion.div>
  )
}
