/**
 * ============================================================================
 * DỮ LIỆU TRUNG TÂM — DIGITAL PORTFOLIO (VNU)
 * Sinh viên: Ngô Hà Giang | MSV: 25010190 | Ngành: Sư phạm Ngữ văn
 * Môn học: Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo (ĐHQGHN - VNU)
 *
 * HƯỚNG DẪN TÙY BIẾN:
 * - Mọi nội dung văn bản, thông tin cá nhân và đường dẫn ảnh minh chứng đều nằm tại file này.
 * - Ảnh minh chứng thật đã được trích xuất sẵn vào `public/evidence/`.
 * ============================================================================
 */

export const studentProfile = {
  fullName: 'Ngô Hà Giang',
  studentId: '25010190',
  major: 'Sư phạm Ngữ văn',
  faculty: 'Trường Đại học Giáo dục — ĐHQGHN (VNU-UED)',
  course: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
  courseCode: 'VNU · DIGITAL LITERACY & AI',
  semester: 'Học kỳ I · 2026–2027',
  email: 'ngohagiang07@gmail.com',
  avatarUrl: './evidence/assets/avatar.jpg',
  tagline: 'Kết hợp chiều sâu ngôn ngữ sư phạm với tư duy công nghệ số và trí tuệ nhân tạo có trách nhiệm.',
  heroHeadline: [
    'Ngôn ngữ Sư phạm',
    'trong Kỷ nguyên Số',
    '& Trí tuệ Nhân tạo.',
  ],
  heroSummary:
    'Portfolio tổng hợp hành trình rèn luyện 6 nhóm năng lực cốt lõi — từ tổ chức dữ liệu, thẩm định học thuật, kỹ thuật Prompt Engineering đến sáng tạo nội dung và đạo đức AI cho người giáo viên Ngữ văn tương lai.',
  interests: [
    'Học & cảm thụ Văn học',
    'Viết lách & biên tập học thuật',
    'Thiết kế học liệu số Ngữ văn',
    'Ứng dụng AI có trách nhiệm',
  ],
  strengths: [
    'Đọc văn học, viết lách và chăm chút cho từng câu chữ là cách mình thư giãn cũng như nuôi dưỡng cảm hứng mỗi ngày. Bên cạnh đó, mình rất thích mày mò các công cụ thiết kế số và AI để làm mới những nội dung quen thuộc theo cách sáng tạo, sinh động hơn.',
  ],
  learningGoals: [
    'Làm chủ 6 nhóm năng lực số cốt lõi cho sinh viên ĐHQGHN và Khung năng lực AI 4 tầng của Trường ĐH Giáo dục.',
    'Ứng dụng linh hoạt AI tạo sinh để thiết kế giáo án, câu hỏi đọc hiểu và học liệu đa phương tiện môn Ngữ văn THPT.',
    'Xây dựng bản lĩnh tư duy phản biện, năng lực kiểm chứng thông tin và chuẩn mực liêm chính học thuật trong mọi sản phẩm viết.',
  ],
  portfolioPurpose: [
    'Hệ thống hóa toàn bộ 6 dự án thành phần môn học thành một không gian số trực quan, khoa học và giàu minh chứng thực tế.',
    'Khẳng định năng lực kết hợp giữa thế mạnh viết lách – sư phạm với công nghệ số hiện đại, sẵn sàng cho hoạt động nghiên cứu và giảng dạy.',
    'Tạo hồ sơ học thuật bền vững, dễ dàng chia sẻ trực tuyến qua URL và xuất bản thành tệp PDF chuẩn lưu trữ.',
  ],
};

