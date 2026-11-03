import { useState } from 'react'
import { useSmoothScroll } from './lib/smooth'
import { useScrollSkew } from './lib/useScrollSkew'
import { useSectionHeaders } from './lib/useSectionHeaders'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Marquee } from './components/Marquee'
import { Capabilities } from './components/Capabilities'
import { Numbers } from './components/Numbers'
import { Journey } from './components/Journey'
import { Contact } from './components/Contact'
import { Process } from './components/Process'
import { Faq } from './components/Faq'

export default function App() {
  const [ready, setReady] = useState(false)
  useSmoothScroll(ready)
  useScrollSkew(ready)
  useSectionHeaders(ready)

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Nav ready={ready} />
      <main className="relative bg-paper">
        <Hero ready={ready} />
        <About />
        <Work />
        <Marquee text="Available for projects — Delhi, India" />
        <div className="h-24 md:h-48" />
        <Capabilities />
        <Process />
        <Numbers />
        <Journey />
        <Faq />
      </main>
      <Contact />
    </>
  )
}
