import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Roll } from './Split'
import { lockScroll, scrollToTarget } from '../lib/smooth'
import { haptic } from '../lib/haptic'
import { useClock } from '../lib/useClock'
import { useNavState } from '../lib/useDarkAt'
import { person, socials } from '../data'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const curtain = [0.76, 0, 0.24, 1] as const

export function Nav({ ready }: { ready: boolean }) {
  const time = useClock()
  const [open, setOpen] = useState(false)
  const nav = useNavState(40)
  const dark = nav.theme !== 'light' || open
  const hidden = nav.hidden && !open
  const surface = open
    ? 'border-transparent'
    : !nav.scrolled
      ? 'border-transparent bg-transparent'
      : nav.theme === 'navy'
        ? 'border-paper/15 bg-navy'
        : nav.theme === 'oxblood'
          ? 'border-paper/15 bg-oxblood'
          : 'border-ink/10 bg-paper'

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Freeze the page behind the menu; release on close or when growing past the menu breakpoint.
  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const mq = window.matchMedia('(min-width: 768px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [open])

  const go = (target: string | number) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    lockScroll(false)
    scrollToTarget(target)
  }

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
        className="fixed inset-x-0 top-0 z-[70]"
      >
        <motion.div
          animate={{ y: hidden ? '-105%' : '0%' }}
          transition={{ duration: hidden ? 0.5 : 0.7, ease: hidden ? [0.76, 0, 0.24, 1] : [0.16, 1, 0.3, 1] }}
          className={`grid grid-cols-2 items-start border-b px-4 text-label font-medium transition-[background-color,border-color,color,padding] duration-500 md:grid-cols-3 md:px-10 ${surface} ${
            dark ? 'text-paper' : 'text-ink'
          } ${nav.scrolled && !open ? 'py-3.5 md:py-4' : 'py-5 md:py-6'}`}
        >
        <a href="#top" onClick={go(0)} className="justify-self-start leading-tight" data-cursor="">
          <span className="block font-medium">Murli Prajapati</span>
          <span className="block opacity-70">Developer &amp; Designer</span>
        </a>

        <div className="hidden justify-self-center leading-tight md:block">
          <span className="block">Delhi, IN</span>
          <span className="block tabular-nums opacity-70">{time} IST</span>
        </div>

        <nav className="hidden justify-self-end md:block" aria-label="Primary">
          <ul className="flex gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={go(l.href)} data-cursor="">
                  <Roll>{l.label}</Roll>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="press -m-3 justify-self-end p-3 md:hidden"
          onClick={() => {
            haptic()
            setOpen((o) => !o)
          }}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Roll>{open ? 'Close' : 'Menu'}</Roll>
        </button>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.9, ease: curtain }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-oxblood px-4 pb-8 pt-28 text-paper md:hidden"
          >
            <ul>
              {links.map((l, i) => (
                <li key={l.href} className="mask block">
                  <motion.a
                    href={l.href}
                    onClick={go(l.href)}
                    className="block font-display text-d-xl leading-[1.02] tracking-[-0.03em]"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.9, ease: curtain, delay: 0.15 + i * 0.06 }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
              exit={{ opacity: 0 }}
              className="space-y-6 border-t border-paper/20 pt-6"
            >
              <div className="eyebrow flex items-end justify-between gap-4 text-paper/75">
                <span>Delhi, IN — {time} IST</span>
                <span>Available</span>
              </div>
              <a href={`mailto:${person.email}`} className="block break-all font-display text-d-sm">
                {person.email}
              </a>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-body">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
