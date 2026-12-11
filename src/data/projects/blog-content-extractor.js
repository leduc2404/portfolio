// Blog Content Extractor — article to Markdown, with AI cleanup.
export default {
  slug: 'blog-content-extractor',
  title: 'Blog Content Extractor',
  category: { vi: 'Chrome extension', en: 'Chrome extension' },
  year: '2025',
  status: 'shipped',
  group: 'systems',
  domain: 'ai',
  role: { vi: 'Thiết kế và phát triển extension', en: 'Extension design and development' },
  stack: ['Chrome MV3', 'JavaScript', 'Gemini AI', 'DOM API', 'Markdown'],
  specs: [
    {
      label: { vi: 'Trích xuất', en: 'Extraction' },
      value: { vi: 'DOM content script · giữ ảnh lazy', en: 'DOM content script · lazy images' },
    },
    {
      label: { vi: 'Biên tập AI', en: 'AI rewrite' },
      value: { vi: 'Gemini AI · chỉnh temperature', en: 'Gemini AI · tunable temperature' },
    },
    {
      label: { vi: 'Đầu ra', en: 'Output' },
      value: { vi: 'Markdown + tag + meta description', en: 'Markdown + tags + meta description' },
    },
  ],
  summary: {
    vi: 'Extension Manifest V3 chuyển bài viết thành Markdown sạch bằng DOM và Gemini, kèm tag và meta description.',
    en: 'A Manifest V3 extension that turns articles into clean Markdown with DOM extraction and Gemini, including tags and a meta description.',
  },
  context: {
    vi: 'Blog affiliate cần nguồn nội dung đều đặn. Viết lại từ đầu tốn thời gian; sao chép thủ công thì lẫn cả menu, quảng cáo và ảnh lazy-load.',
    en: 'The affiliate blog needs a steady flow of content. Writing from scratch takes time; manual copying drags in menus, ads and lazy-loaded images.',
  },
  constraints: {
    vi: [
      'Cấu trúc DOM khác nhau ở mỗi trang.',
      'Phải giữ được ảnh trong bài, kể cả ảnh tải muộn.',
      'Chỉ dùng cho bài có quyền sử dụng, không phải crawler hàng loạt.',
    ],
    en: [
      'Every site structures its DOM differently.',
      'In-article images must survive, including lazy-loaded ones.',
      'Only for content you have the right to use — not a bulk crawler.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Tách nội dung',
        body: 'Content script đọc DOM, giữ heading, paragraph và image, loại bỏ nav, sidebar và quảng cáo.',
      },
      {
        title: 'Xử lý bằng AI',
        body: 'Gemini phân loại chủ đề, viết lại cho dễ đọc và chuẩn SEO; temperature chỉnh được giữa bám sát và sáng tạo.',
      },
      {
        title: 'Xuất Markdown',
        body: 'Heading hierarchy, tag, meta description; sao chép một chạm sang trang quản trị blog.',
      },
    ],
    en: [
      {
        title: 'Isolate the content',
        body: 'A content script reads the DOM, keeps headings, paragraphs and images, and drops navigation, sidebars and ads.',
      },
      {
        title: 'Process with AI',
        body: 'Gemini classifies the topic and rewrites for readability and SEO, with temperature control between faithful and creative.',
      },
      {
        title: 'Export Markdown',
        body: 'Heading hierarchy, tags and meta description; one click copies it into the blog admin.',
      },
    ],
  },
  notes: {
    vi: ['Không lưu nội dung ra server ngoài Google API.'],
    en: ['Content is not stored on any server other than the Google API.'],
  },
  links: [{ href: 'https://github.com/leduc2404/blog-content-extractor', kind: 'source' }],
};
