import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, type PanInfo } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { SectionHeader } from './Split'
import { capabilities } from '../data'
import { PIN_QUERY, useMedia } from '../lib/useMedia'
import { haptic } from '../lib/haptic'
import { FloatTitle } from './bits'

type Cap = (typeof capabilities)[number]
const nn = (i: number) => String(i + 1).padStart(2, '0')
const expo = [0.16, 1, 0.3, 1] as const

export function Capabilities() {
  const pinMode = useMedia(PIN_QUERY)

  // Layout changes height drastically between modes; re-measure every trigger.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pinMode])

  return (
    <section id="services" data-dark="navy" aria-labelledby="services-title" className="relative bg-navy text-paper">
      {pinMode ? <Pinned /> : <Swipe />}
    </section>
  )
}

function Heading() {
  return (
    <div className="px-4 md:px-10">
      <SectionHeader n="03" label="Capabilities" note="Five disciplines" dark className="mb-8 md:mb-10" />
      <FloatTitle
        id="services-title"
        parts={[{ text: 'What I' }, { text: 'do', className: 'italic text-bone' }]}
        className="font-display text-d-lg leading-[0.95] tracking-[-0.035em]"
      />
    </div>
  )
}

function PanelBody({ c, i }: { c: Cap; i: number }) {
  return (
    <>
      <div className="flex items-start justify-between gap-6">
        <h3 className="max-w-[12ch] font-display text-d-md leading-[0.95] tracking-[-0.03em]">
          {c.title}
        </h3>
        <span data-num className="font-display text-d-lg italic leading-none text-bone/30 tabular-nums">
          {nn(i)}
        </span>
      </div>
      <div>
        <p className="max-w-[36ch] text-body leading-snug text-paper/85">{c.line}</p>
        <p className="eyebrow mt-5 leading-relaxed text-paper/70">
          {c.tools.join('  /  ')}
        </p>
      </div>
    </>
  )
}

