import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { SectionHeader } from './Split'
import { ArrowUpRight, BrandLogo } from './Icons'
import { RevealImage } from './Media'
import { images, lab } from '../content'
import { siGithub } from 'simple-icons'
import { projects, type Project } from '../data'
import { HOVER_QUERY, useMedia } from '../lib/useMedia'
import { haptic } from '../lib/haptic'
import { DecryptedText, FloatTitle } from './bits'

const shot = (url: string) => `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=860`
const curtain = [0.76, 0, 0.24, 1] as const
const expo = [0.16, 1, 0.3, 1] as const
const nn = (i: number) => String(i + 1).padStart(2, '0')
const nameClass =
  'block font-display text-d-md leading-[1] tracking-[-0.03em] transition-[translate] duration-700 ease-[var(--ease-expo)]'

export function Work() {
  const root = useRef<HTMLElement>(null)
  const hoverMode = useMedia(HOVER_QUERY)
  const [active, setActive] = useState<number | null>(null)

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>('[data-row]')
      gsap.set(rows.map((r) => r.querySelector('[data-rule]')), { scaleX: 0 })
      gsap.set(rows.map((r) => r.querySelector('[data-row-inner]')), { yPercent: 40, opacity: 0 })
      ScrollTrigger.batch(rows, {
        start: 'top 94%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch.map((r) => r.querySelector('[data-rule]')), {
            scaleX: 1,
            duration: 1.4,
            ease: 'expo.inOut',
            stagger: 0.06,
          })
          gsap.to(batch.map((r) => r.querySelector('[data-row-inner]')), {
            yPercent: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 0.15,
          })
        },
      })
    },
    { scope: root, dependencies: [hoverMode], revertOnUpdate: true },
  )

  // Touch: one project open at a time; others recede.
  const toggle = (i: number) => {
    haptic()
    setActive((a) => (a === i ? null : i))
  }

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="px-4 pb-28 pt-20 md:px-10 md:pb-40 md:pt-28">
      <SectionHeader n="02" label="Selected work" note={hoverMode ? 'Hover to preview' : 'Tap to preview'} className="mb-12 md:mb-16" />
      <div className="mb-12 flex items-start gap-3 md:mb-20">
        <FloatTitle
          id="work-title"
          parts={[{ text: 'Selected', br: 'always' }, { text: 'work', className: 'italic' }]}
          className="font-display text-d-lg leading-[0.92] tracking-[-0.04em]"
        />
        <span className="mt-1 font-sans text-label font-semibold text-muted">(14)</span>
      </div>

      <ul onMouseLeave={hoverMode ? () => setActive(null) : undefined} className="border-b border-ink/15">
        {projects.map((p, i) => (
          <li key={p.name} data-row className="relative">
            <span data-rule className="absolute left-0 top-0 h-px w-full origin-left bg-ink/15" />
            {hoverMode ? (
              <HoverRow p={p} i={i} active={active === i} dim={active !== null && active !== i} onEnter={() => setActive(i)} />
            ) : (
              <TouchRow p={p} i={i} open={active === i} dim={active !== null && active !== i} onToggle={() => toggle(i)} />
            )}
          </li>
        ))}
      </ul>

      {hoverMode && <Preview active={active} />}

      <Lab />
    </section>
  )
}

function HoverRow({
  p,
  i,
  active,
  dim,
  onEnter,
}: {
  p: Project
  i: number
  active: boolean
  dim: boolean
  onEnter: () => void
}) {
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noreferrer"
      data-cursor="Visit"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      className={`group block overflow-hidden transition-opacity duration-500 ${dim ? 'opacity-25' : 'opacity-100'}`}
    >
      <div data-row-inner className="grid grid-cols-12 items-baseline gap-x-4 py-5 md:py-6">
        <span className="col-span-2 text-label font-semibold tabular-nums text-muted md:col-span-1">{nn(i)}</span>
        <span className="col-span-10 md:col-span-7 lg:col-span-6">
          <span data-skew className={`${nameClass} group-hover:translate-x-4 md:group-hover:translate-x-8`}>
            {p.name}
          </span>
          <span className="mt-1.5 block text-body font-medium text-muted md:hidden">{p.category}</span>
        </span>
        <span className="hidden text-body font-medium text-muted md:col-span-4 md:block md:text-right lg:col-span-3 lg:text-left">
          {p.category}
        </span>
        <span className="hidden items-center justify-end gap-2 text-label font-medium lg:col-span-2 lg:flex">
          <DecryptedText text={p.domain} trigger="controlled" active={active} speed={24} className="truncate" />
          <span className="inline-block shrink-0 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-oxblood">
            <ArrowUpRight />
          </span>
        </span>
      </div>
    </a>
  )
}

