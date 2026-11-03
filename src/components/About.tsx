import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SectionHeader } from './Split'
import { RevealImage } from './Media'
import { BrandLogo, DrawIcon } from './Icons'
import { BlurText, FloatTitle, TiltCard, TrueFocus } from './bits'
import { facts, images, principles, story, tools } from '../content'
import { haptic } from '../lib/haptic'
import { prefersReduced } from '../lib/smooth'

// [text, emphasised]
const statement: [string, boolean][] = [
  ['I pair business fundamentals with modern engineering to ship', false],
  ['fast, conversion-focused', true],
  ['products — and build the', false],
  ['quiet bots', true],
  ['that keep operations running when nobody is watching.', false],
]

export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: '[data-statement]', start: 'top 82%', end: 'bottom 50%', scrub: true },
        },
      )
      const rise = (sel: string, trigger: string, stagger = 0.08) =>
        gsap.from(sel, {
          y: 30,
          opacity: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger,
          scrollTrigger: { trigger, start: 'top 88%' },
        })
      rise('[data-fact]', '[data-facts]', 0.06)
      rise('[data-tool]', '[data-tools]', 0.035)
    },
    { scope: root },
  )

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="px-4 pb-16 pt-28 md:px-10 md:pb-24 md:pt-40">
      <SectionHeader n="01" label="About" note="Delhi, India" className="mb-14 md:mb-20" />

      <h2 id="about-title" className="sr-only">
        About Murli Prajapati
      </h2>
      <p data-statement className="font-display text-d-lg leading-[1.06] tracking-[-0.025em] lg:max-w-[20ch]">
        {statement.flatMap(([text, em], i) =>
          text.split(' ').map((w, j) => (
            <span key={`${i}-${j}`} data-word className={em ? 'italic text-oxblood' : undefined}>
              {w}{' '}
            </span>
          )),
        )}
      </p>

      {/* Photo + story */}
      <div className="mt-20 grid grid-cols-12 gap-x-4 gap-y-14 md:mt-32 md:gap-x-8 lg:gap-x-12">
        <div className="col-span-12 sm:col-span-8 md:col-span-5 lg:col-span-4">
          <TiltCard caption="Humayun’s Tomb · Delhi">
            <RevealImage {...images.delhi} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 42vw, 90vw" />
          </TiltCard>
        </div>

        <div className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6">
          <p className="eyebrow text-oxblood">The short version</p>
          <div className="mt-6 space-y-6">
            {story.map((p) => (
              <BlurText key={p.slice(0, 12)} text={p} className="max-w-[52ch] text-lead leading-[1.6]" />
            ))}
          </div>

          <dl data-facts className="mt-12 grid grid-cols-1 gap-x-8 gap-y-7 border-t border-ink/15 pt-8 sm:grid-cols-2 md:mt-14">
            {facts.map(([k, v]) => (
              <div key={k} data-fact>
                <dt className="eyebrow text-muted">{k}</dt>
                <dd className="mt-1.5 text-body font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Principles */}
      <div className="mt-24 md:mt-36">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-14">
          <FloatTitle
            as="h3"
            parts={[{ text: 'How I' }, { text: 'work', className: 'italic text-oxblood' }]}
            className="font-display text-d-md leading-none tracking-[-0.03em]"
          />
          <span className="eyebrow text-muted">Three principles</span>
        </div>
        <Principles />
      </div>

      {/* Toolbox */}
      <div className="mt-24 md:mt-36">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-14">
          <FloatTitle
            as="h3"
            parts={[{ text: 'The' }, { text: 'toolbox', className: 'italic text-oxblood' }]}
            className="font-display text-d-md leading-none tracking-[-0.03em]"
          />
          <span className="eyebrow text-muted">Used daily</span>
        </div>
        <ul data-tools className="grid grid-cols-3 border-l border-t border-ink/15 min-[480px]:grid-cols-4 md:grid-cols-8">
          {tools.map((t) => (
            <li
              key={t.slug}
              data-tool
              className="group relative flex aspect-square flex-col items-center justify-center gap-3 border-b border-r border-ink/15 px-2 py-4"
            >
              <span className="transition-[translate,color] duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-1.5 group-hover:text-oxblood">
                <BrandLogo icon={t} className="h-7 w-7 md:h-8 md:w-8" />
              </span>
              <span className="text-center text-label font-semibold leading-tight text-muted">
                {t.title === 'Google Search Console' ? 'Search Console' : t.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** TrueFocus headline cycles the three principles; the matching description swaps in below. */
function Principles() {
  const [i, setI] = useState(0)
  const paused = useRef(false)
  const words = ['Performance', 'Design', 'Usability']
  const DURATION = 3600

  useEffect(() => {
    if (prefersReduced()) return
    const id = setInterval(() => {
      if (!paused.current) setI((v) => (v + 1) % words.length)
    }, DURATION)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <div
      className="border-t border-ink/15 pt-8 md:pt-10"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <TrueFocus
        words={words}
        index={i}
        onSelect={(k) => {
          if (k !== i) haptic()
          setI(k)
        }}
        className="-ml-1 font-display text-d-lg tracking-[-0.03em]"
      />

      {/* Progress pips */}
      <div className="mt-8 flex max-w-sm gap-2" aria-hidden>
        {words.map((w, k) => (
          <span key={w} className="relative h-[2px] flex-1 overflow-hidden bg-ink/12">
            {k === i && (
              <motion.span
                key={i}
                className="absolute inset-0 origin-left bg-oxblood"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: DURATION / 1000, ease: 'linear' }}
              />
            )}
            {k < i && <span className="absolute inset-0 bg-ink/40" />}
          </span>
        ))}
      </div>

      {/* Descriptions share one grid cell so height never jumps. */}
      <div className="mt-8 grid md:mt-10">
        {principles.map((p, k) => (
          <div
            key={p.title}
            style={{ gridArea: '1 / 1' }}
            className={`grid gap-5 transition-[opacity,translate] duration-700 ease-[var(--ease-expo)] sm:grid-cols-[auto_1fr] sm:gap-8 ${
              k === i ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
            }`}
          >
            <span className="grid h-14 w-14 place-items-center rounded-full border border-oxblood/40 text-oxblood">
              {k === i ? <DrawIcon key={i} name={p.icon} /> : <span className="h-7 w-7" />}
            </span>
            <div>
              <p className="eyebrow text-muted">
                0{k + 1} — {p.title}
              </p>
              <p className="mt-3 max-w-[40ch] text-lead leading-[1.5]">{p.line}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
