import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { SectionHeader } from './Split'
import { faqs } from '../content'
import { haptic } from '../lib/haptic'
import { FloatTitle } from './bits'

const curtain = [0.76, 0, 0.24, 1] as const
const expo = [0.16, 1, 0.3, 1] as const

export function Faq() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(0)

  useGSAP(
    () => {
      gsap.from('[data-faq]', {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.07,
        scrollTrigger: { trigger: '[data-faqs]', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  return (
    <section id="faq" ref={root} aria-labelledby="faq-title" className="px-4 pb-32 md:px-10 md:pb-48">
      <SectionHeader n="08" label="Questions" note={`${faqs.length} answers`} className="mb-12 md:mb-16" />
      <div className="grid grid-cols-12 gap-x-4 gap-y-10">
        <FloatTitle
          id="faq-title"
          parts={[{ text: 'Good', br: 'always' }, { text: 'questions', className: 'italic text-oxblood' }]}
          className="col-span-12 font-display text-d-lg leading-[0.95] tracking-[-0.035em] md:col-span-4"
        />

        <ul data-faqs className="col-span-12 border-b border-ink/15 md:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} data-faq className="border-t border-ink/15">
                <h3>
                  <button
                    onClick={() => {
                      haptic()
                      setOpen(isOpen ? null : i)
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    data-cursor={isOpen ? 'Close' : 'Open'}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-opacity active:opacity-60"
                  >
                    <span className="font-display text-d-sm leading-snug tracking-[-0.015em] transition-[translate] duration-700 ease-[var(--ease-expo)] group-hover:translate-x-2">
                      {f.q}
                    </span>
                    <motion.span
                      aria-hidden
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.6, ease: curtain }}
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${
                        isOpen ? 'border-oxblood bg-oxblood text-paper' : 'border-ink/25'
                      }`}
                    >
                      <span className="relative block h-3 w-3">
                        <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                        <span className="absolute left-1/2 top-0 h-full w-px bg-current" />
                      </span>
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false} onExitComplete={() => ScrollTrigger.refresh()}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.7, ease: curtain }}
                      onAnimationComplete={() => ScrollTrigger.refresh()}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: expo, delay: 0.12 }}
                        className="max-w-[62ch] pb-7 pr-12 text-body leading-relaxed text-muted"
                      >
                        {f.a}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
