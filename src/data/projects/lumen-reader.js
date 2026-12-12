// Lumen — local-first 15-format ebook, PDF and comic reader with BYOK AI and free chunked sync.
export default {
  slug: 'lumen-reader',
  code: 'SYS-03',
  title: 'Lumen — Multi-Format Ebook Reader',
  kind: { vi: 'Sản phẩm mã nguồn mở', en: 'Open-source product' },
  category: { vi: 'Ứng dụng Local-first & AI', en: 'Local-first & AI' },
  year: '2026',
  status: 'live',
  group: 'systems',
  domain: 'local',
  role: { vi: 'Kiến trúc & fullstack web', en: 'Architecture & fullstack web' },
  stack: [
    'React 19',
    'TypeScript',
    'pdf.js',
    'Foliate-js',
    'Dexie / IndexedDB',
    'Tesseract.js',
    'ts-fsrs',
    'Firebase',
    'PWA',
  ],
  ledgerMeta: {
    vi: '15 định dạng · 17 bảng Dexie · BYOK AI',
    en: '15 formats · 17 Dexie tables · BYOK AI',
  },
  specs: [
    {
      label: { vi: 'Định dạng', en: 'Formats' },
      value: { vi: '15 định dạng · magic-byte', en: '15 formats · magic-byte sniff' },
    },
    {
      label: { vi: 'Lưu trữ & đồng bộ', en: 'Storage & sync' },
      value: { vi: '17 bảng Dexie · chunk 680 KiB', en: '17 Dexie tables · 680 KiB chunks' },
    },
    {
      label: { vi: 'AI & học tập', en: 'AI & study' },
      value: { vi: 'BYOK Agent · OCR · FSRS', en: 'BYOK Agent · OCR · FSRS' },
    },
  ],
  cvBullets: {
    vi: [
      'Phát triển trình đọc offline 15 định dạng (magic-byte routing, 17 bảng Dexie khử trùng SHA-256) kết hợp OCR Tesseract.js, thẻ nhớ ts-fsrs và trợ lý AI BYOK.',
      'Cắt tệp thành chunk 680 KiB vừa trần 1 MiB Firestore Spark kèm đồng bộ WebDAV/KOSync và proxy /api/fetch-proxy chặn dải IP nội bộ chống SSRF.',
    ],
    en: [
      'Engineered a 15-format browser reader backed by 17 SHA-256 deduplicated Dexie tables, per-page Tesseract OCR, ts-fsrs decks, and BYOK AI.',
      'Built zero-cost 680 KiB Firestore chunk sync within 1 MiB document caps alongside WebDAV/KOSync and an SSRF-hardened fetch proxy.',
    ],
  },
  summary: {
    vi: 'Trình đọc PDF & ebook 15 định dạng chạy trực tiếp trên trình duyệt với 17 bảng Dexie, đồng bộ chunk miễn phí, AI BYOK, OCR và FSRS.',
    en: 'Browser-local 15-format PDF and ebook reader with a 17-table Dexie store, zero-cost chunk sync, BYOK AI, OCR, and FSRS.',
  },
  context: {
    vi: 'Các trình đọc cloud thường ép tải tệp lên server trả phí và chia cắt công cụ học. Lumen gom đọc, dịch song ngữ, OCR và flashcard ngay trên thiết bị.',
    en: 'Hosted readers force paid cloud uploads and split study workflows apart. Lumen unifies reading, translation, OCR, and flashcards locally.',
  },
  constraints: {
    vi: [
      'Giải mã 15 định dạng trên client phải tôn trọng giới hạn RAM và GPU canvas trên Safari/Android.',
      'Đồng bộ đa thiết bị trong trần 1 MiB của Firestore và chặn SSRF qua proxy.',
      'Trợ lý AI BYOK phải tự hạ ngưỡng khi gặp 402 và giữ X-Ray không lộ spoiler.',
    ],
    en: [
      'Client-side decoding across 15 formats must stay inside RAM and Safari/Android GPU caps.',
      'Free cross-device sync must fit Firestore’s 1 MiB ceiling and block proxy SSRF.',
      'BYOK AI streaming must recover from HTTP 402 limits while keeping X-Ray spoiler-free.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Động cơ 15 định dạng',
        body: 'Kiểm tra magic byte để phân tuyến sang pdf.js (scheduler 4 mức ưu tiên), Foliate-js và giải mã truyện/DjVu.',
      },
      {
        title: 'Dexie 17 bảng & chunk 680 KiB',
        body: 'Khử trùng blob bằng SHA-256 trên IndexedDB; cắt tệp thành chunk 680 KiB khi bật đồng bộ Firestore, WebDAV hoặc KOSync.',
      },
      {
        title: 'Trợ lý AI BYOK & dịch song ngữ',
        body: 'PDF Agent gọi tool đọc/tìm trang, dịch song ngữ ưu tiên viewport và X-Ray chỉ lấy mẫu đến trang đang đọc.',
      },
      {
        title: 'OCR trình duyệt, FSRS & proxy an toàn',
        body: 'Cache Tesseract.js theo từng trang, ôn từ vựng ts-fsrs, TTS có generation guard và proxy chặn dải IP nội bộ.',
      },
    ],
    en: [
      {
        title: '15-format engine & priority queue',
        body: 'Sniffs magic bytes to dispatch across pdf.js (4-tier render queue), Foliate-js, and WASM comic/DjVu decoders.',
      },
      {
        title: '17-table Dexie store & 680 KiB chunk sync',
        body: 'Deduplicates binaries via SHA-256 in IndexedDB and chunks files into 680 KiB Firestore docs alongside WebDAV/KOSync.',
      },
      {
        title: 'BYOK AI agent & bilingual reader',
        body: 'Tool-calling PDF agent, viewport-first bilingual translation injection, and spoiler-free X-Ray capped at the current page.',
      },
      {
        title: 'Client OCR, FSRS & SSRF-safe proxy',
        body: 'Caches per-page Tesseract.js OCR, runs ts-fsrs decks, guards Web Speech TTS, and blocks private IPs in /api/fetch-proxy.',
      },
    ],
  },
  incident: {
    vi: 'Trình đọc từng tràn bộ nhớ canvas trên iOS Safari khi render PDF HiDPI liên tiếp. Áp trần diện tích canvas và hàng đợi 4 mức ưu tiên giải quyết triệt để.',
    en: 'HiDPI PDF rendering previously exhausted iOS Safari canvas memory. Enforcing area caps and a 4-tier priority queue eliminated crashes.',
  },
  notes: {
    vi: [
      'Đang chạy tại leducisme.cv/lumen/ và mở mã nguồn trên GitHub; mặc định offline 100%.',
      'Tệp khoá DRM/KFX được phát hiện và từ chối ngay trên trình duyệt; chunk Firestore hỗ trợ tối đa 80 MB/tệp.',
    ],
    en: [
      'Live at leducisme.cv/lumen/ and open-sourced on GitHub; operates 100% offline by default.',
      'DRM/KFX archives are rejected client-side; free Firestore chunk sync supports files up to 80 MB.',
    ],
  },
  links: [
    { href: 'https://leducisme.cv/lumen/', kind: 'live' },
    { href: 'https://github.com/leduc2404/lumen-ebook', kind: 'source' },
  ],
};
