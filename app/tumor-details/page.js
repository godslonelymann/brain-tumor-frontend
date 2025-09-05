'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, easeInOut, motion } from 'framer-motion'


const HOVER_TWEEN = { type: 'tween', ease: easeInOut, duration: 0.3 }
const CARD_TWEEN  = { type: 'tween', ease: easeInOut, duration: 0.2 }
const SPRING_PANEL = { type: 'spring', stiffness: 300, damping: 32, mass: 0.9 }
const FADE_IN  = { duration: 0.22, ease: easeInOut }
const FADE_OUT = { duration: 0.20, ease: easeInOut }

function TumorCard({ id, title, imgSrc, onOpen, children }) {
  return (
    <motion.button
      onClick={() => onOpen({ id, title, imgSrc, body: children })}
      className="group h-full w-full bg-white border border-zinc-200 rounded-2xl overflow-hidden cursor-pointer select-none shadow-sm hover:shadow-md transition-shadow"
      whileHover={{ y: -2 }}
      transition={CARD_TWEEN}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          layoutId={`img-${id}`}
          src={imgSrc}
          alt={`${title} tumor`}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.03 }}
          transition={HOVER_TWEEN}
        />
        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.15 }}
          transition={HOVER_TWEEN}
          style={{ backgroundColor: 'black' }}
        />
      </div>
      <div className="px-4 py-3">
        <motion.div layoutId={`title-${id}`} className="text-2xl font-medium">
          {title}
        </motion.div>
      </div>
    </motion.button>
  )
}

function Modal({ data, onClose }) {
  const open = !!data

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: FADE_IN }}
          exit={{ opacity: 0, transition: FADE_OUT }}
        >
          <motion.div
            className="absolute inset-0 bg-black"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: FADE_IN }}
            exit={{ opacity: 0, transition: FADE_OUT }}
          />

          <motion.div
            className="relative z-10 w-[min(96vw,960px)] h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            initial={{ y: 12, scale: 0.985, opacity: 0.98 }}
            animate={{ y: 0, scale: 1, opacity: 1, transition: SPRING_PANEL }}
            exit={{ y: 10, scale: 0.985, opacity: 0.98, transition: SPRING_PANEL }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div className="relative flex-1 min-h-[50vh]">
              <motion.img
                layoutId={`img-${data.id}`}
                src={data.imgSrc}
                alt={`${data.title} tumor`}
                className="w-full h-full object-cover"
                transition={SPRING_PANEL}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </motion.div>

            <div className="h-[33vh] p-5 sm:p-6 overflow-y-auto border-t border-zinc-200">
              <motion.h3
                layoutId={`title-${data.id}`}
                className="text-3xl font-semibold mb-2"
                transition={SPRING_PANEL}
              >
                {data.title}
              </motion.h3>
              <motion.div
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: FADE_IN }}
                exit={{ y: 4, opacity: 0, transition: FADE_OUT }}
              >
                <div className="text-sm text-zinc-700 space-y-3">{data.body}</div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function TumorDetailsPage() {
  const [openData, setOpenData] = useState(null)

  const cards = [
    {
      id: 'pituitary',
      title: 'Pituitary',
      img: '/pituitary.jpg',
      body: (
        <div>
          <p>
            <strong>Pituitary tumors</strong> arise from the <em>pituitary gland</em> at the base of the brain,
            which controls many hormones. They can affect vision or hormone balance; most are slow-growing.
          </p>
          <p className="font-semibold mt-3 text-lg">Visual Characteristics:</p>
          <ul className="list-disc pl-5 mt-1 text-sm">
            <li>Found at the bottom of the brain in a small space called the sella turcica</li>
            <li>Looks like a small, round lump</li>
            <li>Has clear, sharp edges</li>
            <li>Sits in the middle of the head, just under the brain</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'meningioma',
      title: 'Meningioma',
      img: '/meningioma.jpg',
      body: (
        <div>
          <p>
            <strong>Meningiomas</strong> develop from the <em>meninges</em> (protective coverings of the brain).
            They typically grow slowly and may press on nearby brain areas as they enlarge.
          </p>
          <p className="font-semibold mt-3 text-lg">Visual Characteristics:</p>
          <ul className="list-disc pl-5 mt-1 text-sm">
            <li>Usually looks round or oval</li>
            <li>Has sharp and clear borders</li>
            <li>Found on the outside of the brain, pressing inward</li>
            <li>Appears as a bright, solid lump on the scan</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'glioma',
      title: 'Glioma',
      img: '/glioma.jpg',
      body: (
        <div>
          <p>
            <strong>Gliomas</strong> originate from <em>glial cells</em>, which support neurons.
            They range from slow-growing to aggressive subtypes and grades.
          </p>
          <p className="font-semibold mt-3 text-lg">Visual Characteristics:</p>
          <ul className="list-disc pl-5 mt-1 text-sm">
            <li>Looks irregular in shape, not smooth or round</li>
            <li>Edges are blurry and fade into brain tissue</li>
            <li>Often blends into the brain instead of pushing from outside</li>
            <li>Shows mixed light and dark patches on the scan</li>
          </ul>
        </div>
      ),
    },
    
  ]

  return (
    <section className="flex-1 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Intro */}
        <motion.div
          className="bg-white border border-zinc-200 rounded-2xl p-6"
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1, transition: CARD_TWEEN }}
        >
          <h2 className="text-lg font-semibold mb-2">What is a brain tumor?</h2>
          <p className="text-sm text-zinc-700">
            A <strong>brain tumor</strong> is a growth of abnormal cells inside the brain or nearby tissues. 
            Some tumors grow slowly (<em>benign</em>), while others grow faster and can invade brain tissue (<em>malignant</em>). 
            This page is educational and not a medical diagnosis.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-4 auto-rows-fr">
          {cards.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1, transition: { ...CARD_TWEEN, delay: 0.04 * i } }}
              className="h-full"
            >
              <TumorCard id={c.id} title={c.title} imgSrc={c.img} onOpen={setOpenData}>
                {c.body}
              </TumorCard>
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-zinc-500">
          Educational content only — consult a qualified clinician for medical advice.
        </p>
      </div>

      <Modal data={openData} onClose={() => setOpenData(null)} />
    </section>
  )
}
