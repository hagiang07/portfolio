import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Download, ExternalLink } from 'lucide-react'
import {
  SpotlightCard,
  JourneyProgressRail,
  MagneticButton,
  GoldStarburst,
} from '../components/MotionPrimitives'
import { EvidenceImage } from '../components/Lightbox'
import {
  Project01Module,
  Project02Module,
  Project03Module,
  Project04Module,
  Project05Module,
  Project06Module,
} from '../components/ProjectInteractiveModules'

function renderInteractiveModule(project, onOpenLightbox) {
  switch (project.id) {
    case 'bai-01':
      return <Project01Module project={project} />
    case 'bai-02':
      return <Project02Module project={project} />
    case 'bai-03':
      return <Project03Module project={project} />
    case 'bai-04':
      return <Project04Module project={project} />
    case 'bai-05':
      return <Project05Module project={project} onOpenLightbox={onOpenLightbox} />
    case 'bai-06':
      return <Project06Module project={project} />
    default:
      return null
  }
}

export default function ProjectsPage({
  projects,
  selectedProjectId,
  onSelectProject,
  onOpenLightbox,
  onGoToReflection,
}) {
  const activeIndex = selectedProjectId
    ? projects.findIndex((p) => p.id === selectedProjectId)
    : -1
  const selectedProject = activeIndex >= 0 ? projects[activeIndex] : null
  const prevProject = activeIndex > 0 ? projects[activeIndex - 1] : null
  const nextProject =
    activeIndex >= 0 && activeIndex < projects.length - 1 ? projects[activeIndex + 1] : null

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-8">
      {/* Persistent Journey of Wonder Chapter Rail */}
      <JourneyProgressRail
        projects={projects}
        activeIndex={activeIndex}
        onSelectProject={onSelectProject}
      />

      <AnimatePresence mode="wait">
        {!selectedProject ? (
          /* ================================================================
             CLEAN EDITORIAL GRID — 6 Golden Ticket Project Cards
          ================================================================ */
          <motion.div
            key="projects-grid"
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
            transition={{ duration: 0.4, ease: [0.645, 0.045, 0.355, 1] }}
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#776250]/18 pb-6">
              <div>
                <p className="font-mono text-[10.5px] font-medium tracking-[0.2em] text-[#776250] uppercase">
                  II · Bộ sưu tập dự án học thuật
                </p>
                <h1 className="font-editorial mt-1.5 text-4xl font-medium tracking-tight text-[#2B2520] sm:text-5xl">
                  06 Bài tập thành phần · <span className="italic text-[#776250]">Mục 1.4 – 6.4</span>
                </h1>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#6E6257] sm:text-sm">
                Nhấn vào từng tấm thẻ hành trình để mở không gian chi tiết với minh họa tương tác,
                phân tích chuyên sâu và minh chứng thực tế.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, idx) => {
                const fanAngle = ((idx % 3) - 1) * 2.4
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 28, rotate: fanAngle, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.62,
                      delay: idx * 0.08,
                      ease: [0.645, 0.045, 0.355, 1],
                    }}
                  >
                    <SpotlightCard
                      layoutId={`project-card-${project.id}`}
                      onClick={() => onSelectProject(project.id)}
                      cursorLabel="Xem chi tiết"
                      crosshairs
                      tilt
                      className="ticket-notch flex h-full cursor-pointer flex-col justify-between p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <motion.span
                            layoutId={`project-num-${project.id}`}
                            className="font-editorial text-3xl font-medium italic text-[#776250]"
                          >
                            {project.number}
                          </motion.span>
                          <span className="rounded-full border border-[#776250]/20 bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#776250]">
                            {project.sectionCode}
                          </span>
                        </div>

                        <p className="mt-4 font-mono text-[10px] font-medium tracking-wider text-[#8B7D70] uppercase">
                          {project.competency}
                        </p>
                        <motion.h2
                          layoutId={`project-title-${project.id}`}
                          className="font-editorial mt-1.5 text-2xl font-semibold leading-snug tracking-tight text-[#2B2520] transition-colors group-hover:text-[#776250]"
                        >
                          {project.shortTitle}
                        </motion.h2>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#6E6257]">
                          {project.oneLineSummary}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-dashed border-[#776250]/20 pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tools.slice(0, 3).map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-[#776250]/18 bg-[#FBF8F3] px-2.5 py-0.5 font-mono text-[10px] text-[#5B524A]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between font-mono text-[11px] font-medium text-[#776250]">
                          <span className="link-wonder">Mở phân tích & minh chứng</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ) : (
          /* ================================================================
             SHARED-ELEMENT DETAIL VIEW — Morph & Expand
          ================================================================ */
          <motion.article
            key={selectedProject.id}
            layoutId={`project-card-${selectedProject.id}`}
            initial={{ opacity: 0.75 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.42, ease: [0.645, 0.045, 0.355, 1] }}
            className="space-y-8"
          >
            {/* Back button & Editorial Header Card */}
            <div className="relative overflow-hidden rounded-sm border border-[#776250]/22 bg-white/95 p-6 shadow-[0_4px_24px_rgba(119,98,80,0.05)] sm:p-8">
              <GoldStarburst className="pointer-events-none absolute top-5 right-6 h-4 w-4 text-[#D9BD8A]/80" />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#776250]/15 pb-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="link-wonder gap-2 font-mono text-xs font-medium text-[#776250]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Quay lại lưới 06 Dự án
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <motion.span
                      layoutId={`project-num-${selectedProject.id}`}
                      className="font-editorial text-4xl font-medium italic text-[#776250] sm:text-5xl"
                    >
                      {selectedProject.number}
                    </motion.span>
                    <span className="rounded-full bg-[#776250] px-3 py-0.5 font-mono text-[10.5px] font-medium text-[#FBF8F3]">
                      {selectedProject.sectionCode}
                    </span>
                    <span className="font-mono text-xs text-[#6E6257]">
                      {selectedProject.competency}
                    </span>
                  </div>

                  <motion.h1
                    layoutId={`project-title-${selectedProject.id}`}
                    className="font-editorial mt-3 text-3xl font-medium leading-tight tracking-tight text-[#2B2520] sm:text-4xl"
                  >
                    {selectedProject.title}
                  </motion.h1>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#776250]/20 bg-[#FBF8F3] px-3 py-1 font-mono text-[10.5px] text-[#444444]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 1. MỤC TIÊU & 2. QUY TRÌNH THỰC HIỆN */}
            {selectedProject.processSteps.some((s) => s.image) ? (
              <div className="space-y-6">
                <div className="rounded-sm border border-[#776250]/20 bg-white/95 p-6">
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#776250] uppercase">
                    01 · Mục tiêu bài tập
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#444444]">
                    {selectedProject.objective}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2B2520] uppercase">
                    02 · Quy trình thực hiện
                  </p>
                  <div className="grid gap-5 md:grid-cols-2">
                    {selectedProject.processSteps.map((s) => (
                      <div
                        key={s.step}
                        className="flex flex-col overflow-hidden rounded-sm border border-[#776250]/20 bg-white/95"
                      >
                        <div className="border-b border-[#776250]/15 bg-[#FBF8F3]/85 p-4">
                          <div className="flex items-center gap-2">
                            <span className="font-editorial text-lg font-semibold italic text-[#776250]">
                              Bước {s.step}.
                            </span>
                            <h3 className="text-sm font-bold text-[#2B2520]">{s.title}</h3>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#6E6257]">{s.detail}</p>
                        </div>
                        {s.image && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox?.({
                                src: s.image,
                                title: `Bước ${s.step} — ${s.title}`,
                                caption: s.detail,
                              })
                            }
                            data-cursor="Phóng to"
                            className="flex w-full items-center justify-center bg-[#F3EDE3] p-2 text-left focus:outline-none"
                          >
                            <img
                              src={s.image}
                              alt={`Bước ${s.step} — ${s.title}`}
                              loading="lazy"
                              className="h-auto w-full object-contain transition-transform duration-500 ease-out hover:scale-[1.015]"
                            />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-5 lg:grid-cols-12">
                <div className="rounded-sm border border-[#776250]/20 bg-white/95 p-6 lg:col-span-5">
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#776250] uppercase">
                    01 · Mục tiêu bài tập
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#444444]">
                    {selectedProject.objective}
                  </p>
                </div>

                <div className="rounded-sm border border-[#776250]/20 bg-white/95 p-6 lg:col-span-7">
                  <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#776250] uppercase">
                    02 · Quy trình thực hiện
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {selectedProject.processSteps.map((s) => (
                      <div
                        key={s.step}
                        className="rounded-sm border border-[#776250]/15 bg-[#FBF8F3]/85 p-3.5"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-editorial text-base font-semibold italic text-[#776250]">
                            {s.step}.
                          </span>
                          <h3 className="text-xs font-bold text-[#2B2520]">{s.title}</h3>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#6E6257]">{s.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 3. INTERACTIVE MODULE & PHÂN TÍCH CHUYÊN SÂU */}
            <section>
              <div className="mb-4 flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#776250]" />
                <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2B2520] uppercase">
                  03 · Phân tích chuyên sâu & Minh họa tương tác
                </h2>
              </div>

              {selectedProject.id === 'bai-02' && selectedProject.deepAnalysis?.insights && (
                <div className="mb-6 grid gap-4 md:grid-cols-3">
                  {selectedProject.deepAnalysis.insights.map((ins, i) => (
                    <div
                      key={i}
                      className="rounded-sm border border-[#776250]/20 bg-white/95 p-5"
                    >
                      <p className="font-mono text-[10px] font-semibold text-[#776250]">
                        ✦ PHÂN TÍCH 0{i + 1}
                      </p>
                      <h3 className="mt-1.5 text-sm font-bold text-[#2B2520]">{ins.heading}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#6E6257]">{ins.body}</p>
                    </div>
                  ))}
                </div>
              )}

              {renderInteractiveModule(selectedProject, onOpenLightbox)}
            </section>

            {/* 4. SẢN PHẨM & MINH CHỨNG ĐÍNH KÈM */}
            {selectedProject.evidence?.length > 0 && (
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#776250]" />
                    <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2B2520] uppercase">
                      04 · Sản phẩm & Minh chứng trực quan
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] text-[#776250]">
                    {selectedProject.evidence.length} minh chứng
                  </span>
                </div>

                <div
                  className={`grid gap-4 ${
                    selectedProject.evidence.length === 1
                      ? 'max-w-2xl md:grid-cols-1'
                      : 'md:grid-cols-2'
                  }`}
                >
                  {selectedProject.evidence.map((ev, i) => (
                    <EvidenceImage key={i} item={ev} onOpen={onOpenLightbox} />
                  ))}
                </div>
              </section>
            )}

            {/* INTERACTIVE ORIGINAL ASSIGNMENT ENVELOPE CARD */}
            {selectedProject.originalFile && (
              <section className="envelope-card relative overflow-hidden rounded-sm border border-[#C2AD90]/70 bg-gradient-to-br from-white via-[#FBF8F3] to-[#F3EDE3] p-5 shadow-[0_6px_26px_rgba(119,98,80,0.07)] sm:p-7">
                <GoldStarburst className="pointer-events-none absolute top-4 right-5 h-4 w-4 text-[#D9BD8A]/80" />
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-5">
                    {/* Painterly Watercolor Vintage Envelope */}
                    <div className="relative flex h-[78px] w-[96px] shrink-0 items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[-3deg] hover:-translate-y-1.5 hover:rotate-[-3deg]">
                      <img
                        src="./wonder/vintage-envelope.png"
                        alt="Lá thư bài tập gốc"
                        className="h-full w-full object-contain drop-shadow-[0_4px_10px_rgba(119,98,80,0.14)]"
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#776250] uppercase">
                          Tài liệu bài tập gốc
                        </span>
                        <span className="rounded-full border border-[#776250]/25 bg-white px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#776250]">
                          {selectedProject.originalFile.format}
                        </span>
                      </div>
                      <h3 className="font-editorial mt-1 text-xl font-semibold text-[#2B2520]">
                        {selectedProject.originalFile.label}
                      </h3>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-[#6E6257]">
                        {selectedProject.originalFile.fileName}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    <a
                      href={selectedProject.originalFile.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#776250]/25 bg-white px-4 py-2.5 text-xs font-medium text-[#776250] transition-colors hover:border-[#776250] hover:bg-[#FBF8F3]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Mở liên kết</span>
                    </a>
                    <a
                      href={selectedProject.originalFile.url}
                      download={selectedProject.originalFile.fileName}
                      data-cursor="Tải tệp"
                      className="btn-wonder inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                    >
                      <Download className="h-3.5 w-3.5 text-[#776250]" />
                      <span>Tải bài tập gốc</span>
                    </a>
                  </div>
                </div>
              </section>
            )}

            {/* JOURNEY NEXT / PREV NAVIGATION */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#776250]/18 pt-6">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#776250]/25 bg-white px-5 py-2.5 text-xs font-medium text-[#2B2520] transition-colors hover:border-[#776250] hover:bg-[#FBF8F3]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#776250]" />
                  <span>
                    Bài {prevProject.number}: {prevProject.shortTitle}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#776250]/25 bg-white px-5 py-2.5 text-xs font-medium text-[#6E6257] hover:border-[#776250] hover:text-[#2B2520]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Danh sách 06 Dự án
                </button>
              )}

              {nextProject ? (
                <MagneticButton
                  onClick={() => onSelectProject(nextProject.id)}
                  cursorLabel={`Bài ${nextProject.number}`}
                  className="btn-wonder inline-flex items-center gap-3 rounded-full px-6 py-3 text-xs font-medium"
                >
                  <span>
                    Chương tiếp theo ({nextProject.number}): {nextProject.shortTitle}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#776250]" />
                </MagneticButton>
              ) : (
                <MagneticButton
                  onClick={onGoToReflection}
                  cursorLabel="Tổng kết"
                  className="btn-wonder inline-flex items-center gap-3 rounded-full px-6 py-3 text-xs font-medium"
                >
                  <span>Chuyển sang Trang Tổng kết & Lộ trình</span>
                  <ArrowRight className="h-4 w-4 text-[#776250]" />
                </MagneticButton>
              )}
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  )
}
