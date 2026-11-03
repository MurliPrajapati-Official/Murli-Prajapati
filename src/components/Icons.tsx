import { motion, type Variants } from 'motion/react'
import type { SimpleIcon } from 'simple-icons'

type P = { className?: string }

export function ArrowUpRight({ className = 'h-[0.8em] w-[0.8em]' }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden>
      <path d="M4 12 12 4M5.5 4H12v6.5" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowDown({ className = 'h-[0.9em] w-[0.9em]' }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden>
      <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" strokeLinecap="square" />
    </svg>
  )
}

/** Eight-spoke ornament used as a typographic flourish. */
export function Asterisk({ className = 'h-4 w-4' }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      {[0, 45, 90, 135].map((r) => (
        <rect key={r} x="11.1" y="1" width="1.8" height="22" rx="0.9" transform={`rotate(${r} 12 12)`} />
      ))}
    </svg>
  )
}

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.4, ease: [0.65, 0, 0.35, 1] as const, delay: 0.15 * i }, opacity: { duration: 0.2, delay: 0.15 * i } },
  }),
}

const lineIcons: Record<string, string[]> = {
  bolt: ['M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z'],
  compass: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'm15.5 8.5-2 5-5 2 2-5 5-2Z'],
  hand: ['M8 12V5.5a1.5 1.5 0 0 1 3 0V11', 'M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5', 'M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5A5.5 5.5 0 0 1 5 17.6L3.6 14a1.5 1.5 0 0 1 2.6-1.5L8 15'],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z', 'm20 20-4-4'],
  pen: ['M4 20h4L19 9l-4-4L4 16v4Z', 'm13.5 6.5 4 4'],
  code: ['m8 7-5 5 5 5', 'm16 7 5 5-5 5', 'm14 4-4 16'],
  key: ['M14.5 3.5a6 6 0 1 1-4.7 9.7L3 20v1h3v-2h2v-2h2l1.3-1.3', 'M16.5 7.5h.01'],
}

/** Line icon whose strokes draw themselves in when scrolled into view. */
export function DrawIcon({ name, className = 'h-7 w-7' }: { name: keyof typeof lineIcons | string; className?: string }) {
  const paths = lineIcons[name] ?? []
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.8 }}
      aria-hidden
    >
      {paths.map((d, i) => (
        <motion.path key={i} d={d} variants={draw} custom={i} />
      ))}
    </motion.svg>
  )
}

/** Monochrome brand mark from simple-icons. */
export function BrandLogo({ icon, className = 'h-7 w-7' }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={icon.path} />
    </svg>
  )
}
