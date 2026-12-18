import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { photos, gallery } from '../content'

// Photos are never cropped: natural aspect ratio, object-contain, height-limited to fit the screen.
const Img = ({ i, max = '52dvh', className = '' }) => (
  <img src={photos[i].src} alt={photos[i].title} decoding="async" style={{ maxHeight: max }} className={`h-auto w-auto max-w-full object-contain ${className}`} />
)
const Caption = ({ p, delay = .6 }) => (
  <motion.figcaption className="mt-4 max-w-md px-2 text-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: .8 }}>
    <div className="font-serif text-2xl italic text-gold-soft sm:text-3xl">{p.title}</div>
    <div className="mt-1 text-sm text-ivory/70">{p.caption}</div>
  </motion.figcaption>
)
const Head = () => <div className="mb-4 font-serif text-lg italic text-gold/80">{gallery.heading}</div>
const root = 'absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-5'

function Cinema({ i, open }) {
  const p = photos[i]
  return (
    <figure className={root}>
      <img src={p.src} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-35 blur-2xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-wine-deep/70 via-transparent to-wine-deep/80" />
      <div className="relative flex flex-col items-center"><Head />
        <motion.button onClick={() => open(i)} className="cursor-zoom-in overflow-hidden rounded-3xl border border-gold/40 shadow-[0_30px_80px_rgba(0,0,0,.55)]" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
          <Img i={i} max="62dvh" className="block" />
        </motion.button>
        <Caption p={p} />
      </div>
    </figure>
  )
}

function Polaroid({ i, open, tilt, delay }) {
  const p = photos[i]
  return (
    <motion.figure className="flex w-full flex-col items-center" initial={{ opacity: 0, y: 30, rotate: tilt * 3 }} animate={{ opacity: 1, y: 0, rotate: tilt }} transition={{ delay, duration: .9 }} whileHover={{ rotate: 0, y: -5 }}>
      <button onClick={() => open(i)} className="w-full cursor-zoom-in rounded-xl bg-ivory p-2 pb-3 shadow-[0_24px_60px_rgba(0,0,0,.5)] sm:rounded-2xl sm:p-3 sm:pb-4">
        <Img i={i} max="40dvh" className="mx-auto block w-full rounded-lg" />
      </button>
      <div className="mt-3 text-center"><div className="font-serif text-lg italic text-gold-soft sm:text-2xl">{p.title}</div><div className="mt-1 hidden text-sm text-ivory/70 sm:block">{p.caption}</div></div>
    </motion.figure>
  )
}

function Frame({ i, open }) {
  const p = photos[i]
  return (
    <figure className={root}>
      <Head />
      <motion.button onClick={() => open(i)} className="cursor-zoom-in rounded-[2rem] p-[3px] shadow-[0_0_70px_rgba(217,184,119,.25)]" style={{ background: 'linear-gradient(135deg,#f3dfa6,#a37d2f,#ecd9aa,#b8923f)' }} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }}>
        <div className="rounded-[calc(2rem-3px)] bg-wine-deep p-3"><Img i={i} max="52dvh" className="block rounded-3xl" /></div>
      </motion.button>
      <Caption p={p} delay={.8} />
    </figure>
  )
}

export function Lightbox({ idx, setIdx }) {
  const n = photos.length, go = (d) => setIdx((idx + d + n) % n)
  useEffect(() => {
    const k = (e) => { e.stopPropagation(); if (e.key === 'Escape') setIdx(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    addEventListener('keydown', k, true); return () => removeEventListener('keydown', k, true)
  })
  const p = photos[idx], btn = 'absolute z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/10 text-ivory backdrop-blur hover:bg-white/20'
  return (
    <motion.div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/92 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIdx(null)} role="dialog" aria-modal="true">
      <button className={`${btn} right-4 top-4`} onClick={() => setIdx(null)} aria-label="Close"><X size={22} /></button>
      <button className={`${btn} left-3 top-1/2`} onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous photo"><ChevronLeft /></button>
      <button className={`${btn} right-3 top-1/2`} onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next photo"><ChevronRight /></button>
      <img key={idx} src={p.src} alt={p.title} onClick={(e) => e.stopPropagation()} className="max-h-[78dvh] max-w-full rounded-lg object-contain shadow-2xl" />
      <div className="mt-4 text-center" onClick={(e) => e.stopPropagation()}><div className="font-serif text-2xl italic text-gold-soft">{p.title}</div><div className="text-sm text-ivory/70">{p.caption}</div></div>
    </motion.div>
  )
}

// Returns one full-screen element per gallery "slide", following the order and layouts in content.js.
export function galleryScreens(open) {
  const out = []
  for (let i = 0; i < photos.length; i++) {
    const L = photos[i].layout
    if (L === 'pair' && photos[i + 1]?.layout === 'pair') {
      const j = i
      out.push(<div key={i} className={root}><Head /><div className="grid w-full max-w-3xl grid-cols-2 gap-4 sm:gap-10 lg:max-w-4xl"><Polaroid i={j} open={open} tilt={-2} delay={.2} /><Polaroid i={j + 1} open={open} tilt={2} delay={.6} /></div></div>); i++
    } else if (L === 'frame') out.push(<Frame key={i} i={i} open={open} />)
    else out.push(<Cinema key={i} i={i} open={open} />)
  }
  return out
}
