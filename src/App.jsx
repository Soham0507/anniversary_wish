import { useState, useEffect, useRef, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import Opening from './components/Opening'
import Sparkles from './components/Sparkles'
import Hero from './components/Hero'
import Message from './components/Message'
import Notes from './components/Notes'
import Finale from './components/Finale'
import { galleryScreens, Lightbox } from './components/Gallery'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [step, setStep] = useState(0)
  const [box, setBox] = useState(null)
  const dir = useRef(1)
  // The story, one screen at a time. Gallery screens come from the photo list in content.js.
  const screens = useMemo(() => [<Hero />, ...galleryScreens(setBox), <Message part={0} />, <Message part={1} />, <Notes />, <Finale />], [])
  const last = screens.length - 1
  const go = (to) => { if (to < 0 || to > last) return; dir.current = to > step ? 1 : -1; setStep(to) }
  useEffect(() => {
    if (!opened || box !== null) return
    const k = (e) => { if (e.key === 'ArrowRight' || e.key === ' ') go(step + 1); if (e.key === 'ArrowLeft') go(step - 1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  const x0 = useRef(0)
  return (
    <>
      <AnimatePresence>{!opened && <Opening onOpen={() => setOpened(true)} />}</AnimatePresence>
      {opened && (
        <div className="fixed inset-0 flex flex-col" style={{ background: 'radial-gradient(ellipse at 50% 20%, #4a0f24 0%, #2a0914 55%, #14030a 100%)' }}
          onTouchStart={(e) => (x0.current = e.touches[0].clientX)} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 70 && box === null) go(step + (d < 0 ? 1 : -1)) }}>
          <Sparkles mode="stars" />
          <div className="relative min-h-0 flex-1">
            <AnimatePresence mode="wait" initial>
              <motion.div key={step} className="absolute inset-0 overflow-y-auto" initial={{ opacity: 0, scale: .82, y: 30 * dir.current }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 1.12 }} transition={{ duration: .65, ease: [.22, 1, .36, 1] }}>
                <div className="flex min-h-full flex-col items-center justify-center">{screens[step]}</div>
              </motion.div>
            </AnimatePresence>
          </div>
          <nav className="relative z-10 flex items-center justify-center px-4 pb-4 pt-2" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }} aria-label="Story navigation">
            {step < last
              ? <motion.button className="flex h-11 cursor-pointer items-center gap-1 rounded-full border border-gold/60 bg-gold/10 pl-5 pr-3 text-sm text-gold-soft" onClick={() => go(step + 1)} animate={{ boxShadow: ['0 0 0 0 rgba(217,184,119,0)', '0 0 18px 2px rgba(217,184,119,.35)', '0 0 0 0 rgba(217,184,119,0)'] }} transition={{ duration: 2.6, repeat: Infinity }}>Next <ChevronRight size={18} /></motion.button>
              : <button className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-4 text-sm text-gold-soft" onClick={() => go(0)}><RotateCcw size={16} />Replay</button>}
          </nav>
        </div>
      )}
      <AnimatePresence>{box !== null && <Lightbox idx={box} setIdx={setBox} />}</AnimatePresence>
    </>
  )
}
