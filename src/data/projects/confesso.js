// Confesso — template platform with zero-backend share links.
export default {
  slug: 'confesso',
  title: 'Confesso — Template Platform',
  category: { vi: 'Nền tảng web', en: 'Web platform' },
  year: '2026',
  status: 'live',
  group: 'personal',
  domain: 'web',
  role: { vi: 'Kiến trúc, frontend, hệ thống template', en: 'Architecture, frontend, template system' },
  stack: ['React 19', 'Vite', 'lz-string', 'Firebase', 'iframe', 'PWA', 'Sentry'],
  specs: [
    {
      label: { vi: 'Danh mục', en: 'Catalogue' },
      value: { vi: '10 template · đa stack frontend', en: '10 templates · heterogeneous stacks' },
    },
    {
      label: { vi: 'Chia sẻ', en: 'Sharing' },
      value: { vi: 'lz-string URL hash · không backend', en: 'lz-string URL hash · zero-backend' },
    },
    {
      label: { vi: 'Inline editor', en: 'Inline editor' },
      value: { vi: 'Quét thẻ lá iframe + MutationObserver', en: 'iframe leaf scanner + MutationObserver' },
    },
  ],
  summary: {
    vi: 'Nền tảng quản lý 10 template thiệp cá nhân: editor trực tiếp trên iframe preview và link chia sẻ nén không cần backend.',
    en: 'A platform for ten personal-card templates: an editor over the iframe preview and backend-free compressed share links.',
  },
  context: {
    vi: 'Các template thiệp nằm rải rác, mỗi mẫu một repo và một cách triển khai riêng. Tôi tập hợp chúng vào một dashboard để người dùng chọn mẫu, sửa nội dung và gửi link cho người nhận mà không phải tạo tài khoản.',
    en: 'The card templates were scattered across repos and deployment setups. I consolidated them into a dashboard where a user can pick a template, edit content and send a link without creating an account.',
  },
  constraints: {
    vi: [
      '10 template khác stack: HTML/CSS/JS, Three.js, GSAP, Next.js static export.',
      'Preview chạy trong iframe cùng origin; editor phải bám đúng thẻ lá, kể cả khi template tự render lại.',
      'Link chia sẻ phải mở được khi không có server; URL có giới hạn độ dài.',
      'Hiệu ứng typewriter và DOM động làm việc dò text theo cách thông thường bị sai.',
    ],
    en: [
      'Ten templates with different stacks: HTML/CSS/JS, Three.js, GSAP and Next.js static export.',
      'The preview runs in a same-origin iframe; the editor must target leaf nodes even when a template re-renders.',
      'Share links must open without a server; URLs have a length limit.',
      'Typewriter effects and dynamic DOM break conventional text matching.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Registry template',
        body: 'Mỗi template có metadata, thumbnail và hàm inject config. Template Next.js được export static rồi sao chép vào public/templates.',
      },
      {
        title: 'Link zero-backend',
        body: 'Config được serialize, nén bằng lz-string và đặt trong URL hash. Người nhận mở link là giải nén và inject trước khi template chạy.',
      },
      {
        title: 'Inline editing',
        body: 'Config injector gắn object vào iframe; scanner duyệt DOM từ dưới lên, chỉ chọn thẻ lá, dùng MutationObserver cho nội dung động và so khớp prefix cho typewriter.',
      },
      {
        title: 'Vận hành',
        body: 'Short ID lưu Firestore khi người dùng muốn link gọn; PWA cache app shell, Sentry bắt lỗi runtime, Playwright chạy kiểm tra luồng chính.',
      },
    ],
    en: [
      {
        title: 'Template registry',
        body: 'Each template declares metadata, a thumbnail and a config injector. Next.js templates are exported statically and copied into public/templates.',
      },
      {
        title: 'Zero-backend links',
        body: 'Config is serialised, compressed with lz-string and placed in the URL hash. The recipient opens the link, and config is decoded and injected before the template runs.',
      },
      {
        title: 'Inline editing',
        body: 'The config injector attaches the object to the iframe; the scanner walks the DOM bottom-up, targets leaf nodes only, uses MutationObserver for dynamic content and prefix matching for typewriters.',
      },
      {
        title: 'Operations',
        body: 'Short IDs go to Firestore when a compact link is wanted; the PWA caches the app shell, Sentry captures runtime errors and Playwright covers the main flow.',
      },
    ],
  },
  notes: {
    vi: [
      'Đang chạy tại confesso.love; một số template là dự án mã nguồn mở được tái sử dụng.',
      'Sentry được dùng cho giám sát lỗi, không phải analytics hành vi.',
    ],
    en: [
      'Live at confesso.love; some templates are reused open-source projects.',
      'Sentry is used for error monitoring, not behavioural analytics.',
    ],
  },
  links: [{ href: 'https://confesso.love', kind: 'live' }],
};
