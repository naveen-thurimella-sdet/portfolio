import { motion, useScroll, useSpring } from 'motion/react'
import { useCallback, useState } from 'react'
import { AskPanel } from './components/AskPanel'
import { CommandPalette } from './components/CommandPalette'
import { Navbar } from './components/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Kbd } from './components/ui/primitives'
import { profile } from './data/profile'
import { useHotkey } from './hooks'

const YEAR = new Date().getFullYear()

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [askOpen, setAskOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })

  const togglePalette = useCallback(() => setPaletteOpen((o) => !o), [])
  const openAsk = useCallback(() => setAskOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])
  useHotkey('k', togglePalette, { meta: true })

  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent-500" style={{ scaleX: progress }} />
      <Navbar onOpenPalette={togglePalette} />

      <main>
        <Hero onAsk={openAsk} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-zinc-200 px-5 py-8 text-xs text-zinc-500 sm:px-8 dark:border-zinc-800">
        <p>
          © {YEAR} {profile.name}
        </p>
        <p className="flex items-center gap-1.5">
          Press <Kbd>⌘K</Kbd> to navigate
        </p>
      </footer>

      <CommandPalette open={paletteOpen} onClose={closePalette} onAsk={openAsk} />
      <AskPanel open={askOpen} setOpen={setAskOpen} />
    </>
  )
}
