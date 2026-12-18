import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import Sparkles from './Sparkles'
import { finale } from '../content'

const hearts = Array.from({ length: 16 }, (_, i) => ({ left: (i * 37) % 100, size: 14 + ((i * 7) % 18), dur: 9 + ((i * 5) % 7), delay: (i * 1.3) % 8 }))

export default function Finale() {
  return (
    <section className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center">
      <Sparkles mode="confetti" />
      {hearts.map((h, i) => (
        <motion.span key={i} aria-hidden className="pointer-events-none absolute bottom-0 text-rose/70" style={{ left: `${h.left}%` }} initial={{ y: 40, opacity: 0 }} animate={{ y: '-105vh', opacity: [0, .8, .8, 0] }} transition={{ duration: h.dur, delay: h.delay, repeat: Infinity, ease: 'linear' }}>
          <Heart size={h.size} fill="currentColor" />
        </motion.span>
      ))}
      <motion.p className="relative max-w-2xl lg:max-w-4xl font-serif text-2xl italic leading-snug text-ivory sm:text-4xl lg:text-6xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4 }}>{finale.wish}</motion.p>
      <motion.p className="gold-text relative mt-12 font-script text-5xl sm:text-7xl lg:text-8xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.8, delay: 1 }}>{finale.names}</motion.p>
      <motion.p className="relative mt-14 font-hand text-3xl text-blush" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.8, delay: 2.2 }}>{finale.signature}</motion.p>
    </section>
  )
}
