// Pham Land — real-estate platform for Central Vietnam.
export default {
  slug: 'bds-phamland',
  code: 'SYS-04',
  title: 'Pham Land — Real Estate Platform',
  kind: { vi: 'Dự án khách hàng', en: 'Client production' },
  category: { vi: 'Sản phẩm Web Production', en: 'Production Web' },
  year: '2026',
  status: 'live',
  group: 'systems',
  domain: 'web',
  role: { vi: 'Kiến trúc, frontend & Firestore', en: 'Architecture, frontend & Firestore' },
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Firebase', 'Tailwind CSS 4'],
  ledgerMeta: {
    vi: 'Next.js 16 SSR · Firestore · Lead Telegram',
    en: 'Next.js 16 SSR · Firestore · Telegram leads',
  },
  specs: [
    {
      label: { vi: 'Schema', en: 'Schema' },
      value: { vi: '3 collection Firestore chuẩn hoá', en: '3 normalised Firestore collections' },
    },
    {
      label: { vi: 'Luồng lead', en: 'Lead flow' },
      value: { vi: '4 form Server Action → Telegram', en: '4 Server Action forms → Telegram' },
    },
    {
      label: { vi: 'Render & SEO', en: 'Render & SEO' },
      value: { vi: 'Next.js 16 SSR · JSON-LD', en: 'Next.js 16 SSR · JSON-LD' },
    },
  ],
  cvBullets: {
    vi: [
      'Xây dựng cổng thông tin bất động sản Next.js 16 App Router SSR với JSON-LD chuẩn hoá qua 3 collection Firestore và giữ cố định toàn bộ slug tiếng Việt.',
      'Dựng trang quản trị Firebase Auth tự nén ảnh trên trình duyệt, tích hợp AI parser tạo nháp kiểm duyệt và định tuyến 4 form lead qua Server Actions về Telegram.',
    ],
    en: [
      'Shipped a Next.js 16 App Router SSR real-estate portal using 3 normalised Firestore collections, Listing JSON-LD, and stable Vietnamese URLs.',
      'Delivered an Auth-gated admin with browser photo compression, human-reviewed AI draft parsing, and server-side Telegram routing across 4 lead forms.',
    ],
  },
  summary: {
    vi: 'Cổng thông tin bất động sản miền Trung trên Next.js 16 & Firestore: trang quản trị kiểm duyệt, parser tin AI và đẩy lead về Telegram.',
    en: 'Central Vietnam real-estate portal on Next.js 16 & Firestore featuring editorial admin, AI listing parser, and Telegram lead routing.',
  },
  context: {
    vi: 'Đại lý bất động sản cần hệ thống tự đăng tin và bài tư vấn chuẩn SEO mà không phụ thuộc vào lập trình viên cho mỗi thay đổi nhỏ.',
    en: 'The real-estate agency needed an SEO-grade portal to publish listings and guides independently without developer intervention.',
  },
  constraints: {
    vi: [
      'Người nhập liệu không chuyên kỹ thuật; admin phải validate chặt và tự nén ảnh trước khi upload.',
      'Giữ số lượt đọc Firestore ổn định khi danh mục bất động sản tăng trưởng.',
      'Bảo toàn slug tiếng Việt cố định, JSON-LD và giữ token Telegram tuyệt đối phía server.',
    ],
    en: [
      'Non-technical editors require strict field validation and browser-side photo compression.',
      'Firestore read billing must stay predictable as property listings scale.',
      'Vietnamese URL slugs, JSON-LD schemas, and Telegram bot tokens must stay intact and server-only.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Next.js 16 App Router SSR & Server Actions',
        body: 'Render server toàn bộ danh mục kèm JSON-LD RealEstateAgent/Listing và xử lý 4 form lead qua Server Actions.',
      },
      {
        title: 'Schema Firestore chuẩn hoá',
        body: 'Thống nhất 3 collection properties, articles và consignments cho thẻ tin, bộ lọc và trang chi tiết.',
      },
      {
        title: 'Admin tích hợp AI parser',
        body: 'Xác thực Firebase Auth, nén ảnh trên trình duyệt và dùng parser AI tạo nháp tin từ bài viết để duyệt tay trước khi đăng.',
      },
    ],
    en: [
      {
        title: 'App Router SSR & Server Actions',
        body: 'Server-renders public listings with RealEstateAgent/Listing JSON-LD and routes 4 lead forms securely through Server Actions.',
      },
      {
        title: 'Normalised Firestore schema',
        body: 'Unifies properties, articles, and consignments across cards, search filters, and detail routes.',
      },
      {
        title: 'Controlled admin & AI draft parser',
        body: 'Pairs Firebase Auth, browser photo compression, and an AI parser drafting structured records for human approval.',
      },
    ],
  },
  notes: {
    vi: ['Đang vận hành chính thức tại bdsphamland.com; mã nguồn mở trên GitHub.'],
    en: ['Running in production at bdsphamland.com with source code published on GitHub.'],
  },
  links: [
    { href: 'https://www.bdsphamland.com', kind: 'live' },
    { href: 'https://github.com/leduc2404/BDS-PhamLand', kind: 'source' },
  ],
};
