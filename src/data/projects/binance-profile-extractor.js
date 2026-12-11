// Binance Profile Extractor — Manifest V3 network capture.
export default {
  slug: 'binance-profile-monitor',
  title: 'Binance Profile Extractor',
  category: { vi: 'Chrome extension', en: 'Chrome extension' },
  year: '2025',
  status: 'shipped',
  group: 'systems',
  domain: 'web',
  role: { vi: 'Thiết kế và phát triển extension', en: 'Extension design and development' },
  stack: ['Chrome MV3', 'chrome.webRequest', 'chrome.storage', 'Clipboard API'],
  specs: [
    {
      label: { vi: 'Cơ chế bắt', en: 'Interception' },
      value: { vi: 'chrome.webRequest · Manifest V3', en: 'chrome.webRequest · Manifest V3' },
    },
    {
      label: { vi: 'Định dạng xuất', en: 'Export format' },
      value: { vi: 'Block YAML chuẩn indent · 1 chạm', en: 'Indented YAML block · 1-click copy' },
    },
    {
      label: { vi: 'Phạm vi chạy', en: 'Runtime scope' },
      value: { vi: 'Chỉ tab profile · chrome.storage.local', en: 'Profile tab only · chrome.storage.local' },
    },
  ],
  summary: {
    vi: 'Extension Manifest V3 bắt UserID ẩn của creator Binance Square từ network request và xuất cấu hình YAML.',
    en: 'A Manifest V3 extension that captures hidden Binance Square creator UserIDs from network requests and exports YAML config.',
  },
  context: {
    vi: 'Crawler cần danh sách KOL kèm trọng số. UserID không nằm trong DOM; lấy thủ công qua DevTools cho từng profile rất chậm và dễ sai.',
    en: 'The crawler needs a weighted list of KOLs. The UserID is not in the DOM, and pulling it by hand from DevTools for every profile is slow and error-prone.',
  },
  constraints: {
    vi: [
      'Manifest V3 thay đổi cách chặn request so với bản cũ.',
      'Dữ liệu phải sống qua lần khởi động lại trình duyệt.',
      'Chỉ được chạy khi người dùng mở trang profile, không thu thập nền.',
    ],
    en: [
      'Manifest V3 changed how requests can be intercepted.',
      'Captured data must survive a browser restart.',
      'It may only run while a profile page is open; no background collection.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Bắt request',
        body: 'chrome.webRequest lọc call queryUserProfilePageContentsWithFilter trên trang profile.',
      },
      {
        title: 'Bóc UserID',
        body: 'Parse targetSquareUid và username, chuẩn hoá thành block YAML đúng indent.',
      },
      {
        title: 'Lưu và xuất',
        body: 'chrome.storage.local, badge đếm, toggle monitoring, copy một chạm.',
      },
    ],
    en: [
      {
        title: 'Intercept the request',
        body: 'chrome.webRequest filters the queryUserProfilePageContentsWithFilter call on profile pages.',
      },
      {
        title: 'Extract the UserID',
        body: 'Parse targetSquareUid and the username, then normalise both into a correctly indented YAML block.',
      },
      {
        title: 'Persist and export',
        body: 'chrome.storage.local, a capture-count badge, a monitoring toggle and one-click copy.',
      },
    ],
  },
  notes: {
    vi: ['Chỉ chạy khi người dùng mở trang profile; không thu thập dữ liệu nền ngoài phạm vi đó.'],
    en: ['Runs only while a profile page is open; no background collection beyond that.'],
  },
  links: [{ href: 'https://github.com/leduc2404/BinanceExtention', kind: 'source' }],
};