/* ——— Laptop / tablet: vertical scroll drives a pinned horizontal track ——— */
function Pinned() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const track = root.current!.querySelector<HTMLElement>('[data-track]')!
      const dist = () => track.scrollWidth - window.innerWidth
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
      tl.to(track, { x: () => -dist(), ease: 'none' }, 0).to('[data-progress]', { scaleX: 1, ease: 'none' }, 0)

      gsap.utils.toArray<HTMLElement>('[data-num]').forEach((n) => {
        gsap.fromTo(
          n,
          { xPercent: 25 },
          {
            xPercent: -15,
            ease: 'none',
            scrollTrigger: {
              trigger: n.closest('[data-panel]'),
              containerAnimation: tl,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="flex h-[100svh] flex-col justify-between overflow-hidden py-[clamp(5rem,12svh,7rem)]">
      <Heading />
      <div data-track className="flex w-max">
        {capabilities.map((c, i) => (
          <article
            key={c.title}
            data-panel
            className="relative flex h-[clamp(16rem,40svh,28rem)] w-[72vw] flex-col justify-between gap-8 border-l border-paper/15 px-8 first:border-l-0 md:px-10 lg:w-[56vw] xl:w-[46vw]"
          >
            <PanelBody c={c} i={i} />
          </article>
        ))}
        <div aria-hidden className="w-[10vw]" />
      </div>
      <div className="px-4 md:px-10">
        <div className="h-px bg-paper/15">
          <div data-progress className="h-px origin-left scale-x-0 bg-paper" />
        </div>
      </div>
    </div>
  )
}

/* ——— Phones / short screens: drag-to-swipe track with snap, velocity and haptics ——— */
const GAP = 16

function Swipe() {
  const wrap = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const [index, setIndex] = useState(0)
  const [step, setStep] = useState(0)
  const [touched, setTouched] = useState(false)
  const inView = useInView(wrap, { once: true, amount: 0.5 })
  const n = capabilities.length

  const indexRef = useRef(0)
  const stepRef = useRef(0)

  const goTo = useCallback(
    (i: number) => {
      const next = Math.max(0, Math.min(n - 1, i))
      if (next !== indexRef.current) haptic()
      indexRef.current = next
      setIndex(next)
      animate(x, -next * stepRef.current, { type: 'spring', stiffness: 260, damping: 34, mass: 0.9 })
    },
    [n, x],
  )

  // Measure one panel + gap; keep the current card aligned on resize/rotate.
  useEffect(() => {
    const measure = () => {
      const panel = wrap.current?.querySelector<HTMLElement>('[data-panel]')
      if (!panel) return
      stepRef.current = panel.offsetWidth + GAP
      setStep(stepRef.current)
      x.set(-indexRef.current * stepRef.current)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [x])

  // A small peek the first time it scrolls into view, to signal it's swipeable.
  useEffect(() => {
    if (!inView || touched || !step) return
    const c = animate(x, [0, -Math.min(72, step * 0.22), 0], { duration: 1.5, ease: expo, delay: 0.35 })
    return () => c.stop()
  }, [inView, step]) // eslint-disable-line react-hooks/exhaustive-deps

  const onDragEnd = (_: PointerEvent, info: PanInfo) => {
    const projected = x.get() + info.velocity.x * 0.22
    let i = Math.round(-projected / stepRef.current)
    // A deliberate flick always moves at least one card.
    if (i === indexRef.current && Math.abs(info.velocity.x) > 350) i += info.velocity.x < 0 ? 1 : -1
    goTo(i)
  }

  return (
    <div ref={wrap} className="overflow-hidden py-20 sm:py-24">
      <Heading />

      <div className="mt-12 px-4 md:px-10">
        <motion.div
          drag="x"
          style={{ x, touchAction: 'pan-y' }}
          dragConstraints={{ left: -(n - 1) * step, right: 0 }}
          dragElastic={0.18}
          dragMomentum={false}
          onDragStart={() => setTouched(true)}
          onDragEnd={onDragEnd}
          className="flex cursor-grab active:cursor-grabbing"
        >
          {capabilities.map((c, i) => (
            <motion.article
              key={c.title}
              data-panel
              animate={{ opacity: i === index ? 1 : 0.32, scale: i === index ? 1 : 0.96 }}
              transition={{ duration: 0.6, ease: expo }}
              onTap={() => i !== index && goTo(i)}
              style={{ marginRight: GAP }}
              className="flex min-h-[clamp(19rem,48svh,27rem)] w-[84vw] max-w-[520px] shrink-0 origin-left select-none flex-col justify-between gap-10 border-t border-paper/25 pt-7"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${c.title}`}
            >
              <PanelBody c={c} i={i} />
            </motion.article>
          ))}
        </motion.div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-6 px-4 md:px-10">
        <span className="font-display text-d-sm italic tabular-nums">
          {nn(index)} <span className="text-paper/40">/ {nn(n - 1)}</span>
        </span>

        <div className="flex flex-1 gap-1.5" role="tablist" aria-label="Capabilities">
          {capabilities.map((c, i) => (
            <button
              key={c.title}
              role="tab"
              aria-selected={i === index}
              aria-label={c.title}
              onClick={() => goTo(i)}
              className="relative h-8 flex-1"
            >
              <span className="absolute inset-x-0 top-1/2 h-px bg-paper/20" />
              <motion.span
                className="absolute inset-x-0 top-1/2 h-px origin-left bg-paper"
                animate={{ scaleX: i <= index ? 1 : 0 }}
                transition={{ duration: 0.6, ease: expo }}
              />
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous"
            className="press grid h-11 w-11 place-items-center rounded-full border border-paper/30 text-body disabled:opacity-30"
          >
            ←
          </button>
          <button
            onClick={() => goTo(index + 1)}
            disabled={index === n - 1}
            aria-label="Next"
            className="press grid h-11 w-11 place-items-center rounded-full border border-paper/30 text-body disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>
    </div>
  )
}
