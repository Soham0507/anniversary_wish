import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sprout, Compass, Infinity as Inf } from 'lucide-react'
import { notes } from '../content'
const icons = { sprout: Sprout, compass: Compass, infinity: Inf }

// Compact row on phones, tall card on laptops. Only one card is open at a time so the screen never overflows.
function Note({ c, on, toggle }) {
  const Icon = icons[c.icon] || Sprout
  return (
    <motion.button onClick={toggle} aria-expanded={on} layout className="relative flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-gold/40 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:min-h-[15rem] md:items-center md:justify-center md:px-7 md:py-8 md:text-center"
      style={{ background: on ? 'linear-gradient(160deg,#5a1229,#2a0914)' : 'linear-gradient(160deg,#3a0a1a,#240710)' }} whileHover={{ y: -3 }} transition={{ layout: { duration: .45 } }}>
      <motion.div layout="position" className="flex items-center gap-4 md:flex-col md:gap-0">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/50 text-gold md:h-14 md:w-14"><Icon size={22} strokeWidth={1.4} /></div>
        <div className="md:mt-4"><h3 className="font-serif text-2xl text-gold-soft md:text-3xl">{c.title}</h3><div className="font-serif text-base italic text-blush md:text-lg">{c.sub}</div></div>
      </motion.div>
      <AnimatePresence initial={false}>
        {on && <motion.p key="t" className="mt-3 text-[.95rem] leading-relaxed text-ivory/85 md:mt-5" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: .45 }}>{c.text}</motion.p>}
      </AnimatePresence>
    </motion.button>
  )
}

export default function Notes() {
  const [open, setOpen] = useState(null)
  return (
    <section className="w-full px-5 py-6 md:px-6">
      <h2 className="mx-auto max-w-3xl text-center font-serif text-2xl font-medium italic leading-snug text-gold-soft sm:text-4xl lg:text-5xl">{notes.heading}</h2>
      <p className="mt-2 text-center text-xs text-ivory/50">{notes.hint}</p>
      <div className="mx-auto mt-5 grid max-w-5xl items-start gap-3 md:mt-8 md:grid-cols-3 md:gap-6">{notes.cards.map((c, i) => <Note key={c.title} c={c} on={open === i} toggle={() => setOpen(open === i ? null : i)} />)}</div>
    </section>
  )
}
