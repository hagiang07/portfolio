import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Hand-drawn 8-point gold-foil starburst ornament (inspired by A Journey of Wonder)
 */
export function GoldStarburst({ className = 'h-4 w-4 text-[#D9BD8A]' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5L13.4 9.8L21.5 12L13.4 14.2L12 22.5L10.6 14.2L2.5 12L10.6 9.8L12 1.5Z"
        fill="currentColor"
      />
      <path
        d="M5.5 5.5L10.5 10.5M18.5 5.5L13.5 10.5M5.5 18.5L10.5 13.5M18.5 18.5L13.5 13.5"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )
}

/**
 * Editorial blur + soft upward reveal (Brunello Cucinelli cubic-bezier(.645,.045,.355,1))
 */
export function ClipReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: 'blur(5px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.645, 0.045, 0.355, 1] }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Subtle magnetic button with tactile hover pull
 */
export function MagneticButton({
  children,
  onClick,
  className = '',
  cursorLabel = '',
  type = 'button',
  ...rest
}) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.14
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.14
    setOffset({ x: relX, y: relY })
  }

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 })

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 22, mass: 0.5 }}
      data-cursor={cursorLabel || undefined}
      className={className}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

/**
 * Warm Ivory Editorial Card with Champagne-Gold spotlight & subtle starburst corners
 */
export function SpotlightCard({
  children,
  className = '',
  onClick,
  cursorLabel = '',
  crosshairs = false,
  tilt = false,
  layoutId,
}) {
  const cardRef = useRef(null)
  const [tiltState, setTiltState] = useState({ rx: 0, ry: 0 })

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mouse-x', `${x}px`)
    el.style.setProperty('--mouse-y', `${y}px`)

    if (tilt) {
      const px = (x / rect.width - 0.5) * 2
      const py = (y / rect.height - 0.5) * 2
      setTiltState({ rx: -py * 2.4, ry: px * 2.4 })
    }
  }

  const handleMouseLeave = () => {
    if (tilt) setTiltState({ rx: 0, ry: 0 })
  }

  return (
    <motion.div
      ref={cardRef}
      layoutId={layoutId}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={tilt ? { rotateX: tiltState.rx, rotateY: tiltState.ry } : undefined}
      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
      style={tilt ? { transformPerspective: 900 } : undefined}
      data-cursor={cursorLabel || undefined}
      className={`spotlight-card group relative rounded-sm border border-[#776250]/20 bg-white/82 shadow-[0_2px_18px_rgba(119,98,80,0.04)] backdrop-blur-[3px] transition-all duration-300 hover:border-[#C2AD90] hover:bg-white/90 hover:shadow-[0_10px_30px_rgba(119,98,80,0.09)] ${className}`}
    >
      {crosshairs && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-3 text-xs text-[#D9BD8A] opacity-55 transition-all duration-500 group-hover:rotate-45 group-hover:scale-125 group-hover:opacity-100"
          >
            ✦
          </span>
        </>
      )}
      {children}
    </motion.div>
  )
}

/**
 * Journey of Wonder Chapter & Morphing Dot-to-Pill Progress Rail (01/06 -> 06/06)
 */
export function JourneyProgressRail({ activeIndex = 0, onSelectProject, projects }) {
  return (
    <div className="no-print mb-8 rounded-sm border border-[#776250]/20 bg-white/85 px-5 py-4 shadow-[0_2px_16px_rgba(119,98,80,0.04)] backdrop-blur-sm sm:px-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GoldStarburst className="star-twinkle h-3.5 w-3.5 text-[#D9BD8A]" />
          <span className="font-mono text-[10.5px] font-medium tracking-[0.2em] text-[#776250] uppercase">
            Hành trình năng lực số · A Journey of Wonder
          </span>
        </div>
        <span className="font-editorial text-sm font-semibold italic text-[#776250]">
          {activeIndex >= 0
            ? `Chương ${projects[activeIndex].number} / 06`
            : '06 Cột mốc hoàn thiện'}
        </span>
      </div>

      {/* Morphing dot-to-pill pagination + chapter titles */}
      <div className="relative mt-4 flex items-center justify-between gap-2 pt-1">
        <svg
          className="pointer-events-none absolute top-[15px] right-4 left-4 h-[1px] w-[calc(100%-2rem)] overflow-visible"
          preserveAspectRatio="none"
          viewBox="0 0 100 2"
        >
          <line x1="0" y1="1" x2="100" y2="1" stroke="rgba(119,98,80,0.2)" strokeWidth="1" />
          <motion.line
            x1="0"
            y1="1"
            x2="100"
            y2="1"
            stroke="#D9BD8A"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: activeIndex >= 0 ? activeIndex / (projects.length - 1) : 1 }}
            transition={{ duration: 0.65, ease: [0.645, 0.045, 0.355, 1] }}
          />
        </svg>

        {projects.map((p, idx) => {
          const isActive = idx === activeIndex
          const isPassed = activeIndex >= 0 ? idx <= activeIndex : true
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectProject?.(p.id)}
              data-cursor={`Bài ${p.number}`}
              className="group relative z-10 flex flex-col items-center gap-2 focus:outline-none"
            >
              <span
                className={`flex h-5 items-center justify-center rounded-full border font-mono text-[10px] font-semibold transition-all duration-400 ${
                  isActive
                    ? 'w-11 border-[#776250] bg-[#776250] text-[#FBF8F3] shadow-sm'
                    : isPassed
                    ? 'w-6 border-[#776250]/35 bg-[#ECE2D7] text-[#776250] group-hover:w-8 group-hover:border-[#776250]'
                    : 'w-6 border-[#776250]/20 bg-white text-[#776250]/70 group-hover:border-[#776250]'
                }`}
              >
                {p.number}
              </span>
              <span
                className={`hidden max-w-[105px] truncate text-center text-[11px] sm:block ${
                  isActive
                    ? 'font-semibold text-[#2B2520]'
                    : 'text-[#6E6257] group-hover:text-[#2B2520]'
                }`}
              >
                {p.shortTitle}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
