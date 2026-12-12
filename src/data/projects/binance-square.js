// Binance Square Automation — multi-account publishing pipeline.
export default {
  slug: 'binance-square',
  code: 'SYS-01',
  title: 'Binance Square Automation',
  kind: { vi: 'Hệ thống tự vận hành', en: 'Operated system' },
  category: { vi: 'Tự động hoá hệ thống', en: 'Systems automation' },
  year: '2025–2026',
  status: 'operating',
  group: 'systems',
  domain: 'automation',
  role: { vi: 'Kiến trúc hệ thống & backend', en: 'System architecture & backend' },
  stack: ['Python', 'requests', 'SQLite (WAL)', 'Gemini 2.5 Flash', 'Telegram Bot API', 'Chrome MV3'],
  ledgerMeta: {
    vi: '15 tài khoản · SQLite WAL · $4,000+ payout',
    en: '15 accounts · SQLite WAL · $4,000+ payouts',
  },
  specs: [
    {
      label: { vi: 'Quy mô phiên', en: 'Scale' },
      value: { vi: '15 tài khoản · 4 nguồn tin', en: '15 accounts · 4 sources' },
    },
    {
      label: { vi: 'Hàng đợi', en: 'Queue' },
      value: { vi: 'SQLite WAL · trạng thái theo bài', en: 'SQLite WAL · per-post state' },
    },
    {
      label: { vi: 'Kết quả ghi nhận', en: 'Recorded output' },
      value: { vi: '$4,000+ payout gộp · 429 failover', en: '$4,000+ gross payouts · 429 failover' },
    },
  ],
  cvBullets: {
    vi: [
      'Thay Playwright bằng request tầng endpoint và extension Chrome MV3 bắt UserID, vận hành song song 15 tài khoản không nghẽn RAM.',
      'Thiết kế hàng đợi SQLite WAL theo từng ID bài kèm gateway Gemini tự đổi key khi gặp HTTP 429 và giám sát Telegram ($4,000+ payout gộp).',
    ],
    en: [
      'Replaced Playwright browser sessions with direct endpoint requests and an MV3 traffic extractor to run 15 concurrent accounts leanly.',
      'Engineered a per-post SQLite WAL queue with automatic 429 key-rotating Gemini gateway and Telegram reconciliation ($4,000+ gross payouts).',
    ],
  },
  summary: {
    vi: 'Hệ thống xuất bản đa tài khoản vận hành hằng ngày cho Binance Square, kèm extension MV3 bắt UserID từ network traffic.',
    en: 'Multi-account publishing pipeline operating daily on Binance Square, paired with an MV3 network extractor.',
  },
  context: {
    vi: 'Chương trình Write-to-Earn trả thưởng theo hiệu quả nội dung. Chạy Playwright trực tiếp gặp nghẽn RAM và quản lý cookie khi mở rộng lên 15 tài khoản.',
    en: 'Write-to-Earn rewards content throughput. Raw Playwright scripts hit memory ceilings and fragile session state at 15 concurrent accounts.',
  },
  constraints: {
    vi: [
      'Render toàn bộ DOM qua Playwright tiêu tốn quá nhiều RAM khi chạy đa luồng.',
      'Hàng trăm lượt viết lại mỗi ngày nhanh chóng vượt ngưỡng quota của một key LLM.',
      'Cookie hết hạn bất ngờ không được phép làm nghẽn hàng đợi hay đăng trùng.',
    ],
    en: [
      'Full-DOM Playwright sessions exhausted memory under concurrent runs.',
      'Hundreds of daily rewrites quickly exceeded single-key LLM quotas.',
      'Unpredictable cookie expiry must never stall the queue or double-post.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Crawler tầng endpoint & MV3 Extractor',
        body: 'Thay Playwright bằng request trực tiếp tới API nội bộ; dùng thêm extension Chrome MV3 (chrome.webRequest) tách UserID ẩn thành cấu hình YAML.',
      },
      {
        title: 'Hàng đợi SQLite WAL theo từng bài',
        body: 'Theo dõi riêng trạng thái crawl, xử lý và xuất bản trên từng ID bài; job lỗi retry độc lập mà không chặn luồng chính.',
      },
      {
        title: 'Gateway Gemini tự chuyển key',
        body: 'Gemini 2.5 Flash viết lại theo giọng từng tài khoản qua gateway tự dựng, tự động đổi key khi gặp HTTP 429.',
      },
      {
        title: 'Giám sát & đối soát Telegram',
        body: 'Daemon kiểm tra sức khoẻ cookie theo lịch, báo lỗi tức thời và gửi tổng hợp payout mỗi tối.',
      },
    ],
    en: [
      {
        title: 'Endpoint crawler & MV3 extractor',
        body: 'Replaced browser scraping with direct API requests, backed by a Chrome MV3 extension capturing hidden creator IDs into YAML.',
      },
      {
        title: 'Per-post SQLite WAL queue',
        body: 'Tracks crawl, rewrite, and publish states per post ID so failed jobs retry independently without stalling the worker pool.',
      },
      {
        title: 'Quota-rotating Gemini gateway',
        body: 'Rewrites in account-specific personas with Gemini 2.5 Flash and rotates keys automatically on HTTP 429.',
      },
      {
        title: 'Telegram watchdog & reconciliation',
        body: 'Monitors cookie health, dispatches instant failure alerts, and delivers nightly payout reconciliations.',
      },
    ],
  },
  incident: {
    vi: 'Cookie hết hạn giữa lúc publish từng làm dừng cả batch. Tách trạng thái về từng dòng bài giúp cô lập lỗi tức thì và giữ nguyên phần đã đăng.',
    en: 'An expired cookie mid-publish once halted a whole batch. Moving state tracking to per-post rows isolated faults cleanly.',
  },
  notes: {
    vi: ['Hệ thống vận hành nội bộ; mã nguồn riêng tư để bảo vệ thông tin phiên tài khoản.'],
    en: ['Internal production system; repository kept private to protect active session credentials.'],
  },
  links: [
    {
      href: 'https://www.binance.com/en/square/profile/leducisme',
      kind: 'external',
      label: { vi: 'Profile Binance Square', en: 'Binance Square profile' },
    },
  ],
};
