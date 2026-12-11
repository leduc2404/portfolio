// Occasion Sites — three static birthday sites with audio interaction.
export default {
  slug: 'yeuthuong',
  title: 'Occasion Sites',
  category: { vi: 'Thử nghiệm tương tác', en: 'Interaction experiment' },
  year: '2025',
  status: 'live',
  group: 'personal',
  domain: 'local',
  role: { vi: 'Thiết kế và phát triển', en: 'Design and development' },
  stack: ['HTML/CSS/JS', 'Tone.js', 'Web Audio API', 'Gemini API', 'GitHub Pages'],
  specs: [
    {
      label: { vi: 'Âm thanh', en: 'Audio' },
      value: { vi: 'AnalyserNode + Tone.js tổng hợp', en: 'AnalyserNode + Tone.js synthesis' },
    },
    {
      label: { vi: 'Dự phòng', en: 'Fallback' },
      value: { vi: 'Nút bấm thay thế khi từ chối micro', en: 'Button flow when mic is denied' },
    },
    {
      label: { vi: 'Triển khai', en: 'Delivery' },
      value: { vi: '3 website tĩnh · không backend', en: '3 static sites · zero backend' },
    },
  ],
  summary: {
    vi: 'Ba website dịp cá nhân dùng Web Audio, Tone.js và nội dung sinh bằng Gemini, triển khai tĩnh không backend.',
    en: 'Three personal occasion sites using Web Audio, Tone.js and Gemini-generated content, shipped static with no backend.',
  },
  context: {
    vi: 'Đây là quà cá nhân, không đặt chỉ tiêu. Mỗi website là một thử nghiệm nhỏ về tương tác: âm thanh, chuyển động và nội dung sinh tự động, tất cả chạy tĩnh không backend.',
    en: 'These are personal gifts with no targets. Each website is a small interaction experiment — audio, motion and generated content — all static and backend-free.',
  },
  constraints: {
    vi: [
      'Phải chạy tốt trên mobile và trong trình duyệt phổ thông.',
      'Quyền truy cập micro có thể bị từ chối; cần fallback bằng nút bấm.',
      'Không backend; mọi nội dung và asset phải đóng gói tĩnh.',
    ],
    en: [
      'Must work on mobile and in common browsers.',
      'Microphone permission can be denied; a button fallback is required.',
      'No backend; all content and assets must ship as static files.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Web Audio',
        body: 'AnalyserNode đo mức âm thanh từ micro để tắt nến; nếu quyền bị từ chối, nút bấm thay thế luồng chính.',
      },
      {
        title: 'Âm thanh và chuyển động',
        body: 'Tone.js tổng hợp hiệu ứng mở thiệp, gõ chữ và tiếng nến; animation chạy bằng CSS/JS, không phụ thuộc thư viện nặng.',
      },
      {
        title: 'Nội dung cá nhân',
        body: 'Countdown, lời nhắn và góc riêng cho từng người; một site dùng Gemini sinh thử thách tiếng Nhật và gợi ý văn hoá.',
      },
    ],
    en: [
      {
        title: 'Web Audio',
        body: 'An AnalyserNode measures microphone level to blow out candles; when permission is denied, a button replaces the main flow.',
      },
      {
        title: 'Sound and motion',
        body: 'Tone.js synthesises card-opening, typing and candle sounds; animation runs on CSS/JS without heavy libraries.',
      },
      {
        title: 'Personal content',
        body: 'Countdowns, messages and a private section per recipient; one site uses Gemini to generate Japanese challenges and cultural tips.',
      },
    ],
  },
  notes: {
    vi: [
      'Không có analytics; nội dung chỉ dành cho người nhận.',
      'Hai website hiện chạy trực tiếp dưới tên miền chính tại leducisme.cv/snbn/ và leducisme.cv/quynhnhi/; bản thứ ba đã lưu trữ tĩnh nội bộ.',
    ],
    en: [
      'No analytics; content is intended only for the recipients.',
      'Two sites stay live directly under the main domain at leducisme.cv/snbn/ and leducisme.cv/quynhnhi/; the third is archived locally.',
    ],
  },
  links: [
    {
      href: 'https://leducisme.cv/snbn/',
      kind: 'live',
      label: { vi: 'Bích Ngọc', en: 'Bích Ngọc' },
    },
    {
      href: 'https://leducisme.cv/quynhnhi/',
      kind: 'live',
      label: { vi: 'Quỳnh Nhi', en: 'Quỳnh Nhi' },
    },
  ],
};
