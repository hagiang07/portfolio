/**
 * PrintDocument.jsx
 * Hidden on screen, rendered cleanly in @media print when clicking "Xuất PDF".
 * Outputs ALL 3 sections (Giới thiệu + 6 Dự án thành phần + Tổng kết) with zero truncation.
 */
export default function PrintDocument({ profile, projects, reflection }) {
  return (
    <div className="print-full-portfolio bg-white text-[#2B2520]">
      {/* ====================================================================
          PAGE 1: COVER & GIỚI THIỆU
      ==================================================================== */}
      <section className="border border-[#2B2520] p-6">
        <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-3 font-mono text-[9pt] text-[#6E6257]">
          <span>{profile.faculty}</span>
          <span>{profile.semester}</span>
        </div>
        <p className="mt-4 font-mono text-[9pt] font-bold tracking-widest text-[#776250] uppercase">
          BÀI TẬP DỰ ÁN CUỐI KỲ · DIGITAL PORTFOLIO
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-[#2B2520]">
          {profile.course}
        </h1>
        <p className="mt-2 text-sm text-[#444444]">{profile.heroSummary}</p>

        <div className="mt-5 flex items-center gap-4 border-t border-[#E5DDD3] pt-4 text-xs">
          {profile.avatarUrl && (
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              className="h-20 w-20 shrink-0 border border-[#E5DDD3] object-cover object-top"
            />
          )}
          <div className="grid flex-1 grid-cols-2 gap-4">
            <div>
              <p><strong>Họ và tên:</strong> {profile.fullName}</p>
              <p className="mt-1"><strong>Mã sinh viên:</strong> {profile.studentId}</p>
              <p className="mt-1"><strong>Ngành học:</strong> {profile.major}</p>
              <p className="mt-1"><strong>Email:</strong> {profile.email}</p>
            </div>
            <div>
              <p><strong>Sở thích:</strong> {profile.interests.join(', ')}</p>
              <p className="mt-1"><strong>Thế mạnh:</strong> {profile.strengths[0]}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#E5DDD3] pt-4 text-xs">
          <div>
            <h2 className="font-mono text-[9pt] font-bold text-[#776250] uppercase">
              Mục tiêu học tập & Định hướng cá nhân
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[#333333]">
              {profile.learningGoals.map((g, i) => (
                <li key={i}>{g}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-[9pt] font-bold text-[#776250] uppercase">
              Mục tiêu của Digital Portfolio
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[#333333]">
              {profile.portfolioPurpose.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ====================================================================
          PAGES 2–7: ALL 6 PROJECTS
      ==================================================================== */}
      {projects.map((p) => (
        <section key={p.id} className="print-page-break pt-2">
          <div className="border-b-2 border-[#2B2520] pb-2">
            <p className="font-mono text-[9pt] font-bold text-[#776250]">
              BÀI {p.number} · {p.sectionCode} · {p.competency.toUpperCase()}
            </p>
            <h2 className="mt-1 text-lg font-extrabold text-[#2B2520]">{p.title}</h2>
            <p className="mt-1 font-mono text-[8.5pt] text-[#6E6257]">
              Công cụ: {p.tools.join(' · ')}
            </p>
          </div>

          <div className="mt-3 text-xs">
            <p><strong>Mục tiêu:</strong> {p.objective}</p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            {p.processSteps.map((s) => (
              <div key={s.step} className="print-avoid-break border border-[#E5DDD3] p-2.5">
                <p className="font-semibold">
                  <span className="font-mono text-[#776250]">{s.step}. </span>
                  {s.title}
                </p>
                <p className="mt-1 text-[9pt] text-[#444444]">{s.detail}</p>
                {s.image && (
                  <img
                    src={s.image}
                    alt={`Bước ${s.step} — ${s.title}`}
                    className="mt-2 h-auto max-h-40 w-full object-contain"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Project-specific structured content for PDF */}
          {p.id === 'bai-01' && (
            <div className="print-avoid-break mt-3 border border-[#E5DDD3] p-3 text-xs">
              <p className="font-mono text-[9pt] font-bold text-[#776250]">
                QUY TẮC ĐẶT TÊN: {p.deepAnalysis.namingPattern}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                {p.deepAnalysis.principles.map((pr, idx) => (
                  <li key={idx}>{pr}</li>
                ))}
              </ul>
            </div>
          )}

          {p.id === 'bai-02' && (
            <div className="mt-3 space-y-3 text-xs">
              <div className="print-avoid-break border border-[#E5DDD3] p-3">
                <p className="font-mono text-[9pt] font-bold text-[#776250]">
                  TRUY VẤN ĐA TOÁN TỬ
                </p>
                {p.interactiveData.searchQueries.map((q, idx) => (
                  <p key={idx} className="mt-1.5 font-mono text-[8.5pt]">
                    <strong>{idx + 1}.</strong> {q.query}
                  </p>
                ))}
              </div>
              <table className="w-full border-collapse border border-[#E5DDD3] text-[8.5pt]">
                <thead>
                  <tr className="bg-[#F5F5F5]">
                    <th className="border border-[#E5DDD3] p-1.5 text-left">#</th>
                    <th className="border border-[#E5DDD3] p-1.5 text-left">Tài liệu</th>
                    <th className="border border-[#E5DDD3] p-1.5 text-left">Nơi xuất bản</th>
                    <th className="border border-[#E5DDD3] p-1.5 text-center">Điểm</th>
                    <th className="border border-[#E5DDD3] p-1.5 text-center">Loại</th>
                  </tr>
                </thead>
                <tbody>
                  {p.interactiveData.sources.map((s) => (
                    <tr key={s.id}>
                      <td className="border border-[#E5DDD3] p-1.5">{s.id}</td>
                      <td className="border border-[#E5DDD3] p-1.5">
                        <strong>{s.citation}</strong> — {s.title}
                      </td>
                      <td className="border border-[#E5DDD3] p-1.5">{s.venue}</td>
                      <td className="border border-[#E5DDD3] p-1.5 text-center">{s.score}/25</td>
                      <td className="border border-[#E5DDD3] p-1.5 text-center font-bold">{s.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {p.interactiveData.harvardReferences && (
                <div className="print-avoid-break border border-[#E5DDD3] p-2.5 text-[8pt]">
                  <p className="font-mono font-bold text-[#776250]">TÀI LIỆU THAM KHẢO CHUẨN HARVARD:</p>
                  <ol className="mt-1 list-decimal space-y-0.5 pl-4 text-[#333333]">
                    {p.interactiveData.harvardReferences.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}

          {p.id === 'bai-03' && (
            <div className="mt-3 space-y-2.5 text-xs">
              {p.interactiveData.tasks.map((t) => (
                <div key={t.id} className="space-y-2">
                  <p className="font-bold text-[#776250]">{t.label}: {t.topic} ({t.subject})</p>
                  {[
                    { label: '01. Cơ bản', data: t.before },
                    ...(t.intermediate ? [{ label: '02. Cải tiến', data: t.intermediate }] : []),
                    { label: '03. Nâng cao', data: t.after },
                  ].map((v) => (
                    <div key={v.label} className="print-avoid-break border border-[#E5DDD3] p-2.5 text-[8.5pt]">
                      <p className="font-semibold text-[#2B2520]">
                        {v.label} — {v.data.score}
                      </p>
                      <p className="mt-1 font-mono text-[8pt] text-[#444444]">
                        <strong>Prompt:</strong> {v.data.prompt}
                      </p>
                      <p className="mt-1.5 whitespace-pre-line text-[#2B2520]">
                        <strong>Câu trả lời từ AI:</strong>{'\n'}
                        {v.data.aiOutput}
                      </p>
                      <p className="mt-1.5 border-l-2 border-[#776250] bg-[#FBF8F3] px-2 py-1 text-[#444444]">
                        <strong>Đánh giá:</strong> {v.data.evaluation} ({v.data.rating})
                      </p>
                    </div>
                  ))}
                </div>
              ))}
              <div className="print-avoid-break border border-[#E5DDD3] p-2.5">
                <p className="font-bold">Cơ chế LLM:</p>
                <ul className="mt-1 list-disc space-y-1 pl-4">
                  {p.deepAnalysis.mechanisms.map((m) => (
                    <li key={m.code}><strong>{m.name}:</strong> {m.explanation}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {p.id === 'bai-04' && (
            <div className="mt-3 space-y-2.5 text-xs">
              <p><strong>Đề tài nhóm:</strong> {p.interactiveData.projectTopic} | <strong>Vai trò:</strong> {p.interactiveData.personalRole}</p>
              <table className="w-full border-collapse border border-[#E5DDD3] text-[8.5pt]">
                <thead>
                  <tr className="bg-[#F5F5F5]">
                    <th className="border border-[#E5DDD3] p-1.5 text-left">Thời gian</th>
                    <th className="border border-[#E5DDD3] p-1.5 text-left">Công cụ</th>
                    <th className="border border-[#E5DDD3] p-1.5 text-left">Hoạt động cá nhân</th>
                  </tr>
                </thead>
                <tbody>
                  {p.interactiveData.timeline.map((row) => (
                    <tr key={row.day}>
                      <td className="border border-[#E5DDD3] p-1.5 font-semibold">{row.day}</td>
                      <td className="border border-[#E5DDD3] p-1.5">{row.tool}</td>
                      <td className="border border-[#E5DDD3] p-1.5">{row.task}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {p.id === 'bai-05' && (
            <div className="mt-3 space-y-2.5 text-xs">
              <p><strong>Sản phẩm:</strong> {p.interactiveData.productTitle} — {p.interactiveData.slogan}</p>
              {p.posterImage?.src && (
                <figure className="print-avoid-break border border-[#E5DDD3] p-2">
                  <img
                    src={p.posterImage.src}
                    alt={p.posterImage.title}
                    className="h-auto max-h-64 w-full object-contain"
                  />
                  <figcaption className="mt-1 text-[8.5pt] text-[#6E6257]">
                    <strong>{p.posterImage.title}</strong>
                  </figcaption>
                </figure>
              )}
              <div className="grid grid-cols-2 gap-2">
                {p.interactiveData.fiveActions.map((a) => (
                  <div key={a.num} className="border border-[#E5DDD3] p-2">
                    <strong>{a.num}. {a.title}:</strong> {a.desc}
                  </div>
                ))}
              </div>
            </div>
          )}

          {p.id === 'bai-06' && (
            <div className="mt-3 space-y-2.5 text-xs">
              <p className="font-bold text-[#776250]">Bộ 07 Nguyên tắc cá nhân sử dụng AI có trách nhiệm:</p>
              <div className="grid grid-cols-2 gap-2">
                {p.interactiveData.principles.map((pr) => (
                  <div key={pr.num} className="print-avoid-break border border-[#E5DDD3] p-2">
                    <p className="font-bold">{pr.num}. {pr.title}</p>
                    <p className="mt-0.5 text-[9pt] text-[#444444]">{pr.summary}</p>
                    <p className="mt-0.5 text-[8.5pt] text-[#776250]">{pr.policyLink}</p>
                  </div>
                ))}
              </div>
              <div className="print-avoid-break border-l-2 border-[#776250] bg-[#FBF8F3] p-2.5 italic">
                <strong>Tuyên bố minh bạch AI:</strong> {p.interactiveData.aiDeclaration}
              </div>
              {p.interactiveData.boundaryMatrix && (
                <table className="print-avoid-break w-full border-collapse border border-[#E5DDD3] text-[8pt]">
                  <thead>
                    <tr className="bg-[#F5F5F5]">
                      <th className="border border-[#E5DDD3] p-1.5 text-left">Hỗ trợ hợp lý</th>
                      <th className="border border-[#E5DDD3] p-1.5 text-left">Gian lận học thuật</th>
                    </tr>
                  </thead>
                  <tbody>
                    {p.interactiveData.boundaryMatrix.map((row, idx) => (
                      <tr key={idx}>
                        <td className="border border-[#E5DDD3] p-1.5">{row.valid}</td>
                        <td className="border border-[#E5DDD3] p-1.5">{row.invalid}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* Embedded real screenshots for PDF */}
          {p.evidence?.some((e) => e.src) && (
            <div className="mt-3 grid grid-cols-2 gap-3">
              {p.evidence
                .filter((e) => e.src)
                .slice(0, 2)
                .map((ev, idx) => (
                  <figure key={idx} className="print-avoid-break border border-[#E5DDD3] p-2">
                    <img
                      src={ev.src}
                      alt={ev.title}
                      className="h-auto max-h-96 w-full object-contain"
                    />
                    <figcaption className="mt-1.5 text-[8.5pt] text-[#6E6257]">
                      <strong>{ev.title}</strong>
                    </figcaption>
                  </figure>
                ))}
            </div>
          )}

          {p.originalFile && (
            <p className="mt-3 border-t border-dashed border-[#C2AD90] pt-2 font-mono text-[8pt] text-[#6E6257]">
              Tệp bài tập gốc: {p.originalFile.fileName}
            </p>
          )}
        </section>
      ))}

      {/* ====================================================================
          FINAL PAGE: TỔNG KẾT & LỘ TRÌNH
      ==================================================================== */}
      <section className="print-page-break pt-2 text-xs">
        <div className="border-b-2 border-[#2B2520] pb-2">
          <p className="font-mono text-[9pt] font-bold text-[#776250]">
            PHẦN 03 · TỔNG KẾT & ĐÁNH GIÁ BẢN THÂN
          </p>
          <h2 className="mt-1 text-lg font-extrabold">
            Trải nghiệm cá nhân, sự trưởng thành & Lộ trình phát triển
          </h2>
        </div>

        <blockquote className="mt-3 border-l-4 border-[#776250] bg-[#FBF8F3] p-3 italic">
          {reflection.quote}
        </blockquote>
        <p className="mt-3 leading-relaxed">{reflection.personalStory}</p>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="print-avoid-break border border-[#E5DDD3] p-3">
            <h3 className="font-bold text-[#776250]">{reflection.highlights.mostProud.title}</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              {reflection.highlights.mostProud.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
          <div className="print-avoid-break border border-[#E5DDD3] p-3">
            <h3 className="font-bold">{reflection.highlights.biggestChallenge.title}</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              {reflection.highlights.biggestChallenge.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="print-avoid-break mt-4 border border-[#E5DDD3] p-3">
          <h3 className="font-bold text-[#776250]">Phân tích sự trưởng thành & Lộ trình tương lai</h3>
          <p className="mt-1.5 leading-relaxed">{reflection.growthAnalysis}</p>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {reflection.futureRoadmap.map((r) => (
              <div key={r.phase} className="border border-[#E5DDD3] p-2.5">
                <p className="font-mono text-[8pt] font-bold text-[#776250]">{r.phase}</p>
                <p className="mt-0.5 font-bold">{r.title}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-3.5 text-[8.5pt]">
                  {r.items.map((it, idx) => (
                    <li key={idx}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
