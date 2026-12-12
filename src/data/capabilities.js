export const capabilities = [
  {
    id: 'automation',
    title: { vi: 'Tự động hoá & Backend', en: 'Automation & Backend' },
    tools: ['Python', 'requests / curl_cffi', 'SQLite (WAL)', 'ECDSA P-256', 'Chrome MV3'],
    note: {
      vi: 'Kỹ thuật endpoint, ký API có chữ ký, hàng đợi bền vững và daemon giám sát.',
      en: 'Endpoint reverse-engineering, signed APIs, durable SQLite queues, and monitoring daemons.',
    },
    evidence: 'binance-square',
  },
  {
    id: 'ai',
    title: { vi: 'Pipeline AI & Đa phương tiện', en: 'AI & Media Pipelines' },
    tools: ['Gemini 2.5 Flash', 'Faster-Whisper', 'RapidOCR / OpenCV', 'Remotion', 'FFmpeg'],
    note: {
      vi: 'Pipeline đa nhánh có checkpoint resume, quota rotation và tự chuyển key khi 429.',
      en: 'Parallel checkpointed pipelines with quota rotation and automatic 429 key failover.',
    },
    evidence: 'video-automation',
  },
  {
    id: 'web',
    title: { vi: 'Sản phẩm Web Production', en: 'Production Web' },
    tools: ['Next.js App Router', 'React 19', 'TypeScript', 'Firestore', 'Server Actions'],
    note: {
      vi: 'Trang thương mại & cổng thông tin chuẩn SEO, admin kiểm duyệt dữ liệu và luồng lead.',
      en: 'SEO-first SSR portals, controlled editorial admins, and server-side lead routing.',
    },
    evidence: 'bds-phamland',
  },
  {
    id: 'local',
    title: { vi: 'Ứng dụng Local-first & PWA', en: 'Local-first & Offline Apps' },
    tools: ['IndexedDB / Dexie', 'pdf.js / Foliate-js', 'Tesseract.js', 'ts-fsrs / Leitner', 'Service Worker'],
    note: {
      vi: 'Phần mềm trình duyệt chạy offline, khử trùng SHA-256 và đồng bộ không tốn phí hạ tầng.',
      en: 'Offline-capable browser software with SHA-256 deduplication and zero-cost sync.',
    },
    evidence: 'lumen-reader',
  },
];
