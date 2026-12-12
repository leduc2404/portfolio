// Quitz — offline-first quiz PWA with multi-shape JSON parser and Leitner SRS.
export default {
  slug: 'quitz',
  code: 'SYS-05',
  title: 'Quitz — Offline Quiz PWA',
  kind: { vi: 'Sản phẩm mã nguồn mở', en: 'Open-source product' },
  category: { vi: 'Ứng dụng Local-first & PWA', en: 'Local-first PWA' },
  year: '2025–2026',
  status: 'live',
  group: 'systems',
  domain: 'local',
  role: { vi: 'Thiết kế sản phẩm & phát triển PWA', en: 'Product design & PWA development' },
  stack: ['Vanilla JS', 'PWA', 'Service Worker', 'Leitner SRS', 'Firebase', 'URL Compression'],
  ledgerMeta: {
    vi: 'Offline PWA · Leitner SRS · URL nén',
    en: 'Offline PWA · Leitner SRS · URL codec',
  },
  specs: [
    {
      label: { vi: 'Lịch ôn SRS', en: 'Scheduling' },
      value: { vi: 'Leitner · 10p → 1 → 3 → 7 → 14 ngày', en: 'Leitner · 10m → 1d → 3d → 7d → 14d' },
    },
    {
      label: { vi: 'Đầu vào', en: 'Parser' },
      value: { vi: 'JSON đa cấu trúc · trắc nghiệm & tự luận', en: 'Multi-shape JSON · MCQ & essay' },
    },
    {
      label: { vi: 'Lưu trữ & chia sẻ', en: 'Storage & share' },
      value: { vi: 'Offline PWA · URL nén không server', en: 'Offline PWA · server-free URL share' },
    },
  ],
  cvBullets: {
    vi: [
      'Xây PWA ôn thi không cần đăng nhập với parser JSON đa hình thái (object đơn, mảng chủ đề, mảng phẳng) và lịch lặp ngắt quãng Leitner (10p → 14 ngày).',
      'Nén toàn bộ bộ đề trực tiếp vào URL để chia sẻ tức thời trên lớp cùng Service Worker chạy ổn định ngoại tuyến trên iOS/Android.',
    ],
    en: [
      'Built a zero-login exam prep PWA with a multi-shape JSON parser and Leitner spaced-repetition scheduler (10m to 14d intervals).',
      'Compressed decks straight into portable URLs alongside a Service Worker shell for instant peer sharing and full offline use on iOS/Android.',
    ],
  },
  summary: {
    vi: 'Ứng dụng ôn thi PWA local-first phục vụ học tập hằng ngày: nhận diện JSON đa định dạng, lặp lại ngắt quãng Leitner và chia sẻ bộ đề qua URL.',
    en: 'Practical offline-first quiz PWA for daily exam prep with a multi-shape JSON parser, Leitner spaced repetition, and URL sharing.',
  },
  context: {
    vi: 'Các ứng dụng flashcard truyền thống buộc nhập tay từng câu hỏi. Quitz nạp trực tiếp bộ đề từ tài liệu học, chạy ổn định trên điện thoại cả khi mất mạng và chia sẻ nhanh cho cả lớp.',
    en: 'Conventional study apps required tedious manual card entry. Quitz ingests flexible JSON sets straight from study notes, runs offline on mobile, and shares across classmates in one link.',
  },
  constraints: {
    vi: [
      'Bộ câu hỏi xuất ra từ PDF và AI có nhiều cấu trúc JSON không đồng nhất.',
      'Phải chạy mượt khi không có internet và cài được thành app trên iOS/Android.',
      'Chia sẻ bộ đề cá nhân không được phụ thuộc hoàn toàn vào backend hay đăng nhập.',
    ],
    en: [
      'Study sets exported from PDFs and LLMs arrive in inconsistent JSON shapes.',
      'Must remain reliable offline and install cleanly on both iOS and Android.',
      'Peer sharing of local sets must open immediately without login or backend calls.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Parser JSON đa hình thái',
        body: 'Chuẩn hoá object đơn, mảng theo chủ đề hoặc mảng câu hỏi phẳng cho cả trắc nghiệm lẫn tự luận mà không bắt chỉnh tay.',
      },
      {
        title: 'Thuật toán ôn câu yếu Leitner',
        body: 'Đẩy câu trả lời sai qua các mốc 10 phút → 1 → 3 → 7 → 14 ngày và giữ ID câu hỏi ổn định khi cập nhật đề.',
      },
      {
        title: 'Offline-first & chia sẻ nén URL',
        body: 'Lưu tiến độ trong localStorage, cache shell qua Service Worker và nén trực tiếp JSON vào link (kèm tuỳ chọn short ID Firestore).',
      },
    ],
    en: [
      {
        title: 'Multi-shape JSON parser',
        body: 'Normalises single objects, topic trees, or flat question arrays across multiple-choice and essay sets with zero manual cleanup.',
      },
      {
        title: 'Leitner weak-item scheduler',
        body: 'Routes missed questions across 10m → 1d → 3d → 7d → 14d buckets while keeping question IDs stable across updates.',
      },
      {
        title: 'Offline PWA & zero-backend share',
        body: 'Persists progress locally, caches shells via Service Worker, and compresses local sets into portable URLs alongside optional Firestore IDs.',
      },
    ],
  },
  incident: {
    vi: 'Trình duyệt iOS Safari không hỗ trợ beforeinstallprompt để bật nút cài PWA tự động. Tách luồng kiểm tra nền tảng riêng để hiển thị hướng dẫn Add to Home Screen đúng lúc.',
    en: 'iOS Safari lacks the beforeinstallprompt event for one-tap PWA installation. Added explicit platform detection to surface clean Add-to-Home-Screen guidance.',
  },
  notes: {
    vi: ['Đang vận hành tại leducisme.cv/quitz/ cùng các bộ đề ECO 152, HIS 221; mã nguồn mở trên\u00A0GitHub.'],
    en: ['Live at leducisme.cv/quitz/ alongside ECO 152 and HIS 221 study sets; open-sourced on GitHub.'],
  },
  links: [
    {
      href: 'https://leducisme.cv/quitz/',
      kind: 'live',
      label: { vi: 'Mở Quitz', en: 'Open Quitz' },
    },
    {
      href: 'https://leducisme.cv/eco-152/',
      kind: 'live',
      label: { vi: 'ECO 152', en: 'ECO 152' },
    },
    {
      href: 'https://leducisme.cv/his-221/',
      kind: 'live',
      label: { vi: 'HIS 221', en: 'HIS 221' },
    },
    { href: 'https://github.com/leduc2404/Create_Quitz', kind: 'source' },
  ],
};
