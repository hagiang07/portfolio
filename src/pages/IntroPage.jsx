import { motion } from 'framer-motion'
import { ArrowRight, Mail, GraduationCap, Feather, Target, Compass, Sparkles } from 'lucide-react'
import {
  ClipReveal,
  MagneticButton,
  SpotlightCard,
  GoldStarburst,
} from '../components/MotionPrimitives'

export default function IntroPage({ profile, projects, onStartJourney, onOpenProject }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-8 sm:pt-14">
      {/* ============================================================
          HERO SECTION — A Journey of Wonder Editorial Stage
      ============================================================ */}
      <section className="relative overflow-hidden rounded-sm border border-[#776250]/20 bg-white/78 p-7 shadow-[0_8px_40px_rgba(119,98,80,0.06)] backdrop-blur-[3px] sm:p-11 lg:p-16">
        {/* Soft Champagne Radial Halo behind display typography */}
        <div
          aria-hidden="true"
          className="wonder-halo pointer-events-none absolute -top-20 left-1/4 h-[380px] w-[520px] -translate-x-1/2 rounded-full opacity-80"
        />

        {/* Delicate floating gold starburst accents */}
        <GoldStarburst className="star-twinkle pointer-events-none absolute top-7 right-9 h-5 w-5 text-[#D9BD8A]" />
        <GoldStarburst className="star-twinkle pointer-events-none absolute right-24 bottom-10 h-3.5 w-3.5 text-[#C2AD90]/80" />

        {/* Top Editorial Whisper Row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#776250]/15 pb-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#776250]/20 bg-[#FBF8F3] px-3.5 py-1 font-mono text-[10.5px] font-medium tracking-[0.16em] text-[#776250] uppercase">
            <span className="text-[#D9BD8A]">✦</span>
            {profile.courseCode}
          </div>
          <span className="font-editorial text-sm italic text-[#776250]">
            {profile.faculty} · {profile.semester}
          </span>
        </div>

        {/* Hero Headline with Brunello Cucinelli unblur + editorial serif */}
        <div className="relative z-10 mt-9 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-editorial text-4xl font-light leading-[1.02] tracking-[-0.03em] text-[#2B2520] sm:text-6xl lg:text-[4.25rem]">
              {profile.heroHeadline.map((line, idx) => (
                <span key={idx} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${
                      idx === 2 ? 'font-medium italic text-[#776250]' : ''
                    }`}
                    initial={{ y: '70%', opacity: 0, filter: 'blur(6px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1 + idx * 0.12,
                      ease: [0.645, 0.045, 0.355, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-6 max-w-2xl text-sm leading-relaxed text-[#5B524A] sm:text-[15px]"
            >
              {profile.heroSummary}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="flex flex-col items-start gap-3.5 lg:col-span-4 lg:items-end"
          >
            <MagneticButton
              onClick={onStartJourney}
              cursorLabel="Khám phá"
              className="btn-wonder inline-flex w-full items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-medium sm:w-auto"
            >
              <span>Khám phá hành trình 06 Dự án</span>
              <ArrowRight className="h-4 w-4 text-[#776250]" />
            </MagneticButton>
            <p className="font-mono text-[10.5px] tracking-wide text-[#776250]/80">
              {profile.course}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          BENTO GRID — Hồ sơ sinh viên (có Avatar) & Mục tiêu học tập
      ============================================================ */}
      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
        {/* Card 1: Thông tin cá nhân + Avatar */}
        <ClipReveal delay={0.05} className="md:col-span-5">
          <SpotlightCard crosshairs className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#776250]/15 pb-3">
                <span className="font-mono text-[10.5px] font-medium tracking-[0.18em] text-[#776250] uppercase">
                  I · Hồ sơ sinh viên
                </span>
                <GraduationCap className="h-4 w-4 text-[#C2AD90]" />
              </div>

              <div className="mt-5 flex items-center gap-4">
                {profile.avatarUrl && (
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border border-[#C2AD90]/70 bg-[#FBF8F3] p-1 shadow-[0_4px_16px_rgba(119,98,80,0.12)]">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.fullName}
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#2B2520]">
                    {profile.fullName}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="rounded-full border border-[#776250]/20 bg-[#FBF8F3] px-2.5 py-0.5 font-medium text-[#2B2520]">
                      MSV: {profile.studentId}
                    </span>
                    <span className="rounded-full border border-[#D9BD8A]/60 bg-[#ECE2D7]/55 px-2.5 py-0.5 font-medium text-[#776250]">
                      {profile.major}
                    </span>
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="link-wonder mt-2.5 gap-1.5 font-mono text-[11px] text-[#6E6257] hover:text-[#2B2520]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#776250]" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                </div>
              </div>

              {/* Sở thích & Thế mạnh */}
              <div className="mt-5 border-t border-[#776250]/15 pt-4">
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.15em] text-[#776250] uppercase">
                  <Feather className="h-3.5 w-3.5 text-[#D9BD8A]" />
                  Sở thích & Thế mạnh viết lách
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {profile.interests.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#776250]/18 bg-[#FBF8F3] px-3 py-1 text-xs font-medium text-[#444444]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#6E6257]">
                  {profile.strengths[0]}. {profile.strengths[2]}.
                </p>
              </div>
            </div>
          </SpotlightCard>
        </ClipReveal>

        {/* Card 2: Mục tiêu học tập & Mục tiêu Portfolio */}
        <ClipReveal delay={0.12} className="md:col-span-7">
          <SpotlightCard crosshairs className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#776250]/15 pb-3">
                <span className="font-mono text-[10.5px] font-medium tracking-[0.18em] text-[#776250] uppercase">
                  II · Mục tiêu học tập & Định hướng cá nhân
                </span>
                <Target className="h-4 w-4 text-[#C2AD90]" />
              </div>
              <ul className="mt-4 space-y-3">
                {profile.learningGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs leading-relaxed text-[#444444] sm:text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C2AD90]/60 bg-[#FBF8F3] font-mono text-[10px] font-semibold text-[#776250]">
                      0{idx + 1}
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#776250]/15 pt-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-medium tracking-[0.18em] text-[#776250] uppercase">
                  III · Mục tiêu của Digital Portfolio
                </span>
                <Compass className="h-4 w-4 text-[#C2AD90]" />
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {profile.portfolioPurpose.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-sm border border-[#776250]/15 bg-[#FBF8F3]/90 p-3 text-xs leading-relaxed text-[#5B524A]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </ClipReveal>
      </section>

      {/* ============================================================
          QUICK JOURNEY PREVIEW — Golden Ticket Chapters 01–06
      ============================================================ */}
      <ClipReveal delay={0.2} className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10.5px] font-medium tracking-[0.2em] text-[#776250] uppercase">
              ✦ Lộ trình 06 chương bài tập
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-medium tracking-tight text-[#2B2520] sm:text-4xl">
              Bản đồ năng lực số từ Nền tảng đến Liêm chính AI
            </h2>
          </div>
          <button
            type="button"
            onClick={onStartJourney}
            className="link-wonder gap-1.5 font-mono text-xs font-medium text-[#776250]"
          >
            Xem toàn bộ lưới Dự án
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpenProject(p.id)}
              data-cursor="Mở chương"
              className="ticket-notch group flex flex-col justify-between rounded-sm border border-[#776250]/20 bg-white/90 p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C2AD90] hover:shadow-[0_10px_28px_rgba(119,98,80,0.09)]"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10.5px]">
                  <span className="font-semibold text-[#776250]">
                    {p.number} · {p.sectionCode}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C2AD90] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#776250]" />
                </div>
                <h3 className="font-editorial mt-2.5 text-xl font-semibold text-[#2B2520] transition-colors group-hover:text-[#776250]">
                  {p.shortTitle}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6E6257]">
                  {p.oneLineSummary}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 border-t border-dashed border-[#776250]/18 pt-3 font-mono text-[10px] text-[#776250]/85">
                <Sparkles className="h-3 w-3 text-[#D9BD8A]" />
                <span className="truncate">{p.competency}</span>
              </div>
            </button>
          ))}
        </div>
      </ClipReveal>
    </div>
  )
}
