export const capabilities = [
  {
    id: 'automation',
    title: { vi: 'Tự động hoá & backend', en: 'Automation & backend' },
    tools: ['Python', 'Playwright / requests', 'SQLite (WAL)', 'FFmpeg', 'cron / systemd'],
    note: {
      vi: 'Crawler, hàng đợi, retry và giám sát cho các job chạy dài ngày.',
      en: 'Crawlers, queues, retries and monitoring for long-running jobs.',
    },
    evidence: 'binance-square',
  },
  {
    id: 'ai',
    title: { vi: 'Tích hợp AI', en: 'AI integration' },
    tools: ['Gemini 2.5 Flash', 'Faster-Whisper', 'Imagen 3', 'RapidOCR', 'Quota routing'],
    note: {
      vi: 'Model nằm trong pipeline có kiểm soát chi phí và retry, không phải lời gọi rời rạc.',
      en: 'Models inside a cost-aware pipeline with retries, not isolated API calls.',
    },
    evidence: 'video-automation',
  },
  {
    id: 'web',
    title: { vi: 'Sản phẩm web', en: 'Web products' },
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    note: {
      vi: 'Sản phẩm chạy thật: catalog, admin, form lead, SEO và extension.',
      en: 'Shipped products: catalogue, admin, lead forms, SEO and extensions.',
    },
    evidence: 'bds-phamland',
  },
  {
    id: 'data',
    title: { vi: 'Dữ liệu thị trường', en: 'Market data' },
    tools: ['CEX app APIs', 'ECDSA / HMAC signing', 'On-chain incentives', 'P&L tracking'],
    note: {
      vi: 'Đọc dữ liệu on-chain và vận hành tài khoản, rồi đối soát bằng số liệu.',
      en: 'Reading on-chain data and running accounts, reconciled against numbers.',
    },
    evidence: 'orbit-okx',
  },
  {
    id: 'local',
    title: { vi: 'Giao diện local-first', en: 'Local-first interfaces' },
    tools: ['pdf.js / Foliate-js', 'IndexedDB / Dexie', 'PWA', 'Tesseract.js / FSRS', 'Web Audio'],
    note: {
      vi: 'Công cụ chạy trong trình duyệt, dữ liệu ở lại trên máy người dùng.',
      en: 'Browser tools that keep data on the user’s machine.',
    },
    evidence: 'lumen-reader',
  },
];
