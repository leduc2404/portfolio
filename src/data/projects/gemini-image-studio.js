// Gemini Image Studio — local image tooling with a quota-aware proxy.
export default {
  slug: 'gemini-image-studio',
  title: 'Gemini Image Studio',
  category: { vi: 'Công cụ AI', en: 'AI tooling' },
  year: '2025',
  status: 'operating',
  group: 'systems',
  domain: 'ai',
  role: { vi: 'Frontend và hạ tầng', en: 'Frontend and infrastructure' },
  stack: ['React', 'Vite', 'Gemini 3 Pro Image', 'Gemini 2.5 Flash', 'Rust / Tauri', 'Cloudflare Tunnel'],
  specs: [
    {
      label: { vi: 'Đầu ra', en: 'Output' },
      value: { vi: 'Tối đa 4K · 14 ảnh tham chiếu', en: 'Up to 4K · 14 reference images' },
    },
    {
      label: { vi: 'Điều phối quota', en: 'Quota proxy' },
      value: { vi: 'Rust/Tauri · đổi tài khoản khi 429', en: 'Rust/Tauri · account failover on 429' },
    },
    {
      label: { vi: 'Truy cập & lưu', en: 'Access & storage' },
      value: { vi: 'Cloudflare Tunnel · lịch sử cục bộ', en: 'Cloudflare Tunnel · local history' },
    },
  ],
  summary: {
    vi: 'Studio ảnh trên Gemini 3 Pro Image: đầu ra 4K, tối đa 14 ảnh tham chiếu, Google Search grounding và lịch sử lưu cục bộ.',
    en: 'An image studio on Gemini 3 Pro Image: 4K output, up to 14 reference images, Google Search grounding and local history.',
  },
  context: {
    vi: 'Tôi cần thumbnail và ảnh sản phẩm liên tục cho blog và kênh nội dung. API ảnh thương mại vượt ngân sách; free tier của Google lại giới hạn quota theo từng tài khoản.',
    en: "I need thumbnails and product images constantly for the blog and content channels. Commercial image APIs were out of budget, and Google's free tier caps quota per account.",
  },
  constraints: {
    vi: [
      'Một key duy nhất liên tục trả 429 khi dùng nhiều.',
      'Không muốn mở port router để truy cập từ bên ngoài.',
      'Lịch sử và ảnh phải ở lại trên máy người dùng.',
    ],
    en: [
      'A single key returned 429s under any real load.',
      'No router port-forwarding just to reach the tool remotely.',
      "History and images must stay on the user's machine.",
    ],
  },
  approach: {
    vi: [
      {
        title: 'Client React',
        body: 'Chọn tỉ lệ và độ phân giải đến 4K, template prompt, tối đa 14 ảnh tham chiếu và Google Search grounding. Gemini Flash mở rộng prompt ngắn thành mô tả đầy đủ; lịch sử lưu local.',
      },
      {
        title: 'Proxy đa tài khoản',
        body: 'Một tiến trình Rust/Tauri gom nhiều tài khoản Google, chọn quota tốt nhất và đổi tài khoản khi gặp 429.',
      },
      {
        title: 'Truy cập từ xa',
        body: 'Cloudflare Tunnel tạo kết nối ra ngoài, không mở port và không cần IP tĩnh.',
      },
      {
        title: 'Lưu và xuất',
        body: 'Ảnh chuyển sang Blob để tải hoặc sao chép trực tiếp; không gửi dữ liệu tới server thứ ba ngoài Google.',
      },
    ],
    en: [
      {
        title: 'React client',
        body: 'Aspect ratio and resolution up to 4K, prompt templates, up to 14 reference images and Google Search grounding. Gemini Flash expands short prompts into full descriptions; history stays local.',
      },
      {
        title: 'Multi-account proxy',
        body: 'A Rust/Tauri process pools Google accounts, picks the healthiest quota and switches accounts on a 429.',
      },
      {
        title: 'Remote access',
        body: 'A Cloudflare Tunnel creates an outbound connection, with no open ports and no static IP.',
      },
      {
        title: 'Save and export',
        body: 'Images become blobs for download or clipboard copy; nothing leaves the machine except calls to Google.',
      },
    ],
  },
  notes: {
    vi: [
      'Bản chạy nội bộ, không có demo công khai.',
      'Phụ thuộc free tier nên không phù hợp cho workload cần SLA.',
    ],
    en: [
      'Runs privately; there is no public demo.',
      'Depends on free tiers, so it is not suitable for workloads that need an SLA.',
    ],
  },
  links: [],
};
