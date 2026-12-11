// Binance Square Automation — multi-account publishing pipeline.
// Revenue figures are gross, self-recorded and approximate.
export default {
  slug: 'binance-square',
  title: 'Binance Square Automation',
  category: { vi: 'Tự động hoá', en: 'Automation' },
  year: '2025',
  status: 'operating',
  group: 'systems',
  domain: 'automation',
  role: { vi: 'Thiết kế hệ thống, backend, công cụ trình duyệt', en: 'System design, backend, browser tooling' },
  stack: ['Python', 'Playwright / requests', 'SQLite (WAL)', 'Gemini 2.5 Flash', 'Telegram Bot API', 'Chrome MV3'],
  specs: [
    {
      label: { vi: 'Phiên chạy', en: 'Sessions' },
      value: { vi: '15 tài khoản · 4 nguồn bài', en: '15 accounts · 4 sources' },
    },
    {
      label: { vi: 'Hàng đợi', en: 'Queue state' },
      value: { vi: 'SQLite WAL · trạng thái theo bài', en: 'SQLite WAL · per-post state' },
    },
    {
      label: { vi: 'Điều phối LLM', en: 'LLM gateway' },
      value: { vi: 'Gemini 2.5 Flash · đổi key khi 429', en: 'Gemini 2.5 Flash · 429 key swap' },
    },
  ],
  summary: {
    vi: 'Hệ thống xuất bản đa tài khoản cho Binance Square: thu thập bài nguồn, viết lại bằng Gemini, đăng qua phiên web và giữ trạng thái từng bài trong SQLite.',
    en: 'A multi-account publishing system for Binance Square: source collection, Gemini rewrites, web-session publishing and per-post state in SQLite.',
  },
  context: {
    vi: 'Chương trình Write-to-Earn trả thưởng theo hiệu quả nội dung. Đăng thủ công trên nhiều tài khoản không thể mở rộng, nên tôi xây một vòng lặp chạy liên tục từ khâu lấy bài đến khâu đối soát payout. Hệ thống khởi đầu bằng một script Playwright; khi số tài khoản tăng, chi phí render DOM và quản lý phiên trở thành điểm nghẽn.',
    en: 'The Write-to-Earn programme pays rewards based on content performance. Manual posting across many accounts does not scale, so I built a loop that runs from sourcing to payout reconciliation. It started as a Playwright script; as accounts grew, DOM rendering and session management became the bottlenecks.',
  },
  constraints: {
    vi: [
      'Playwright render toàn bộ DOM quá nặng khi mở nhiều phiên đồng thời.',
      'Mỗi bài gọi LLM đều phát sinh chi phí; vài trăm bài mỗi ngày vượt ngân sách.',
      'Cookie phiên hết hạn không theo lịch; một job lỗi không được chặn hàng đợi hoặc đăng trùng.',
    ],
    en: [
      'Rendering the full DOM with Playwright was too heavy for many concurrent sessions.',
      'Every LLM call costs money; hundreds of posts a day exceeded the budget.',
      'Session cookies expire unpredictably; one failed job must not block the queue or double-post.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Crawler ở tầng endpoint',
        body: 'Đọc traffic của trang để xác định endpoint nội bộ, rồi thay Playwright bằng request trực tiếp. Bỏ DOM rendering, giảm bộ nhớ và thời gian mỗi vòng.',
      },
      {
        title: 'Hàng đợi bền theo từng bài',
        body: 'SQLite ở chế độ WAL lưu trạng thái crawl, xử lý và đăng của từng bài. Thread pool xoay vòng tài khoản; job lỗi được đánh dấu và retry riêng, không đăng lại bài đã xong.',
      },
      {
        title: 'Điều phối LLM có ngân sách',
        body: 'Gemini 2.5 Flash viết lại nội dung theo giọng từng tài khoản. Một gateway tự dựng luân chuyển quota giữa các tài khoản Google và đổi key khi gặp 429.',
      },
      {
        title: 'Giám sát và đối soát',
        body: 'Daemon kiểm tra cookie, số dư và lỗi, cảnh báo qua Telegram; báo cáo payout gửi mỗi tối. Các vòng engagement và restream chạy tách khỏi luồng đăng bài.',
      },
    ],
    en: [
      {
        title: 'Endpoint-level crawler',
        body: 'Inspect page traffic to find internal endpoints, then replace Playwright with direct requests. No DOM rendering, less memory and time per cycle.',
      },
      {
        title: 'Durable per-post queue',
        body: 'SQLite in WAL mode holds crawl, processing and publish state per post. A thread pool rotates accounts; failed jobs are marked and retried alone, never re-posting completed work.',
      },
      {
        title: 'Budgeted LLM orchestration',
        body: "Gemini 2.5 Flash rewrites content in each account's voice. A self-built gateway routes quota across Google accounts and swaps keys on 429s.",
      },
      {
        title: 'Monitoring and reconciliation',
        body: 'A daemon checks cookies, balances and failures, alerts through Telegram and sends a nightly payout report. Engagement and restream loops run separately from publishing.',
      },
    ],
  },
  incident: {
    vi: 'Một phiên cookie hết hạn giữa lúc publish từng làm job dừng ở bước gửi bài. Queue đánh dấu job lỗi, giữ nguyên trạng thái các bài đã đăng và chuyển job kế tiếp; trạng thái được lưu theo từng bài thay vì theo cả vòng chạy.',
    en: 'An expired cookie during a publish run once stopped a job at the send step. The queue marked that job failed, kept completed posts untouched and moved to the next job; state is stored per post rather than per run.',
  },
  notes: {
    vi: [
      'Mã nguồn không công khai vì chứa cookie phiên và dữ liệu tài khoản.',
      'Extension đi kèm được công bố thành một dự án riêng.',
    ],
    en: [
      'The source is private because it contains session cookies and account data.',
      'The companion extension is published as a separate project.',
    ],
  },
  links: [
    {
      href: 'https://www.binance.com/en/square/profile/leducisme',
      kind: 'external',
      label: { vi: 'Profile trên Binance Square', en: 'Binance Square profile' },
    },
  ],
};
