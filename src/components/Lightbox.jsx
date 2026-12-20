import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Image as ImageIcon } from 'lucide-react'

export function EvidenceImage({ item, onOpen }) {
  const [failed, setFailed] = useState(false)

  if (!item.src || failed) {
    return (
      <div className="flex flex-col justify-between rounded-sm border border-dashed border-[#C2AD90] bg-[#FBF8F3] p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#776250]/25 bg-white text-[#776250]">
            <ImageIcon className="h-4 w-4" />
          </div>
          <span className="font-mono text-[10px] tracking-widest text-[#776250] uppercase">
            Khung minh chứng sẵn sàng
          </span>
        </div>
        <div className="mt-5">
          <p className="text-sm font-semibold text-[#2B2520]">{item.title}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#6E6257]">{item.caption}</p>
          {item.placeholderTag && (
            <p className="mt-3 border border-[#776250]/20 bg-white px-2.5 py-1.5 font-mono text-[10px] text-[#776250]">
              {item.placeholderTag}
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <figure className="group flex flex-col overflow-hidden rounded-sm border border-[#776250]/20 bg-white/95 shadow-[0_2px_14px_rgba(119,98,80,0.04)]">
      <button
        type="button"
        onClick={() => onOpen?.(item)}
        data-cursor="Phóng to"
        className="relative flex w-full items-center justify-center overflow-hidden bg-[#F3EDE3] p-2 text-left focus:outline-none"
      >
        <img
          src={item.src}
          alt={item.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#776250]/25 bg-[#FBF8F3]/95 px-3 py-1 font-mono text-[10px] font-medium text-[#2B2520] opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-250 group-hover:opacity-100">
          <ZoomIn className="h-3 w-3 text-[#776250]" />
          Phóng to
        </span>
      </button>
      <figcaption className="border-t border-[#776250]/15 p-3.5">
        <p className="text-xs font-semibold text-[#2B2520]">{item.title}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#6E6257]">{item.caption}</p>
      </figcaption>
    </figure>
  )
}

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="no-print fixed inset-0 z-[95] flex items-center justify-center bg-[#121212]/55 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#C2AD90]/40 bg-[#FBF8F3] shadow-2xl"
            initial={{ scale: 0.95, opacity: 0, filter: 'blur(6px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            exit={{ scale: 0.96, opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.32, ease: [0.645, 0.045, 0.355, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#776250]/15 bg-white/90 px-5 py-3.5">
              <div>
                <p className="text-sm font-semibold text-[#2B2520]">{item.title}</p>
                <p className="text-xs text-[#6E6257]">{item.caption}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng ảnh phóng to"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#776250]/25 bg-white text-[#776250] transition-colors hover:bg-[#776250] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-auto bg-[#F3EDE3] p-4">
              <img
                src={item.src}
                alt={item.title}
                className="mx-auto max-h-[72vh] w-auto object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
