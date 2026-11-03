import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Magnetic } from './Magnetic'
import { Roll, SectionHeader } from './Split'
import { person, socials } from '../data'
import { useClock } from '../lib/useClock'
import { scrollToTarget } from '../lib/smooth'
import { haptic } from '../lib/haptic'
import { ProximityText } from './bits'

/** Footer revealed from beneath the page (clip-path + fixed inner). */
export function Contact() {
  const time = useClock()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      haptic(12)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }

  return (
    <footer
      id="contact"
      data-dark="oxblood"
      aria-labelledby="contact-title"
      className="footer-reveal"
    >
      <div className="footer-reveal-inner flex w-full flex-col justify-between gap-14 bg-oxblood px-4 pb-6 pt-24 text-paper md:px-10 md:pb-8 md:pt-28">
        <SectionHeader n="09" label="Contact" note="Replies within 24 hours" dark />

        <div>
          <p className="mb-8 max-w-[40ch] text-lead font-medium text-paper/85 md:mb-10">
            Open to client projects, custom software and bot systems. Have something in mind?
          </p>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 id="contact-title" className="font-display opsz-lg text-[length:clamp(4rem,min(17vw,30svh),16rem)] leading-[0.82] tracking-[-0.045em]">
              <ProximityText parts={[{ text: 'Let’s ' }, { text: 'talk', className: 'italic' }]} />
            </h2>
            <Magnetic className="mb-1 md:mb-6">
              <a
                href={`mailto:${person.email}`}
                data-cursor=""
                className="group relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-paper text-label font-medium text-oxblood sm:h-32 sm:w-32 lg:h-40 lg:w-40"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-paper">Write to me</span>
              </a>
            </Magnetic>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-paper/20 pt-6">
            <a href={`mailto:${person.email}`} className="min-w-0 font-display text-d-sm tracking-[-0.01em] [overflow-wrap:anywhere]" data-cursor="">
              {person.email}
            </a>
            <button
              onClick={copy}
              className="press eyebrow relative h-10 overflow-hidden text-paper/85"
              data-cursor=""
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={copied ? 'done' : 'copy'}
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                  className="block leading-10"
                >
                  {copied ? 'Copied ✓' : 'Copy email'}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 items-end gap-x-6 gap-y-5 text-label font-medium lg:grid-cols-4">
          <ul className="col-span-2 flex flex-wrap gap-x-6 gap-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer" data-cursor="">
                  <Roll>{s.label}</Roll>
                </a>
              </li>
            ))}
          </ul>
          <span className="tabular-nums text-paper/70">
            Delhi — {time} IST
          </span>
          <div className="flex justify-end gap-6">
            <span className="text-paper/70">© 2026</span>
            <button onClick={() => scrollToTarget(0)} data-cursor="" className="press">
              <Roll>Back to top</Roll>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
