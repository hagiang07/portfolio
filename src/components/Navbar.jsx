import { motion } from 'framer-motion'
import { Printer } from 'lucide-react'
import { MagneticButton } from './MotionPrimitives'

const NAV_ITEMS = [
  { id: 'intro', code: 'I', label: 'Giới thiệu' },
  { id: 'projects', code: 'II', label: 'Dự án' },
  { id: 'reflection', code: 'III', label: 'Tổng kết' },
]

export default function Navbar({ activePage, onNavigate, onExportPdf, studentProfile }) {
  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#776250]/15 bg-[#FBF8F3]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:px-8">
        {/* Editorial Crest + Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('intro')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#776250]/30 bg-gradient-to-br from-white to-[#ECE2D7] font-editorial text-sm font-semibold text-[#776250] transition-all duration-300 group-hover:border-[#D9BD8A] group-hover:shadow-sm">
            HG
          </span>
          <div className="hidden sm:block">
            <p className="font-editorial text-base font-semibold leading-none tracking-[0.12em] text-[#2B2520] uppercase">
              {studentProfile.fullName}
            </p>
            <p className="mt-1 font-mono text-[9.5px] tracking-[0.16em] text-[#776250] uppercase">
              MSV {studentProfile.studentId} · {studentProfile.major}
            </p>
          </div>
        </button>

        {/* Center Navigation Pill with Champagne/Umber active state */}
        <nav
          aria-label="Điều hướng chính"
          className="flex items-center gap-1 rounded-full border border-[#776250]/20 bg-white/80 p-1 shadow-[0_2px_12px_rgba(119,98,80,0.05)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors sm:px-4 sm:text-xs ${
                  isActive ? 'text-[#FBF8F3]' : 'text-[#6E6257] hover:text-[#2B2520]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#776250]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span
                    className={`hidden font-editorial text-xs italic sm:inline ${
                      isActive ? 'text-[#D9BD8A]' : 'text-[#C2AD90]'
                    }`}
                  >
                    {item.code}.
                  </span>
                  <span>{item.label}</span>
                </span>
              </button>
            )
          })}
        </nav>

        {/* Right Action: Luxury Gradient Pill Export PDF */}
        <MagneticButton
          onClick={onExportPdf}
          cursorLabel="In / PDF"
          className="btn-wonder inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium sm:px-4"
        >
          <Printer className="h-3.5 w-3.5 text-[#776250]" />
          <span className="hidden sm:inline">Xuất PDF</span>
          <span className="sm:hidden">PDF</span>
        </MagneticButton>
      </div>
    </header>
  )
}
