import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SectionHeader } from './Split'
import { RevealImage } from './Media'
import { DrawIcon } from './Icons'
import { images, process } from '../content'
import { BlurText, FloatTitle } from './bits'

const icons = ['search', 'pen', 'code', 'key']

export function Process() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // The connecting line fills with scroll: across on wide screens, down on narrow ones.
      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          '[data-track-fill]',
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 80%', end: 'bottom 55%', scrub: true } },
        )
      })
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          '[data-track-fill-v]',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'bottom 60%', scrub: true } },
        )
      })
      gsap.from('[data-step]', {
        y: 40,
        opacity: 0,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-steps]', start: 'top 82%' },
      })
      gsap.from('[data-step-dot]', {
        scale: 0,
        duration: 0.9,
        ease: 'back.out(3)',
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-steps]', start: 'top 82%' },
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="process" ref={root} aria-labelledby="process-title" className="px-4 pt-28 md:px-10 md:pt-40">
      <SectionHeader n="04" label="Process" note="2–5 weeks, typically" className="mb-12 md:mb-16" />

      <div className="grid grid-cols-12 items-end gap-x-4 gap-y-8">
        <FloatTitle
          id="process-title"
          parts={[{ text: 'From brief', br: 'sm' }, { text: 'to' }, { text: 'launch', className: 'italic text-oxblood' }]}
          className="col-span-12 font-display text-d-lg leading-[0.95] tracking-[-0.04em] md:col-span-8"
        />
        <BlurText
          text="One clear path for every project, with the founder in the room from the first call to the final handover."
          className="col-span-12 max-w-[36ch] text-body leading-relaxed text-muted md:col-span-4 md:justify-self-end"
        />
      </div>

      <RevealImage
        {...images.blueprint}
        invert
        tone="var(--color-bone)"
        ratio="aspect-[4/3] md:aspect-[21/9]"
        className="mt-12 md:mt-16"
        sizes="100vw"
      />

      <ol data-steps className="relative mt-14 grid gap-y-10 pl-8 md:mt-20 md:grid-cols-4 md:gap-x-8 md:pl-0 md:pt-10">
        {/* horizontal track (md+) */}
        <span aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px bg-ink/15 md:block" />
        <span aria-hidden data-track-fill className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-oxblood md:block" />
        {/* vertical track (mobile) */}
        <span aria-hidden className="absolute bottom-0 left-[5px] top-0 w-px bg-ink/15 md:hidden" />
        <span aria-hidden data-track-fill-v className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-oxblood md:hidden" />

        {process.map((s, i) => (
          <li key={s.title} data-step className="relative">
            <span
              data-step-dot
              aria-hidden
              className="absolute -left-8 top-1.5 h-[11px] w-[11px] rounded-full border border-oxblood bg-paper md:-top-[40px] md:left-0"
            />
            <div className="flex items-center justify-between gap-4">
              <span className="font-display text-d-md italic leading-none text-oxblood tabular-nums">0{i + 1}</span>
              <span className="text-ink/70">
                <DrawIcon name={icons[i]} />
              </span>
            </div>
            <h3 className="mt-5 font-display text-d-sm leading-tight tracking-[-0.02em]">{s.title}</h3>
            <p className="mt-2 max-w-[30ch] text-body leading-relaxed text-muted">{s.line}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
