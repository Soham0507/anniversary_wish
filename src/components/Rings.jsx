import { motion } from 'framer-motion'
// Two interlocking gold rings with a soft glow.
export default function Rings({ size = 150 }) {
  const ring = { fill: 'none', stroke: 'url(#g)', strokeWidth: 5 }
  return (
    <motion.svg viewBox="0 0 160 110" width={size} initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6 }} style={{ filter: 'drop-shadow(0 0 18px rgba(217,184,119,.55))' }} aria-hidden>
      <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f3dfa6" /><stop offset=".5" stopColor="#d9b877" /><stop offset="1" stopColor="#a37d2f" /></linearGradient></defs>
      <motion.circle cx="58" cy="62" r="38" {...ring} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, ease: 'easeInOut' }} />
      <motion.circle cx="102" cy="62" r="38" {...ring} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: .5, ease: 'easeInOut' }} />
      <motion.path d="M80 14 l6 8 -6 9 -6 -9z" fill="#f4cfd0" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 1 }} />
    </motion.svg>
  )
}
