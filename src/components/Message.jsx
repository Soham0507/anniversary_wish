import { motion } from 'framer-motion'
import { message } from '../content'

// Split over two screens (paragraphs 1-2, then 3-4) so it fits any phone without scrolling.
export default function Message({ part = 0 }) {
  const lines = message.lines.slice(part * 2, part * 2 + 2)
  return (
    <section className="w-full max-w-2xl px-5 py-6 lg:max-w-3xl">
      <motion.div className="rounded-[2rem] border border-gold/30 bg-ivory/[.04] px-5 py-8 text-center backdrop-blur sm:px-12 sm:py-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <h2 className="font-script text-4xl text-gold-soft sm:text-6xl">{message.heading}</h2>
        <div className="mt-6 space-y-5 font-hand text-[1.35rem] leading-snug text-ivory/90 sm:space-y-6 sm:text-3xl lg:text-[2rem]">
          {lines.map((l, i) => (
            <motion.p key={i} className={part === 1 && i === lines.length - 1 ? 'text-blush' : ''} initial={{ opacity: 0, filter: 'blur(6px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 1.3, delay: .6 + i * 1.1 }}>{l}</motion.p>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
