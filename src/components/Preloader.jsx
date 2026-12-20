import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Brunello Cucinelli — A Journey of Wonder inspired Preloader:
 * Unblurring editorial crest + diagonal champagne-gold shimmer + 1px hairline track
 */
export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!visible) {
      onComplete?.()
      return
    }

    const start = performance.now()
    const duration = 950
    let rafId = 0

    const tick = (now) => {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onComplete?.()
        }, 180)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-layer no-print fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#FEFDFD] px-6 py-10 text-center"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            filter: 'blur(10px)',
            transition: { duration: 0.6, ease: [0.645, 0.045, 0.355, 1] },
          }}
        >
          {/* Top whisper */}
          <p className="font-mono text-[10px] tracking-[0.26em] text-[#776250]/80 uppercase">
            VNU · Digital Portfolio · 2026
          </p>

          {/* Center Unblurring Crest & Gold Shimmer Wordmark */}
          <motion.div
            initial={{ opacity: 0, scale: 1.07, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, ease: [0.1, 0, 0.15, 1] }}
            className="flex flex-col items-center"
          >
            {/* Delicate gold-foil celestial starburst emblem */}
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              className="mb-5 text-[#D9BD8A]"
              aria-hidden="true"
            >
              <circle cx="21" cy="21" r="19.5" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 3" />
              <path
                d="M21 6L22.8 18.6L35 21L22.8 23.4L21 36L19.2 23.4L7 21L19.2 18.6L21 6Z"
                fill="currentColor"
                fillOpacity="0.85"
              />
              <path
                d="M21 11.5L21.9 19.6L30 21L21.9 22.4L21 30.5L20.1 22.4L12 21L20.1 19.6L21 11.5Z"
                fill="#776250"
                fillOpacity="0.4"
              />
            </svg>

            <h2 className="gold-shimmer-text font-editorial text-3xl font-medium tracking-[0.18em] uppercase sm:text-4xl">
              NGÔ HÀ GIANG
            </h2>
            <p className="mt-2 font-editorial text-base italic text-[#776250]">
              A Journey of Digital & Literary Wonder
            </p>

            {/* 1px hairline track */}
            <div className="mt-7 h-[1px] w-56 bg-[#444444]/15">
              <motion.div
                className="h-full bg-gradient-to-r from-[#776250] via-[#D9BD8A] to-[#776250]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-3 font-mono text-[11px] tracking-[0.2em] text-[#776250] tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </motion.div>

          {/* Bottom monograph footer */}
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#776250]/70 uppercase">
            Sư phạm Ngữ văn · Trường ĐH Giáo dục — ĐHQGHN
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
