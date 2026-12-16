// Keepframe — native Windows desktop client & desktop-pinned widget (Tauri v2 + Rust + React 19).
export default {
  slug: 'keepframe',
  code: 'SYS-01',
  title: 'Keepframe — Desktop Client & Widget',
  kind: { vi: 'Ứng dụng Desktop mã nguồn mở', en: 'Open-source desktop app' },
  category: { vi: 'Desktop Native & Kiến trúc Giao thức', en: 'Native Desktop & Protocol SDK' },
  year: '2026',
  status: 'live',
  group: 'systems',
  domain: 'local',
  role: { vi: 'Kiến trúc monorepo, Rust Win32 & SDK', en: 'Monorepo architecture, Rust Win32 & SDK' },
  stack: [
    'Tauri v2',
    'Rust (Win32)',
    'React 19',
    'TypeScript',
    'Dexie / IndexedDB',
    'WebSocket',
    'FFmpeg',
    'Bun',
  ],
  ledgerMeta: {
    vi: 'Tauri v2 · Win32 Widget · SDK 5 tầng · 82 kB',
    en: 'Tauri v2 · Win32 Widget · 5-layer SDK · 82 kB',
  },
  specs: [
    {
      label: { vi: 'Native Host', en: 'Native host' },
      value: { vi: 'Win32 Widget 356×384 · Mutex', en: 'Win32 Widget 356×384 · Mutex' },
    },
    {
      label: { vi: 'Hiệu năng & Cache', en: 'Footprint & cache' },
      value: { vi: '82 kB / 8.6 kB · LRU 300 tin', en: '82 kB / 8.6 kB · 300-item LRU' },
    },
    {
      label: { vi: 'Giao thức & BYOK', en: 'Protocol & BYOK' },
      value: { vi: 'SDK 5 tầng · trích APK thuần Rust', en: '5-layer SDK · Rust APK scan' },
    },
  ],
  cvBullets: {
    vi: [
      'Xây monorepo Tauri v2 + Rust (Win32) + React 19 với Widget ghim nền Desktop (GWLP_HWNDPARENT / HWND_BOTTOM), mutex đơn tiến trình và bộ trích key APK/XAPK thuần Rust theo chuẩn BYOK.',
      'Thiết kế SDK 5 tầng (@keepframe/core), bộ đệm Dexie LRU 300 tin (< 1 MB), nén video FFmpeg < 6 MB và tối ưu chunk khởi chạy 82 kB / widget 8.6 kB.',
    ],
    en: [
      'Engineered a Tauri v2 + Rust (Win32) + React 19 monorepo featuring a desktop-pinned widget (GWLP_HWNDPARENT / HWND_BOTTOM), single-instance mutex, and a pure-Rust BYOK APK/XAPK key extractor.',
      'Architected a 5-layer TypeScript SDK (@keepframe/core), 300-item LRU Dexie cache (< 1 MB), async FFmpeg < 6 MB video pipeline, and 82 kB / 8.6 kB route-split bundles.',
    ],
  },
  summary: {
    vi: 'Ứng dụng desktop native cho Windows và Widget ghim màn hình mã nguồn mở (Tauri v2 + Rust + React 19) giao tiếp trực tiếp không qua proxy.',
    en: 'Unofficial open-source native Windows client and desktop-pinned widget (Tauri v2 + Rust + React 19) communicating directly without relay proxies.',
  },
  context: {
    vi: 'Locket vốn tối ưu cho widget điện thoại; đưa trải nghiệm đó lên Windows bằng Electron hay tab trình duyệt gây tốn RAM và không ghim được xuống nền Desktop. Keepframe xây từ đầu bằng Tauri v2 + Rust (Win32) và mô hình BYOK sạch tuyệt đối.',
    en: 'Mobile-first photo widgets leave Windows users with heavy Electron wrappers or browser tabs that cannot pin beneath open windows. Keepframe solves this cleanly with Tauri v2, native Win32 hooks, and strict clean-room BYOK.',
  },
  constraints: {
    vi: [
      'Widget 356×384 phải bám phía sau mọi cửa sổ ứng dụng, sống sót qua phím tắt Win+D và giữ khung DWM sạch không viền.',
      'Tuyệt đối không nhúng sẵn Firebase API key bên thứ ba trong Git hoặc bộ cài; không vượt rào bảo mật Firebase App Check.',
      'Hai cửa sổ WebView2 chạy đồng thời phải đồng bộ trạng thái không lặp vô hạn và giữ RAM/bundle ở mức tối giản.',
    ],
    en: [
      'The 356×384 widget must stay anchored beneath active windows, survive Win+D transitions, and render cleanly via DWM.',
      'Zero hardcoded third-party Firebase API keys in source or installers, while strictly respecting server-side App Check boundaries.',
      'Dual WebView2 windows must stay synchronised without feedback loops while keeping bundle size and RAM minimal.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Ghim Win32 & Single-Instance Mutex',
        body: 'Subclass cửa sổ với GWLP_HWNDPARENT trỏ về WorkerW/Progman, chặn WM_WINDOWPOSCHANGING về HWND_BOTTOM, khử bo viền DWM và khoá mutex Local\\Keepframe_SingleInstance_v1.',
      },
      {
        title: 'Trích xuất & xác thực key thuần Rust',
        body: 'Quét trực tiếp file .apk/.xapk/.apkm (có giới hạn chống zip-bomb), đọc chứng chỉ X.509 SHA-1 và kiểm tra sống với Firebase trước khi lưu vào %APPDATA%.',
      },
      {
        title: 'SDK 5 tầng & Resilience',
        body: '@keepframe/core dùng chung cho Desktop và CLI: refresh JWT single-flight, phân trang Firestore locket/history 30 tin, GCS upload nén FFmpeg < 6 MB, WebSocket chat và Rollcall khoá tuần ISO + backoff.',
      },
      {
        title: 'Cache Dexie LRU & tách bundle 82 kB / 8.6 kB',
        body: 'Compound index [ownerUid+createdAtMs] tự cắt tỉa ở 300 tin (< 1 MB), BroadcastChannel gắn WINDOW_ID chống echo và React.memo cho toàn bộ lưới ảnh.',
      },
    ],
    en: [
      {
        title: 'Native Win32 pinning & single-instance mutex',
        body: 'Parents the widget to WorkerW/Progman via GWLP_HWNDPARENT, subclasses WM_WINDOWPOSCHANGING to force HWND_BOTTOM, disables DWM chrome, and guards relaunches with a Win32 mutex.',
      },
      {
        title: 'Pure-Rust BYOK key & cert extractor',
        body: 'Scans .apk/.xapk/.apkm packages locally with zip-bomb bounds, extracts X.509 SHA-1 fingerprints, and live-verifies keys against Firebase before persisting to %APPDATA%.',
      },
      {
        title: '5-layer TypeScript SDK (@keepframe/core)',
        body: 'Shared by Desktop and CLI: single-flight JWT refresh, locket/history cursor pagination, async FFmpeg < 6 MB GCS uploads, real-time WebSocket chat, and ISO-bounded Rollcall with backoff.',
      },
      {
        title: 'Dexie LRU cache & 82 kB / 8.6 kB splitting',
        body: 'Compound index [ownerUid+createdAtMs] prunes stale moments at 300 items (< 1 MB), WINDOW_ID prevents BroadcastChannel echo loops, and React.memo keeps feed scrolling flat.',
      },
    ],
  },
  incident: {
    vi: 'Ngày từ JSON cache IndexedDB hoặc IPC từng gây crash trắng màn hình khi hydrate sai định dạng, đồng thời đóng app dễ bỏ sót tiến trình trùng. Chuẩn hoá hydrateMomentDates + AppErrorBoundary và Win32 Mutex giải quyết dứt điểm.',
    en: 'Malformatted cached dates across IndexedDB and IPC previously triggered blank-screen crashes, while tray relaunches risked duplicate processes. Enforcing hydrateMomentDates, AppErrorBoundary, and a Win32 mutex resolved both.',
  },
  notes: {
    vi: [
      'Phát hành bản v1.0.0 kèm bộ cài Windows (.exe NSIS ~4.1 MB, .msi ~5.7 MB), CLI companion và 29 unit test tự động.',
      'Tôn trọng ranh giới Firebase App Check: ánh xạ lỗi 401 sang hướng dẫn chia sẻ link mời thay vì giả mạo attestation.',
    ],
    en: [
      'Shipped v1.0.0 with signed-structure Windows installers (.exe NSIS ~4.1 MB, .msi ~5.7 MB), @keepframe/cli, and 29 automated unit tests.',
      'Respects Firebase App Check boundaries: maps server 401 responses to an invite-link fallback instead of spoofing device attestation.',
    ],
  },
  links: [
    {
      href: 'https://github.com/leduc2404/keepframe/releases/latest',
      kind: 'external',
      label: { vi: 'Tải v1.0.0', en: 'Release v1.0.0' },
    },
    { href: 'https://github.com/leduc2404/keepframe', kind: 'source' },
  ],
};
