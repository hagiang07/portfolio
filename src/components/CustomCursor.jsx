import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const [hoveringInteractive, setHoveringInteractive] = useState(false)
  const [visible, setVisible] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const ringX = useSpring(mouseX, { stiffness: 300, damping: 28, mass: 0.45 })
  const ringY = useSpring(mouseY, { stiffness: 300, damping: 28, mass: 0.45 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || reduced) return

    setEnabled(true)

    const onMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target?.closest?.('[data-cursor], a, button')
      if (target) {
        const customLabel = target.getAttribute('data-cursor') || ''
        setLabel(customLabel)
        setHoveringInteractive(true)
      } else {
        setLabel('')
        setHoveringInteractive(false)
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    const onClick = () => {
      setLabel('')
      setHoveringInteractive(false)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('click', onClick, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [mouseX, mouseY, visible])

  if (!enabled) return null

  return (
    <div
      className="custom-cursor-layer no-print pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      aria-hidden="true"
    >
      {/* Warm gold center dot */}
      <motion.div
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#776250]"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: visible && !label ? 0.9 : 0,
        }}
      />

      {/* Champagne-umber ring or pill label */}
      <motion.div
        className="fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-200"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: label ? 'auto' : hoveringInteractive ? 42 : 28,
          height: label ? 30 : hoveringInteractive ? 42 : 28,
          paddingLeft: label ? 14 : 0,
          paddingRight: label ? 14 : 0,
          backgroundColor: label
            ? 'rgba(119, 98, 80, 0.94)'
            : hoveringInteractive
            ? 'rgba(217, 189, 138, 0.16)'
            : 'rgba(119, 98, 80, 0)',
          borderColor: label
            ? 'rgba(217, 189, 138, 0.85)'
            : hoveringInteractive
            ? 'rgba(119, 98, 80, 0.55)'
            : 'rgba(119, 98, 80, 0.25)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {label && (
          <span className="whitespace-nowrap font-mono text-[10px] font-medium tracking-[0.12em] text-[#FBF8F3] uppercase">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  )
}
