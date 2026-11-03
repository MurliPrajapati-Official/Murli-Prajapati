import { DecryptedText } from './bits'

/** Splits text into masked characters for GSAP reveals (selector: [data-char]). */
export function Chars({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`mask ${className}`} aria-label={text} role="text">
      {Array.from(text).map((c, i) => (
        <span key={i} data-char aria-hidden className="inline-block">
          {c === ' ' ? '\u00A0' : c}
        </span>
      ))}
    </span>
  )
}

/** A single masked line (selector: [data-line] > span). */
export function Line({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span data-line className={`mask ${className}`}>
      <span className="inline-block will-change-transform">{children}</span>
    </span>
  )
}

export function Label({
  n,
  children,
  className = '',
  dark = false,
}: {
  n: string
  children: React.ReactNode
  className?: string
  dark?: boolean
}) {
  return (
    <span className={`eyebrow inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <span className={`inline-block h-1.5 w-1.5 ${dark ? 'bg-bone' : 'bg-oxblood'}`} aria-hidden />
      <span className="tabular-nums">{n}</span>
      <span className="opacity-40" aria-hidden>
        /
      </span>
      <span>{children}</span>
    </span>
  )
}

/**
 * Consistent section opener: a hairline that draws across, the section index on the left,
 * an optional note on the right. Animated by the shared [data-sh] trigger in useSectionHeaders.
 */
export function SectionHeader({
  n,
  label,
  note,
  dark = false,
  className = '',
}: {
  n: string
  label: string
  note?: React.ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <div data-sh className={`relative pt-4 ${className}`}>
      <span data-sh-rule className={`absolute left-0 top-0 h-px w-full origin-left ${dark ? 'bg-paper/25' : 'bg-ink/20'}`} />
      <div className="flex items-start justify-between gap-6">
        <span className="mask">
          <span data-sh-item className="inline-block">
            <Label n={n} dark={dark}>
              <DecryptedText text={label} delay={450} />
            </Label>
          </span>
        </span>
        {note && (
          <span className="mask hidden text-right sm:inline-block">
            <span data-sh-item className={`eyebrow inline-block ${dark ? 'text-paper/65' : 'text-muted'}`}>
              {note}
            </span>
          </span>
        )}
      </div>
    </div>
  )
}

export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  )
}
