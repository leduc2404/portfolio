// Orbit OKX — signed API client for OKX Square.
// Revenue figures are gross, self-recorded and approximate.
export default {
  slug: 'orbit-okx',
  title: 'Orbit OKX Automation',
  category: { vi: 'Tự động hoá', en: 'Automation' },
  year: '2026',
  status: 'shipped',
  group: 'systems',
  domain: 'automation',
  role: { vi: 'Phân tích API, backend, vận hành đa tài khoản', en: 'API protocol analysis, backend, multi-account operations' },
  stack: ['Python', 'curl_cffi', 'ECDSA P-256', 'SQLite', 'Gemini', 'YAML'],
  specs: [
    {
      label: { vi: 'Chữ ký request', en: 'Request signing' },
      value: { vi: 'ECDSA P-256 + X-Id (MD5)', en: 'ECDSA P-256 + X-Id (MD5)' },
    },
    {
      label: { vi: 'TLS & phiên', en: 'TLS & session' },
      value: { vi: 'curl_cffi · làm mới 2h / 500 req', en: 'curl_cffi · refresh 2h / 500 req' },
    },
    {
      label: { vi: 'Nguồn & media', en: 'Sources & media' },
      value: { vi: '4 crawler · OSS Content-Type rỗng', en: '4 crawlers · empty Content-Type OSS' },
    },
  ],
  summary: {
    vi: 'Client API có chữ ký ECDSA cho OKX Square: xuất bản và tương tác trên nhiều tài khoản mà không cần trình duyệt, mỗi tài khoản có khoá ký và proxy riêng.',
    en: 'An ECDSA-signed API client for OKX Square: publish and engage across accounts without a browser, with per-account signing keys and proxies.',
  },
  context: {
    vi: 'OKX Square trả thưởng theo nội dung và tương tác. Tự động hoá bằng trình duyệt vừa chậm vừa dễ bị phát hiện, nên tôi xây client gọi thẳng API của ứng dụng OKX. Dự án chạy trong một chiến dịch ngắn để kiểm chứng cách vận hành.',
    en: 'OKX Square rewards content and engagement. Browser automation was slow and easy to detect, so I built a client against the OKX app API. The project ran for a short campaign to validate the operating model.',
  },
  constraints: {
    vi: [
      'Mỗi request POST/PUT phải ký ECDSA P-256 và gửi kèm timestamp, public key, device id và session id.',
      'Token và device id hết hạn theo phiên; cookie phải được nạp lại mà không khởi động lại tiến trình.',
      'Upload ảnh qua presigned URL yêu cầu không gửi Content-Type; sai một header là hỏng toàn bộ bài.',
      'Nhiều tài khoản trên cùng IP dễ bị giới hạn; proxy và delay phải cấu hình theo từng tài khoản.',
    ],
    en: [
      'Every POST/PUT must be signed with ECDSA P-256 and carry a timestamp, public key, device id and session id.',
      'Tokens and device ids expire per session; cookies must be reloaded without restarting the process.',
      'Image upload through the presigned URL requires an empty Content-Type; one wrong header breaks the post.',
      'Many accounts on one IP hit rate limits; proxies and delays must be configured per account.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Dựng lại hợp đồng request',
        body: 'Đọc traffic của app để xác định header, thứ tự tham số và hai lớp chữ ký: X-Id (MD5 của DevId + path + UUID) và X-Client-Signature (ECDSA P-256 trên path + body + timestamp, DER → Base64).',
      },
      {
        title: 'TLS và vòng đời phiên',
        body: 'curl_cffi giả lập TLS fingerprint của Chrome; session được tạo lại sau 2 giờ hoặc 500 request. Cookie được đọc lại từ đĩa khi token hết hạn, không cần restart.',
      },
      {
        title: 'Chuỗi xuất bản ảnh',
        body: 'Presign → PUT lên OSS với Content-Type rỗng → publish. Nội dung được quét $COIN và #hashtag để gửi kèm vị trí occurrence đúng định dạng của OKX.',
      },
      {
        title: 'Vận hành đa tài khoản',
        body: 'Cấu hình YAML chọn tài khoản, proxy và delay ngẫu nhiên. Bốn crawler (OKX, Binance, KuCoin, SosoValue) lấy bài nguồn; Gemini viết lại; SQLite lưu trạng thái từng bài.',
      },
    ],
    en: [
      {
        title: 'Rebuild the request contract',
        body: 'Inspect app traffic to recover headers, parameter order and two signature layers: X-Id (MD5 of DevId + path + UUID) and X-Client-Signature (ECDSA P-256 over path + body + timestamp, DER to Base64).',
      },
      {
        title: 'TLS and session lifetime',
        body: 'curl_cffi impersonates Chrome TLS fingerprints; the session is rebuilt after two hours or 500 requests. Cookies are reloaded from disk when a token expires, with no restart.',
      },
      {
        title: 'Image publishing chain',
        body: 'Presign, PUT to OSS with an empty Content-Type, then publish. Content is scanned for $COIN and #hashtag tokens so occurrence positions match OKX expectations.',
      },
      {
        title: 'Multi-account operations',
        body: 'A YAML config selects accounts, proxies and random delays. Four crawlers (OKX, Binance, KuCoin, SosoValue) source posts; Gemini rewrites them; SQLite stores per-post state.',
      },
    ],
  },
  incident: {
    vi: 'Presigned URL nhận sai Content-Type từng làm hỏng một bài đã có nội dung. Chuỗi ảnh được tách khỏi bước publish: lỗi upload được đánh dấu riêng và không đẩy bài sang trạng thái đã đăng.',
    en: 'A presigned URL with the wrong Content-Type once broke a post that already had copy. The image chain is now separate from publish: an upload failure is marked on its own and never moves the post to published.',
  },
  notes: {
    vi: [
      'Mã nguồn không công khai; cookie và khoá ký được loại khỏi mọi bản chia sẻ.',
      'Dự án dừng sau chiến dịch ngắn; không vận hành liên tục.',
    ],
    en: [
      'The source is private; cookies and signing keys are removed from any shared copy.',
      'The project stopped after the short campaign and is not running continuously.',
    ],
  },
  links: [],
};
