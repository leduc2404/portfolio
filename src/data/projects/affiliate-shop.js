// Affiliate Shop — storefront and catalogue pipeline.
export default {
  slug: 'affiliate-shop',
  title: 'Affiliate Shop Platform',
  category: { vi: 'Sản phẩm web', en: 'Web product' },
  year: '2025',
  status: 'live',
  group: 'systems',
  domain: 'web',
  role: { vi: 'Thiết kế, frontend, data pipeline, admin', en: 'Design, frontend, data pipeline, admin' },
  stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Python', 'Selenium', 'Vercel'],
  specs: [
    {
      label: { vi: 'Pipeline dữ liệu', en: 'Data pipeline' },
      value: { vi: '3 bước Python · 29 danh mục', en: '3-step Python · 29 categories' },
    },
    {
      label: { vi: 'Tối ưu đọc', en: 'Read budget' },
      value: { vi: 'Gom document theo danh mục', en: 'Category-batched Firestore docs' },
    },
    {
      label: { vi: 'Triển khai', en: 'Deployment' },
      value: { vi: 'Next.js SSR/ISR · Vercel', en: 'Next.js SSR/ISR · Vercel' },
    },
  ],
  summary: {
    vi: 'Nền tảng affiliate tự dựng: catalog, tìm kiếm, giỏ hàng, blog và trang quản trị, nuôi bằng pipeline Python đưa dữ liệu sản phẩm vào hệ thống.',
    en: 'A self-built affiliate platform: catalogue, search, cart, blog and admin, fed by a Python pipeline that loads product data into the system.',
  },
  context: {
    vi: 'Affiliate marketing không cần vốn hay kho hàng, nhưng cần catalog và nội dung đủ lớn. Tôi không có quyền truy cập API đối tác chính thức, nên phải tự xây luồng dữ liệu từ đầu.',
    en: 'Affiliate marketing needs no capital or inventory, but it does need a catalogue and content. Without access to the official partner API, I had to build the data path myself.',
  },
  constraints: {
    vi: [
      'Không có API Shopee: dữ liệu sản phẩm phải lấy từ nguồn công khai và chuẩn hoá lại.',
      'Firestore tính phí theo lượt đọc; schema phải giữ số read ổn định khi catalog tăng.',
      'Một người làm cả giao diện, admin, nội dung và vận hành.',
    ],
    en: [
      'No Shopee API: product data had to come from public sources and be normalised.',
      'Firestore bills per read; the schema had to keep reads flat as the catalogue grows.',
      'One person building the storefront, admin, content and operations.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Pipeline ba bước',
        body: 'Selenium + BeautifulSoup crawl 29 danh mục; script thứ hai xuất Excel đúng template Batch Custom Links; script thứ ba thay link affiliate kèm sub_id và dọn file trung gian.',
      },
      {
        title: 'Schema đọc tối thiểu',
        body: 'Sản phẩm lưu theo document danh mục thay vì từng document riêng. Admin nhập hàng loạt từ JSON, kiểm tra trùng trước khi ghi.',
      },
      {
        title: 'Trải nghiệm mua',
        body: 'Tìm kiếm, lọc danh mục, giỏ hàng lưu localStorage, copy mã giảm giá một chạm. Blog nhận Markdown từ extension đi kèm.',
      },
      {
        title: 'Triển khai',
        body: 'Next.js trên Vercel với SSR/ISR cho SEO; trang admin có lớp xác thực riêng.',
      },
    ],
    en: [
      {
        title: 'Three-step pipeline',
        body: "Selenium + BeautifulSoup crawl 29 categories; a second script exports Shopee's Batch Custom Links template; a third injects affiliate links with sub_id and cleans intermediate files.",
      },
      {
        title: 'Read-minimal schema',
        body: 'Products live in category documents instead of one document each. Admin bulk-imports JSON and checks for duplicates before writing.',
      },
      {
        title: 'Shopping flow',
        body: 'Search, category filters, a localStorage cart and one-tap discount codes. The blog accepts Markdown from the companion extension.',
      },
      {
        title: 'Deployment',
        body: 'Next.js on Vercel with SSR/ISR for SEO, and a separate authenticated admin area.',
      },
    ],
  },
  notes: {
    vi: ['Dữ liệu sản phẩm thuộc về sàn nguồn; dự án dừng ở mức affiliate cá nhân, không bán lại dữ liệu.'],
    en: ['Product data belongs to the source marketplace; this is a personal affiliate project and the data is not resold.'],
  },
  links: [
    { href: 'https://leducisme.cv/app/affiliate-shop', kind: 'live' },
    { href: 'https://github.com/leduc2404/affiliate-shop', kind: 'source' },
  ],
};
