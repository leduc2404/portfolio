// Lumen — local-first 15-format ebook, PDF and comic reader with BYOK AI and free chunked sync.
export default {
  slug: 'lumen-reader',
  title: 'Lumen — Multi-Format Ebook Reader',
  category: { vi: 'Trình đọc local-first & AI', en: 'Local-first reader & AI' },
  year: '2026',
  status: 'live',
  group: 'personal',
  domain: 'local',
  role: { vi: 'Kiến trúc, sản phẩm và fullstack web', en: 'Architecture, product and fullstack web' },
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
  specs: [
    {
      label: { vi: 'Định dạng', en: 'Formats' },
      value: { vi: '15 định dạng · nhận diện magic-byte', en: '15 formats · magic-byte sniffing' },
    },
    {
      label: { vi: 'Lưu trữ & đồng bộ', en: 'Storage & sync' },
      value: { vi: '17 bảng Dexie · SHA-256 · chunk 680 KiB', en: '17 Dexie tables · SHA-256 · 680 KiB chunks' },
    },
    {
      label: { vi: 'AI & học tập', en: 'AI & study' },
      value: { vi: 'BYOK Agent · dịch song ngữ · OCR · FSRS', en: 'BYOK Agent · bilingual AI · OCR · FSRS' },
    },
  ],
  summary: {
    vi: 'Trình đọc ebook & PDF local-first hỗ trợ 15 định dạng, 17 bảng Dexie/SHA-256, đồng bộ chunk miễn phí qua Firestore, trợ lý AI BYOK dịch song ngữ, OCR trình duyệt, FSRS và TTS.',
    en: 'A local-first 15-format ebook and PDF reader with a 17-table Dexie/SHA-256 store, zero-cost Firestore chunk sync, BYOK AI agent & bilingual translation, browser OCR, FSRS flashcards and TTS.',
  },
  context: {
    vi: 'Tôi đọc nhiều PDF kỹ thuật, ebook EPUB/Kindle, bài web và truyện scan, nhưng các trình đọc online thường buộc tải tệp lên server trả phí và rời rạc công cụ học. Tôi phát triển Lumen từ một trình đọc PDF cục bộ thành không gian đọc và học thống nhất chạy ngay trên trình duyệt — dữ liệu mặc định ở trên máy, tuỳ chọn đồng bộ miễn phí và gắn API AI tự mang theo (BYOK).',
    en: 'I read technical PDFs, EPUB/Kindle books, web articles and scanned comics, yet hosted readers force paid cloud uploads and split study tools apart. I evolved Lumen from a browser-local PDF reader into a unified reading and study workspace — keeping binaries on device by default while adding optional zero-cost sync and bring-your-own-key AI.',
  },
  constraints: {
    vi: [
      'Giải mã 15 định dạng trên client (PDF lớn, EPUB/Kindle PDB, nén truyện tranh bị đổi đuôi, DjVu) không làm tràn RAM hay vượt giới hạn GPU canvas trên Safari/Android; phải nhận diện magic byte và từ chối DRM/KFX rõ ràng.',
      'Đồng bộ đa thiết bị không cần gói lưu trữ trả phí phải vượt trần document 1 MiB của Firestore, khử trùng bằng SHA-256 và chặn SSRF qua CORS relay cho OPDS, Web Clipper, WebDAV/KOSync và AI nội bộ.',
      'AI OpenAI-compatible dạng BYOK (streaming SSE, tool-calling agent, dịch song ngữ, X-Ray/Mindmap không spoiler) phải chịu được khác biệt nhà cung cấp như HTTP 402 giới hạn token, mảng lỗi Gemini hay JSON nhiễu mà không lộ key hoặc dịch lại trang đã cache.',
      'Trạng thái dài ngày trên trình duyệt (tiến độ, highlight, cache OCR, thẻ FSRS, Web Speech TTS) phải sống qua reload, đóng tab và chuyển tài khoản mà không để lại blob mồ côi hay callback TTS phiên cũ.',
    ],
    en: [
      'Client-side decoding across 15 formats (large PDFs, Kindle PDB, misnamed comic archives, DjVu) without exhausting RAM or Safari/Android GPU canvas limits, sniffing magic bytes and rejecting DRM/KFX cleanly.',
      'Free-tier cross-device sync without a paid storage plan must work inside Firestore’s 1 MiB document ceiling, deduplicate binaries by SHA-256 and enforce CORS/SSRF boundaries for OPDS, Web Clipper, WebDAV/KOSync and local AI.',
      'BYOK OpenAI-compatible AI (SSE streaming, tool-calling agent, bilingual translation, spoiler-free X-Ray/Mindmap) must survive provider quirks such as HTTP 402 token caps, Gemini array errors and noisy JSON without leaking keys or re-translating cached pages.',
      'Long-lived browser state (progress, highlights, OCR cache, FSRS cards, Web Speech TTS) must survive reloads, tab closes and account switches without orphaned blobs or stale TTS callbacks.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Động cơ 15 định dạng & điều phối render',
        body: 'Nhận diện định dạng từ magic byte (%PDF-, BOOKMOBI, AT&TFORM, ZIP/RAR/7z/TAR) rồi điều phối sang pdf.js (scheduler 4 mức ưu tiên ACTIVE → THUMBNAIL, giới hạn diện tích GPU HiDPI, nạp CMaps/WASM theo nhu cầu), Foliate-js (EPUB, MOBI/AZW3, FB2, DOCX/MD/TXT/HTML qua mammoth/Readability/DOMPurify) và giải mã truyện/DjVu (@zip.js, node-unrar-js, 7z-wasm, djvujs-dist, tự cắt lề ảnh, chế độ đọc song song).',
      },
      {
        title: 'Lưu trữ Dexie 17 bảng & đồng bộ chunk miễn phí',
        body: 'Schema Dexie v6 (books, files, bookmarks, highlights, sessions, translations, aiConversations, aiProfiles, vocabCards, ocrPages, xrayCache, opdsCatalogs, sharedCache, syncState...) bật navigator.storage.persist(), tái sử dụng blob qua SHA-256 và tự sửa trạng thái cục bộ. Đồng bộ tuỳ chọn trên Firebase Spark cắt tệp thành chunk 680 KiB (pool 4 luồng, kiểm tra manifest, trần 80 MB/tệp), kèm link chia sẻ #/s/{code}, WebDAV và KOSync.',
      },
      {
        title: 'Trợ lý AI BYOK, dịch song ngữ & X-Ray không spoiler',
        body: 'Client SSE OpenAI-compatible tự hạ maxTokens khi gặp HTTP 402; PDF Agent dùng function calling (read_pages, search_book, jump_to_page, add_bookmark, biến đổi khối chữ); bộ dịch hàng đợi ưu tiên trang đang mở tiêm bản dịch hoặc song ngữ thẳng vào iframe Foliate và reflow PDF; X-Ray/Mindmap chỉ lấy mẫu trong phạm vi trang 1..hiện tại để chống lộ nội dung.',
      },
      {
        title: 'OCR cục bộ, FSRS, TTS & Proxy chống SSRF',
        body: 'Tesseract.js (vie+eng) OCR ngay trên trình duyệt và cache theo từng trang; bộ thẻ từ vựng lặp lại ngắt quãng ts-fsrs; TTS theo câu kèm generation guard; trình duyệt OPDS 1/2 và Web Clipper đi qua Vercel /api/fetch-proxy chặn dải IP nội bộ/loopback với trần 15 MB, đóng gói thành PWA chạy offline.',
      },
    ],
    en: [
      {
        title: '15-format engine & render scheduler',
        body: 'Sniffs magic bytes (%PDF-, BOOKMOBI, AT&TFORM, ZIP/RAR/7z/TAR) and dispatches to pdf.js (4-tier priority scheduler ACTIVE → THUMBNAIL, HiDPI GPU area caps, on-demand CMaps/WASM), Foliate-js (EPUB, MOBI/AZW3, FB2, DOCX/MD/TXT/HTML via mammoth/Readability/DOMPurify) and comic/DjVu decoders (@zip.js, node-unrar-js, 7z-wasm, djvujs-dist, auto margin crop and parallel split view).',
      },
      {
        title: '17-table Dexie store & free chunked sync',
        body: 'Dexie v6 stores 17 tables (books, files, bookmarks, highlights, sessions, translations, aiConversations, aiProfiles, vocabCards, ocrPages, xrayCache, opdsCatalogs, sharedCache, syncState...) with navigator.storage.persist(), SHA-256 blob deduplication and self-healing reconciliation. Optional Firebase Spark sync splits binaries into 680 KiB Bytes chunks (4-way pool, manifest check, 80 MB cap), alongside short #/s/{code} links, WebDAV and KOSync.',
      },
      {
        title: 'BYOK AI agent, bilingual translation & spoiler-free X-Ray',
        body: 'OpenAI-compatible SSE client recovers from HTTP 402 token limits automatically; the tool-calling agent runs read_pages, search_book, jump_to_page, add_bookmark and live block transforms; a viewport-prioritised translator injects translated/bilingual blocks into Foliate iframes and PDF reflow; X-Ray and Mindmaps sample strictly within pages 1..current to prevent spoilers.',
      },
      {
        title: 'Client OCR, FSRS, TTS & SSRF-guarded proxy',
        body: 'In-browser Tesseract.js (vie+eng) caches OCR output per page; ts-fsrs schedules vocabulary review decks; sentence-level Web Speech TTS enforces a generation guard; OPDS 1/2 feeds and the Web Clipper route through Vercel /api/fetch-proxy blocking loopback/private IP ranges with a 15 MB cap inside an offline-capable PWA.',
      },
    ],
  },
  notes: {
    vi: [
      'Đang chạy tại leducisme.cv/app/lumen (host trên Vercel lumen-ebook.vercel.app) và mở mã nguồn trên GitHub (leduc2404/lumen-ebook); mặc định hoạt động 100% cục bộ offline không cần tài khoản, đồng bộ cloud và AI key do người dùng tự bật.',
      'Tệp EPUB/Kindle khoá DRM và Amazon KFX (.kfx) được phát hiện và từ chối ngay trên trình duyệt; lưu trữ chunk miễn phí qua Firestore giới hạn 80 MB mỗi tệp trừ khi cấu hình thêm Supabase Storage.',
    ],
    en: [
      'Live at leducisme.cv/app/lumen (hosted on Vercel lumen-ebook.vercel.app) and open-sourced at github.com/leduc2404/lumen-ebook; runs 100% offline locally without an account while cloud sync and BYOK AI keys stay opt-in.',
      'DRM-encrypted EPUB/Kindle files and Amazon KFX (.kfx) are detected and rejected client-side; free Firestore chunk storage caps single files at 80 MB unless Supabase Storage is configured.',
    ],
  },
  links: [
    { href: 'https://leducisme.cv/app/lumen', kind: 'live' },
    { href: 'https://github.com/leduc2404/lumen-ebook', kind: 'source' },
  ],
};
