import { useRef, useState, useSyncExternalStore } from 'react'
import { useSyncHtmlLang } from './hooks/useSyncHtmlLang'
import { useSectionMotion } from './hooks/useSectionMotion'
import type { ServiceKey } from './config/projects'
import { Header } from './components/layout/Header'
import { MotionBackdrop } from './components/layout/MotionBackdrop'
import { Footer } from './components/layout/Footer'
import { SeoHead } from './components/layout/SeoHead'
import { Hero } from './components/sections/Hero'
import { Services } from './components/sections/Services'
import { SystemBuilder } from './components/sections/SystemBuilder'
import { About } from './components/sections/About'
import { Process } from './components/sections/Process'
import { Contact } from './components/sections/Contact'
import './App.css'
import './Motion.css'

const motionPreference = '(prefers-reduced-motion: reduce)'
const motionStorageKey = 'portfolio-ambient-paused'

function subscribeMotion(listener: () => void) {
  const query = window.matchMedia(motionPreference)
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}

function getReducedMotion() {
  return window.matchMedia(motionPreference).matches
}

function readAmbientPause() {
  try {
    return window.localStorage.getItem(motionStorageKey) === 'true'
  } catch {
    return false
  }
}

function App() {
  useSyncHtmlLang()
  const main = useRef<HTMLElement>(null)
  useSectionMotion(main)
  const [service, setService] = useState<ServiceKey>('system')
  const [draft, setDraft] = useState<{ text: string; modules: string[] } | null>(null)
  const [ambientPaused, setAmbientPaused] = useState(readAmbientPause)
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, () => true)
  const moving = !ambientPaused && !reducedMotion

  function toggleAmbient() {
    const paused = !ambientPaused
    setAmbientPaused(paused)
    try {
      window.localStorage.setItem(motionStorageKey, String(paused))
    } catch {
      // The toggle also works when storage is unavailable.
    }
  }

  return (
    <>
      <SeoHead />
      <MotionBackdrop moving={moving} />
      <Header ambientPaused={ambientPaused} onToggleAmbient={toggleAmbient} />
      <main ref={main} data-ambient={moving ? 'running' : 'paused'}>
        <Hero onExplore={setService} />
        <Services active={service} onSelect={setService} />
        <SystemBuilder onRequest={setDraft} />
        <About />
        <Process />
        <Contact draft={draft} onSent={() => setDraft((current) => current === draft ? null : current)} />
      </main>
      <Footer />
    </>
  )
}

export default App
