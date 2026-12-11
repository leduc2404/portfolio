// Quitz — offline-first quiz PWA.
export default {
  slug: 'hoctap',
  title: 'Quitz — Offline Quiz PWA',
  category: { vi: 'Ứng dụng local-first', en: 'Local-first app' },
  year: '2025',
  status: 'live',
  group: 'personal',
  domain: 'local',
  role: { vi: 'Thiết kế, phát triển và nội dung', en: 'Design, development and content' },
  stack: ['Vanilla JS', 'PWA', 'Service Worker', 'Firebase', 'Leitner'],
  specs: [
    {
      label: { vi: 'Lịch ôn', en: 'Scheduling' },
      value: { vi: 'Leitner · 10p → 1 → 3 → 7 → 14 ngày', en: 'Leitner · 10m → 1d → 3d → 7d → 14d' },
    },
    {
      label: { vi: 'Đầu vào', en: 'Parser' },
      value: { vi: 'JSON đa cấu trúc · trắc nghiệm & tự luận', en: 'Multi-shape JSON · MCQ & essay' },
    },
    {
      label: { vi: 'Lưu trữ', en: 'Storage' },
      value: { vi: 'localStorage chính · PWA offline', en: 'localStorage primary · offline PWA' },
    },
  ],
  summary: {
    vi: 'PWA ôn tập local-first: parser JSON đa định dạng, lịch ôn Leitner và link chia sẻ nén không cần server.',
    en: 'A local-first quiz PWA with a multi-shape JSON parser, Leitner scheduling and server-free compressed share links.',
  },
  context: {
    vi: 'Một người bạn cần tạo quiz từ tài liệu nhưng các ứng dụng có sẵn buộc phải nhập tay từng câu. Tôi bắt đầu từ tệp PDF có đáp án, chuẩn hoá thành JSON, rồi mở rộng thành ứng dụng nhận nhiều định dạng và chạy được trên điện thoại.',
    en: 'A friend needed quizzes from her notes, but existing apps required typing every question. I started from a PDF with answers, normalised it to JSON, then widened the app to accept multiple shapes and run on a phone.',
  },
  constraints: {
    vi: [
      'Đề và đáp án nằm lẫn trong PDF; parser phải chấp nhận nhiều cấu trúc JSON khác nhau.',
      'Phải chạy offline, không backend, và cài được như ứng dụng trên điện thoại.',
      'Link chia sẻ không được phụ thuộc server khi người nhận mở.',
    ],
    en: [
      'Questions and answers were mixed in the PDF; the parser had to accept several JSON shapes.',
      'It had to run offline, with no backend, and install as an app on mobile.',
      'Shared links must open without depending on a server.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Parser đa định dạng',
        body: 'Nhận object, mảng chủ đề hoặc mảng câu hỏi; tự nhận diện trắc nghiệm và tự luận; giữ id, topic và đáp án.',
      },
      {
        title: 'Ôn theo Leitner',
        body: 'Câu sai được xếp lại sau 10 phút, 1 ngày, 3, 7 và 14 ngày. Nút "ôn câu yếu" chỉ hiện khi có câu đến hạn.',
      },
      {
        title: 'Local-first, cloud tuỳ chọn',
        body: 'localStorage là nguồn chính; Firebase Auth/Firestore chỉ bật khi có cấu hình. Quiz cloud dùng short ID, quiz local nén JSON vào URL.',
      },
      {
        title: 'PWA',
        body: 'Service worker cache app shell và quiz đã lưu; beforeinstallprompt xử lý cài đặt trên Android/desktop, kèm hướng dẫn thủ công cho iOS.',
      },
    ],
    en: [
      {
        title: 'Multi-shape parser',
        body: 'Accepts one object, an array of topics or an array of questions; detects multiple-choice and essay sets; keeps id, topic and answers.',
      },
      {
        title: 'Leitner review',
        body: 'Missed questions return after 10 minutes, 1 day, 3, 7 and 14 days. A "review weak questions" button appears only when items are due.',
      },
      {
        title: 'Local-first, optional cloud',
        body: 'localStorage is the source of truth; Firebase Auth/Firestore only turns on when configured. Cloud quizzes use short IDs, local ones compress JSON into the URL.',
      },
      {
        title: 'PWA',
        body: 'A service worker caches the app shell and saved quizzes; beforeinstallprompt handles Android/desktop installs, with manual instructions for iOS.',
      },
    ],
  },
  notes: {
    vi: ['Dùng cho ôn thi cá nhân và chia sẻ trong lớp; không có analytics.'],
    en: ['Used for personal exam prep and shared with classmates; there is no analytics.'],
  },
  links: [
    {
      href: 'https://create-quitz.vercel.app/',
      kind: 'live',
      label: { vi: 'Quiz app', en: 'Quiz app' },
    },
    {
      href: 'https://leduc2404.github.io/ECO152-leduc/',
      kind: 'live',
      label: { vi: 'ECO 152', en: 'ECO 152' },
    },
    {
      href: 'https://leduc2404.github.io/HIS-221/',
      kind: 'live',
      label: { vi: 'HIS 221', en: 'HIS 221' },
    },
    { href: 'https://github.com/leduc2404/Create_Quitz', kind: 'source' },
  ],
};
