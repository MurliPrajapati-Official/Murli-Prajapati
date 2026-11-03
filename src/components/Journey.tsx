import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Label } from './Split'
import { credentials, education, experience, type Entry } from '../data'
import { haptic } from '../lib/haptic'

const curtain = [0.76, 0, 0.24, 1] as const

export function Journey() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>('[data-jrow]')
      gsap.set(rows.map((r) => r.querySelector('[data-rule]')), { scaleX: 0 })
      gsap.set(rows.map((r) => r.querySelector('[data-body]')), { y: 30, opacity: 0 })
      ScrollTrigger.batch(rows, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch.map((r) => r.querySelector('[data-rule]')), { scaleX: 1, duration: 1.4, ease: 'expo.inOut', stagger: 0.08 })
          gsap.to(batch.map((r) => r.querySelector('[data-body]')), {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.08,
            delay: 0.15,
          })
        },
      })
    },
    { scope: root },
  )

  return (
    <section id="journey" ref={root} className="space-y-24 px-4 pb-32 md:space-y-32 md:px-10 md:pb-48">
      <Block n="05" title="Experience">
        {experience.map((e) => (
          <Row key={e.org} entry={e} />
        ))}
      </Block>

      <Block n="06" title="Education & honours">
        {education.map((e) => (
          <Row key={e.org} entry={e} />
        ))}
      </Block>

      <Block n="07" title="Credentials">
        {credentials.map((c) => (
          <li key={c.title} data-jrow className="relative">
            <span data-rule className="absolute left-0 top-0 h-px w-full origin-left bg-ink/15" />
            <div data-body className="grid grid-cols-12 items-baseline gap-x-4 gap-y-1 py-5">
              <span className="col-span-12 text-label font-semibold tabular-nums text-muted md:col-span-3">{c.date}</span>
              <span data-skew className="col-span-12 font-display text-d-sm leading-tight tracking-[-0.02em] md:col-span-6">
                {c.title}
              </span>
              <span className="col-span-12 text-body text-muted md:col-span-3 md:text-right">{c.issuer}</span>
            </div>
          </li>
        ))}
      </Block>
    </section>
  )
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-12 md:col-span-3">
        <div className="md:sticky md:top-28">
          <Label n={n}>{title}</Label>
        </div>
      </div>
      <ul className="col-span-12 border-b border-ink/15 md:col-span-9">{children}</ul>
    </div>
  )
}

function Row({ entry }: { entry: Entry }) {
  const [open, setOpen] = useState(false)
  const id = `j-${entry.org.replace(/\W+/g, '-').toLowerCase()}`

  return (
    <li data-jrow className="relative">
      <span data-rule className="absolute left-0 top-0 h-px w-full origin-left bg-ink/15" />
      <div data-body>
        <button
          onClick={() => {
            haptic()
            setOpen((o) => !o)
          }}
          aria-expanded={open}
          aria-controls={id}
          data-cursor={open ? 'Close' : 'Open'}
          className="group grid w-full grid-cols-12 items-baseline gap-x-4 gap-y-1 py-6 text-left transition-opacity active:opacity-60 md:py-8"
        >
          <span className="col-span-12 text-label font-semibold tabular-nums text-muted md:col-span-3">{entry.period}</span>
          <span className="col-span-10 md:col-span-6">
            <span data-skew className="block font-display text-d-md leading-[1] tracking-[-0.03em]">
              {entry.org}
            </span>
            <span className="mt-2 block text-body text-muted">{entry.title}</span>
          </span>
          <span className="col-span-2 flex items-center justify-end gap-6 md:col-span-3">
            <span className="hidden text-body text-muted md:inline">{entry.meta}</span>
            <motion.span
              aria-hidden
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ duration: 0.6, ease: curtain }}
              className="relative inline-block h-4 w-4"
            >
              <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
              <span className="absolute left-1/2 top-0 h-full w-px bg-ink" />
            </motion.span>
          </span>
        </button>

        <AnimatePresence initial={false} onExitComplete={() => ScrollTrigger.refresh()}>
          {open && entry.notes && (
            <motion.div
              id={id}
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.7, ease: curtain }}
              onAnimationComplete={() => ScrollTrigger.refresh()}
              className="overflow-hidden"
            >
              <ul className="grid grid-cols-12 gap-x-4 pb-8">
                {entry.notes.map((note, i) => (
                  <motion.li
                    key={note}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="col-span-12 flex gap-4 border-t border-ink/10 py-3 text-body leading-snug md:col-span-8 md:col-start-4 lg:col-span-6"
                  >
                    <span className="tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</span>
                    {note}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  )
}
