import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { stats } from '../data'

export function Numbers() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-stat]').forEach((el, i) => {
        const target = Number(el.dataset.value)
        const pad = el.dataset.pad === 'true'
        const o = { v: 0 }
        el.textContent = pad ? '00' : '0'
        gsap.to(o, {
          v: target,
          duration: 2.2,
          delay: i * 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
          onUpdate: () => {
            const n = Math.round(o.v)
            el.textContent = pad ? String(n).padStart(2, '0') : String(n)
          },
        })
      })
      gsap.from('[data-col]', {
        y: 40,
        opacity: 0,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-label="In numbers" className="px-4 py-24 md:px-10 md:py-40">
      <div className="grid grid-cols-1 gap-px border-y border-ink/15 bg-ink/15 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            data-col
            className={`flex items-end justify-between gap-6 bg-paper py-7 md:flex-col md:items-start md:justify-start md:py-10 ${
              i > 0 ? 'md:pl-6 lg:pl-8' : ''
            } ${i === 2 ? 'md:pl-0 lg:pl-8' : ''}`}
          >
            <span className="eyebrow max-w-[14ch] pb-2 text-muted md:max-w-none md:pb-0">{s.label}</span>
            <span className="font-display text-d-xl leading-[0.8] tracking-[-0.04em]">
              <span data-stat data-value={s.value} data-pad={String(!!s.pad)} className="tabular-nums">
                {s.pad ? String(s.value).padStart(2, '0') : s.value}
              </span>
              <span className="italic text-oxblood">{s.suffix}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