export const projects = [
  // ==========================================================================
  // BÀI 01 — MỤC 1.4: QUẢN LÝ TỆP VÀ THƯ MỤC
  // ==========================================================================
  {
    id: 'bai-01',
    number: '01',
    sectionCode: 'MỤC 1.4',
    shortTitle: 'Quản lý tệp & thư mục',
    title: 'Tổ chức hệ thống tệp tin, thư mục khoa học và quy tắc đặt tên chuẩn hóa',
    oneLineSummary:
      'Thực hành vòng đời quản trị dữ liệu trên Windows File Explorer và thiết kế chuẩn đặt tên tệp nhất quán phục vụ học tập.',
    competency: 'Vận hành thiết bị & Quản trị dữ liệu số',
    tools: ['Windows File Explorer', 'Quy tắc đặt tên tệp', 'Vòng đời dữ liệu', 'Sao lưu 3-2-1'],
    objective:
      'Thành thạo toàn bộ 12 bước thao tác quản trị tệp tin và thư mục trên Windows File Explorer, đồng thời xây dựng hệ thống phân cấp thư mục và quy tắc đặt tên tệp khoa học phục vụ học tập.',
    processSteps: [
      {
        step: '01',
        title: 'Mở Windows File Explorer',
        detail: 'Nhấn tổ hợp phím Windows + E hoặc nhấp biểu tượng thư mục trên thanh tác vụ để mở cửa sổ quản lý tệp.',
        image: './evidence/bai01/image1.png',
      },
      {
        step: '02',
        title: 'Truy cập phân vùng & thư mục Documents',
        detail: 'Chọn This PC ở cột điều hướng bên trái và mở thư mục Documents để làm không gian lưu trữ thực hành.',
        image: './evidence/bai01/image2.png',
      },
      {
        step: '03',
        title: 'Tạo thư mục gốc Thuchanh_NgoHaGiang',
        detail: 'Nhấp chuột phải vào vùng trống, chọn New → Folder và đặt tên thư mục theo họ tên sinh viên.',
        image: './evidence/bai01/image3.png',
      },
      {
        step: '04',
        title: 'Mở thư mục Thuchanh_NgoHaGiang',
        detail: 'Nhấp đúp vào thư mục Thuchanh_NgoHaGiang để bắt đầu tổ chức tệp tin và thư mục con.',
        image: './evidence/bai01/image4.png',
      },
      {
        step: '05',
        title: 'Tạo tệp văn bản GhiChu.txt',
        detail: 'Nhấp chuột phải vào vùng trống, chọn New → Text Document và đặt tên tệp là GhiChu.txt.',
        image: './evidence/bai01/image5.png',
      },
      {
        step: '06',
        title: 'Đổi tên tệp thành GhiChuQuanTrong.txt',
        detail: 'Nhấp chuột phải vào GhiChu.txt, chọn Rename và cập nhật thành GhiChuQuanTrong.txt để phản ánh đúng nội dung.',
        image: './evidence/bai01/image6.png',
      },
      {
        step: '07',
        title: 'Tạo thư mục con TaiLieu',
        detail: 'Trong Thuchanh_NgoHaGiang, chọn New → Folder và đặt tên TaiLieu nhằm phân nhóm tài liệu theo tầng.',
        image: './evidence/bai01/image7.png',
      },
      {
        step: '08',
        title: 'Sao chép tệp GhiChuQuanTrong.txt vào TaiLieu',
        detail: 'Dùng lệnh Copy và Paste để tạo bản sao lưu trong TaiLieu trong khi vẫn giữ nguyên tệp gốc bên ngoài.',
        image: './evidence/bai01/image8.png',
      },
      {
        step: '09',
        title: 'Tạo và di chuyển tệp DiChuyen.txt vào TaiLieu',
        detail: 'Tạo mới DiChuyen.txt, sau đó dùng Cut và Paste để chuyển hẳn tệp sang thư mục TaiLieu mà không gây trùng lặp.',
        image: './evidence/bai01/image9.png',
      },
      {
        step: '10',
        title: 'Xóa tạm thời tệp GhiChuQuanTrong.txt vào Thùng rác',
        detail: 'Nhấp chuột phải vào tệp GhiChuQuanTrong.txt trong TaiLieu và chọn Delete để chuyển tệp vào Recycle Bin.',
        image: './evidence/bai01/image10.png',
      },
      {
        step: '11',
        title: 'Xóa vĩnh viễn tệp DiChuyen.txt bằng Shift + Delete',
        detail: 'Chọn tệp DiChuyen.txt và nhấn giữ Shift + Delete, xác nhận hộp thoại cảnh báo để xóa vĩnh viễn không qua Thùng rác.',
        image: './evidence/bai01/image10.png',
      },
      {
        step: '12',
        title: 'Khôi phục tệp GhiChuQuanTrong.txt từ Recycle Bin',
        detail: 'Mở Recycle Bin trên màn hình nền, chọn GhiChuQuanTrong.txt và nhấn Restore để đưa tệp trở lại đúng vị trí ban đầu.',
        image: './evidence/bai01/image11.png',
      },
    ],
    deepAnalysis: {
      title: 'Tư duy tổ chức dữ liệu & Hệ thống đặt tên tệp',
      intro:
        'Đối với sinh viên Sư phạm Ngữ văn thường xuyên xử lý hàng trăm giáo án, tiểu luận, phiếu đọc hiểu và học liệu đa phương tiện, một cấu trúc thư mục hỗn loạn dẫn tới thất lạc phiên bản và lãng phí thời gian tra cứu. Từ bài thực hành nền tảng Thuchanh_NgoHaGiang, tôi thiết kế kiến trúc phân tầng theo mô hình PARA kết hợp quy tắc đặt tên định danh 4 thành phần:',
      namingPattern: '[YYYYMMDD]_[MaMon]_[TenTaiLieu_KhongDau]_[vX.Y].[ext]',
      namingBreakdown: [
        { token: 'YYYYMMDD', meaning: 'Ngày cập nhật (ISO 8601)', rationale: 'Tự động sắp xếp đúng trình tự thời gian từ cũ đến mới trên mọi hệ điều hành.' },
        { token: 'MaMon', meaning: 'Mã học phần / Dự án (VD: CNS, SPNV, VHVN)', rationale: 'Nhóm nhanh tài liệu theo môn học ngay cả khi dùng thanh tìm kiếm toàn hệ thống.' },
        { token: 'TenTaiLieu', meaning: 'Tên nội dung PascalCase, không dấu, không khoảng trắng', rationale: 'Tránh lỗi mã hóa đường dẫn khi tải lên LMS hoặc chia sẻ liên nền tảng.' },
        { token: 'vX.Y', meaning: 'Kiểm soát phiên bản (v1.0 nháp, v2.0 góp ý, vFinal nộp)', rationale: 'Loại bỏ hoàn toàn tình trạng "ban_cuoi_cung_fix_lai.docx", dễ truy vết lịch sử chỉnh sửa.' },
      ],
      principles: [
        'Quy tắc 3 tầng chiều sâu: Giới hạn tối đa 3 cấp thư mục con để đảm bảo truy cập bất kỳ tệp nào trong ≤ 3 cú nhấp chuột.',
        'Đánh số tiền tố 00–09: Cố định thứ tự hiển thị theo quy trình tư duy (01_TaiLieu → 02_BaiTap → 03_DuAn → 04_SanPham_Nop) thay vì để máy tính tự xếp theo bảng chữ cái.',
        'Nguyên tắc sao lưu 3-2-1: 3 bản sao (máy tính cá nhân, Google Drive, ổ cứng/USB), 2 định dạng lưu trữ, 1 bản đồng bộ đám mây.',
      ],
    },
    interactiveData: {
      folderTree: [
        {
          id: 'root',
          name: 'VNU_25010190_NgoHaGiang_SPNV',
          type: 'folder',
          badge: 'Thư mục gốc',
          note: 'Kho lưu trữ học tập chuẩn hóa toàn khóa',
          children: [
            {
              id: 'f-01',
              name: '01_ThucHanh_NgoHaGiang (Bài 1.4)',
              type: 'folder',
              badge: 'Thực hành gốc',
              note: 'Cấu trúc thực hành trực tiếp trong File Explorer',
              children: [
                { id: 'f-01-a', name: 'GhiChuQuanTrong.txt', type: 'file', meta: 'Đã đổi tên từ GhiChu.txt · 1 KB' },
                {
                  id: 'f-01-b',
                  name: 'TaiLieu',
                  type: 'folder',
                  badge: 'Thư mục con',
                  children: [
                    { id: 'f-01-b1', name: 'GhiChuQuanTrong.txt', type: 'file', meta: 'Bản sao (Copy/Paste) · Đã test Delete & Restore' },
                    { id: 'f-01-b2', name: 'DiChuyen.txt [Đã Shift+Delete]', type: 'file', meta: 'Kiểm chứng xóa vĩnh viễn không qua Recycle Bin' },
                  ],
                },
              ],
            },
            {
              id: 'f-02',
              name: '02_CNS_NhapMonCongNgheSo_AI',
              type: 'folder',
              badge: 'Học phần hiện tại',
              children: [
                { id: 'f-02-1', name: '20261018_CNS_Bai01_QuanLyTepThuMuc_vFinal.docx', type: 'file', meta: 'Bài 1.4 · Kèm 11 ảnh minh chứng' },
                { id: 'f-02-2', name: '20261024_CNS_Bai02_TimKiemHocThuatNguVan_vFinal.docx', type: 'file', meta: 'Bài 2.4 · 10 nguồn thẩm định' },
                { id: 'f-02-3', name: '20261102_CNS_Bai03_PromptEngineering_vFinal.docx', type: 'file', meta: 'Bài 3.4 · 3 tác vụ so sánh Before-After' },
                { id: 'f-02-4', name: '20261115_CNS_Bai04_HopTacTrucTuyenSEL_vFinal.docx', type: 'file', meta: 'Bài 4.4 · Nhật ký 7 ngày Google Workspace' },
                { id: 'f-02-5', name: '20261128_CNS_Bai05_InfographicSongXanh_vFinal.docx', type: 'file', meta: 'Bài 5.4 · ChatGPT + DALL·E + Canva AI' },
                { id: 'f-02-6', name: '20261212_CNS_Bai06_AICoTrachNhiemUED_vFinal.docx', type: 'file', meta: 'Bài 6.4 · Chính sách UED & 7 nguyên tắc' },
              ],
            },
            {
              id: 'f-03',
              name: '03_SPNV_HocLieuGiangDay',
              type: 'folder',
              badge: 'Chuyên ngành',
              children: [
                { id: 'f-03-1', name: '20261205_SPNV_GiaoAnDocHieuTho10_v1.2.docx', type: 'file', meta: 'Giáo án Ngữ văn 10 GDPT 2018' },
                { id: 'f-03-2', name: '20261210_SPNV_PhieuHocTapAI_v1.0.pdf', type: 'file', meta: 'Phiếu đối thoại với AI khám phá thơ' },
              ],
            },
            {
              id: 'f-04',
              name: '04_Archive_NopPortfolio',
              type: 'folder',
              badge: 'Lưu trữ nộp bài',
              children: [
                { id: 'f-04-1', name: '20261220_VNU_25010190_NgoHaGiang_Portfolio_vFinal.pdf', type: 'file', meta: 'Bản xuất PDF lưu trữ hồ sơ cuối kỳ' },
              ],
            },
          ],
        },
      ],
    },
    originalFile: {
      label: 'Bài tập 01 — Thao tác cơ bản với tệp tin và thư mục',
      fileName: 'Bai01_QuanLyTepVaThuMuc.docx',
      url: './baitap/Bai01_QuanLyTepVaThuMuc.docx',
      format: 'DOCX',
    },
    evidence: [],
  },

  // ==========================================================================
  // BÀI 02 — MỤC 2.4: VIẾT PROMPT HIỆU QUẢ CHO TÁC VỤ HỌC TẬP
  // ==========================================================================
  {
    id: 'bai-02',
    number: '02',
    sectionCode: 'MỤC 2.4',
    shortTitle: 'Prompt Engineering học tập',
    title: 'Thiết kế, thử nghiệm và phân tích cơ chế LLM qua 3 tác vụ Prompt Engineering',
    oneLineSummary:
      'So sánh trực quan Prompt Cơ bản → Cải tiến → Nâng cao trên 3 tác vụ học tập (Tóm tắt, Giải thích OOP, Câu hỏi ôn tập Bloom) và lý giải cơ chế hoạt động của LLM.',
    competency: 'Tương tác hiệu quả với Trí tuệ nhân tạo',
    tools: ['ChatGPT', 'Role Prompting', 'Chain-of-Thought', 'Few-Shot Examples', 'Thang tư duy Bloom'],
    objective:
      'Thử nghiệm cải tiến câu lệnh qua 3 cấp độ trên 3 tác vụ học tập điển hình của sinh viên đại học, đánh giá định tính chất lượng đầu ra và phân tích bản chất cơ chế dự đoán token/ngữ cảnh của Mô hình Ngôn ngữ Lớn (LLM).',
    processSteps: [
      {
        step: '01',
        title: 'Thiết kế 3 tác vụ thực nghiệm đa lĩnh vực',
        detail: 'Chọn 3 bài toán học thuật tiêu biểu: (1) Tóm tắt tài liệu Khoa học Môi trường, (2) Giải thích khái niệm phức tạp OOP, (3) Tạo bộ câu hỏi ôn tập Kinh tế học vĩ mô.',
      },
      {
        step: '02',
        title: 'Nâng cấp Prompt theo cấu trúc kỹ thuật 6 thành phần',
        detail: 'Chuyển hóa từ câu lệnh 1 dòng mơ hồ sang Prompt Nâng cao hội tụ: Role, Context, Task, Constraints, Format và Few-Shot / Chain-of-Thought.',
      },
      {
        step: '03',
        title: 'Chạy thực nghiệm & đối chiếu phản hồi AI',
        detail: 'Ghi nhận sự khác biệt rõ rệt về cấu trúc, giọng điệu sư phạm, độ chính xác và khả năng phục vụ tự học giữa 3 phiên bản.',
      },
      {
        step: '04',
        title: 'Khái quát cơ chế LLM & 6 Nguyên tắc vàng',
        detail: 'Lý giải bằng cơ chế toán học – ngữ nghĩa (Ambiguity Reduction, Attention Steering, Latent Space Conditioning) và đúc kết 6 nguyên tắc viết prompt cho sinh viên.',
      },
    ],
    deepAnalysis: {
      title: 'Lý giải cơ chế hoạt động của LLM: Vì sao Prompt Nâng cao tạo đầu ra vượt trội?',
      mechanisms: [
        {
          code: 'M1',
          name: 'Giảm thiểu độ mơ hồ',
          explanation:
            'LLM dự đoán chuỗi từ tiếp theo dựa trên phân phối xác suất điều kiện P(w_t | context). Khi prompt quá ngắn và chung chung, phân phối xác suất bị dàn trải, buộc mô hình chọn phương án "trung bình an toàn" — tức câu trả lời bề nổi, dàn trải. Prompt nâng cao thu hẹp không gian tìm kiếm đúng vào vùng tri thức mục tiêu.',
        },
        {
          code: 'M2',
          name: 'Định hướng không gian biểu diễn qua Role Prompting',
          explanation:
            'Gán vai cụ thể ("Giáo sư Khoa học Môi trường", "Chuyên gia đào tạo lập trình") đóng vai trò như một vector điều kiện kích hoạt đúng văn phong, thuật ngữ chuẩn và mức độ chiều sâu tương ứng với dữ liệu học thuật mà mô hình đã học.',
        },
        {
          code: 'M3',
          name: 'Phân rã suy luận bằng Chain-of-Thought (CoT)',
          explanation:
            'Yêu cầu AI suy luận từng bước (Bước 1 → Bước 4) giúp tạo ra các token trung gian làm bộ nhớ đệm lập luận, ngăn mô hình nhảy cóc tới kết luận hời hợt và đảm bảo nhịp dẫn dắt sư phạm từ trực quan đến trừu tượng.',
        },
        {
          code: 'M4',
          name: 'Khóa cấu trúc bằng Few-Shot Examples & Constraints',
          explanation:
            'Cung cấp 1 mẫu định dạng đầu ra (One-shot / Few-shot) kết hợp ràng buộc định lượng (dưới 50 từ, 5 cấp độ Bloom) khai thác cơ chế học trong ngữ cảnh (In-Context Learning), giúp AI tuân thủ chính xác bố cục mà không cần biên tập lại.',
        },
      ],
      goldenRules: [
        'Gán vai trò cụ thể ngay câu mở đầu',
        'Cung cấp ngữ cảnh & đối tượng người đọc',
        'Chia nhỏ bước suy luận',
        'Giới hạn hình thức & độ dài đầu ra',
        'Sử dụng ẩn dụ đời sống & ví dụ mẫu',
        'Tạo vòng lặp kiểm tra hiểu bài',
      ],
    },
    interactiveData: {
      tasks: [
        {
          id: 'task-1',
          label: 'Tác vụ 01',
          topic: 'Tóm tắt tài liệu học thuật',
          subject: 'Hiệu ứng nhà kính và Biến đổi khí hậu toàn cầu',
          techniques: ['Role Prompting', 'Output Formatting', 'Word-count Constraint'],
          before: {
            version: 'Prompt Ban đầu',
            prompt: '"Tóm tắt bài viết sau giúp tôi: Hiệu ứng nhà kính và Biến đổi khí hậu toàn cầu"',
            aiOutput:
              'Hiệu ứng nhà kính là hiện tượng các khí trong khí quyển giữ nhiệt làm Trái Đất nóng lên. Hiện nay việc đốt nhiều nhiên liệu hóa thạch và chặt phá rừng làm lượng khí thải tăng cao, gây ra biến đổi khí hậu toàn cầu. Nhiệt độ tăng khiến băng tan ở hai cực và thời tiết ngày càng khắc nghiệt hơn. Do đó con người cần bảo vệ môi trường và giảm ô nhiễm để hạn chế các tác động xấu trong tương lai.',
            evaluation:
              'Nội dung dàn trải thành một đoạn văn dài, lặp lại câu chữ chung chung, không tách biệt rõ nguyên nhân – hậu quả – giải pháp và không làm nổi bật từ khóa trọng tâm nên khó dùng để ôn tập nhanh.',
            rating: 'Trung bình · Khó dùng để ôn tập nhanh',
            score: '5.5 / 10',
          },
          intermediate: {
            version: 'Prompt Cải tiến',
            prompt:
              '"Hãy tóm tắt bài đọc sau trong khoảng 200–300 từ. Chia bản tóm tắt thành 3 phần: (1) Ý chính, (2) Các luận điểm hỗ trợ/nguyên nhân, và (3) Kết luận/Giải pháp. Bài đọc: Hiệu ứng nhà kính và Biến đổi khí hậu toàn cầu"',
            aiOutput:
              '1. Ý chính:\nHiệu ứng nhà kính gia tăng do hoạt động của con người là nguyên nhân trực tiếp thúc đẩy biến đổi khí hậu toàn cầu, ảnh hưởng sâu rộng đến hệ sinh thái và đời sống.\n\n2. Nguyên nhân & luận điểm hỗ trợ:\n- Khí CO₂ và CH₄ tăng mạnh từ quá trình đốt than đá, dầu mỏ, khí đốt tự nhiên.\n- Phá rừng và đô thị hóa làm suy giảm khả năng hấp thụ carbon tự nhiên.\n- Hệ quả rõ rệt gồm nhiệt độ trung bình tăng, băng tan, nước biển dâng và thiên tai cực đoan.\n\n3. Kết luận & Giải pháp:\nCần giảm phát thải khí nhà kính, ưu tiên năng lượng tái tạo và nâng cao ý thức tiết kiệm năng lượng để phát triển bền vững.',
            evaluation:
              'Bố cục 3 phần rõ ràng, thông tin cô đọng và dễ đọc hơn hẳn bản cơ bản; tuy nhiên giọng điệu còn mang tính khái quát, chưa phân hóa cho sinh viên năm nhất và chưa có từ khóa hay đoạn tóm tắt siêu ngắn để ôn thi.',
            rating: 'Tốt · Đáp ứng chuẩn tóm tắt cơ bản',
            score: '7.8 / 10',
          },
          after: {
            version: 'Prompt Nâng cao',
            prompt:
              '"Bạn là một giáo sư chuyên ngành Khoa học Môi trường. Hãy đọc và tóm tắt bài nghiên cứu dưới đây cho sinh viên đại học năm nhất.\nYêu cầu:\n1. Trích xuất 3–5 từ khóa quan trọng nhất.\n2. Trình bày nội dung chính dạng bullet points, chia rõ: Nguyên nhân, Hậu quả, Giải pháp.\n3. Viết một đoạn tóm tắt siêu ngắn (dưới 50 từ) để ôn tập nhanh trước kỳ thi.\nBài đọc: Hiệu ứng nhà kính và Biến đổi khí hậu toàn cầu"',
            aiOutput:
              '• Từ khóa trọng tâm: Hiệu ứng nhà kính, Khí nhà kính (CO₂, CH₄), Bức xạ hồng ngoại, Biến đổi khí hậu, Phát thải ròng bằng 0 (Net Zero).\n\n• Nguyên nhân:\n- Đốt nhiên liệu hóa thạch trong giao thông và sản xuất công nghiệp.\n- Phá rừng quy mô lớn làm giảm khả năng hấp thụ CO₂ của sinh quyển.\n- Nông nghiệp và chất thải sinh hoạt giải phóng lượng lớn khí mêtan (CH₄).\n\n• Hậu quả:\n- Nhiệt độ trung bình toàn cầu tăng, phá vỡ cân bằng sinh thái.\n- Băng hai cực tan nhanh kéo theo nước biển dâng, đe dọa vùng ven biển.\n- Gia tăng thời tiết cực đoan (hạn hán, bão lũ), ảnh hưởng an ninh lương thực.\n\n• Giải pháp:\n- Chuyển dịch sang năng lượng tái tạo (mặt trời, gió), nâng cao hiệu suất năng lượng.\n- Phục hồi rừng tự nhiên và đẩy mạnh kinh tế tuần hoàn.\n- Thay đổi thói quen tiêu dùng bền vững ở cấp độ cá nhân và cộng đồng.\n\n• Tóm tắt ôn thi nhanh (42 từ):\nHiệu ứng nhà kính xảy ra khi khí CO₂, CH₄ giữ nhiệt trong khí quyển, khiến Trái Đất nóng lên do đốt nhiên liệu hóa thạch và phá rừng. Hậu quả là băng tan, thời tiết cực đoan; cần giảm phát thải và chuyển sang năng lượng sạch.',
            evaluation:
              'Phản hồi chuẩn giọng điệu sư phạm, dễ tiếp thu với sinh viên năm nhất, phân loại nguyên nhân – hậu quả – giải pháp mạch lạc, trích xuất đúng 5 từ khóa và có ngay thẻ tóm tắt 42 từ tối ưu cho ôn tập trước kỳ thi.',
            rating: 'Xuất sắc · Sẵn sàng học & ôn thi ngay',
            score: '9.8 / 10',
          },
        },
        {
          id: 'task-2',
          label: 'Tác vụ 02',
          topic: 'Giải thích khái niệm phức tạp',
          subject: 'Lập trình hướng đối tượng (Object-Oriented Programming – OOP)',
          techniques: ['Role Prompting', 'Real-world Analogy', 'Chain-of-Thought', 'Interactive Quiz'],
          before: {
            version: 'Prompt Ban đầu',
            prompt: '"Giải thích khái niệm Lập trình hướng đối tượng (OOP) là gì."',
            aiOutput:
              'Lập trình hướng đối tượng (OOP) là một mô hình lập trình dựa trên khái niệm "đối tượng", trong đó mỗi đối tượng chứa dữ liệu dưới dạng thuộc tính (attributes) và hành vi dưới dạng phương thức (methods). Các đối tượng được khởi tạo từ lớp (class). OOP gồm 4 đặc tính cơ bản là đóng gói (encapsulation), kế thừa (inheritance), đa hình (polymorphism) và trừu tượng (abstraction) giúp tổ chức mã nguồn theo hướng mô-đun hóa và tăng khả năng tái sử dụng.',
            evaluation:
              'Định nghĩa mang tính lý thuyết khô khan, dồn nhiều thuật ngữ chuyên ngành cùng lúc khiến người mới bắt đầu (đặc biệt sinh viên ngoài khối CNTT) rất khó hình dung bản chất.',
            rating: 'Yếu / Trung bình · Quá trừu tượng với người mới',
            score: '5.0 / 10',
          },
          intermediate: {
            version: 'Prompt Cải tiến',
            prompt:
              '"Hãy giải thích Lập trình hướng đối tượng (OOP) cho người mới bắt đầu học CNTT. Trình bày rõ 4 tính chất cốt lõi (Đóng gói, Kế thừa, Đa hình, Trừu tượng) và đưa ra ví dụ minh họa bằng code Python đơn giản."',
            aiOutput:
              '4 tính chất cốt lõi của OOP:\n1. Đóng gói: Gom dữ liệu và phương thức liên quan vào cùng một lớp, giới hạn truy cập trực tiếp từ bên ngoài.\n2. Kế thừa: Lớp con thừa hưởng thuộc tính và phương thức của lớp cha để tái sử dụng mã.\n3. Đa hình: Cùng một tên phương thức nhưng có hành vi khác nhau tùy thuộc vào đối tượng gọi nó.\n4. Trừu tượng: Ẩn chi tiết cài đặt phức tạp, chỉ hiển thị giao diện cần thiết cho người dùng.\n\nVí dụ Python:\nclass SinhVien:\n    def __init__(self, ten, msv):\n        self.ten = ten\n        self.msv = msv\n    def gioi_thieu(self):\n        return f"Tôi là {self.ten}, MSV: {self.msv}"',
            evaluation:
              'Đã hệ thống hóa đủ 4 tính chất cốt lõi và có mã nguồn Python minh họa, phù hợp với người đã biết lập trình cơ bản nhưng vẫn còn hơi hàn lâm với học sinh cấp 3 chưa từng viết code.',
            rating: 'Tốt · Phù hợp người có nền tảng CNTT',
            score: '7.6 / 10',
          },
          after: {
            version: 'Prompt Nâng cao',
            prompt:
              '"Hãy đóng vai một chuyên gia đào tạo lập trình tài năng. Mục tiêu của bạn là giải thích khái niệm Lập trình hướng đối tượng (OOP) cho học sinh cấp 3 chưa từng lập trình.\nHãy suy luận theo 4 bước:\n- Bước 1: Dùng ví dụ thực tế (bản thiết kế ngôi nhà / sản xuất ô tô) mô tả Class và Object.\n- Bước 2: Giải thích 4 tính chất (Đóng gói, Kế thừa, Đa hình, Trừu tượng) qua chính ví dụ Bước 1.\n- Bước 3: Nêu ngắn gọn lý do lập trình viên cần OOP.\n- Bước 4: Đưa ra 1 câu hỏi trắc nghiệm kiểm tra mức độ hiểu bài."',
            aiOutput:
              'Bước 1 — Bản vẽ & Ngôi nhà:\nHãy tưởng tượng Class là “bản thiết kế ngôi nhà” (quy định số phòng, vị trí cửa, màu sơn), còn Object là từng “ngôi nhà thực tế” được xây từ bản vẽ đó. Từ 1 bản vẽ, ta có thể xây hàng chục ngôi nhà khác nhau.\n\nBước 2 — 4 tính chất qua ví dụ ngôi nhà:\n- Đóng gói: Hệ thống dây điện được đi âm tường gọn gàng, chỉ để lộ công tắc an toàn bên ngoài.\n- Kế thừa: Mẫu “Biệt thự” kế thừa cấu trúc cơ bản của “Nhà ở” (mái, phòng, cửa) và chỉ bổ sung thêm sân vườn.\n- Đa hình: Cùng một hành động “mở cửa”, nhưng cửa gỗ thì đẩy vào còn cửa cuốn thì bấm điều khiển từ xa.\n- Trừu tượng: Bạn chỉ cần bật công tắc là đèn sáng mà không cần hiểu chi tiết dòng điện chạy thế nào bên trong.\n\nBước 3 — Vì sao cần OOP:\nGiúp chia nhỏ phần mềm lớn thành các khối độc lập như từng căn phòng trong ngôi nhà, dễ sửa chữa, mở rộng và tái sử dụng thay vì viết một đoạn mã dài rối rắm.\n\nBước 4 — Câu hỏi kiểm tra nhanh:\nNếu “Bản thiết kế xe đạp” là Class thì chiếc xe đạp màu xanh bạn đang đi thuộc khái niệm nào?\nA. Class   B. Object   C. Phương thức',
            evaluation:
              'Dẫn dắt trực quan từ hình ảnh đời sống quen thuộc sang bản chất kỹ thuật, giữ xuyên suốt một ẩn dụ thống nhất cho cả 4 tính chất và tạo tương tác tự kiểm tra hiểu bài ở cuối.',
            rating: 'Xuất sắc · Hiểu sâu bản chất từ lần đọc đầu',
            score: '9.8 / 10',
          },
        },
        {
          id: 'task-3',
          label: 'Tác vụ 03',
          topic: 'Tạo bộ câu hỏi ôn tập phân hóa',
          subject: 'Thâm hụt ngân sách và Nợ công (Kinh tế học vĩ mô)',
          techniques: ['Role Prompting', 'Bloom’s Taxonomy', 'Few-Shot Example', 'Distractor Constraint'],
          before: {
            version: 'Prompt Ban đầu',
            prompt: '"Tạo cho tôi 5 câu hỏi ôn tập về chủ đề Thâm hụt ngân sách và Nợ công."',
            aiOutput:
              '1. Thâm hụt ngân sách là gì?\n2. Nợ công là gì?\n3. Kể tên các nguồn thu chính của ngân sách nhà nước.\n4. Khi nào thì xảy ra tình trạng thâm hụt ngân sách?\n5. Nợ công có những tác động gì đối với nền kinh tế?',
            evaluation:
              'Câu hỏi quá đơn giản, chỉ dừng ở mức nhớ định nghĩa bề mặt, không có phương án trắc nghiệm, thiếu đáp án và chưa đủ chiều sâu để ôn thi đại học.',
            rating: 'Yếu · Chưa đủ chiều sâu để ôn thi đại học',
            score: '4.5 / 10',
          },
          intermediate: {
            version: 'Prompt Cải tiến',
            prompt:
              '"Hãy tạo 5 câu hỏi trắc nghiệm (4 lựa chọn A, B, C, D) và 2 câu hỏi tự luận về chủ đề Thâm hụt ngân sách và Nợ công trong Kinh tế học vĩ mô. Đính kèm đáp án ở cuối."',
            aiOutput:
              'Trắc nghiệm (trích minh họa):\nCâu 1: Thâm hụt ngân sách xảy ra khi nào?\nA. Thu > Chi   B. Chi > Thu   C. Thu = Chi   D. Xuất khẩu < Nhập khẩu\nCâu 2: Kênh tài trợ thâm hụt ngân sách phổ biến của Chính phủ là?\nA. Tăng thuế tiêu dùng ngay lập tức   B. Cắt giảm toàn bộ chi tiêu   C. Phát hành trái phiếu chính phủ   D. Đóng cửa thị trường vốn\n...\nTự luận:\n1. Phân biệt thâm hụt ngân sách và nợ công.\n2. Nêu nguyên nhân khiến nợ công gia tăng.\n\nĐáp án trắc nghiệm: 1-B, 2-C, 3-A, 4-D, 5-B.',
            evaluation:
              'Đã đa dạng dạng câu hỏi và có đáp án đối chiếu ở cuối, đáp ứng mức tự kiểm tra cơ bản nhưng chưa phân hóa bậc tư duy và thiếu lời giải thích cơ sở kinh tế.',
            rating: 'Khá · Đạt mức tự kiểm tra cơ bản',
            score: '7.5 / 10',
          },
          after: {
            version: 'Prompt Nâng cao',
            prompt:
              '"Bạn là một giảng viên Kinh tế học vĩ mô tại Đại học. Hãy tạo 5 câu trắc nghiệm theo 5 cấp độ tư duy Bloom (Nhớ, Hiểu, Áp dụng, Phân tích, Đánh giá) về chủ đề Thâm hụt ngân sách và Nợ công.\nMẫu định dạng (Few-Shot):\nCâu 1 [Cấp độ: Nhớ]: [Nội dung]\nA. ... B. ... C. ... D. ...\nĐáp án đúng: [Ký tự] | Giải thích: [Trích dẫn nguyên lý kinh tế liên quan]\nYêu cầu: Phương án nhiễu có tính logic để thử thách người học."',
            aiOutput:
              'Câu 1 [Cấp độ: Nhớ]: Thâm hụt ngân sách cơ cấu là gì?\nA. Thâm hụt phát sinh khi sản lượng thực tế ở mức tiềm năng   B. Thâm hụt do suy thoái kinh tế ngắn hạn   C. Tổng nợ nước ngoài cộng dồn   D. Chênh lệch cán cân thương mại\nĐáp án đúng: A | Giải thích: Khác với thâm hụt chu kỳ (do suy thoái), thâm hụt cơ cấu phản ánh chính sách tài khóa dài hạn ngay cả khi nền kinh tế toàn dụng nhân công.\n\nCâu 2 [Cấp độ: Áp dụng]: Nếu Chính phủ tăng vay nợ nội địa để bù đắp thâm hụt trong điều kiện tiết kiệm tư nhân không đổi, hiện tượng nào dễ xảy ra?\nA. Lãi suất thực giảm, đầu tư tư nhân tăng   B. Lãi suất thực tăng, đầu tư tư nhân giảm   C. Cung tiền tự động tăng gấp đôi   D. Tỷ giá hối đoái cố định vĩnh viễn\nĐáp án đúng: B | Giải thích: Theo hiệu ứng lấn át (Crowding-out Effect), việc Chính phủ vay nhiều làm giảm cung vốn khả dụng, đẩy lãi suất lên và thu hẹp đầu tư tư nhân.\n\nCâu 3 [Cấp độ: Phân tích & Đánh giá]: Vì sao gánh nặng nợ công bằng nội tệ dài hạn lại phụ thuộc nhiều vào mối quan hệ giữa lãi suất thực (r) và tốc độ tăng trưởng GDP (g)?\nA. Khi r < g, tỷ lệ nợ/GDP có xu hướng tự thu hẹp nếu ngân sách cơ bản cân bằng   B. Khi r > g, nợ công sẽ tự động biến mất   C. Tăng trưởng GDP không ảnh hưởng tới khả năng trả nợ   D. Lãi suất chỉ tác động đến thuế nhập khẩu\nĐáp án đúng: A | Giải thích: Dựa trên phương trình động thái nợ công, nếu tăng trưởng kinh tế (g) vượt chi phí lãi vay (r), mẫu số GDP mở rộng nhanh hơn lãi vay tích lũy giúp duy trì bền vững tài khóa.',
            evaluation:
              'Tuân thủ chính xác 100% mẫu định dạng Few-Shot, phân hóa rõ từ cấp độ Nhớ đến Đánh giá theo thang Bloom, các phương án nhiễu có tính phân loại cao và mỗi đáp án đều kèm giải thích gắn nguyên lý kinh tế vĩ mô.',
            rating: 'Xuất sắc · Chuẩn đề cương ôn thi chuyên sâu',
            score: '10 / 10',
          },
        },
      ],
    },
    originalFile: {
      label: 'Bài tập 02 — Báo cáo Viết Prompt hiệu quả cho tác vụ học tập',
      fileName: 'Bai03_VietPromptHieuQua.docx',
      url: './baitap/Bai03_VietPromptHieuQua.docx',
      format: 'DOCX',
    },
    evidence: [
      {
        src: './evidence/bai03/image2.png',
        title: 'Thực nghiệm ChatGPT — Role Prompting (Tác vụ 01)',
        caption: 'Ảnh chụp thực tế quá trình áp dụng vai trò Giáo sư Khoa học Môi trường để cấu trúc bản tóm tắt 8 phần mạch lạc.',
      },
      {
        src: './evidence/bai03/image1.png',
        title: 'Thực nghiệm ChatGPT — Giải thích khái niệm OOP (Tác vụ 02)',
        caption: 'Ảnh chụp phản hồi thực tế khi thử nghiệm prompt giải thích Lập trình hướng đối tượng trên ChatGPT.',
      },
    ],
  },

  // ==========================================================================
  // BÀI 03 — MỤC 3.4: TÌM KIẾM & ĐÁNH GIÁ THÔNG TIN HỌC THUẬT
  // ==========================================================================
  {
    id: 'bai-03',
    number: '03',
    sectionCode: 'MỤC 3.4',
    shortTitle: 'Tìm kiếm & đánh giá học thuật',
    title: 'Chiến lược tìm kiếm nâng cao và thẩm định 10 nguồn học thuật về AI trong dạy học Ngữ văn THPT',
    oneLineSummary:
      'Kết hợp linh hoạt 6 toán tử tìm kiếm nâng cao và bộ tiêu chí CRAAP / thang 25 điểm để thẩm định 10 công trình khoa học trong nước & quốc tế.',
    competency: 'Khai thác dữ liệu & Năng lực thông tin học thuật',
    tools: ['Google Scholar', 'Crossref / DOI', 'Toán tử nâng cao', 'Tiêu chí CRAAP'],
    objective:
      'Thu thập tối thiểu 10 nguồn học thuật đáng tin cậy (trong đó có ít nhất 5 bài báo khoa học có phản biện) về chủ đề “Ứng dụng công nghệ số và trí tuệ nhân tạo trong dạy học Ngữ văn ở trường THPT”, đánh giá độ tin cậy theo hệ thống tiêu chí minh bạch và trích dẫn.',
    processSteps: [
      {
        step: '01',
        title: 'Xác định từ khóa song ngữ & phạm vi nguồn',
        detail: 'Xây dựng bộ từ khóa Việt – Anh (“AI trong dạy học Ngữ văn”, “artificial intelligence in literature education”, “ICT integration in secondary education”) và khoanh vùng nguồn: Google Scholar, Tạp chí Giáo dục, HNUE Journal of Science, Bộ GD&ĐT.',
      },
      {
        step: '02',
        title: 'Triển khai truy vấn đa toán tử',
        detail: 'Phối hợp đồng thời "", site:, filetype:, intitle:, OR, - (loại trừ) và giới hạn năm xuất bản để loại bỏ blog không kiểm chứng và chỉ giữ lại bài báo học thuật có DOI.',
      },
      {
        step: '03',
        title: 'Thẩm định 10 tài liệu theo 5 tiêu chí (thang 25 điểm) & CRAAP',
        detail: 'Chấm điểm từng nguồn theo Tác giả, Cơ quan xuất bản, Phương pháp nghiên cứu, Trích dẫn/DOI và Tính cập nhật; xếp hạng A (22–25đ) và B (18–21đ).',
      },
      {
        step: '04',
        title: 'Tổng hợp tri thức & chuẩn hóa thư mục',
        detail: 'Đối chiếu chéo giữa nghiên cứu quốc tế (Godoy 2023, Msambwa et al. 2024, Juvonen & Nilsberth 2021) với bối cảnh Việt Nam (Đặng Thị Ngọc Lan & Lã Phương Thúy 2026) để đề xuất 4 định hướng sư phạm.',
      },
    ],
    deepAnalysis: {
      title: 'Phân tích chiến lược tìm kiếm, lọc nhiễu và giới hạn học thuật',
      intro:
        'Kết quả tìm kiếm thô trên Google cho từ khóa "AI trong dạy học Ngữ văn" trả về hàng triệu trang, phần lớn là tin tức quảng bá hoặc bài đăng mạng xã hội thiếu chứng cứ thực nghiệm. Chiến lược tìm kiếm đa toán tử giúp thu hẹp tập kết quả xuống đúng các công trình có phản biện.',
      insights: [
        {
          heading: 'Kỹ thuật lọc nhiễu đa tầng',
          body: 'Kết hợp dấu ngoặc kép "" để khóa cụm thuật ngữ chuyên ngành, site:.edu.vn / site:doi.org để neo tên miền học thuật, filetype:pdf để lấy toàn văn bài báo, và toán tử loại trừ -quangcao -blog -facebook nhằm loại bỏ hoàn toàn nguồn thương mại.',
        },
        {
          heading: 'Phân tách giá trị nguồn Chính sách vs. Thực nghiệm',
          body: 'Văn bản Chương trình GDPT 2018 của Bộ GD&ĐT (24/25đ) có thẩm quyền cao nhất về mục tiêu giáo dục nhưng không cung cấp dữ liệu thực nghiệm về AI. Ngược lại, nghiên cứu tổng quan 54 công trình của Msambwa et al. (2024) và khảo sát 55 GV + 156 HS của Trần Ho (2025) cung cấp bằng chứng định lượng, cần kết hợp chéo để không suy luận vượt căn cứ.',
        },
        {
          heading: 'Góc nhìn chuyên ngành Sư phạm Ngữ văn',
          body: 'Nghiên cứu của Juvonen & Nilsberth (2021) cảnh báo tài nguyên số giúp tra cứu khái niệm nhanh nhưng chưa tự động tạo nên chiều sâu cảm thụ văn học. Điều này khẳng định vai trò không thể thay thế của giáo viên Ngữ văn trong việc dẫn dắt học sinh đối thoại với văn bản gốc.',
        },
      ],
    },
    interactiveData: {
      operatorsUsed: ['""', 'site:', 'filetype:', 'intitle:', 'OR', '-'],
      searchQueries: [
        {
          label: 'Truy vấn 1 — Bài báo khoa học Việt Nam về học liệu AI môn Ngữ văn',
          operators: ['site:', '""', 'OR', 'filetype:'],
          query: 'site:tapchigiaoduc.edu.vn OR site:hnue.edu.vn "dạy học Ngữ văn" ("trí tuệ nhân tạo" OR "học liệu điện tử") filetype:pdf',
          purpose: 'Khoanh vùng trực tiếp 2 tạp chí sư phạm uy tín hàng đầu Việt Nam và lấy bản PDF toàn văn.',
        },
        {
          label: 'Truy vấn 2 — Văn bản chính thức chương trình GDPT 2018 (Bộ GD&ĐT)',
          operators: ['site:', 'intitle:', 'filetype:', '-'],
          query: 'site:moet.gov.vn intitle:"Chương trình giáo dục phổ thông" "Ngữ văn" filetype:pdf -tuyensinh -thongbao',
          purpose: 'Truy xuất văn bản pháp quy gốc từ cổng thông tin Bộ GD&ĐT, loại bỏ tin tuyển sinh/thông báo.',
        },
        {
          label: 'Truy vấn 3 — Nghiên cứu quốc tế có phản biện về công nghệ số trong dạy học Văn',
          operators: ['""', 'intitle:', 'OR', 'site:', '-'],
          query: 'intitle:("literature" OR "L1") ("digital technologies" OR "artificial intelligence") "secondary education" (site:sciencedirect.com OR site:doi.org) -blog -course',
          purpose: 'Tìm các bài tổng quan hệ thống (SLR) và nghiên cứu thực địa quốc tế có mã DOI xác thực.',
        },
      ],
      sources: [
        {
          id: 1,
          citation: 'Bộ Giáo dục và Đào tạo (2018)',
          title: 'Chương trình giáo dục phổ thông: Chương trình tổng thể',
          venue: 'Bộ GD&ĐT (moet.gov.vn)',
          method: 'Văn bản chính sách chính thức',
          craap: { C: 4, R: 5, A1: 5, A2: 5, P: 5 },
          score: 24,
          grade: 'A',
          doi: 'moet.gov.vn/.../chuong-trinh-tong-the-ctgdpt-2018.pdf',
        },
        {
          id: 2,
          citation: 'Phạm Thị Thu Hương & cs. (2026)',
          title: 'Tổng quan nghiên cứu về tích hợp phát triển năng lực số trong dạy học đọc hiểu văn bản văn học ở trường phổ thông',
          venue: 'Tạp chí Giáo dục',
          method: 'Tổng quan hệ thống 35 công trình',
          craap: { C: 5, R: 5, A1: 4, A2: 5, P: 4 },
          score: 23,
          grade: 'A',
          doi: 'tcgd.tapchigiaoduc.edu.vn/article/view/6826',
        },
        {
          id: 3,
          citation: 'Msambwa, Kangwa & Cai (2024)',
          title: 'Integration of ICT in secondary education for better learning: A systematic literature review',
          venue: 'Social Sciences & Humanities Open',
          method: 'Tổng quan hệ thống 54 công trình',
          craap: { C: 5, R: 4, A1: 5, A2: 5, P: 4 },
          score: 23,
          grade: 'A',
          doi: '10.1016/j.ssaho.2024.101203',
        },
        {
          id: 4,
          citation: 'Đặng Thị Ngọc Lan & Lã Phương Thúy (2026)',
          title: 'Sử dụng công cụ AI để thiết kế học liệu điện tử trong dạy học Ngữ văn ở trường phổ thông',
          venue: 'Tạp chí Giáo dục, 26(ĐB2)',
          method: 'Nghiên cứu lí thuyết & quy trình thiết kế',
          craap: { C: 5, R: 5, A1: 4, A2: 4, P: 4 },
          score: 22,
          grade: 'A',
          doi: 'tcgd.tapchigiaoduc.edu.vn/article/view/5880',
        },
        {
          id: 5,
          citation: 'Nguyễn Thị Dung & Nguyễn Thị Hiên (2026)',
          title: 'Integrating digital technology into literature teaching to foster critical and creative thinking',
          venue: 'HNUE Journal of Science, 71(1)',
          method: 'Nghiên cứu tích hợp công nghệ Ngữ văn',
          craap: { C: 5, R: 5, A1: 4, A2: 4, P: 4 },
          score: 22,
          grade: 'A',
          doi: '10.18173/2354-1075.2026-0004',
        },
        {
          id: 6,
          citation: 'Trần Ho (2025)',
          title: 'Lớp học đảo ngược trong dạy học đọc hiểu Ngữ văn THPT tại Việt Nam',
          venue: 'Philippine Social Science Journal',
          method: 'Nghiên cứu hỗn hợp (55 GV, 156 HS)',
          craap: { C: 5, R: 5, A1: 4, A2: 4, P: 4 },
          score: 22,
          grade: 'A',
          doi: 'Peer-reviewed Mixed-Methods Study',
        },
        {
          id: 7,
          citation: 'Juvonen & Nilsberth (2021)',
          title: 'Students’ work with literary concepts in digitally rich L1 classrooms',
          venue: 'L1-Educational Studies in Language & Literature',
          method: 'Phân tích tương tác lớp học đa phương thức',
          craap: { C: 4, R: 5, A1: 4, A2: 5, P: 4 },
          score: 22,
          grade: 'A',
          doi: '10.17239/L1ESLL-2021.21.01.18',
        },
        {
          id: 8,
          citation: 'Godoy, L.F. (2023)',
          title: 'Integration of digital technologies in language and literature classes',
          venue: 'Didáctica. Lengua y Literatura',
          method: 'Nghiên cứu thực địa, phân loại thực hành',
          craap: { C: 4, R: 4, A1: 4, A2: 5, P: 4 },
          score: 21,
          grade: 'B',
          doi: '10.5209/dill.83010',
        },
        {
          id: 9,
          citation: 'Trần Hoài Phương & Phạm Lê Thục Anh (2025)',
          title: 'AI application for learning experience personalisation in teaching Vietnamese Literature',
          venue: 'HNUE Journal of Science',
          method: 'Nghiên cứu trường hợp cá nhân hóa học tập',
          craap: { C: 5, R: 5, A1: 4, A2: 4, P: 3 },
          score: 21,
          grade: 'B',
          doi: '10.18173/2354-1075.2025-0088',
        },
        {
          id: 10,
          citation: 'Ngô, H.T. (2019)',
          title: 'An information literacy teaching model for Vietnam’s schools',
          venue: 'Global Knowledge, Memory and Communication',
          method: 'Nghiên cứu mô hình dạy năng lực thông tin',
          craap: { C: 3, R: 4, A1: 4, A2: 5, P: 4 },
          score: 20,
          grade: 'B',
          doi: '10.1108/GKMC-05-2018-0047',
        },
      ],
      harvardReferences: [
        'Bộ Giáo dục và Đào tạo (2018) Chương trình giáo dục phổ thông: Chương trình tổng thể. Hà Nội: Bộ GD&ĐT. Available at: https://moet.gov.vn/content/tintuc/Lists/News/Attachments/8421/chuong-trinh-tong-the-ctgdpt-2018.pdf',
        'Đặng Thị Ngọc Lan và Lã Phương Thúy (2026) ‘Sử dụng công cụ AI để thiết kế học liệu điện tử trong dạy học Ngữ văn ở trường phổ thông’, Tạp chí Giáo dục, 26(đặc biệt 2), tr. 190–195.',
        'Godoy, L.F. (2023) ‘Integration of digital technologies in language and literature classes: Categorization based on literacy practices in secondary education’, Didáctica. Lengua y Literatura. DOI: 10.5209/dill.83010.',
        'Juvonen, R. and Nilsberth, M. (2021) ‘Students’ work with literary concepts in digitally rich L1 classrooms’, L1-Educational Studies in Language and Literature, 21(1), pp. 1–31. DOI: 10.17239/L1ESLL-2021.21.01.18.',
        'Msambwa, M.M., Kangwa, D. and Cai, L. (2024) ‘Integration of ICT in secondary education for better learning: A systematic literature review’, Social Sciences & Humanities Open, 10, 101203. DOI: 10.1016/j.ssaho.2024.101203.',
        'Ngô, H.T. (2019) ‘An information literacy teaching model for Vietnam’s schools’, Global Knowledge, Memory and Communication, 68(3), pp. 191–206. DOI: 10.1108/GKMC-05-2018-0047.',
        'Nguyễn Thị Dung and Nguyễn Thị Hiên (2026) ‘Integrating digital technology into literature teaching to foster critical and creative thinking in high school students’, HNUE Journal of Science, 71(1), pp. 39–49. DOI: 10.18173/2354-1075.2026-0004.',
        'Phạm Thị Thu Hương, Nguyễn Thị Tuyết Anh and Phan Thị Hồng Xuân (2026) ‘Tổng quan nghiên cứu về tích hợp phát triển năng lực số trong dạy học đọc hiểu văn bản văn học ở trường phổ thông’, Tạp chí Giáo dục.',
        'Trần Ho (2025) ‘Flipped classroom in teaching literature reading comprehension at Vietnamese high schools’, Philippine Social Science Journal.',
        'Trần Hoài Phương and Phạm Lê Thục Anh (2025) ‘AI application for learning experience personalisation in teaching Vietnamese Literature in secondary grades: A case study’, HNUE Journal of Science. DOI: 10.18173/2354-1075.2025-0088.',
      ],
    },
    originalFile: {
      label: 'Bài tập 03 — Báo cáo Tìm kiếm & đánh giá thông tin học thuật',
      fileName: 'Bai02_TimKiemVaDanhGiaThongTinHocThuat.docx',
      url: './baitap/Bai02_TimKiemVaDanhGiaThongTinHocThuat.docx',
      format: 'DOCX',
    },
    evidence: [],
  },

  // ==========================================================================
  // BÀI 04 — MỤC 4.4: CÔNG CỤ HỢP TÁC TRỰC TUYẾN CHO DỰ ÁN NHÓM
  // ==========================================================================
  {
    id: 'bai-04',
    number: '04',
    sectionCode: 'MỤC 4.4',
    shortTitle: 'Hợp tác trực tuyến dự án nhóm',
    title: 'Điều phối dự án nhóm “Giáo dục cảm xúc & Hành vi học đường THPT” bằng hệ sinh thái Google Workspace',
    oneLineSummary:
      'Vận hành quy trình 07 ngày kết hợp Google Docs, Google Drive và Google Chat với phân quyền truy cập, bình luận giải quyết xung đột và kiểm soát lịch sử phiên bản.',
    competency: 'Giao tiếp & Hợp tác trong môi trường số',
    tools: ['Google Docs', 'Google Drive', 'Google Chat · Meet', 'Quy trình 7 ngày'],
    objective:
      'Ứng dụng đồng bộ 3 nhóm công cụ hợp tác trực tuyến trong 07 ngày để hoàn thiện dự án nhóm “Ảnh hưởng của giáo dục cảm xúc đến hành vi học đường của học sinh THPT”, đảm nhận vai trò phụ trách tìm kiếm tài liệu và viết nội dung cốt lõi.',
    processSteps: [
      {
        step: '01',
        title: 'Khởi động & phân công trên Google Chat',
        detail: 'Thống nhất phạm vi nghiên cứu SEL (Social and Emotional Learning), mốc bàn giao từng ngày và kênh trao đổi tập trung.',
      },
      {
        step: '02',
        title: 'Chuẩn hóa kho học liệu phân quyền trên Google Drive',
        detail: 'Xây dựng cấu trúc 5 thư mục chuẩn (01. Tài liệu tham khảo → Sản phẩm hoàn thiện) và thiết lập phân quyền Xem / Nhận xét / Chỉnh sửa theo vai trò.',
      },
      {
        step: '03',
        title: 'Đồng soạn thảo & phản biện trên Google Docs',
        detail: 'Sử dụng chế độ Suggesting (Đề xuất), Comment Tagging (@thành viên) và Version History để truy vết minh bạch đóng góp cá nhân.',
      },
      {
        step: '04',
        title: 'Nghiệm thu, đối chiếu trích dẫn & bàn giao',
        detail: 'Chuẩn hóa tài liệu tham khảo (Durlak et al. 2011, Taylor et al. 2017, Cipriano et al. 2023) và bàn giao đường dẫn sản phẩm hoàn thiện.',
      },
    ],
    deepAnalysis: {
      title: 'Tối ưu hóa quy trình làm việc nhóm & Khai thác tính năng nâng cao',
      advancedFeatures: [
        {
          tool: 'Google Docs',
          feature: 'Version History + Suggesting Mode + Threaded Comments',
          optimization:
            'Loại bỏ hoàn toàn lỗi gửi nhiều tệp Word rời rạc. Mọi chỉnh sửa câu chữ giữa các thành viên đều qua chế độ Đề xuất để giữ thống nhất văn phong, và Lịch sử phiên bản làm bằng chứng định lượng đóng góp cá nhân.',
        },
        {
          tool: 'Google Drive',
          feature: 'Cây thư mục chuẩn 5 nhánh + Phân quyền theo vai trò (RBAC)',
          optimization:
            'Phân tách rõ "01. Tài liệu tham khảo" (chỉ đọc đối với thành viên khác để tránh xóa nhầm) với "Nội dung cá nhân" và "Sản phẩm hoàn thiện", đảm bảo tính toàn vẹn dữ liệu suốt 7 ngày.',
        },
        {
          tool: 'Google Chat',
          feature: 'Trao đổi tập trung gắn Deep-Link tài liệu + Nhắc mốc tiến độ',
          optimization:
            'Giảm phân tán thông tin đa nền tảng; mỗi cập nhật tiến độ đều đính kèm trực tiếp link Google Docs giúp thành viên mở đúng đoạn cần góp ý.',
        },
      ],
      challengesSolved: [
        {
          challenge: 'Nhiễu nguồn tài liệu về giáo dục cảm xúc (nhiều bài viết phổ thông thiếu căn cứ)',
          solution: 'Ưu tiên các phân tích tổng hợp (meta-analysis) công bố trên tạp chí Child Development (Durlak 2011, Taylor 2017, Cipriano 2023).',
        },
        {
          challenge: 'Khác biệt cách diễn đạt & xung đột chỉnh sửa khi nhiều người cùng viết',
          solution: 'Thống nhất quy tắc dùng Comment trên Google Docs trước khi sửa lớn và chốt phương án trên Google Chat.',
        },
        {
          challenge: 'Áp lực cân đối thời gian giữa tìm tài liệu, viết bài và biên tập',
          solution: 'Chia nhỏ thành lộ trình 7 ngày, hoàn tất từng đầu mục và lưu trữ ngay lập tức.',
        },
      ],
    },
    interactiveData: {
      projectTopic: 'Ảnh hưởng của giáo dục cảm xúc đến hành vi học đường của học sinh THPT',
      personalRole: 'Phụ trách tìm kiếm tài liệu học thuật & xây dựng nội dung cơ sở lý luận',
      timeline: [
        { day: 'Ngày 01', phase: 'Khởi động', tool: 'Google Chat', task: 'Tiếp nhận nhiệm vụ, xác định phạm vi nội dung và thống nhất kế hoạch 7 ngày cùng nhóm.', status: 'Hoàn thành' },
        { day: 'Ngày 02', phase: 'Tra cứu', tool: 'Google Drive', task: 'Tìm kiếm công trình khoa học về giáo dục cảm xúc (SEL) và hành vi học đường THPT.', status: 'Hoàn thành' },
        { day: 'Ngày 03', phase: 'Phân loại', tool: 'Google Drive', task: 'Sàng lọc nguồn tin cậy, phân loại vào 5 thư mục chuẩn trên Drive để cả nhóm tra cứu.', status: 'Hoàn thành' },
        { day: 'Ngày 04', phase: 'Soạn thảo', tool: 'Google Docs', task: 'Trực tiếp viết phần cơ sở lý luận và vai trò của giáo dục cảm xúc trên tài liệu chung.', status: 'Hoàn thành' },
        { day: 'Ngày 05', phase: 'Phản biện', tool: 'Google Chat · Docs', task: 'Chia sẻ bản thảo, tiếp nhận nhận xét qua Comment và trao đổi thống nhất chỉnh sửa.', status: 'Hoàn thành' },
        { day: 'Ngày 06', phase: 'Hoàn thiện', tool: 'Google Docs', task: 'Rà soát logic lập luận, bổ sung trích dẫn khoa học và kiểm tra Version History.', status: 'Hoàn thành' },
        { day: 'Ngày 07', phase: 'Bàn giao', tool: 'Google Drive · Chat', task: 'Kiểm tra đặt tên tệp, đồng bộ vào thư mục Sản phẩm hoàn thiện và báo cáo hoàn tất.', status: 'Hoàn thành' },
      ],
      driveStructure: [
        'Dự án giáo dục cảm xúc THPT/',
        '├── 01. Tài liệu tham khảo/ (Durlak 2011, Taylor 2017, Cipriano 2023)',
        '├── 02. Nội dung cá nhân phụ trách/ (Cơ sở lý luận SEL — Ngô Hà Giang)',
        '├── 03. Hình ảnh minh chứng/',
        '├── 04. Tài liệu nhóm/',
        '└── 05. Sản phẩm hoàn thiện/',
      ],
      references: [
        'Durlak, J. A., Weissberg, R. P., Dymnicki, A., Taylor, R. D., & Schellinger, K. B. (2011). The impact of enhancing students’ social and emotional learning: A meta-analysis of school-based universal interventions. Child Development, 82(1), 405–432.',
        'Taylor, R. D., Oberle, E., Durlak, J. A., & Weissberg, R. P. (2017). Promoting positive youth development through school-based SEL interventions: A meta-analysis of follow-up effects. Child Development, 88(4), 1156–1171.',
        'Cipriano, C., et al. (2023). The state of evidence for social and emotional learning: A contemporary meta-analysis. Child Development, 94(5), 1181–1204.',
      ],
    },
    originalFile: {
      label: 'Bài tập 04 — Báo cáo Công cụ hợp tác trực tuyến dự án nhóm',
      fileName: 'Bai04_GiaoTiepVaHopTacTrucTuyen.docx',
      url: './baitap/Bai04_GiaoTiepVaHopTacTrucTuyen.docx',
      format: 'DOCX',
    },
    evidence: [
      {
        src: './evidence/bai04/docs.png',
        title: 'Quá trình cộng tác trực tuyến trên Google Docs',
        caption: 'Giao diện phân chia các thẻ trong tài liệu chung của nhóm: Nhiệm vụ, Các Prompt sử dụng, Kịch bản, Tác giả & tác phẩm và Nội dung phụ trách.',
      },
      {
        src: './evidence/bai04/drive.png',
        title: 'Hệ thống lưu trữ và phân loại thư mục trên Google Drive',
        caption: 'Cấu trúc thư mục lưu trữ hình ảnh, nội dung khái niệm và tài liệu tham khảo nước ngoài đã chia sẻ quyền truy cập cho nhóm.',
      },
      {
        src: './evidence/bai04/meet.png',
        title: 'Trao đổi và họp nhóm trực tuyến qua Google Meet',
        caption: 'Liên kết cuộc họp Google Meet và thư mục Drive ghim đầu nhóm VNU1001 QHS1_NHÓM 19 để thống nhất tiến độ và nội dung.',
      },
      {
        src: './evidence/bai04/image1.png',
        title: 'Xác thực tài khoản Google Workspace cá nhân',
        caption: 'Tài khoản ngohagiang07@gmail.com được sử dụng đồng bộ xuyên suốt trên Google Docs, Google Drive, Google Chat và Google Meet trong 7 ngày thực hiện dự án.',
      },
    ],
  },

  // ==========================================================================
  // BÀI 05 — MỤC 5.4: SỬ DỤNG AI TẠO SINH SÁNG TẠO NỘI DUNG SỐ
  // ==========================================================================
  {
    id: 'bai-05',
    number: '05',
    sectionCode: 'MỤC 5.4',
    shortTitle: 'Sáng tạo nội dung với AI',
    title: 'Sản xuất Infographic “Sống xanh – Bắt đầu từ những điều nhỏ nhất” bằng chuỗi 3 công cụ AI tạo sinh',
    oneLineSummary:
      'Phối hợp đa mô hình ChatGPT (nội dung) + DALL·E (minh họa) + Canva AI (bố cục) kết hợp biên tập con người để tạo sản phẩm truyền thông môi trường hoàn chỉnh.',
    competency: 'Sáng tạo nội dung số đa phương tiện cùng AI tạo sinh',
    tools: ['ChatGPT', 'DALL·E', 'Canva AI', 'Biên tập con người'],
    objective:
      'Thiết kế một sản phẩm Infographic hoàn thiện mang thông điệp “Sống xanh – Bắt đầu từ những điều nhỏ nhất” hướng đến học sinh, sinh viên bằng cách tận dụng thế mạnh bổ trợ của 3 công cụ AI tạo sinh và khẳng định dấu ấn sáng tạo của con người trong khâu biên tập.',
    processSteps: [
      {
        step: '01',
        title: 'Khởi tạo thông điệp & cấu trúc chữ (ChatGPT)',
        detail: 'Gán vai Chuyên gia truyền thông môi trường để đề xuất 5 hành động thiết thực và khẩu hiệu trung tâm, sau đó biên tập rút gọn câu chữ cho phù hợp mật độ đọc lướt của Infographic.',
      },
      {
        step: '02',
        title: 'Tạo hình minh họa vector tối giản (DALL·E)',
        detail: 'Viết prompt tiếng Anh đặc tả phong cách Minimalist flat vector, bảng màu xanh – trắng, no text, high resolution; sàng lọc và loại bỏ các bản tạo lỗi bố cục.',
      },
      {
        step: '03',
        title: 'Dựng bố cục & hoàn thiện thị giác (Canva AI)',
        detail: 'Tích hợp nội dung từ ChatGPT và hình ảnh trung tâm vào bố cục đề xuất bởi Canva AI, căn chỉnh thủ công tỷ lệ chữ, khoảng trắng và biểu tượng.',
      },
      {
        step: '04',
        title: 'Kiểm duyệt đạo đức, bản quyền & thẩm mỹ (Human-in-the-Loop)',
        detail: 'Kiểm chứng tính chính xác thông điệp, đảm bảo minh bạch việc sử dụng AI và hoàn thiện sản phẩm mang bản sắc cá nhân.',
      },
    ],
    deepAnalysis: {
      title: 'Phân tích hệ sinh thái đa công cụ AI & Vai trò chủ thể của con người',
      intro:
        'Thay vì kỳ vọng một công cụ AI duy nhất giải quyết trọn vẹn mọi khâu (vốn thường dẫn tới hình ảnh đẹp nhưng chữ lỗi, hoặc chữ hay nhưng bố cục rời rạc), dự án áp dụng kiến trúc chuỗi sản xuất đa mô hình (Multi-AI Pipeline) với con người đóng vai trò Giám đốc sáng tạo (Creative Director).',
      toolComparison: [
        {
          tool: 'ChatGPT',
          role: 'Biên tập nội dung & khẩu hiệu',
          strength: 'Ý tưởng phong phú, cấu trúc thông điệp nhanh theo đối tượng',
          limit: 'Câu chữ đôi khi dài dòng, chung chung, cần xác minh thông tin',
          humanEdit: 'Rút gọn câu chữ cô đọng, điều chỉnh giọng văn gần gũi với học sinh – sinh viên',
        },
        {
          tool: 'DALL·E',
          role: 'Tạo hình minh họa trung tâm',
          strength: 'Phong cách flat vector hiện đại, màu sắc tươi sáng, không trùng ảnh stock',
          limit: 'Dễ phát sinh chi tiết thừa hoặc chữ lỗi nếu không khóa "no text"',
          humanEdit: 'Sàng lọc nhiều phiên bản, chọn hình hài hòa nhất với thông điệp 3R (Reduce-Reuse-Recycle)',
        },
        {
          tool: 'Canva AI',
          role: 'Thiết kế bố cục & hoàn thiện',
          strength: 'Gợi ý phân cấp thị giác nhanh, đồng bộ icon và lưới trình bày',
          limit: 'Khoảng cách chữ và điểm nhấn thị giác đôi khi chưa cân đối',
          humanEdit: 'Tinh chỉnh thủ công typography, căn lề lưới và tích hợp chặt chữ – hình',
        },
      ],
      ethicsChecklist: [
        'Bản quyền: Kiểm tra điều khoản sử dụng hình ảnh AI, không sao chép trái phép tác phẩm gốc.',
        'Minh bạch: Công khai rõ 3 công cụ AI đã tham gia hỗ trợ trong quá trình sản xuất.',
        'Trách nhiệm: Người thực hiện chịu trách nhiệm cuối cùng về tính chính xác và giá trị giáo dục của thông điệp.',
      ],
    },
    interactiveData: {
      productTitle: 'Sống xanh — Bắt đầu từ những điều nhỏ nhất',
      slogan: '“Mỗi hành động nhỏ hôm nay đều góp phần tạo nên một tương lai xanh hơn.”',
      targetAudience: 'Học sinh, sinh viên & giới trẻ',
      fiveActions: [
        { num: '01', title: 'Hạn chế nhựa dùng một lần', desc: 'Ưu tiên túi vải, hộp tái sử dụng thay cho túi nilon và ống hút nhựa.' },
        { num: '02', title: 'Mang bình nước cá nhân', desc: 'Giảm hàng trăm chai nhựa thải ra môi trường mỗi năm học.' },
        { num: '03', title: 'Tiết kiệm điện và nước', desc: 'Tắt thiết bị khi rời phòng, tận dụng ánh sáng tự nhiên trong lớp học.' },
        { num: '04', title: 'Phân loại rác tại nguồn', desc: 'Tách rác hữu cơ, rác tái chế và rác còn lại đúng quy chuẩn 3R.' },
        { num: '05', title: 'Trồng & chăm sóc cây xanh', desc: 'Lan tỏa không gian xanh ngay tại góc học tập, ký túc xá và trường học.' },
      ],
      prompts: [
        {
          tool: 'ChatGPT',
          prompt:
            'Bạn hãy đóng vai một chuyên gia truyền thông môi trường. Hãy xây dựng nội dung cho một infographic có chủ đề Sống xanh – Bắt đầu từ những điều nhỏ nhất. Đối tượng hướng đến là học sinh, sinh viên. Nội dung cần ngắn gọn, dễ hiểu, có tiêu đề thu hút, 5 hành động thiết thực để bảo vệ môi trường và một thông điệp kết thúc ý nghĩa.',
        },
        {
          tool: 'DALL·E',
          prompt:
            'Create a modern environmental awareness illustration for an infographic. A beautiful green Earth surrounded by green leaves, trees, recycling symbols, reusable water bottles, bicycles and young people planting trees. Minimalist flat vector illustration, fresh green and white color palette, clean composition, friendly educational style, no text, high resolution.',
        },
        {
          tool: 'Canva AI',
          prompt:
            'Thiết kế một infographic tuyên truyền bảo vệ môi trường với chủ đề Sống xanh – Bắt đầu từ những điều nhỏ nhất. Phong cách hiện đại, tối giản, sử dụng màu xanh lá cây và trắng làm chủ đạo. Bố cục rõ ràng, có tiêu đề lớn, hình minh họa Trái Đất ở trung tâm và 5 hành động bảo vệ môi trường được trình bày bằng các biểu tượng trực quan.',
        },
      ],
    },
    posterImage: {
      src: './evidence/bai05/image1.jpeg',
      title: 'Minh họa sản phẩm “Reduce + Reuse + Recycle for a Happier Earth”',
      caption: 'Hình ảnh thị giác chủ đạo tông xanh – trắng được tích hợp trong Infographic Sống xanh.',
    },
    originalFile: {
      label: 'Bài tập 05 — Báo cáo Sáng tạo nội dung số với AI tạo sinh',
      fileName: 'Bai05_SangTaoNoiDungSoVoiAI.docx',
      url: './baitap/Bai05_SangTaoNoiDungSoVoiAI.docx',
      format: 'DOCX',
    },
    evidence: [],
  },

  // ==========================================================================
  // BÀI 06 — MỤC 6.4: SỬ DỤNG AI CÓ TRÁCH NHIỆM TRONG HỌC TẬP & NGHIÊN CỨU
  // ==========================================================================
  {
    id: 'bai-06',
    number: '06',
    sectionCode: 'MỤC 6.4',
    shortTitle: 'AI có trách nhiệm & Liêm chính',
    title: 'Nghiên cứu chính sách AI Trường ĐH Giáo dục – ĐHQGHN và Bộ 7 nguyên tắc cá nhân của sinh viên Sư phạm Ngữ văn',
    oneLineSummary:
      'Gắn kết Khung năng lực AI 4 tầng (VNU-UED) với thực hành 3 prompt dạy học thơ THPT, phân tích thách thức đạo đức và xây dựng Bộ 7 nguyên tắc sử dụng AI có trách nhiệm.',
    competency: 'An toàn số, Đạo đức AI & Liêm chính học thuật',
    tools: ['Chính sách AI ĐH Giáo dục', 'Khung năng lực AI 4 tầng', 'Bộ 7 nguyên tắc cá nhân', 'Khung EVERY'],
    objective:
      'Nghiên cứu định hướng và Khung năng lực AI 4 tầng của Trường Đại học Giáo dục – ĐHQGHN, thực hành ứng dụng AI có kiểm chứng cho nhiệm vụ thiết kế bài dạy Ngữ văn THPT, từ đó xây dựng Bộ 7 nguyên tắc cá nhân và đề xuất giải pháp ứng phó các thách thức đạo đức AI.',
    processSteps: [
      {
        step: '01',
        title: 'Nghiên cứu chính sách & Khung năng lực AI 4 tầng (VNU-UED)',
        detail: 'Phân tích văn bản hướng dẫn sử dụng AI có trách nhiệm và mô hình 4 tầng năng lực AI (Nền tảng → Chuyên môn → Nghiên cứu & Sáng tạo → Phản biện & Đạo đức) áp dụng cho sinh viên Sư phạm Ngữ văn.',
      },
      {
        step: '02',
        title: 'Thực hành 3 Prompt dạy học Ngữ văn THPT có kiểm chứng',
        detail: 'Thực hiện chuỗi 3 prompt (Tìm ý tưởng → Thiết kế hoạt động “Đối thoại với AI để khám phá thơ” lớp 10 → Phản biện hạn chế của AI trong đọc hiểu thơ) và tự biên tập toàn bộ đầu ra theo GDPT 2018.',
      },
      {
        step: '03',
        title: 'Phân định ranh giới Hỗ trợ hợp lý vs. Gian lận học thuật',
        detail: 'Thiết lập tiêu chí phân biệt rõ ràng dựa trên 3 trục: Mục đích học tập, Mức độ can thiệp tư duy và Tính minh bạch khi khai báo.',
      },
      {
        step: '04',
        title: 'Xây dựng Bộ 7 Nguyên tắc cá nhân & Tuyên bố minh bạch AI',
        detail: 'Hoàn thiện 7 nguyên tắc hành động, khung 5 Nên làm / 5 Cần tránh và mẫu Tuyên bố sử dụng AI chuẩn học thuật.',
      },
    ],
    deepAnalysis: {
      title: 'Phân tích 4 thách thức đạo đức AI cốt lõi & Giải pháp hành động cụ thể',
      challenges: [
        {
          id: 'hallucination',
          title: 'Ảo giác AI & Diễn giải sai văn bản văn học',
          risk: 'AI có thể bịa đặt tài liệu tham khảo không tồn tại, trích sai câu thơ hoặc áp đặt một cách hiểu phẳng lì làm mất tính đa nghĩa của tác phẩm nghệ thuật.',
          solution: 'Áp dụng quy trình kiểm chứng 3 lớp: Đối chiếu nguyên văn tác phẩm gốc & SGK GDPT 2018 → Xác minh mã DOI trên Crossref/Google Scholar → Yêu cầu học sinh bảo vệ nhận định bằng dẫn chứng trực tiếp từ văn bản.',
        },
        {
          id: 'plagiarism',
          title: 'Đạo văn, gian lận & Xói mòn bản sắc viết cá nhân',
          risk: 'Nộp nguyên văn sản phẩm do AI tạo ra không chỉ vi phạm liêm chính học thuật mà còn làm suy giảm năng lực cảm thụ và phong cách diễn đạt của sinh viên Sư phạm Ngữ văn.',
          solution: 'Chỉ dùng AI ở vai trò gợi mở/phản biện; tự viết toàn bộ phần phân tích – lập luận; luôn đính kèm “Tuyên bố sử dụng công cụ AI” và lưu giữ nhật ký prompt minh bạch.',
        },
        {
          id: 'privacy',
          title: 'Rò rỉ quyền riêng tư & Dữ liệu nhạy cảm',
          risk: 'Tải lên thông tin cá nhân, hồ sơ học sinh hoặc tài liệu nghiên cứu chưa công bố vào công cụ AI công cộng có thể dẫn tới lưu trữ và huấn luyện lại trái phép.',
          solution: 'Tuyệt đối ẩn danh hóa mọi dữ liệu trước khi nhập prompt; tắt tùy chọn chia sẻ lịch sử huấn luyện mô hình; không tải tệp chứa thông tin định danh cá nhân.',
        },
        {
          id: 'bias',
          title: 'Thiên kiến dữ liệu & Phụ thuộc tư duy',
          risk: 'Dữ liệu huấn luyện thiên lệch văn hóa có thể khiến AI diễn giải thiếu tinh tế các giá trị văn học dân tộc và khiến người học thụ động tiếp nhận đáp án có sẵn.',
          solution: 'Thiết kế hoạt động “Đối thoại phản biện với AI”: để người học tự đọc và hình thành cảm nhận trước, sau đó mới so sánh và chỉ ra điểm bất hợp lý trong câu trả lời của AI.',
        },
      ],
    },
    interactiveData: {
      fourTiers: [
        { tier: 'Tầng 1', name: 'Năng lực AI nền tảng', application: 'Hiểu nguyên lý, ưu điểm và giới hạn của ChatGPT khi tìm ý tưởng bài giảng.' },
        { tier: 'Tầng 2', name: 'AI gắn với chuyên môn', application: 'Thiết kế câu hỏi đọc hiểu phân hóa và hoạt động dạy học văn bản Ngữ văn.' },
        { tier: 'Tầng 3', name: 'AI phục vụ nghiên cứu & sáng tạo', application: 'Hệ thống hóa tài liệu nghiên cứu phương pháp dạy học và sáng tạo học liệu số.' },
        { tier: 'Tầng 4', name: 'Tư duy phản biện & Đạo đức AI', application: 'Kiểm chứng tri thức văn học, xác minh trích dẫn, khai báo minh bạch và chịu trách nhiệm.' },
      ],
      principles: [
        {
          num: '01',
          title: 'AI hỗ trợ, không làm thay',
          summary: 'Chỉ dùng AI để gợi ý, giải thích và phản biện; bản thân làm chủ quá trình tư duy.',
          policyLink: 'Liên kết Chính sách VNU-UED (Nguyên tắc 1 & 4): Sử dụng AI đúng mục đích học tập, không để công cụ thay thế năng lực chuyên môn.',
          action: 'Tự đọc trọn vẹn tác phẩm và phác thảo dàn ý cá nhân trước khi mở bất kỳ công cụ AI nào.',
        },
        {
          num: '02',
          title: 'Luôn kiểm chứng thông tin',
          summary: 'Không mặc định câu trả lời của AI là chân lý; đối chiếu với giáo trình và nguồn học thuật.',
          policyLink: 'Liên kết Khung năng lực AI Tầng 4: Tư duy phản biện trước hiện tượng ảo giác AI.',
          action: 'Kiểm tra chéo mọi trích dẫn thơ/văn và mã DOI với văn bản gốc trước khi đưa vào bài làm.',
        },
        {
          num: '03',
          title: 'Minh bạch trong sử dụng',
          summary: 'Khai báo rõ tên công cụ, mục đích và phạm vi hỗ trợ của AI trong mọi sản phẩm học thuật.',
          policyLink: 'Liên kết Chính sách VNU-UED (Nguyên tắc 2): Yêu cầu tuyên bố và báo cáo minh bạch đối với sản phẩm có sử dụng AI.',
          action: 'Đính kèm mục "Tuyên bố sử dụng công cụ AI" và trích dẫn (OpenAI, 2026) ở cuối báo cáo.',
        },
        {
          num: '04',
          title: 'Tôn trọng quyền sở hữu trí tuệ',
          summary: 'Không sao chép nguyên văn, không chiếm đoạt ý tưởng và luôn trích dẫn đúng tác giả gốc.',
          policyLink: 'Liên kết chuẩn Liêm chính học thuật ĐHQGHN: Nghiêm cấm đạo văn và sử dụng nguồn không xác thực.',
          action: 'Diễn đạt lại bằng ngôn ngữ khoa học cá nhân và ghi rõ nguồn nghiên cứu thực sự thay vì chỉ dẫn tên AI.',
        },
        {
          num: '05',
          title: 'Bảo vệ dữ liệu cá nhân',
          summary: 'Không đưa thông tin định danh nhạy cảm hoặc tài liệu mật vào các nền tảng AI công cộng.',
          policyLink: 'Liên kết chuẩn An toàn thông tin số: Bảo vệ quyền riêng tư của bản thân, đồng nghiệp và học sinh.',
          action: 'Ẩn danh toàn bộ tên học sinh, mã số và dữ liệu khảo sát nội bộ trước khi phân tích hỗ trợ bằng AI.',
        },
        {
          num: '06',
          title: 'Phát triển tư duy độc lập',
          summary: 'Giữ vững năng lực cảm thụ văn học, lập luận cá nhân và góc nhìn nhân văn sư phạm.',
          policyLink: 'Liên kết giá trị cốt lõi nghề giáo (PGS.TS. Trần Thành Nam, 2026): Công nghệ không thể thay thế bản sắc người thầy.',
          action: 'Chủ động đặt câu hỏi phản biện ngược lại AI để tìm điểm hạn chế trong lập luận của máy.',
        },
        {
          num: '07',
          title: 'Chịu trách nhiệm với sản phẩm',
          summary: 'Người học chịu trách nhiệm hoàn toàn về tính chính xác, chất lượng và đạo đức của bài nộp.',
          policyLink: 'Liên kết Chính sách VNU-UED (Nguyên tắc 3): Cá nhân chịu trách nhiệm cuối cùng về mọi nội dung nộp.',
          action: 'Thực hiện quy trình 4 bước: Đặt câu hỏi → Kiểm chứng → Chỉnh sửa → Khai báo trước khi bàn giao.',
        },
      ],
      aiDeclaration:
        'Trong quá trình thực hiện bài thuyết trình “Ứng dụng trí tuệ nhân tạo trong dạy học Ngữ văn ở trường THPT” và hoàn thiện Portfolio, tôi sử dụng công cụ AI tạo sinh ở vai trò gợi ý ý tưởng, hỗ trợ cấu trúc và phản biện. Toàn bộ nội dung đã được đối chiếu với kiến thức chuyên môn, văn bản gốc và chịu trách nhiệm hoàn toàn bởi cá nhân người học.',
      boundaryMatrix: [
        { valid: 'Sử dụng AI để gợi ý ý tưởng, lập dàn ý tham khảo', invalid: 'Yêu cầu AI viết toàn bộ bài rồi nộp như sản phẩm cá nhân' },
        { valid: 'Nhờ AI giải thích thuật ngữ hoặc khái niệm khó', invalid: 'Sao chép câu trả lời của AI mà không đọc hiểu, kiểm chứng' },
        { valid: 'Dùng AI rà soát lỗi chính tả, diễn đạt', invalid: 'Để AI làm thay nhiệm vụ đánh giá năng lực cá nhân' },
        { valid: 'Nhờ AI gợi ý câu hỏi thảo luận & hoạt động đọc hiểu', invalid: 'Sử dụng AI trong bài thi hoặc học phần đã quy định cấm' },
        { valid: 'Khai báo minh bạch công cụ & phạm vi AI hỗ trợ', invalid: 'Che giấu việc dùng AI và tự nhận sáng tạo 100% cá nhân' },
      ],
      literaturePromptsPractice: [
        {
          step: 'Prompt 1 · Tìm ý tưởng',
          prompt: 'Đóng vai chuyên gia phương pháp dạy học Ngữ văn, phân tích khả năng ứng dụng AI trong dạy học Ngữ văn THPT (thiết kế bài giảng, đọc hiểu, luyện viết, đánh giá) và các hạn chế cần lưu ý.',
          humanEdit: 'Loại bỏ gợi ý chung chung; đối chiếu trực tiếp với Yêu cầu cần đạt của Chương trình GDPT 2018.',
        },
        {
          step: 'Prompt 2 · Thiết kế hoạt động lớp 10',
          prompt: 'Thiết kế hoạt động dạy học thơ Ngữ văn 10 có ứng dụng AI (“Đối thoại với AI để khám phá thơ”) đảm bảo học sinh tự đọc, tự phân tích và không phụ thuộc đáp án có sẵn.',
          humanEdit: 'Bổ sung tiêu chí buộc học sinh trích dẫn câu thơ gốc làm bằng chứng và thảo luận nhóm bảo vệ quan điểm.',
        },
        {
          step: 'Prompt 3 · Phản biện hạn chế AI',
          prompt: 'Đóng vai giảng viên Sư phạm Ngữ văn, phản biện nguy cơ AI diễn giải sai hình ảnh thơ, làm phẳng tính đa nghĩa của tác phẩm và đề xuất giải pháp khắc phục.',
          humanEdit: 'Tự biên tập phần nhận xét chuyên môn và xây dựng quy trình 4 bước: Đặt câu hỏi → Kiểm chứng → Chỉnh sửa → Khai báo.',
        },
      ],
      dosAndDonts: {
        dos: [
          'Dùng AI để gợi mở ý tưởng & phản biện',
          'Luôn kiểm chứng chéo với giáo trình & văn bản gốc',
          'Tự phân tích, cảm thụ và lập luận bằng tiếng nói riêng',
          'Khai báo minh bạch công cụ & phạm vi sử dụng AI',
          'Bảo vệ dữ liệu cá nhân & quyền riêng tư',
        ],
        donts: [
          'Không sao chép nguyên văn đầu ra AI để nộp bài',
          'Không sử dụng số liệu/trích dẫn chưa kiểm chứng DOI',
          'Không dùng AI trong bài kiểm tra/nhiệm vụ bị cấm',
          'Không tải thông tin nhạy cảm lên AI công cộng',
          'Không để AI quyết định thay tư duy chuyên môn',
        ],
      },
    },
    originalFile: {
      label: 'Bài tập 06 — Báo cáo Sử dụng AI có trách nhiệm & Liêm chính học thuật',
      fileName: 'Bai06_AnToanVaLiemChinhHocThuat.docx',
      url: './baitap/Bai06_AnToanVaLiemChinhHocThuat.docx',
      format: 'DOCX',
    },
    evidence: [
      {
        src: './evidence/bai06/image1.jfif',
        title: 'Khung thực hành EVERY — Sử dụng AI có trách nhiệm',
        caption: 'Evaluate · Verify · Edit · Revise · You — Tài liệu trực quan kết hợp với Bộ 7 nguyên tắc cá nhân và Quy trình 4 bước.',
      },
    ],
  },
];