function TouchRow({
  p,
  i,
  open,
  dim,
  onToggle,
}: {
  p: Project
  i: number
  open: boolean
  dim: boolean
  onToggle: () => void
}) {
  const panel = `work-${i}`
  return (
    <div className={`transition-opacity duration-500 ${dim ? 'opacity-35' : 'opacity-100'}`}>
      <motion.button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panel}
        whileTap="pressed"
        className="block w-full overflow-hidden text-left"
      >
        <div data-row-inner className="grid grid-cols-12 items-center gap-x-3 py-5 sm:py-6">
          <span className="col-span-2 self-baseline text-label font-semibold tabular-nums text-muted md:col-span-1">{nn(i)}</span>
          <span className="col-span-8 md:col-span-7">
            <motion.span
              variants={{ pressed: { x: 10 } }}
              animate={{ x: open ? 14 : 0 }}
              transition={{ duration: 0.6, ease: expo }}
              className="block"
            >
              <span data-skew className={`${nameClass} ${open ? 'italic text-oxblood' : ''}`}>
                {p.name}
              </span>
            </motion.span>
            <span className="mt-1.5 block text-body font-medium text-muted md:hidden">{p.category}</span>
          </span>
          <span className="hidden text-body font-medium text-muted md:col-span-3 md:block">{p.category}</span>
          <span className="col-span-2 flex justify-end md:col-span-1">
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
        </div>
      </motion.button>

      <AnimatePresence initial={false} onExitComplete={() => ScrollTrigger.refresh()}>
        {open && (
          <motion.div
            id={panel}
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.75, ease: curtain }}
            onAnimationComplete={() => ScrollTrigger.refresh()}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-12 gap-x-3 pb-7">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                transition={{ duration: 0.9, ease: curtain, delay: 0.08 }}
                className="relative col-span-12 aspect-[16/10] overflow-hidden bg-navy md:col-span-11 md:col-start-2"
              >
                <span className="absolute bottom-4 left-4 font-display text-d-sm italic text-paper">{p.name}</span>
                <motion.img
                  src={shot(p.url)}
                  alt={`${p.name} website preview`}
                  decoding="async"
                  initial={{ scale: 1.18 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.6, ease: expo, delay: 0.08 }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: expo, delay: 0.35 }}
                className="col-span-12 mt-4 flex items-center justify-between gap-4 md:col-span-11 md:col-start-2"
              >
                <span className="min-w-0 truncate text-label font-medium text-muted">{p.domain}</span>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => haptic(12)}
                  className="press inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-label font-medium text-paper"
                >
                  Visit site <ArrowUpRight />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Preview({ active }: { active: number | null }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 160, damping: 22, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 160, damping: 22, mass: 0.5 })
  const last = useRef(0)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (active !== null) last.current = active
  const idx = last.current

  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-40" style={{ x: sx, y: sy }}>
      <motion.div
        className="h-[230px] w-[340px] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-navy lg:h-[300px] lg:w-[440px]"
        initial={false}
        animate={{ scale: active !== null ? 1 : 0, opacity: active !== null ? 1 : 0 }}
        transition={{ duration: 0.5, ease: curtain }}
      >
        <motion.div className="h-full" animate={{ y: `${-idx * 100}%` }} transition={{ duration: 0.7, ease: curtain }}>
          {projects.map((p) => (
            <div key={p.name} className="relative flex h-full w-full items-end bg-navy p-5 text-paper">
              <span className="font-display text-d-sm italic tracking-[-0.02em]">{p.name}</span>
              <img
                src={shot(p.url)}
                alt=""
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function Lab() {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      gsap.from('[data-lab-row]', {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.07,
        scrollTrigger: { trigger: '[data-lab-list]', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="mt-28 grid grid-cols-12 gap-x-4 gap-y-10 md:mt-40 lg:gap-x-10">
      <div className="col-span-12 md:col-span-5 lg:col-span-4">
        <FloatTitle
          as="h3"
          parts={[{ text: 'From the' }, { text: 'lab', className: 'italic text-oxblood' }]}
          className="font-display text-d-md leading-[0.95] tracking-[-0.03em]"
        />
        <p className="mt-4 max-w-[34ch] text-body leading-relaxed text-muted">
          Concepts and prototypes built to test an idea, an art direction or a new technique — all open on GitHub.
        </p>
        <RevealImage
          {...images.sketch}
          tone="var(--color-oxblood)"
          ratio="aspect-[5/4]"
          className="mt-10 hidden md:block"
          sizes="(min-width: 1024px) 30vw, 40vw"
        />
      </div>

      <ul data-lab-list className="col-span-12 self-start border-b border-ink/15 md:col-span-7 lg:col-span-7 lg:col-start-6">
        {lab.map((l) => (
          <li key={l.name} data-lab-row className="border-t border-ink/15">
            <a
              href={l.url}
              target="_blank"
              rel="noreferrer"
              data-cursor="Code"
              className="group flex items-center justify-between gap-6 py-5 md:py-6"
            >
              <span className="min-w-0">
                <span className="block font-display text-d-sm leading-tight tracking-[-0.02em] transition-[translate] duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3">
                  {l.name}
                </span>
                <span className="mt-1 block text-body font-medium text-muted">{l.note}</span>
              </span>
              <span className="press flex shrink-0 items-center gap-3 text-ink/70 transition-colors duration-500 group-hover:text-oxblood">
                <BrandLogo icon={siGithub} className="h-5 w-5" />
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
