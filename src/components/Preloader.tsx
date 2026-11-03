import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Line } from './Split'
import { prefersReduced } from '../lib/smooth'

export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(false)

  useGSAP(
    () => {
      const num = root.current!.querySelector<HTMLElement>('[data-count]')!
      const lines = gsap.utils.toArray<HTMLElement>('[data-line] > span')
      const d = prefersReduced() ? 0.4 : 2.1
      const counter = { v: 0 }

      gsap
        .timeline({ onComplete: () => setGone(true) })
        .from(lines, { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.07 }, 0.1)
        .to(
          counter,
          {
            v: 100,
            duration: d,
            ease: 'power3.inOut',
            onUpdate: () => {
              num.textContent = String(Math.round(counter.v)).padStart(3, '0')
            },
          },
          0,
        )
        .to('[data-bar]', { scaleX: 1, duration: d, ease: 'power3.inOut' }, 0)
        .to(lines, { yPercent: -115, duration: 0.6, ease: 'expo.in', stagger: 0.03 }, d + 0.05)
        .to(num, { yPercent: -115, duration: 0.6, ease: 'expo.in' }, d + 0.05)
        .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.15, ease: 'expo.inOut' }, d + 0.4)
        .add(onDone, d + 0.75)
    },
    { scope: root },
  )

  if (gone) return null

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-navy px-4 py-6 text-paper md:px-10 md:py-8"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      aria-hidden
    >
      <div className="eyebrow flex justify-between">
        <Line>Murli Prajapati</Line>
        <Line>Portfolio — Ed. 2026</Line>
      </div>

      <div className="text-center font-display text-d-md italic leading-tight">
        <Line>Design, engineering</Line>
        <br />
        <Line>&amp; quiet automation.</Line>
      </div>

      <div>
        <div className="flex items-end justify-between">
          <span className="eyebrow opacity-70">
            <Line>Delhi, India</Line>
          </span>
          <span className="mask">
            <span data-count className="inline-block font-display text-d-xl leading-[0.8] tabular-nums">
              000
            </span>
          </span>
        </div>
        <div className="mt-5 h-px w-full bg-paper/15">
          <div data-bar className="h-px w-full origin-left scale-x-0 bg-paper" />
        </div>
      </div>
    </div>
  )
}
