import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { prefersReduced } from '../lib/smooth'

/**
 * Duotone photo that wipes open when it enters the viewport, then drifts slower than the page.
 * `tone` is a flat palette colour multiplied over the greyscale image (no gradients).
 */
export function RevealImage({
  src,
  alt,
  caption,
  tone = 'var(--color-navy)',
  className = '',
  ratio = 'aspect-[4/5]',
  sizes = '(min-width: 1024px) 40vw, 100vw',
  invert = false,
}: {
  src: (w: number) => string
  alt: string
  caption?: string
  tone?: string
  className?: string
  ratio?: string
  sizes?: string
  invert?: boolean
}) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReduced()) return
      const frame = root.current!.querySelector('[data-frame]')
      const img = root.current!.querySelector('img')
      gsap.fromTo(
        frame,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.6,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: root.current, start: 'top 85%' },
        },
      )
      gsap.fromTo(
        img,
        { scale: 1.3 },
        { scale: 1.12, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 85%' } },
      )
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    { scope: root },
  )

  return (
    <figure ref={root} className={className}>
      <div data-frame className={`duotone ${invert ? 'duotone-invert' : ''} ${ratio} w-full bg-navy`} style={{ ['--tone' as string]: tone }}>
        <img
          src={src(1200)}
          srcSet={`${src(600)} 600w, ${src(1000)} 1000w, ${src(1600)} 1600w`}
          sizes={sizes}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover will-change-transform"
        />
      </div>
      {caption && (
        <figcaption className="eyebrow mt-3 flex justify-between gap-4 text-muted">
          <span>{caption}</span>
          <span className="shrink-0 whitespace-nowrap opacity-70">Photo · Unsplash</span>
        </figcaption>
      )}
    </figure>
  )
}
