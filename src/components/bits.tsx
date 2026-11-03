/**
 * Text & card effects adapted from React Bits (https://reactbits.dev) for this site's
 * palette, type scale and SSR prerender. Adapted components: RotatingText, DecryptedText,
 * TrueFocus, VariableProximity, ScrollFloat, BlurText, TiltedCard.
 *
 * React Bits — MIT + Commons Clause License Condition v1.0
 * Copyright (c) 2026 David Haz
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 * and associated documentation files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rights to use, copy, modify, merge, publish, and distribute the
 * Software as part of an application, website, or product, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in all copies or
 * substantial portions of the Software.
 */
import { createElement, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, type Variants } from 'motion/react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { prefersReduced } from '../lib/smooth'

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/* ───────────────────────── RotatingText ───────────────────────── */

/** Cycles through phrases; letters roll up in a stagger and the slot width springs to fit. */
export function RotatingText({ words, interval = 2600, className = '' }: { words: string[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (prefersReduced()) return
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])
  const word = words[i]

  return (
    <motion.span
      layout
      transition={{ type: 'spring', damping: 30, stiffness: 320 }}
      className={`relative inline-flex overflow-hidden whitespace-nowrap pb-[0.12em] align-bottom -mb-[0.12em] ${className}`}
    >
      <span className="sr-only">{words.join(', ')}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={word} className="inline-flex" aria-hidden>
          {Array.from(word).map((c, j) => (
            <motion.span
              key={j}
              className="inline-block"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-115%', opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 380, delay: j * 0.022 }}
            >
              {c === ' ' ? ' ' : c}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  )
}

/* ───────────────────────── DecryptedText ───────────────────────── */

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+'

/**
 * Scrambles then resolves left-to-right. `trigger="view"` runs once on entering the viewport;
 * `active` (controlled) re-runs it each time it flips to true — e.g. on row hover.
 */
export function DecryptedText({
  text,
  trigger = 'view',
  active,
  speed = 32,
  delay = 250,
  className = '',
}: {
  text: string
  trigger?: 'view' | 'controlled'
  active?: boolean
  speed?: number
  delay?: number
  className?: string
}) {
  const [shown, setShown] = useState(text)
  const ref = useRef<HTMLSpanElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const run = useCallback(() => {
    if (prefersReduced()) return
    window.clearInterval(timer.current)
    let revealed = 0
    timer.current = window.setInterval(() => {
      revealed += Math.max(1, Math.ceil(text.length / 18))
      if (revealed >= text.length) {
        window.clearInterval(timer.current)
        setShown(text)
        return
      }
      setShown(
        Array.from(text)
          .map((c, k) => (k < revealed || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
    }, speed)
  }, [text, speed])

  useEffect(() => {
    if (trigger !== 'view' || !ref.current) return
    let t: number | undefined
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        t = window.setTimeout(run, delay)
      },
      { threshold: 0.6 },
    )
    io.observe(ref.current)
    return () => {
      io.disconnect()
      window.clearTimeout(t)
    }
  }, [trigger, run, delay])

  useEffect(() => {
    if (trigger === 'controlled' && active) run()
  }, [trigger, active, run])

  useEffect(() => () => window.clearInterval(timer.current), [])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{shown}</span>
    </span>
  )
}

/* ───────────────────────── TrueFocus ───────────────────────── */

const CORNER = 14
const GAP = 10

/** Words blur except the focused one, which gets oxblood corner brackets that glide between words. */
export function TrueFocus({
  words,
  index,
  onSelect,
  className = '',
}: {
  words: string[]
  index: number
  onSelect: (i: number) => void
  className?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const [rect, setRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null)

  useIsoLayoutEffect(() => {
    const el = refs.current[index]
    if (!el || !box.current) return
    const measure = () => setRect({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [index])

  const corners = rect && [
    { x: rect.x - GAP, y: rect.y - GAP, b: 'border-l-2 border-t-2' },
    { x: rect.x + rect.w + GAP - CORNER, y: rect.y - GAP, b: 'border-r-2 border-t-2' },
    { x: rect.x - GAP, y: rect.y + rect.h + GAP - CORNER, b: 'border-l-2 border-b-2' },
    { x: rect.x + rect.w + GAP - CORNER, y: rect.y + rect.h + GAP - CORNER, b: 'border-r-2 border-b-2' },
  ]

  return (
    <div ref={box} className={`relative flex flex-wrap items-center gap-x-[0.55em] gap-y-[0.35em] py-3 ${className}`} role="tablist">
      {words.map((w, i) => (
        <button
          key={w}
          ref={(el) => {
            refs.current[i] = el
          }}
          role="tab"
          aria-selected={i === index}
          onMouseEnter={() => onSelect(i)}
          onFocus={() => onSelect(i)}
          onClick={() => onSelect(i)}
          data-cursor=""
          className="relative leading-none transition-[filter,opacity,color] duration-700 ease-[var(--ease-expo)]"
          style={{ filter: i === index ? 'blur(0px)' : 'blur(3px)', opacity: i === index ? 1 : 0.38 }}
        >
          {w}
        </button>
      ))}
      {corners?.map((c, k) => (
        <motion.span
          key={k}
          aria-hidden
          className={`pointer-events-none absolute left-0 top-0 border-oxblood ${c.b}`}
          style={{ width: CORNER, height: CORNER }}
          initial={false}
          animate={{ x: c.x, y: c.y }}
          transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
        />
      ))}
    </div>
  )
}

/* ───────────────────────── VariableProximity ───────────────────────── */

/**
 * Letters gain weight as the cursor approaches (Bodoni Moda's wght axis), keeping the optical
 * size pinned so hairlines survive at display sizes. Mouse-only; static on touch.
 */
export function ProximityText({
  parts,
  radius = 260,
  from = 400,
  to = 700,
  opsz = 28,
}: {
  parts: { text: string; className?: string }[]
  radius?: number
  from?: number
  to?: number
  opsz?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!finePointer() || prefersReduced() || !ref.current) return
    const letters = Array.from(ref.current.querySelectorAll<HTMLElement>('[data-vp]'))
    const mouse = { x: -9999, y: -9999 }
    let raf = 0
    let visible = false
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const tick = () => {
      if (visible) {
        for (const l of letters) {
          const r = l.getBoundingClientRect()
          const d = Math.hypot(mouse.x - (r.left + r.width / 2), mouse.y - (r.top + r.height / 2))
          const t = Math.max(0, 1 - d / radius)
          const w = Math.round(from + (to - from) * t * t)
          l.style.fontVariationSettings = `"opsz" ${opsz}, "wght" ${w}`
        }
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(ref.current)
    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('mousemove', onMove)
    }
  }, [radius, from, to, opsz])

  return (
    <span ref={ref}>
      {parts.map((p, i) => (
        <span key={i} className={p.className}>
          {Array.from(p.text).map((c, j) =>
            c === ' ' ? (
              ' '
            ) : (
              <span key={j} data-vp className="inline-block">
                {c}
              </span>
            ),
          )}
        </span>
      ))}
    </span>
  )
}

/* ───────────────────────── ScrollFloat ───────────────────────── */

type Part = { text: string; className?: string; br?: 'always' | 'sm' }

/**
 * Section title whose characters float up — stretched, then settling — scrubbed to scroll.
 * Words are kept intact (no mid-word line breaks).
 */
export function FloatTitle({
  parts,
  as = 'h2',
  id,
  className = '',
}: {
  parts: Part[]
  as?: 'h2' | 'h3'
  id?: string
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const label = parts.map((p) => p.text).join(' ')

  useGSAP(
    () => {
      if (prefersReduced()) return
      const chars = ref.current!.querySelectorAll('[data-fc]')
      gsap.fromTo(
        chars,
        { opacity: 0, yPercent: 110, scaleY: 2.1, scaleX: 0.75, transformOrigin: '50% 0%' },
        {
          opacity: 1,
          yPercent: 0,
          scaleY: 1,
          scaleX: 1,
          stagger: 0.03,
          ease: 'back.inOut(2)',
          scrollTrigger: { trigger: ref.current, start: 'top bottom-=8%', end: 'bottom bottom-=32%', scrub: true },
        },
      )
    },
    { scope: ref },
  )

  const children = parts.map((p, pi) => (
    <span key={pi} className={p.className}>
      {p.text.split(' ').map((word, wi, arr) => (
        <span key={wi}>
          <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.14em] align-top -mb-[0.14em]">
            {Array.from(word).map((c, ci) => (
              <span key={ci} data-fc className="inline-block">
                {c}
              </span>
            ))}
          </span>
          {wi < arr.length - 1 ? ' ' : ''}
        </span>
      ))}
      {p.br === 'always' ? <br /> : p.br === 'sm' ? <br className="hidden sm:block" /> : pi < parts.length - 1 ? ' ' : ''}
    </span>
  ))

  return createElement(as, { ref, id, className, 'aria-label': label }, children)
}

/* ───────────────────────── BlurText ───────────────────────── */

const blurWord: Variants = {
  hidden: { filter: 'blur(10px)', opacity: 0, y: -18 },
  shown: (i: number) => ({
    filter: ['blur(10px)', 'blur(4px)', 'blur(0px)'],
    opacity: [0, 0.55, 1],
    y: [-18, 3, 0],
    transition: { duration: 0.75, times: [0, 0.5, 1], ease: 'easeOut', delay: i * 0.028 },
  }),
}

/** Paragraph whose words resolve out of a blur, one after another, when it enters the viewport. */
export function BlurText({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ')
  return (
    <motion.p className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
      {words.map((w, i) => (
        <span key={i}>
          <motion.span custom={i} variants={blurWord} className="inline-block will-change-[filter,transform,opacity]">
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </motion.p>
  )
}

/* ───────────────────────── TiltedCard ───────────────────────── */

const tiltSpring = { damping: 30, stiffness: 110, mass: 1.6 }

/** Card that tilts toward the cursor in 3D, lifts slightly, and trails a caption tag. Mouse-only. */
export function TiltCard({ children, caption, className = '', amplitude = 10 }: { children: React.ReactNode; caption: string; className?: string; amplitude?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useSpring(0, tiltSpring)
  const ry = useSpring(0, tiltSpring)
  const scale = useSpring(1, tiltSpring)
  const tagOpacity = useSpring(0)
  const tx = useMotionValue(0)
  const ty = useMotionValue(0)
  const tagRotate = useSpring(0, { stiffness: 350, damping: 30, mass: 1 })
  const lastY = useRef(0)
  // Caption sits right of the cursor on the left half, left of it on the right half — never over neighbours.
  const [flip, setFlip] = useState(false)

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const ox = e.clientX - r.left - r.width / 2
    const oy = e.clientY - r.top - r.height / 2
    rx.set((oy / (r.height / 2)) * -amplitude)
    ry.set((ox / (r.width / 2)) * amplitude)
    tx.set(e.clientX - r.left)
    setFlip(ox > 0)
    ty.set(e.clientY - r.top)
    tagRotate.set(-(oy - lastY.current) * 0.6)
    lastY.current = oy
  }

  return (
    <div
      ref={ref}
      className={`relative [perspective:900px] ${className}`}
      onPointerMove={move}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        scale.set(1.035)
        tagOpacity.set(1)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
        scale.set(1)
        tagOpacity.set(0)
        tagRotate.set(0)
      }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, scale }} className="[transform-style:preserve-3d]">
        {children}
      </motion.div>
      <motion.span
        aria-hidden
        style={{ x: tx, y: ty, opacity: tagOpacity, rotate: tagRotate }}
        className={`eyebrow pointer-events-none absolute left-0 top-0 z-10 hidden whitespace-nowrap bg-ink px-3 py-1.5 text-paper transition-[translate] duration-300 md:block ${
          flip ? '-translate-x-[calc(100%+14px)]' : 'translate-x-[14px]'
        }`}
      >
        {caption}
      </motion.span>
    </div>
  )
}
