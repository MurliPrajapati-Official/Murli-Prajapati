import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Chars, Line } from './Split'
import { ArrowDown } from './Icons'
import { Badge } from './Badge'
import { RotatingText } from './bits'
import { person } from '../data'
import { scrollToTarget } from '../lib/smooth'
import { useClock } from '../lib/useClock'
import { haptic } from '../lib/haptic'

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const time = useClock()

  // Letters hop when touched (tap) or brushed (mouse) — a small tactile reward.
  const hop = (e: React.PointerEvent) => {
    if (!ready) return
    if (e.type === 'pointerover' && e.pointerType !== 'mouse') return
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-char]')
    if (!el || gsap.isTweening(el)) return
    if (e.pointerType !== 'mouse') haptic(6)
    gsap.fromTo(
      el,
      { yPercent: 0, rotate: 0 },
      { yPercent: -12, rotate: gsap.utils.random(-5, 5), duration: 0.28, ease: 'power2.out', yoyo: true, repeat: 1 },
    )
  }

  useGSAP(
    () => {
      const chars = gsap.utils.toArray<HTMLElement>('[data-char]')
      const lines = gsap.utils.toArray<HTMLElement>('[data-line] > span')

      if (!ready) {
        gsap.set(chars, { yPercent: 110, rotate: 4 })
        gsap.set(lines, { yPercent: 110 })
        gsap.set('[data-rule]', { scaleX: 0 })
        return
      }

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to(chars, { yPercent: 0, rotate: 0, duration: 1.6, stagger: 0.045, clearProps: 'transform' }, 0)
        .to('[data-rule]', { scaleX: 1, duration: 1.6, ease: 'expo.inOut' }, 0.2)
        .to(lines, { yPercent: 0, duration: 1.2, stagger: 0.06 }, 0.55)

      // Scroll: name drifts up and the second line slides outward.
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('[data-first]', { xPercent: -8, ease: 'none', scrollTrigger: st })
      gsap.to('[data-last]', { xPercent: 6, ease: 'none', scrollTrigger: st })
      gsap.to('[data-inner]', { yPercent: -18, ease: 'none', scrollTrigger: st })
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-4 pb-6 pt-24 md:px-10 md:pb-8 md:pt-28"
    >
      {/* Phones: the nav hides location/availability, so surface them here. */}
      <div className="eyebrow mb-auto grid grid-cols-2 gap-4 pb-10 md:hidden">
        <span>
          <Line>Delhi, IN</Line>
          <br />
          <Line>
            <span className="tabular-nums text-muted">{time} IST</span>
          </Line>
        </span>
        <span className="justify-self-end text-right">
          <Line>
            <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-oxblood align-middle" />
            Available
          </Line>
          <br />
          <Line>
            <span className="text-muted">for projects</span>
          </Line>
        </span>
      </div>

      {/* Portrait tablets: balance the tall canvas with an editorial masthead. */}
      <div className="eyebrow mb-auto hidden grid-cols-2 gap-4 pt-[6svh] md:portrait:grid">
        <span>
          <Line>Portfolio</Line>
          <br />
          <Line>
            <span className="text-muted">Edition 2026</span>
          </Line>
        </span>
        <span className="justify-self-end text-right">
          <Line>Selected work</Line>
          <br />
          <Line>
            <span className="text-muted">14 live projects</span>
          </Line>
        </span>
      </div>

      <div data-inner>
        <div className="mb-8 grid grid-cols-12 items-end gap-4 lg:mb-4">
          <div className="order-2 col-span-4 justify-self-end sm:col-span-4 md:order-1 md:col-span-3 md:justify-self-start lg:col-span-2">
            <Badge ready={ready} />
          </div>
          <p className="order-1 col-span-8 max-w-[32ch] text-lead font-medium leading-snug sm:col-span-8 md:order-2 md:col-span-6 md:col-start-7 lg:col-span-4 lg:col-start-9">
            <Line>
              Co-founder of Bielco. I design and build{' '}
              <RotatingText
                words={['fast websites', 'online stores', 'SaaS dashboards', 'brand platforms']}
                className="font-display italic text-oxblood"
              />{' '}
              — and the bots that quietly run the business behind them.
            </Line>
          </p>
        </div>

        <h1
          onPointerDown={hop}
          onPointerOver={hop}
          className="select-none font-display opsz-lg font-normal leading-[0.84] tracking-[-0.045em] text-ink"
        >
          <span
            data-first
            className="block text-[length:min(36vw,30svh)] lg:text-[length:clamp(4.6rem,min(19vw,36svh),20rem)]"
          >
            <Chars text={person.first} />
          </span>
          <span
            data-last
            className="block text-right text-[length:min(21vw,18svh)] italic text-oxblood lg:text-[length:clamp(3.4rem,min(16.5vw,31svh),17.5rem)]"
          >
            <Chars text={person.last} />
          </span>
        </h1>
      </div>

      <div data-rule className="mt-[max(1.75rem,5vw)] h-px w-full origin-left bg-ink/20 lg:mt-[max(2rem,min(5vw,8svh))]" />

      <div className="eyebrow mt-4 grid grid-cols-2 items-start gap-4 md:grid-cols-4">
        <span>
          <Line>Web · UI/UX · Bots</Line>
        </span>
        <span className="hidden md:block">
          <Line>Co-founder, Bielco</Line>
        </span>
        <span className="hidden md:block">
          <Line>
            <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-oxblood align-middle" />
            Available for projects
          </Line>
        </span>
        <button
          onClick={() => scrollToTarget('#about')}
          className="press eyebrow justify-self-end"
          data-cursor=""
        >
          <Line>
            <span className="inline-flex items-center gap-2">
              Scroll <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </span>
          </Line>
        </button>
      </div>
    </section>
  )
}
