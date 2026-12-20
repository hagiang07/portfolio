import { Award, Mountain, Compass, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { ClipReveal, SpotlightCard, GoldStarburst } from '../components/MotionPrimitives'

export default function ReflectionPage({
  reflection,
  profile,
  onBackToProjects,
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-8">
      {/* Header & Personal Quote */}
      <ClipReveal>
        <section className="relative overflow-hidden rounded-sm border border-[#776250]/20 bg-white/82 p-6 shadow-[0_6px_30px_rgba(119,98,80,0.05)] backdrop-blur-[3px] sm:p-10">
          <GoldStarburst className="star-twinkle pointer-events-none absolute top-6 right-7 h-5 w-5 text-[#D9BD8A]" />

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#776250]/15 pb-4">
            <span className="font-mono text-[10.5px] font-medium tracking-[0.2em] text-[#776250] uppercase">
              III · Tổng kết hành trình & Lộ trình phát triển
            </span>
            <span className="font-editorial text-sm italic text-[#776250]">
              {profile.fullName} · {profile.major}
            </span>
          </div>

          <h1 className="font-editorial mt-6 text-3xl font-medium tracking-tight text-[#2B2520] sm:text-5xl">
            Từ người tiếp nhận công nghệ đến người giáo viên Ngữ văn{' '}
            <span className="italic text-[#776250]">làm chủ AI</span>
          </h1>

          <blockquote className="mt-6 rounded-sm border-l-2 border-[#D9BD8A] bg-[#FBF8F3] p-5 font-editorial text-lg italic leading-relaxed text-[#2B2520] sm:text-xl">
            {reflection.quote}
          </blockquote>

          <p className="mt-6 text-sm leading-relaxed text-[#5B524A]">
            {reflection.personalStory}
          </p>
        </section>
      </ClipReveal>

      {/* 1. KIẾN THỨC & KỸ NĂNG CỐT LÕI ĐÃ LÀM CHỦ */}
      <ClipReveal delay={0.08} className="mt-8">
        <div className="mb-4">
          <p className="font-mono text-[10.5px] font-medium tracking-[0.18em] text-[#776250] uppercase">
            01 · Năng lực cốt lõi đã làm chủ
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reflection.coreMasteries.map((item) => (
            <SpotlightCard key={item.code} crosshairs className="p-5">
              <span className="font-editorial text-2xl font-medium italic text-[#776250]">
                {item.code}
              </span>
              <h2 className="mt-2.5 text-sm font-bold text-[#2B2520]">{item.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#6E6257]">{item.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </ClipReveal>

      {/* 2. ĐIỂM TÂM ĐẮC NHẤT vs. THÁCH THỨC LỚN NHẤT */}
      <ClipReveal delay={0.14} className="mt-8 grid gap-5 lg:grid-cols-2">
        <SpotlightCard className="p-6">
          <div className="flex items-center justify-between border-b border-[#776250]/15 pb-3">
            <div>
              <p className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-[#776250] uppercase">
                02A · {reflection.highlights.mostProud.title}
              </p>
              <h3 className="font-editorial mt-1 text-xl font-semibold text-[#2B2520]">
                {reflection.highlights.mostProud.subtitle}
              </h3>
            </div>
            <Award className="h-5 w-5 text-[#D9BD8A]" />
          </div>
          <ul className="mt-4 space-y-3">
            {reflection.highlights.mostProud.points.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#444444] sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#776250]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        <SpotlightCard className="p-6">
          <div className="flex items-center justify-between border-b border-[#776250]/15 pb-3">
            <div>
              <p className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-[#776250] uppercase">
                02B · {reflection.highlights.biggestChallenge.title}
              </p>
              <h3 className="font-editorial mt-1 text-xl font-semibold text-[#2B2520]">
                {reflection.highlights.biggestChallenge.subtitle}
              </h3>
            </div>
            <Mountain className="h-5 w-5 text-[#C2AD90]" />
          </div>
          <ul className="mt-4 space-y-3">
            {reflection.highlights.biggestChallenge.points.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#444444] sm:text-sm"
              >
                <span className="mt-0.5 font-mono text-xs font-bold text-[#776250]">→</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </ClipReveal>

      {/* 3. PHÂN TÍCH SỰ TRƯỞNG THÀNH, LỘ TRÌNH & BẢNG RUBRIC 8/8 */}
      <ClipReveal
        delay={0.18}
        className="mt-8 rounded-sm border border-[#776250]/20 bg-white/95 p-6 shadow-[0_4px_24px_rgba(119,98,80,0.04)] sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#776250]/15 pb-4">
          <div>
            <p className="font-mono text-[10.5px] font-medium tracking-[0.18em] text-[#776250] uppercase">
              03 · Phân tích sự trưởng thành & Lộ trình áp dụng tương lai
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold tracking-tight text-[#2B2520] sm:text-3xl">
              Định hướng vận dụng kỹ năng số & AI trong học tập, nghiên cứu và nghề giáo
            </h2>
          </div>
          <Compass className="hidden h-6 w-6 text-[#C2AD90] sm:block" />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#444444]">{reflection.growthAnalysis}</p>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {reflection.futureRoadmap.map((stage, idx) => (
            <div
              key={stage.phase}
              className="rounded-sm border border-[#776250]/18 bg-[#FBF8F3] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-[#776250]">
                  {stage.phase}
                </span>
                <span className="font-editorial text-lg italic text-[#C2AD90]">0{idx + 1}</span>
              </div>
              <h3 className="mt-2 text-sm font-bold text-[#2B2520]">{stage.title}</h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#6E6257]">
                {stage.items.map((it, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D9BD8A]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-start gap-4 border-t border-[#776250]/15 pt-6">
          <button
            type="button"
            onClick={onBackToProjects}
            className="btn-wonder inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#776250]" />
            Xem lại 06 Dự án thành phần
          </button>
        </div>
      </ClipReveal>
    </div>
  )
}
