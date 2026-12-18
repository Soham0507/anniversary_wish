import { motion } from 'framer-motion'
import Sparkles from './Sparkles'
import Rings from './Rings'
import { couple, opening } from '../content'

export default function Opening({ onOpen }) {
  return (
    <motion.section className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 text-center"
      style={{ background: 'radial-gradient(ellipse at 50% 35%, #5a1229 0%, #2a0914 55%, #14030a 100%)' }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }} transition={{ duration: 1.2, ease: 'easeInOut' }}>
      <Sparkles mode="stars" />
      <Rings />
      <motion.h1 className="gold-text mt-6 font-serif text-4xl font-medium italic leading-tight sm:text-6xl" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1.2 }}>{opening.title}</motion.h1>
      <motion.p className="mt-3 font-script text-5xl text-blush sm:text-7xl lg:text-8xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1.4 }}>{couple.a} &amp; {couple.b}</motion.p>
      <motion.p className="mt-5 max-w-md text-base text-ivory/75 sm:text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 1.2 }}>{opening.subtitle}</motion.p>
      <motion.button onClick={onOpen} className="relative mt-10 cursor-pointer rounded-full border border-gold/70 bg-gold/10 px-8 py-4 font-sans text-base tracking-wide text-gold-soft backdrop-blur focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, boxShadow: ['0 0 0 0 rgba(217,184,119,.0)', '0 0 28px 4px rgba(217,184,119,.35)', '0 0 0 0 rgba(217,184,119,.0)'] }}
        transition={{ opacity: { delay: 3.2, duration: 1 }, y: { delay: 3.2, duration: 1 }, boxShadow: { delay: 3.5, duration: 2.8, repeat: Infinity } }} whileHover={{ scale: 1.05, backgroundColor: 'rgba(217,184,119,.22)' }} whileTap={{ scale: .97 }}>
        {opening.button}
      </motion.button>
    </motion.section>
  )
}
