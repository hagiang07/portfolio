import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * WonderBackdrop.jsx
 * High-resolution hand-painted watercolor & gold-foil backdrop inspired by
 * Brunello Cucinelli — "A Journey of Wonder":
 * - Watercolor panorama (mountains, Italian hillside village, fairy-lit pines, moon, starbursts)
 * - Gliding antique watercolor steam train with gold-flecked smoke plume across the misty valley
 * - Floating handmade watercolor vintage envelope with gold wax seal
 * - Ambient twinkling golden bokeh fairy lights & delicate sky starbursts
 */
export default function WonderBackdrop() {
  const { scrollYProgress } = useScroll()
  const landscapeY = useTransform(scrollYProgress, [0, 1], [0, -34])
  const envelopeY = useTransform(scrollYProgress, [0, 1], [0, 42])

  return (
    <div
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Full-bleed Painterly Watercolor Panorama (Mountains, Village, Pines, Moon) */}
      <motion.div
        style={{ y: landscapeY }}
        className="absolute inset-x-0 bottom-[-24px] flex h-[108vh] items-end justify-center"
      >
        <img
          src="./wonder/landscape-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-bottom opacity-[0.72] mix-blend-multiply brightness-[1.03] contrast-[1.02]"
        />
        {/* Soft top feather so upper header area blends effortlessly into ivory #FBF8F3 */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FBF8F3] via-[#FBF8F3]/45 to-transparent" />
      </motion.div>

      {/* 2. Visible Hand-Painted Watercolor Railway Track spanning full width */}
      <div className="absolute right-0 bottom-[50px] left-0 h-[28px] sm:bottom-[60px]">
        {/* Soft horizontal warm-taupe watercolor ground shadow wash under rail */}
        <div
          className="absolute inset-x-0 top-[10px] h-[18px]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(138,115,94,0.24) 0%, rgba(194,173,144,0.12) 48%, transparent 100%)',
          }}
        />
        <svg
          viewBox="0 0 1440 20"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-[16px] w-full"
        >
          <defs>
            <filter id="wcRail" x="-2%" y="-40%" width="104%" height="180%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.025 0.18"
                numOctaves="2"
                seed="7"
                result="noise"
              />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
            </filter>
          </defs>
          {/* Main hand-painted sepia watercolor rail stroke */}
          <path
            d="M-10 9 Q180 7.5 360 9.5 T720 8.5 T1080 9.5 T1450 8.5"
            fill="none"
            stroke="#826B55"
            strokeWidth="3.6"
            strokeOpacity="0.62"
            strokeLinecap="round"
            filter="url(#wcRail)"
          />
          {/* Secondary faint gold-dusted rail highlight */}
          <path
            d="M-10 7.8 Q240 6.8 520 8.2 T1020 7.4 T1450 7.8"
            fill="none"
            stroke="#C9AA72"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeDasharray="18 14 28 10"
            filter="url(#wcRail)"
          />
          {/* Subtle darker underside ink wash */}
          <path
            d="M-10 11.4 Q260 12.2 580 10.8 T1120 11.6 T1450 11.2"
            fill="none"
            stroke="#6E5A47"
            strokeWidth="1.8"
            strokeOpacity="0.34"
            filter="url(#wcRail)"
          />
        </svg>
      </div>

      {/* 3. Gliding Dreamy Watercolor Steam Train — wheels resting directly on the painted track */}
      <div className="absolute right-0 bottom-[66px] left-0 overflow-hidden sm:bottom-[76px]">
        <div className="wonder-train-glide w-[300px] sm:w-[430px] lg:w-[540px]">
          <img
            src="./wonder/steam-train.png"
            alt=""
            className="h-auto w-full opacity-[0.86] saturate-[0.95] blur-[0.25px]"
          />
        </div>
      </div>

      {/* 4. Floating Watercolor Vintage Envelope (upper-left desktop margin) */}
      <motion.div
        style={{ y: envelopeY }}
        className="absolute top-[18%] left-[1.5%] hidden lg:block"
      >
        <div className="wonder-letter-float w-28 opacity-[0.68] xl:w-32">
          <img
            src="./wonder/vintage-envelope.png"
            alt=""
            className="h-auto w-full drop-shadow-[0_6px_14px_rgba(119,98,80,0.12)]"
          />
        </div>
      </motion.div>

      {/* 5. Twinkling Golden Bokeh Fairy Lights nestled over the pine tree corners */}
      {[
        { bottom: '18%', left: '5%', size: 18, delay: '0s' },
        { bottom: '12%', left: '9%', size: 14, delay: '-1.2s' },
        { bottom: '22%', left: '12%', size: 16, delay: '-2.1s' },
        { bottom: '16%', left: '17%', size: 12, delay: '-0.7s' },
        { bottom: '20%', right: '6%', size: 18, delay: '-0.5s' },
        { bottom: '13%', right: '11%', size: 15, delay: '-1.9s' },
        { bottom: '23%', right: '14%', size: 13, delay: '-2.6s' },
        { bottom: '15%', right: '18%', size: 12, delay: '-1.4s' },
      ].map((dot, idx) => (
        <span
          key={idx}
          className="wonder-fairy-dot absolute rounded-full"
          style={{
            bottom: dot.bottom,
            left: dot.left,
            right: dot.right,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            background:
              'radial-gradient(circle, rgba(255,244,210,0.95) 0%, rgba(217,189,138,0.6) 45%, transparent 72%)',
            animationDelay: dot.delay,
          }}
        />
      ))}

      {/* 6. Hand-drawn twinkling gold starbursts floating in upper sky */}
      {[
        { top: '11%', left: '15%', size: 18, delay: '0s' },
        { top: '9%', right: '22%', size: 16, delay: '-1.4s' },
        { top: '24%', right: '7%', size: 14, delay: '-2.2s' },
      ].map((st, idx) => (
        <svg
          key={idx}
          width={st.size}
          height={st.size}
          viewBox="0 0 24 24"
          fill="none"
          className="star-twinkle absolute text-[#D9BD8A]"
          style={{
            top: st.top,
            left: st.left,
            right: st.right,
            animationDelay: st.delay,
          }}
        >
          <path
            d="M12 1L13.2 10.2L22 12L13.2 13.8L12 23L10.8 13.8L2 12L10.8 10.2L12 1Z"
            fill="currentColor"
            fillOpacity="0.8"
          />
        </svg>
      ))}
    </div>
  )
}