export const reflectionData = {
  quote:
    '“Một giáo viên Ngữ văn giỏi trong thời đại AI không phải là người sử dụng được nhiều công cụ nhất, mà là người biết làm chủ công nghệ bằng tư duy độc lập, sự nhạy cảm ngôn từ và trách nhiệm học thuật để giúp học sinh học tập sâu sắc hơn.”',
  personalStory:
    'Bước vào môn “Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo” với xuất phát điểm là một sinh viên ngành Sư phạm Ngữ văn yêu thích viết lách và cảm thụ văn chương, tôi từng nghĩ công nghệ số là lĩnh vực khô khan và khá xa lạ với chuyên ngành của mình. Tuy nhiên, hành trình đi qua 6 bài tập thành phần và trực tiếp hệ thống hóa tất cả vào không gian Portfolio này đã thay đổi hoàn toàn góc nhìn ấy. Mỗi kỹ năng — từ cách đặt tên một tệp tin khoa học, lọc một bài báo có mã DOI, viết một câu lệnh Prompt có cấu trúc, đến điều phối nhóm trên Google Workspace hay phản biện đạo đức AI — đều gắn chặt với năng lực tổ chức tư duy và năng lực nghề nghiệp của một nhà giáo tương lai.',
  coreMasteries: [
    {
      code: '01',
      title: 'Tư duy hệ thống & Quản trị tri thức số',
      detail: 'Chuyển từ thói quen lưu tệp cảm tính sang cấu trúc thư mục 3 tầng và quy tắc đặt tên chuẩn hóa ISO 8601 + phiên bản.',
    },
    {
      code: '02',
      title: 'Thẩm định học thuật & Chống nhiễu thông tin',
      detail: 'Thành thạo trên 4 toán tử tìm kiếm nâng cao, biết đối chiếu DOI và chấm điểm độ tin cậy nguồn tin theo chuẩn CRAAP.',
    },
    {
      code: '03',
      title: 'Làm chủ kỹ thuật Prompt Engineering',
      detail: 'Hiểu bản chất cơ chế LLM để thiết kế câu lệnh Role + Context + CoT + Few-Shot, biến AI thành trợ lý học tập chính xác.',
    },
    {
      code: '04',
      title: 'Hợp tác trực tuyến, Sáng tạo & Liêm chính AI',
      detail: 'Vận hành hiệu quả Google Workspace, phối hợp chuỗi 3 công cụ AI tạo sinh và kiên định với Bộ 7 nguyên tắc đạo đức học thuật.',
    },
  ],
  highlights: {
    mostProud: {
      title: 'Điểm tâm đắc nhất',
      subtitle: 'Kết nối chiều sâu Sư phạm Ngữ văn với tư duy công nghệ',
      points: [
        'Tự tay thẩm định 10 công trình khoa học Việt Nam & quốc tế về ứng dụng AI trong dạy học Ngữ văn THPT và chuẩn hóa trích dẫn.',
        'Thiết kế hoạt động dạy học lớp 10 “Đối thoại với AI để khám phá thơ”, biến AI từ công cụ làm hộ thành đối tượng để học sinh rèn tư duy phản biện.',
        'Xây dựng thành công một Portfolio tối giản, chỉn chu, đồng bộ từ giao diện web tương tác đến bản xuất PDF lưu trữ.',
      ],
    },
    biggestChallenge: {
      title: 'Thách thức lớn nhất & Cách vượt qua',
      subtitle: 'Cân bằng giữa tốc độ của AI và bản sắc tư duy cá nhân',
      points: [
        'Thách thức: Khi mới tiếp cận AI tạo sinh ở Bài 02 và Bài 05, đầu ra của AI thường mượt mà nhưng chung chung, thiếu chiều sâu cảm thụ văn học và tiềm ẩn nguy cơ sai lệch nguồn trích dẫn.',
        'Cách vượt qua: Áp dụng kỷ luật kiểm chứng 3 lớp (đối chiếu văn bản gốc – xác minh DOI – biên tập lại bằng văn phong cá nhân), kết hợp chia nhỏ câu lệnh theo chuỗi tư duy thay vì chấp nhận câu trả lời đầu tiên.',
        'Bài học cốt lõi: Tốc độ của công nghệ chỉ thực sự có giá trị khi đi cùng chiều sâu phản biện và dấu ấn cá nhân của người viết.',
      ],
    },
  },
  growthAnalysis:
    'Sự trưởng thành lớn nhất của bản thân sau học phần không chỉ nằm ở số lượng công cụ đã sử dụng, mà ở sự chuyển dịch vai trò: từ “người tiêu dùng công nghệ thụ động” trở thành “người thiết kế, kiểm chứng và làm chủ tri thức số”. Tôi hiểu rõ giới hạn của máy móc trước vẻ đẹp đa nghĩa của ngôn từ văn học, từ đó tự tin khai thác AI như một đòn bẩy năng suất trong khi vẫn bảo vệ trọn vẹn sự trung thực học thuật và tiếng nói riêng của mình.',
  futureRoadmap: [
    {
      phase: 'NGẮN HẠN · 2026–2027',
      title: 'Học tập & Nghiên cứu khoa học sinh viên',
      items: [
        'Áp dụng chuẩn đặt tên tệp và kho lưu trữ 3-2-1 cho toàn bộ các học phần chuyên ngành Sư phạm Ngữ văn.',
        'Sử dụng chiến lược truy vấn đa toán tử và bảng CRAAP để xây dựng tổng quan tài liệu cho đề tài NCKH sinh viên về dạy học đọc hiểu.',
        'Duy trì nhật ký khai báo AI minh bạch trong mọi tiểu luận và bài thuyết trình nhóm.',
      ],
    },
    {
      phase: 'TRUNG HẠN · 2027–2028',
      title: 'Thực tập sư phạm & Xây dựng học liệu số',
      items: [
        'Phát triển bộ học liệu điện tử (Infographic tác phẩm, phiếu học tập phân hóa, câu hỏi đọc hiểu theo thang Bloom) kết hợp AI tạo sinh và biên tập chuyên môn.',
        'Tổ chức hoạt động dự án nhóm trực tuyến cho học sinh THPT bằng Google Workspace với tiêu chí đánh giá quá trình minh bạch.',
      ],
    },
    {
      phase: 'DÀI HẠN · SỰ NGHIỆP GIÁO VIÊN',
      title: 'Giáo viên Ngữ văn thế hệ mới & Người viết chuyên nghiệp',
      items: [
        'Trở thành giáo viên Ngữ văn vừa giàu năng lực cảm thụ – viết lách, vừa dẫn dắt học sinh sử dụng AI có đạo đức và tư duy phản biện.',
        'Tiếp tục mở rộng Portfolio này thành hồ sơ nghề nghiệp sống (Living Teaching Portfolio) lưu giữ giáo án, bài nghiên cứu và sáng tác cá nhân.',
      ],
    },
  ],
};
