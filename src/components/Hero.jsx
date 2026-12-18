import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { Heart } from 'lucide-react'
import { couple, hero, stats, WEDDING_DATE } from '../content'

function Count({ to, label }) {
  const ref = useRef(null), inView = useInView(ref, { once: true }), [v, setV] = useState(0)
  useEffect(() => { if (inView) { const a = animate(0, to, { duration: 2.4, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) }); return () => a.stop() } }, [inView, to])
  return (
    <div ref={ref} className="px-4 text-center sm:px-10">
      <div className="gold-text pb-2 font-serif text-5xl font-medium leading-[1.25] sm:text-6xl lg:text-7xl" style={{ fontVariantNumeric: 'lining-nums tabular-nums' }} data-x="">{v.toLocaleString()}</div>
      <div className="mt-1 text-sm text-ivory/70">{label}</div>
    </div>
  )
}

export default function Hero() {
  // Days since the wedding, never below the 3-year mark so the surprise reads correctly on the eve.
  const days = Math.max(Math.floor((Date.now() - new Date(WEDDING_DATE + 'T00:00:00')) / 864e5), 1095)
  return (
    <section className="relative flex w-full flex-col items-center justify-center px-6 py-10 text-center"
     >
      <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2.4, repeat: Infinity }} className="text-rose"><Heart fill="currentColor" size={30} /></motion.div>
      <h2 className="gold-text mt-8 max-w-3xl font-serif text-5xl font-medium leading-[1.05] sm:text-7xl lg:text-8xl">{hero.title}</h2>
      <p className="mt-6 font-script text-6xl text-blush sm:text-8xl lg:text-9xl">{couple.a} &amp; {couple.b}</p>
      <p className="mt-6 font-serif text-2xl italic text-ivory/85 sm:text-3xl lg:text-4xl">{hero.tagline}</p>
      <div className="mt-14 flex flex-wrap items-center justify-center divide-gold/30 sm:divide-x">
        <Count to={stats.years} label="Years" /><Count to={stats.months} label="Months" /><Count to={days} label="Days" />
      </div>
    </section>
  )
}
