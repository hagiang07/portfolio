import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Folder,
  FolderOpen,
  FileText,
  ChevronRight,
  Copy,
  Check,
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Columns2,
  ToggleLeft,
  CheckCircle2,
  AlertTriangle,
  Layers,
} from 'lucide-react'

/* ============================================================================
   BÀI 01 — INTERACTIVE FOLDER TREE + NAMING CONVENTION
   ============================================================================ */
function FolderNode({ node, depth = 0, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen || depth < 2)
  const isFolder = node.type === 'folder'

  return (
    <div className="select-none">
      <div
        onClick={() => isFolder && setOpen((v) => !v)}
        style={{ paddingLeft: `${depth * 18 + 10}px` }}
        className={`flex items-center justify-between gap-3 border-b border-[#EFE8DF] py-2.5 pr-3 text-xs transition-colors ${
          isFolder ? 'cursor-pointer hover:bg-[#FBF8F3]' : 'hover:bg-[#FBF8F3]/60'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          {isFolder ? (
            <>
              <motion.span
                animate={{ rotate: open ? 90 : 0 }}
                transition={{ duration: 0.18 }}
                className="text-[#888888]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </motion.span>
              {open ? (
                <FolderOpen className="h-4 w-4 shrink-0 text-[#776250]" />
              ) : (
                <Folder className="h-4 w-4 shrink-0 text-[#776250]" />
              )}
            </>
          ) : (
            <>
              <span className="w-3.5" />
              <FileText className="h-3.5 w-3.5 shrink-0 text-[#6E6257]" />
            </>
          )}
          <span
            className={`truncate font-mono ${
              isFolder ? 'font-semibold text-[#2B2520]' : 'text-[#333333]'
            }`}
          >
            {node.name}
          </span>
          {node.badge && (
            <span className="hidden shrink-0 border border-[#776250]/25 bg-[#F3EDE3] px-1.5 py-0.5 font-mono text-[10px] text-[#776250] sm:inline">
              {node.badge}
            </span>
          )}
        </div>
        {(node.meta || node.note) && (
          <span className="hidden truncate text-[11px] text-[#7A6E63] md:inline">
            {node.meta || node.note}
          </span>
        )}
      </div>

      <AnimatePresence initial={false}>
        {isFolder && open && node.children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            {node.children.map((child) => (
              <FolderNode key={child.id} node={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Project01Module({ project }) {
  const { interactiveData, deepAnalysis } = project

  return (
    <div className="space-y-6">
      {/* Interactive Folder Tree */}
      <div className="border border-[#E5DDD3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DDD3] bg-[#FBF8F3] px-5 py-3">
          <div className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-[#776250]" />
            <span className="font-mono text-xs font-semibold tracking-wider text-[#2B2520] uppercase">
              Cây thư mục tương tác
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#6E6257]">
            Windows File Explorer · Max Depth ≤ 3
          </span>
        </div>
        <div className="py-1">
          {interactiveData.folderTree.map((node) => (
            <FolderNode key={node.id} node={node} defaultOpen />
          ))}
        </div>
      </div>

      {/* Naming Convention Breakdown */}
      <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
        <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
          Quy tắc đặt tên tệp chuẩn hóa
        </p>
        <div className="mt-3 overflow-x-auto border border-[#2B2520] bg-[#2B2520] px-4 py-3 font-mono text-xs text-white sm:text-sm">
          {deepAnalysis.namingPattern}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {deepAnalysis.namingBreakdown.map((item) => (
            <div key={item.token} className="border border-[#E5DDD3] bg-[#FBF8F3] p-3.5">
              <span className="inline-block border border-[#776250]/30 bg-[#F3EDE3] px-2 py-0.5 font-mono text-xs font-semibold text-[#776250]">
                {item.token}
              </span>
              <p className="mt-2 text-xs font-semibold text-[#2B2520]">{item.meaning}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#6E6257]">{item.rationale}</p>
            </div>
          ))}
        </div>
        <ul className="mt-5 space-y-2 border-t border-[#E5DDD3] pt-4 text-xs leading-relaxed text-[#444444]">
          {deepAnalysis.principles.map((p, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#776250]">
                0{idx + 1}.
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ============================================================================
   BÀI 02 — ADVANCED SEARCH OPERATORS + CRAAP 10-SOURCE TABLE
   ============================================================================ */
export function Project02Module({ project }) {
  const { interactiveData } = project
  const [copiedIdx, setCopiedIdx] = useState(null)
  const [gradeFilter, setGradeFilter] = useState('ALL')
  const [searchTerm, setSearchTerm] = useState('')

  const copyQuery = (query, idx) => {
    navigator.clipboard?.writeText(query)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 1800)
  }

  const filteredSources = interactiveData.sources.filter((s) => {
    const matchGrade = gradeFilter === 'ALL' || s.grade === gradeFilter
    const q = searchTerm.trim().toLowerCase()
    const matchText =
      !q ||
      s.citation.toLowerCase().includes(q) ||
      s.title.toLowerCase().includes(q) ||
      s.venue.toLowerCase().includes(q)
    return matchGrade && matchText
  })

  return (
    <div className="space-y-6">
      {/* Search Operators Code Blocks */}
      <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
              Chiến lược truy vấn đa toán tử
            </p>
            <h4 className="mt-1 text-base font-bold text-[#2B2520]">
              Tổ hợp câu lệnh tìm kiếm học thuật
            </h4>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {interactiveData.operatorsUsed.map((op) => (
              <span
                key={op}
                className="border border-[#E5DDD3] bg-[#FBF8F3] px-2 py-0.5 font-mono text-[10px] text-[#333333]"
              >
                {op}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {interactiveData.searchQueries.map((item, idx) => (
            <div key={idx} className="border border-[#E5DDD3] bg-[#FBF8F3]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DDD3] px-4 py-2.5">
                <span className="text-xs font-semibold text-[#2B2520]">{item.label}</span>
                <div className="flex items-center gap-1.5">
                  {item.operators.map((op) => (
                    <span
                      key={op}
                      className="bg-[#F3EDE3] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#776250]"
                    >
                      {op}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => copyQuery(item.query, idx)}
                    data-cursor="Sao chép"
                    className="ml-2 inline-flex items-center gap-1 border border-[#E5DDD3] bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#2B2520] transition-colors hover:border-[#776250] hover:text-[#776250]"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        Đã chép
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
              <pre className="overflow-x-auto bg-[#2B2520] px-4 py-3 font-mono text-xs leading-relaxed text-[#E5E7EB]">
                <code>{item.query}</code>
              </pre>
              <p className="px-4 py-2 text-xs text-[#6E6257]">
                <strong className="text-[#2B2520]">Mục đích lọc nhiễu:</strong> {item.purpose}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CRAAP + 25-Point Academic Evaluation Table */}
      <div className="border border-[#E5DDD3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DDD3] bg-[#FBF8F3] px-5 py-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
              Bảng thẩm định 10 nguồn học thuật
            </p>
            <p className="mt-0.5 text-xs text-[#6E6257]">
              A = Rất cao (22–25đ) · B = Cao (18–21đ) · Tiêu chí: Tác giả, Cơ quan XB, Phương pháp, Trích dẫn/DOI, Cập nhật
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#888888]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Lọc tác giả, tạp chí..."
                className="w-44 border border-[#E5DDD3] bg-white py-1.5 pr-3 pl-8 text-xs text-[#2B2520] placeholder:text-[#999999] focus:border-[#776250] focus:outline-none"
              />
            </div>
            {['ALL', 'A', 'B'].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                  gradeFilter === g
                    ? 'border-[#2B2520] bg-[#2B2520] text-white'
                    : 'border-[#E5DDD3] bg-white text-[#6E6257] hover:border-[#2B2520]'
                }`}
              >
                {g === 'ALL' ? 'Tất cả (10)' : `Loại ${g}`}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5DDD3] bg-[#FBF8F3] font-mono text-[10px] tracking-wider text-[#6E6257] uppercase">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Tác giả & Tên công trình</th>
                <th className="px-4 py-3">Nơi xuất bản</th>
                <th className="px-4 py-3">Phương pháp</th>
                <th className="px-4 py-3 text-center">Điểm /25</th>
                <th className="px-4 py-3 text-center">Xếp loại</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE8DF]">
              {filteredSources.map((s) => (
                <tr key={s.id} className="transition-colors hover:bg-[#FBF8F3]">
                  <td className="px-4 py-3 font-mono text-[#888888]">
                    {String(s.id).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#2B2520]">{s.citation}</p>
                    <p className="mt-0.5 text-[#6E6257]">{s.title}</p>
                    <p className="mt-1 font-mono text-[10px] text-[#776250]">{s.doi}</p>
                  </td>
                  <td className="px-4 py-3 text-[#333333]">{s.venue}</td>
                  <td className="px-4 py-3 text-[#6E6257]">{s.method}</td>
                  <td className="px-4 py-3 text-center font-mono font-semibold text-[#2B2520]">
                    {s.score}/25
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center font-mono text-xs font-bold ${
                        s.grade === 'A'
                          ? 'bg-[#776250] text-white'
                          : 'border border-[#776250]/40 bg-[#F3EDE3] text-[#776250]'
                      }`}
                    >
                      {s.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Harvard Reference List (10 Verified Sources) */}
      {interactiveData.harvardReferences && (
        <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DDD3] pb-3">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
                Danh mục 10 tài liệu tham khảo chuẩn Harvard
              </p>
              <p className="mt-0.5 text-xs text-[#6E6257]">
                Trích xuất từ Báo cáo tìm kiếm & thẩm định học thuật chuyên ngành Sư phạm Ngữ văn.
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyQuery(interactiveData.harvardReferences.join('\n\n'), 99)}
              data-cursor="Sao chép"
              className="inline-flex items-center gap-1.5 border border-[#E5DDD3] bg-[#FBF8F3] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#2B2520] transition-colors hover:border-[#776250] hover:text-[#776250]"
            >
              {copiedIdx === 99 ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Đã chép 10 nguồn
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy danh mục Harvard
                </>
              )}
            </button>
          </div>
          <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#333333]">
            {interactiveData.harvardReferences.map((ref, idx) => (
              <li key={idx} className="flex items-start gap-2.5 border-b border-[#F4F4F5] pb-2 last:border-b-0">
                <span className="font-mono text-[10px] font-bold text-[#776250]">
                  [{String(idx + 1).padStart(2, '0')}]
                </span>
                <span>{ref}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   BÀI 03 — INTERACTIVE BEFORE/AFTER PROMPT SPLIT VIEW + LLM MECHANISM
   ============================================================================ */
export function Project03Module({ project }) {
  const { interactiveData, deepAnalysis } = project
  const [selectedTaskIdx, setSelectedTaskIdx] = useState(0)
  const [viewMode, setViewMode] = useState('split') // 'split' | 'toggle'
  const [toggleSide, setToggleSide] = useState('after') // 'before' | 'intermediate' | 'after'

  const task = interactiveData.tasks[selectedTaskIdx]

  return (
    <div className="space-y-6">
      {/* Task Selector + View Mode Switcher */}
      <div className="border border-[#E5DDD3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DDD3] bg-[#FBF8F3] px-5 py-3.5">
          <div className="flex flex-wrap gap-1.5">
            {interactiveData.tasks.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTaskIdx(idx)}
                className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedTaskIdx === idx
                    ? 'border-[#2B2520] bg-[#2B2520] text-white'
                    : 'border-[#E5DDD3] bg-white text-[#6E6257] hover:border-[#2B2520]'
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] opacity-75">0{idx + 1}</span>
                {t.topic}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 border border-[#E5DDD3] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium ${
                viewMode === 'split' ? 'bg-[#776250] text-white' : 'text-[#6E6257]'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              Split View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('toggle')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium ${
                viewMode === 'toggle' ? 'bg-[#776250] text-white' : 'text-[#6E6257]'
              }`}
            >
              <ToggleLeft className="h-3.5 w-3.5" />
              Chuyển Before / After
            </button>
          </div>
        </div>

        {/* Active Task Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DDD3] px-5 py-3">
          <p className="text-xs text-[#6E6257]">
            <strong className="text-[#2B2520]">Chủ đề thử nghiệm:</strong> {task.subject}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {task.techniques.map((tech) => (
              <span
                key={tech}
                className="border border-[#776250]/25 bg-[#F3EDE3] px-2 py-0.5 font-mono text-[10px] font-medium text-[#776250]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Comparison Content */}
        <div className="p-5">
          {viewMode === 'split' ? (
            <div className="space-y-5">
              {/* BEFORE */}
              <div className="flex flex-col border border-[#E5DDD3] bg-[#FBF8F3] p-5">
                <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-2.5">
                  <span className="font-mono text-[11px] font-semibold text-[#6E6257] uppercase">
                    01 · CƠ BẢN
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#6E6257]">
                    {task.before.score}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-[#7A6E63] uppercase">
                    Câu lệnh Prompt
                  </p>
                  <pre className="mt-1.5 whitespace-pre-wrap border border-[#E5DDD3] bg-white p-3.5 font-mono text-xs leading-relaxed text-[#333333]">
                    {task.before.prompt}
                  </pre>
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-[#7A6E63] uppercase">
                    Câu trả lời từ AI
                  </p>
                  <div className="mt-1.5 whitespace-pre-line border border-[#E5DDD3] bg-white p-4 text-xs leading-relaxed text-[#2B2520]">
                    {task.before.aiOutput}
                  </div>
                </div>
                <div className="mt-4 border-l-2 border-[#C2AD90] bg-white/80 px-4 py-3">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6E6257] uppercase">
                    Đánh giá
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#444444]">
                    {task.before.evaluation}
                  </p>
                  <p className="mt-2 font-mono text-[11px] font-medium text-[#6E6257]">
                    {task.before.rating}
                  </p>
                </div>
              </div>

              {/* INTERMEDIATE */}
              {task.intermediate && (
                <div className="flex flex-col border border-[#C2AD90] bg-white p-5">
                  <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-2.5">
                    <span className="font-mono text-[11px] font-semibold text-[#2B2520] uppercase">
                      02 · CẢI TIẾN
                    </span>
                    <span className="border border-[#2B2520] px-2 py-0.5 font-mono text-xs font-semibold text-[#2B2520]">
                      {task.intermediate.score}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6E6257] uppercase">
                      Câu lệnh Prompt
                    </p>
                    <pre className="mt-1.5 whitespace-pre-wrap border border-[#E5DDD3] bg-[#FBF8F3] p-3.5 font-mono text-xs leading-relaxed text-[#2B2520]">
                      {task.intermediate.prompt}
                    </pre>
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6E6257] uppercase">
                      Câu trả lời từ AI
                    </p>
                    <div className="mt-1.5 whitespace-pre-line border border-[#E5DDD3] bg-[#FBF8F3]/60 p-4 text-xs leading-relaxed text-[#2B2520]">
                      {task.intermediate.aiOutput}
                    </div>
                  </div>
                  <div className="mt-4 border-l-2 border-[#776250] bg-[#FBF8F3] px-4 py-3">
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#2B2520] uppercase">
                      Đánh giá
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#444444]">
                      {task.intermediate.evaluation}
                    </p>
                    <p className="mt-2 font-mono text-[11px] font-medium text-[#2B2520]">
                      {task.intermediate.rating}
                    </p>
                  </div>
                </div>
              )}

              {/* AFTER */}
              <div className="flex flex-col border-2 border-[#776250] bg-white p-5">
                <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#776250] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    03 · NÂNG CAO
                  </span>
                  <span className="bg-[#776250] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                    {task.after.score}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-[#776250] uppercase">
                    Câu lệnh Prompt
                  </p>
                  <pre className="mt-1.5 whitespace-pre-wrap border border-[#776250]/20 bg-[#F3EDE3]/50 p-3.5 font-mono text-xs leading-relaxed text-[#2B2520]">
                    {task.after.prompt}
                  </pre>
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-[#776250] uppercase">
                    Câu trả lời từ AI
                  </p>
                  <div className="mt-1.5 whitespace-pre-line border border-[#776250]/25 bg-white p-4 text-xs leading-relaxed text-[#2B2520]">
                    {task.after.aiOutput}
                  </div>
                </div>
                <div className="mt-4 border-l-2 border-[#D9BD8A] bg-[#F3EDE3]/45 px-4 py-3">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-[#776250] uppercase">
                    Đánh giá
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#2B2520]">
                    {task.after.evaluation}
                  </p>
                  <p className="mt-2 font-mono text-[11px] font-semibold text-[#776250]">
                    {task.after.rating}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setToggleSide('before')}
                  className={`border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    toggleSide === 'before'
                      ? 'border-[#2B2520] bg-[#2B2520] text-white'
                      : 'border-[#E5DDD3] bg-white text-[#6E6257]'
                  }`}
                >
                  01 · Cơ bản
                </button>
                {task.intermediate && (
                  <button
                    type="button"
                    onClick={() => setToggleSide('intermediate')}
                    className={`border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                      toggleSide === 'intermediate'
                        ? 'border-[#2B2520] bg-[#2B2520] text-white'
                        : 'border-[#E5DDD3] bg-white text-[#6E6257]'
                    }`}
                  >
                    02 · Cải tiến
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setToggleSide('after')}
                  className={`border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    toggleSide === 'after'
                      ? 'border-[#776250] bg-[#776250] text-white'
                      : 'border-[#E5DDD3] bg-white text-[#6E6257]'
                  }`}
                >
                  03 · Nâng cao
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${task.id}-${toggleSide}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className={`border p-5 ${
                    toggleSide === 'after'
                      ? 'border-[#776250] bg-white'
                      : 'border-[#E5DDD3] bg-[#FBF8F3]'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-2.5">
                    <span className="font-mono text-xs font-semibold text-[#2B2520]">
                      {task[toggleSide].version}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#776250]">
                      {task[toggleSide].score}
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6E6257] uppercase">
                      Câu lệnh Prompt
                    </p>
                    <pre className="mt-1.5 whitespace-pre-wrap border border-[#E5DDD3] bg-white p-4 font-mono text-xs leading-relaxed text-[#2B2520]">
                      {task[toggleSide].prompt}
                    </pre>
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#6E6257] uppercase">
                      Câu trả lời từ AI
                    </p>
                    <div className="mt-1.5 whitespace-pre-line border border-[#E5DDD3] bg-white p-4 text-xs leading-relaxed text-[#2B2520]">
                      {task[toggleSide].aiOutput}
                    </div>
                  </div>
                  <div className="mt-4 border-l-2 border-[#776250] bg-[#F3EDE3]/50 px-4 py-3">
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#776250] uppercase">
                      Đánh giá
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#2B2520]">
                      {task[toggleSide].evaluation}
                    </p>
                    <p className="mt-2 font-mono text-[11px] font-semibold text-[#776250]">
                      {task[toggleSide].rating}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Deep LLM Mechanism Analysis */}
      <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
        <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
          Phân tích chuyên sâu cơ chế hoạt động của AI
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {deepAnalysis.mechanisms.map((m) => (
            <div key={m.code} className="border border-[#E5DDD3] bg-[#FBF8F3] p-4">
              <div className="flex items-center gap-2">
                <span className="bg-[#2B2520] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                  {m.code}
                </span>
                <h5 className="text-xs font-bold text-[#2B2520]">{m.name}</h5>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#6E6257]">{m.explanation}</p>
            </div>
          ))}
        </div>

        {/* 6 Golden Rules */}
        <div className="mt-5 border-t border-[#E5DDD3] pt-4">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2B2520] uppercase">
            6 Nguyên tắc vàng viết Prompt học tập
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {deepAnalysis.goldenRules.map((rule, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 border border-[#E5DDD3] bg-white px-3 py-2 text-xs text-[#333333]"
              >
                <span className="font-mono text-[11px] font-bold text-[#776250]">
                  0{idx + 1}
                </span>
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   BÀI 04 — 7-DAY COLLABORATION TIMELINE + WORKFLOW OPTIMIZATION
   ============================================================================ */
export function Project04Module({ project }) {
  const { interactiveData, deepAnalysis } = project
  const [activeDay, setActiveDay] = useState(null)

  return (
    <div className="space-y-6">
      {/* Project Metadata Banner */}
      <div className="grid gap-4 border border-[#E5DDD3] bg-white p-5 sm:grid-cols-2">
        <div>
          <span className="font-mono text-[10px] tracking-widest text-[#776250] uppercase">
            Đề tài dự án nhóm
          </span>
          <p className="mt-1 text-sm font-bold text-[#2B2520]">{interactiveData.projectTopic}</p>
        </div>
        <div>
          <span className="font-mono text-[10px] tracking-widest text-[#776250] uppercase">
            Vai trò cá nhân
          </span>
          <p className="mt-1 text-sm font-medium text-[#333333]">{interactiveData.personalRole}</p>
        </div>
      </div>

      {/* 7-Day Interactive Sprint Timeline */}
      <div className="border border-[#E5DDD3] bg-white">
        <div className="border-b border-[#E5DDD3] bg-[#FBF8F3] px-5 py-3.5">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
            Nhật ký điều phối dự án nhóm 07 ngày
          </p>
        </div>
        <div className="divide-y divide-[#EFE8DF]">
          {interactiveData.timeline.map((row, idx) => {
            const isHighlighted = activeDay === idx
            return (
              <div
                key={row.day}
                onMouseEnter={() => setActiveDay(idx)}
                onMouseLeave={() => setActiveDay(null)}
                className={`grid grid-cols-1 gap-2 px-5 py-3.5 text-xs transition-colors sm:grid-cols-12 sm:items-center ${
                  isHighlighted ? 'bg-[#F3EDE3]/40' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-2 sm:col-span-2">
                  <span className="font-mono font-bold text-[#776250]">{row.day}</span>
                  <span className="border border-[#E5DDD3] bg-[#FBF8F3] px-1.5 py-0.5 font-mono text-[10px] text-[#6E6257]">
                    {row.phase}
                  </span>
                </div>
                <div className="font-mono text-[11px] font-medium text-[#2B2520] sm:col-span-3">
                  {row.tool}
                </div>
                <div className="text-[#444444] sm:col-span-5">{row.task}</div>
                <div className="flex items-center justify-start gap-1 font-mono text-[10px] font-semibold text-emerald-700 sm:col-span-2 sm:justify-end">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {row.status}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Advanced Features + Drive Structure */}
      <div className="grid gap-4 lg:grid-cols-3">
        {deepAnalysis.advancedFeatures.map((item) => (
          <div key={item.tool} className="border border-[#E5DDD3] bg-white p-5">
            <span className="font-mono text-xs font-bold text-[#776250]">{item.tool}</span>
            <p className="mt-1 font-mono text-[11px] font-semibold text-[#2B2520]">
              {item.feature}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#6E6257]">{item.optimization}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="border border-[#E5DDD3] bg-[#2B2520] p-5 text-white">
          <p className="font-mono text-[10px] tracking-widest text-[#D9BD8A] uppercase">
            Cấu trúc thư mục Google Drive phân quyền
          </p>
          <pre className="mt-3 overflow-x-auto font-mono text-xs leading-6 text-[#E5E7EB]">
            {interactiveData.driveStructure.join('\n')}
          </pre>
        </div>

        <div className="border border-[#E5DDD3] bg-white p-5">
          <p className="font-mono text-[10px] font-semibold tracking-widest text-[#776250] uppercase">
            Khó khăn thực tế & Giải pháp tối ưu quy trình
          </p>
          <div className="mt-3 space-y-3">
            {deepAnalysis.challengesSolved.map((c, idx) => (
              <div key={idx} className="border-l-2 border-[#776250] pl-3 text-xs">
                <p className="font-semibold text-[#2B2520]">{c.challenge}</p>
                <p className="mt-1 text-[#6E6257]">→ {c.solution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Academic References used in the SEL Group Project */}
      {interactiveData.references && (
        <div className="border border-[#E5DDD3] bg-white p-5">
          <p className="font-mono text-[10px] font-semibold tracking-widest text-[#776250] uppercase">
            Nguồn học thuật nền tảng của dự án nhóm
          </p>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#444444]">
            {interactiveData.references.map((ref, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-[10px] font-bold text-[#776250]">0{idx + 1}.</span>
                <span>{ref}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   BÀI 05 — DIGITAL CONTENT SHOWCASE + ANIMATED MULTI-AI PIPELINE
   ============================================================================ */
export function Project05Module({ project, onOpenLightbox }) {
  const { interactiveData, deepAnalysis, evidence, posterImage } = project
  const mainPoster = posterImage || evidence?.[0]
  const [activePromptTab, setActivePromptTab] = useState(0)

  const pipelineNodes = [
    { step: '01', tool: 'ChatGPT', role: 'Nội dung & 5 hành động' },
    { step: '02', tool: 'DALL·E', role: 'Minh họa Flat Vector' },
    { step: '03', tool: 'Canva AI', role: 'Bố cục & Typography' },
    { step: '04', tool: 'Con người', role: 'Kiểm duyệt & Hoàn thiện' },
  ]

  return (
    <div className="space-y-6">
      {/* Animated Multi-AI Production Pipeline */}
      <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
        <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
          Sơ đồ quy trình sản xuất đa công cụ AI
        </p>
        <div className="relative mt-5 grid gap-4 sm:grid-cols-4">
          {pipelineNodes.map((node, idx) => (
            <motion.div
              key={node.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className={`relative border p-4 ${
                idx === 3
                  ? 'border-[#776250] bg-[#F3EDE3]/40'
                  : 'border-[#E5DDD3] bg-[#FBF8F3]'
              }`}
            >
              <span className="font-mono text-[10px] font-bold text-[#776250]">
                BƯỚC {node.step}
              </span>
              <p className="mt-1 text-sm font-bold text-[#2B2520]">{node.tool}</p>
              <p className="mt-1 text-xs text-[#6E6257]">{node.role}</p>
              {idx < 3 && (
                <ArrowRight className="pointer-events-none absolute top-1/2 -right-3 hidden h-4 w-4 -translate-y-1/2 text-[#776250] sm:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Product Showcase: Complete Visual Infographic Poster + Prompt Inspector */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Complete Visual Poster Preview */}
        <div className="overflow-hidden border-2 border-[#2B2520] bg-[#F7FAF5] lg:col-span-6">
          <div className="flex items-center justify-between border-b border-[#2B2520]/15 bg-[#15803D] px-5 py-3 text-white">
            <span className="font-mono text-[10px] font-semibold tracking-widest uppercase">
              INFOGRAPHIC HOÀN THIỆN · NGÔ HÀ GIANG
            </span>
            <span className="font-mono text-[10px] opacity-90">CANVA AI + DALL·E + CHATGPT</span>
          </div>
          <div className="p-5 sm:p-6">
            <div className="text-center">
              <span className="inline-block border border-[#15803D]/30 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#15803D] uppercase">
                Chiến dịch {interactiveData.targetAudience}
              </span>
              <h4 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#14532D]">
                {interactiveData.productTitle}
              </h4>
            </div>

            {mainPoster && (
              <button
                type="button"
                onClick={() => onOpenLightbox?.(mainPoster)}
                data-cursor="Phóng to"
                className="mt-4 block w-full overflow-hidden border border-[#15803D]/25 bg-white text-left"
              >
                <img
                  src={mainPoster.src}
                  alt={mainPoster.title}
                  className="h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.015]"
                />
              </button>
            )}

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {interactiveData.fiveActions.map((act) => (
                <div
                  key={act.num}
                  className={`border border-[#15803D]/20 bg-white p-3 ${
                    act.num === '05' ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#15803D] font-mono text-[10px] font-bold text-white">
                      {act.num}
                    </span>
                    <p className="text-xs font-bold text-[#14532D]">{act.title}</p>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#3F5347]">{act.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-[#14532D] px-4 py-3 text-center text-xs font-semibold italic text-white">
              {interactiveData.slogan}
            </div>
          </div>
        </div>

        {/* Prompt Inspector & Human Creative Contributions */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="border border-[#E5DDD3] bg-white p-5">
            <p className="font-mono text-[10px] font-semibold tracking-widest text-[#776250] uppercase">
              Nhật ký câu lệnh qua 3 công cụ AI
            </p>
            <div className="mt-3 border border-[#E5DDD3] bg-[#FBF8F3]">
              <div className="flex border-b border-[#E5DDD3]">
                {interactiveData.prompts.map((p, idx) => (
                  <button
                    key={p.tool}
                    type="button"
                    onClick={() => setActivePromptTab(idx)}
                    className={`flex-1 px-3 py-2 font-mono text-[11px] font-semibold transition-colors ${
                      activePromptTab === idx
                        ? 'bg-[#2B2520] text-white'
                        : 'text-[#6E6257] hover:text-[#2B2520]'
                    }`}
                  >
                    {p.tool}
                  </button>
                ))}
              </div>
              <p className="p-4 font-mono text-xs leading-relaxed text-[#222222]">
                “{interactiveData.prompts[activePromptTab].prompt}”
              </p>
            </div>
          </div>

          <div className="border border-[#E5DDD3] bg-white p-5">
            <p className="font-mono text-[10px] font-semibold tracking-widest text-[#776250] uppercase">
              Kiểm duyệt đạo đức & Dấu ấn sáng tạo con người
            </p>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#333333]">
              {deepAnalysis.ethicsChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#776250]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 3-Tool Comparison Table */}
      <div className="overflow-x-auto border border-[#E5DDD3] bg-white">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DDD3] bg-[#FBF8F3] font-mono text-[10px] tracking-wider text-[#6E6257] uppercase">
              <th className="px-4 py-3">Công cụ AI</th>
              <th className="px-4 py-3">Vai trò</th>
              <th className="px-4 py-3">Ưu điểm nổi bật</th>
              <th className="px-4 py-3">Hạn chế</th>
              <th className="px-4 py-3 text-[#776250]">Biên tập của con người</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFE8DF]">
            {deepAnalysis.toolComparison.map((row) => (
              <tr key={row.tool}>
                <td className="px-4 py-3 font-mono font-bold text-[#2B2520]">{row.tool}</td>
                <td className="px-4 py-3 font-medium text-[#333333]">{row.role}</td>
                <td className="px-4 py-3 text-[#6E6257]">{row.strength}</td>
                <td className="px-4 py-3 text-[#6E6257]">{row.limit}</td>
                <td className="px-4 py-3 font-medium text-[#2B2520]">{row.humanEdit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ============================================================================
   BÀI 06 — 7 EXPANDABLE PRINCIPLES + UED 4-TIER FRAMEWORK + ETHICAL SOLUTIONS
   ============================================================================ */
export function Project06Module({ project }) {
  const { interactiveData, deepAnalysis } = project
  const [expandedNum, setExpandedNum] = useState('01')

  return (
    <div className="space-y-6">
      {/* VNU-UED 4-Tier AI Competency Framework */}
      <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#776250]" />
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
            Khung năng lực AI 4 tầng — Trường ĐH Giáo dục, ĐHQGHN
          </p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {interactiveData.fourTiers.map((t) => (
            <div key={t.tier} className="border border-[#E5DDD3] bg-[#FBF8F3] p-4">
              <span className="inline-block bg-[#2B2520] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                {t.tier}
              </span>
              <p className="mt-2 text-xs font-bold text-[#2B2520]">{t.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E6257]">{t.application}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 7 Interactive Expandable Personal Principles */}
      <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
              Bộ 07 nguyên tắc cá nhân về sử dụng AI có trách nhiệm
            </p>
            <p className="mt-0.5 text-xs text-[#6E6257]">
              Nhấn vào từng thẻ để xem liên kết trực tiếp với Chính sách VNU-UED và hành động áp dụng.
            </p>
          </div>
          <ShieldCheck className="h-5 w-5 text-[#776250]" />
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {interactiveData.principles.map((p) => {
            const isOpen = expandedNum === p.num
            return (
              <div
                key={p.num}
                className={`border transition-colors ${
                  isOpen ? 'border-[#776250] bg-[#F3EDE3]/25' : 'border-[#E5DDD3] bg-[#FBF8F3]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedNum(isOpen ? null : p.num)}
                  className="flex w-full items-start justify-between gap-3 p-4 text-left focus:outline-none"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center font-mono text-xs font-bold ${
                        isOpen ? 'bg-[#776250] text-white' : 'bg-[#2B2520] text-white'
                      }`}
                    >
                      {p.num}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#2B2520]">{p.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#6E6257]">{p.summary}</p>
                    </div>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-1 shrink-0 text-[#6E6257]"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 border-t border-[#776250]/20 bg-white px-4 py-3.5 text-xs">
                        <p className="text-[#776250]">
                          <strong>Chính sách liên kết: </strong>
                          {p.policyLink}
                        </p>
                        <p className="text-[#333333]">
                          <strong>Hành động cụ thể: </strong>
                          {p.action}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

      {/* 4 Ethical Challenges & Concrete Solutions */}
      <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-[#776250]" />
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
            Phân tích thách thức đạo đức AI & Giải pháp hành động
          </p>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {deepAnalysis.challenges.map((c) => (
            <div key={c.id} className="border border-[#E5DDD3] bg-[#FBF8F3] p-4">
              <h5 className="text-xs font-bold text-[#2B2520]">{c.title}</h5>
              <p className="mt-2 text-xs leading-relaxed text-[#6E6257]">
                <strong className="text-[#2B2520]">Nguy cơ: </strong>
                {c.risk}
              </p>
              <p className="mt-2 border-t border-[#E5DDD3] pt-2 text-xs leading-relaxed text-[#776250]">
                <strong>Giải pháp hành động: </strong>
                <span className="text-[#222222]">{c.solution}</span>
              </p>
            </div>
          ))}
        </div>

        {/* AI Declaration Box */}
        <div className="mt-5 border-l-4 border-[#776250] bg-[#F3EDE3]/60 p-4 text-xs leading-relaxed text-[#222222]">
          <p className="font-mono text-[10px] font-bold tracking-widest text-[#776250] uppercase">
            Tuyên bố minh bạch sử dụng công cụ AI
          </p>
          <p className="mt-1.5 italic">“{interactiveData.aiDeclaration}”</p>
        </div>
      </div>

      {/* Boundary Matrix + 3-Prompt Literature Practice + 5 Do's & 5 Don'ts */}
      {interactiveData.boundaryMatrix && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="border border-[#E5DDD3] bg-white p-5 lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
              Ranh giới: Hỗ trợ hợp lý vs. Gian lận học thuật
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5DDD3] bg-[#FBF8F3] font-mono text-[10px] uppercase">
                    <th className="p-2.5 text-emerald-700">✓ Hỗ trợ hợp lý</th>
                    <th className="p-2.5 text-rose-700">✕ Gian lận học thuật</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DF]">
                  {interactiveData.boundaryMatrix.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-2.5 text-[#222222]">{row.valid}</td>
                      <td className="p-2.5 text-[#6E6257]">{row.invalid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="border border-[#E5DDD3] bg-white p-5 lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
              Infographic quy chuẩn · 5 Nên làm & 5 Cần tránh
            </p>
            <div className="mt-3 space-y-3 text-xs">
              <div className="border border-emerald-200 bg-emerald-50/40 p-3">
                <p className="font-mono text-[10px] font-bold text-emerald-800 uppercase">
                  5 Việc nên làm
                </p>
                <ul className="mt-1.5 space-y-1 text-[#222222]">
                  {interactiveData.dosAndDonts.dos.map((d, i) => (
                    <li key={i}>+ {d}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-rose-200 bg-rose-50/40 p-3">
                <p className="font-mono text-[10px] font-bold text-rose-800 uppercase">
                  5 Điều cần tránh
                </p>
                <ul className="mt-1.5 space-y-1 text-[#333333]">
                  {interactiveData.dosAndDonts.donts.map((d, i) => (
                    <li key={i}>− {d}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#2B2520] px-3 py-2 text-center font-mono text-[10px] font-semibold tracking-wider text-white">
                QUY TRÌNH 4 BƯỚC: ĐẶT CÂU HỎI → KIỂM CHỨNG → CHỈNH SỬA → KHAI BÁO
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Practical 3-Prompt Log for Teaching Literature Grade 10 */}
      {interactiveData.literaturePromptsPractice && (
        <div className="border border-[#E5DDD3] bg-white p-5 sm:p-6">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#776250] uppercase">
            Nhật ký thực hành 03 Prompt có kiểm chứng — Dạy học Thơ Ngữ văn 10
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {interactiveData.literaturePromptsPractice.map((item, idx) => (
              <div key={idx} className="border border-[#E5DDD3] bg-[#FBF8F3] p-4 text-xs">
                <span className="font-mono text-[10px] font-bold text-[#776250]">{item.step}</span>
                <p className="mt-2 leading-relaxed text-[#333333]">
                  <strong>Prompt: </strong>
                  {item.prompt}
                </p>
                <p className="mt-2.5 border-t border-[#E5DDD3] pt-2 leading-relaxed text-[#2B2520]">
                  <strong>Biên tập của sinh viên: </strong>
                  {item.humanEdit}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
