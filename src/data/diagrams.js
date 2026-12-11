// Interactive architectural blueprints for flagship systems & local-first products.
// Every node carries bilingual engineering mechanism & failure-guard notes for the
// built-in Stage Inspector, and every edge maps exact SVG paths for flow tracing.
export const diagrams = {
  'binance-square': {
    viewBox: '0 0 420 460',
    defaultNode: 'gateway',
    title: {
      vi: 'Sơ đồ hệ thống Binance Square',
      en: 'Binance Square system map',
    },
    desc: {
      vi: 'Luồng chính từ bài nguồn qua hàng đợi SQLite, gateway Gemini và phiên web đến giám sát. Vòng engagement và restream chạy tách.',
      en: 'Main flow from source posts through the SQLite queue, Gemini gateway and web sessions to monitoring. Engagement and restream loops run separately.',
    },
    nodes: [
      {
        id: 'sources',
        stage: '01',
        x: 36,
        y: 16,
        w: 348,
        h: 54,
        title: 'Source posts',
        meta: 'endpoint requests · 4 sources',
        detail: {
          vi: {
            mechanism: 'Gọi thẳng internal endpoint thay vì mở DOM qua Playwright, cắt bộ nhớ và thời gian mỗi vòng.',
            guard: 'Khử trùng theo ID bài nguồn trước khi đẩy vào hàng đợi; lỗi mạng không làm mất mốc crawl.',
          },
          en: {
            mechanism: 'Calls internal endpoints directly instead of rendering DOM with Playwright, cutting memory and cycle time.',
            guard: 'Deduplicates by source post ID before enqueueing; transient network faults keep the cursor intact.',
          },
        },
      },
      {
        id: 'queue',
        stage: '02',
        x: 36,
        y: 100,
        w: 348,
        h: 54,
        title: 'SQLite queue',
        meta: 'WAL · per-post state · retries',
        detail: {
          vi: {
            mechanism: 'SQLite bật chế độ WAL lưu trạng thái crawl, xử lý và đăng cho từng bài riêng lẻ.',
            guard: 'Job lỗi được đánh dấu và retry độc lập — không chặn hàng đợi và không bao giờ đăng lại bài đã xong.',
          },
          en: {
            mechanism: 'SQLite in WAL mode tracks crawl, processing and publish state per individual post.',
            guard: 'Failed jobs are marked and retried alone — never blocking the queue or double-posting completed work.',
          },
        },
      },
      {
        id: 'gateway',
        stage: '03',
        x: 36,
        y: 184,
        w: 348,
        h: 54,
        title: 'Gemini gateway',
        meta: 'quota rotation · 429 fallback',
        key: true,
        detail: {
          vi: {
            mechanism: 'Gemini 2.5 Flash viết lại theo giọng từng tài khoản qua gateway tự dựng luân chuyển nhiều tài khoản Google.',
            guard: 'Khi gặp 429, gateway tự đổi sang key có quota khỏe hơn để giữ chi phí trong ngân sách.',
          },
          en: {
            mechanism: "Gemini 2.5 Flash rewrites in each account's voice through a self-built multi-account quota gateway.",
            guard: 'On HTTP 429, the gateway swaps to a healthier Google key automatically to keep daily runs on budget.',
          },
        },
      },
      {
        id: 'sessions',
        stage: '04',
        x: 36,
        y: 268,
        w: 348,
        h: 54,
        title: 'Web sessions',
        meta: '15 accounts · cookie pool',
        detail: {
          vi: {
            mechanism: 'Thread pool xoay vòng 15 tài khoản đăng bài qua pool cookie phiên web tách biệt.',
            guard: 'Cookie hết hạn giữa lúc gửi chỉ đánh dấu lỗi đúng bài đó và nhường worker cho job kế tiếp.',
          },
          en: {
            mechanism: 'A thread pool rotates 15 accounts publishing through an isolated web-session cookie pool.',
            guard: 'An expired cookie mid-publish marks only that post failed and moves workers cleanly to the next job.',
          },
        },
      },
      {
        id: 'monitor',
        stage: '05',
        x: 36,
        y: 352,
        w: 348,
        h: 54,
        title: 'Monitor',
        meta: 'Telegram alerts · payout report',
        detail: {
          vi: {
            mechanism: 'Daemon kiểm tra trạng thái cookie, số dư và lỗi, gửi cảnh báo tức thời và báo cáo payout mỗi tối qua Telegram.',
            guard: 'Vòng engagement và restream tách khỏi luồng publish để sự cố một nhánh không kéo sập toàn hệ thống.',
          },
          en: {
            mechanism: 'A daemon checks cookie health, balances and failures, sending live Telegram alerts and a nightly payout summary.',
            guard: 'Engagement and restream loops stay decoupled from publishing so faults stay isolated.',
          },
        },
      },
    ],
    edges: [
      { from: 'sources', to: 'queue', path: 'M 210 70 L 210 100' },
      { from: 'queue', to: 'gateway', path: 'M 210 154 L 210 184' },
      { from: 'gateway', to: 'sessions', path: 'M 210 238 L 210 268' },
      { from: 'sessions', to: 'monitor', path: 'M 210 322 L 210 352' },
    ],
    footerLabel: 'ENGAGEMENT / RESTREAM RUN SEPARATELY',
    footerY: 438,
  },

  'orbit-okx': {
    viewBox: '0 0 420 434',
    defaultNode: 'contract',
    title: {
      vi: 'Sơ đồ hệ thống Orbit OKX',
      en: 'Orbit OKX system map',
    },
    desc: {
      vi: 'Luồng chính từ bài nguồn qua Gemini, hợp đồng request có chữ ký ECDSA đến xuất bản. Session refresh và chuỗi ảnh chạy như vòng phụ.',
      en: 'Main flow from source posts through Gemini and the ECDSA request contract to publishing. Session refresh and the image chain run as side loops.',
    },
    nodes: [
      {
        id: 'sources',
        stage: '01',
        x: 36,
        y: 16,
        w: 348,
        h: 54,
        title: 'Source posts',
        meta: 'OKX · Binance · KuCoin · SosoValue',
        detail: {
          vi: {
            mechanism: 'Bốn crawler đọc tín hiệu thị trường từ OKX, Binance, KuCoin và SosoValue rồi chuẩn hoá vào SQLite.',
            guard: 'Lưu trạng thái theo từng bài nguồn để không sinh bài trùng giữa các lần chạy.',
          },
          en: {
            mechanism: 'Four crawlers pull source posts from OKX, Binance, KuCoin and SosoValue into SQLite.',
            guard: 'Per-post state tracking prevents duplicate generation across scheduled cycles.',
          },
        },
      },
      {
        id: 'rewrite',
        stage: '02',
        x: 36,
        y: 100,
        w: 348,
        h: 54,
        title: 'Rewrite & tokenize',
        meta: 'Gemini · $COIN & #hashtag offsets',
        detail: {
          vi: {
            mechanism: 'Gemini viết lại theo giọng từng tài khoản; parser quét $COIN và #hashtag để tính đúng vị trí occurrence OKX yêu cầu.',
            guard: 'Tách cấu hình prompt và giọng viết theo YAML từng tài khoản để dễ điều chỉnh.',
          },
          en: {
            mechanism: 'Gemini rewrites per account voice; a scanner maps exact $COIN and #hashtag occurrence offsets for OKX.',
            guard: 'Account prompts and personas stay isolated in YAML config for clean tuning.',
          },
        },
      },
      {
        id: 'contract',
        stage: '03',
        x: 36,
        y: 184,
        w: 348,
        h: 54,
        title: 'Request contract',
        meta: 'X-Id · ECDSA P-256 · timestamp',
        key: true,
        detail: {
          vi: {
            mechanism: 'Ký hai lớp cho mọi POST/PUT: X-Id (MD5 của DevId + path + UUID) và X-Client-Signature (ECDSA P-256 DER → Base64).',
            guard: 'Gửi đủ timestamp, public key, device id và session id theo đúng thứ tự tham số của app.',
          },
          en: {
            mechanism: 'Dual-layer signing on every POST/PUT: X-Id (MD5 of DevId + path + UUID) and X-Client-Signature (ECDSA P-256 DER → Base64).',
            guard: 'Preserves exact parameter order alongside timestamp, public key, device id and session id.',
          },
        },
      },
      {
        id: 'publish',
        stage: '04',
        x: 36,
        y: 268,
        w: 348,
        h: 54,
        title: 'Publish / engage',
        meta: 'curl_cffi TLS · proxies · delays',
        detail: {
          vi: {
            mechanism: 'curl_cffi giả lập TLS fingerprint Chrome; mỗi tài khoản gắn proxy và delay ngẫu nhiên theo cấu hình YAML.',
            guard: 'Chuỗi ảnh tách khỏi bước publish — lỗi OSS upload không bao giờ đẩy bài sang trạng thái đã đăng.',
          },
          en: {
            mechanism: 'curl_cffi impersonates Chrome TLS fingerprints; each account uses dedicated proxies and randomised YAML delays.',
            guard: 'Image upload stays decoupled from publish — an OSS failure never marks a post published.',
          },
        },
      },
    ],
    edges: [
      { from: 'sources', to: 'rewrite', path: 'M 210 70 L 210 100' },
      { from: 'rewrite', to: 'contract', path: 'M 210 154 L 210 184' },
      { from: 'contract', to: 'publish', path: 'M 210 238 L 210 268' },
    ],
    sideBox: {
      x: 36,
      y: 344,
      w: 348,
      h: 74,
      label: 'SIDE LOOPS',
      lines: [
        'session refresh 2h / 500 req · hot cookie reload',
        'image presign → OSS PUT · empty Content-Type',
      ],
    },
  },

  'video-automation': {
    viewBox: '0 0 420 570',
    defaultNode: 'vision',
    title: {
      vi: 'Sơ đồ pipeline video',
      en: 'Video pipeline system map',
    },
    desc: {
      vi: 'Tám stage: ingest, nhánh audio/AI và nhánh thị giác chạy song song, merge checkpoint, render bằng Remotion và phân phối qua FFmpeg.',
      en: 'Eight stages: ingest, parallel audio/AI and vision branches, checkpoint merge, Remotion render and FFmpeg delivery.',
    },
    annotations: [
      { type: 'label', x: 16, y: 96, text: 'AUDIO / AI' },
      { type: 'label', x: 220, y: 96, text: 'VISION' },
      { type: 'divider', x1: 210, y1: 108, x2: 210, y2: 314 },
    ],
    nodes: [
      {
        id: 'ingest',
        stage: '01',
        x: 36,
        y: 14,
        w: 348,
        h: 52,
        title: 'Ingest',
        meta: 'source clip · timeline',
        detail: {
          vi: {
            mechanism: 'Nạp clip nguồn, tách audio gốc và lập timeline chuẩn để hai nhánh xử lý độc lập.',
            guard: 'Giữ nguyên đoạn âm thanh nền không có thoại để sound test sản phẩm không bị mất.',
          },
          en: {
            mechanism: 'Ingests source clip, extracts audio track and establishes the master timeline for parallel branches.',
            guard: 'Preserves non-speech ambient segments so product sound tests survive untouched.',
          },
        },
      },
      {
        id: 'transcribe',
        stage: '02',
        x: 16,
        y: 108,
        w: 184,
        h: 50,
        narrow: true,
        title: 'Transcribe',
        meta: 'Faster-Whisper',
        detail: {
          vi: {
            mechanism: 'Faster-Whisper bóc lời thoại tiếng Trung cùng mốc thời gian từng đoạn trên CPU.',
            guard: 'Giới hạn luồng CPU để không chiếm nghẽn các job khác chạy song song.',
          },
          en: {
            mechanism: 'Faster-Whisper transcribes Chinese speech with segment timestamps locally on CPU.',
            guard: 'Caps worker threads so transcription never starves concurrent local jobs.',
          },
        },
      },
      {
        id: 'translate',
        stage: '03',
        x: 16,
        y: 186,
        w: 184,
        h: 50,
        narrow: true,
        title: 'Translate',
        meta: 'Gemini · sentence windows',
        detail: {
          vi: {
            mechanism: 'Gemini dịch sang tiếng Việt tự nhiên, căn độ dài câu sát với cửa sổ thoại gốc.',
            guard: 'Ghi bản dịch ra checkpoint ngay khi xong để không tốn quota nếu bước sau gặp lỗi.',
          },
          en: {
            mechanism: 'Gemini translates into natural Vietnamese tuned to match each original speech window.',
            guard: 'Persists output to stage checkpoint immediately so API quota is never wasted on retries.',
          },
        },
      },
      {
        id: 'tts',
        stage: '04',
        x: 16,
        y: 264,
        w: 184,
        h: 50,
        narrow: true,
        title: 'TTS',
        meta: 'timeline fit · atempo',
        detail: {
          vi: {
            mechanism: 'Tổng hợp giọng Việt và khớp thời lượng theo từng cửa sổ bằng atempo có biên an toàn.',
            guard: 'Khoá ngưỡng co giãn video để không phá vỡ nhịp review gốc.',
          },
          en: {
            mechanism: 'Synthesises Vietnamese narration and aligns segment duration with bounded atempo.',
            guard: 'Clamps video stretch bounds so pacing and review rhythm stay natural.',
          },
        },
      },
      {
        id: 'vision',
        stage: '05',
        x: 220,
        y: 108,
        w: 184,
        h: 206,
        narrow: true,
        key: true,
        title: 'OCR + blur',
        extraLines: [
          'sample frames',
          'confidence filter',
          'text regions → mask',
          'Gaussian blur',
          'CV edge fallback',
          'product detail kept',
        ],
        bottomLabel: 'PARALLEL TO 02–04',
        detail: {
          vi: {
            mechanism: 'RapidOCR quét frame mẫu, lọc vùng phụ đề theo confidence và vị trí rồi làm mờ cục bộ song song với nhánh Audio.',
            guard: 'Khi OCR confidence thấp, chuyển sang CV temporal-diff edge fallback thay vì blur mù toàn khung.',
          },
          en: {
            mechanism: 'RapidOCR samples frames, filters burned-in text by confidence and region, and applies targeted Gaussian blur in parallel with Audio.',
            guard: 'Falls back to CV temporal-diff edges when OCR confidence drops, never blind-blurring product detail.',
          },
        },
      },
      {
        id: 'checkpoint',
        stage: '06',
        x: 36,
        y: 344,
        w: 348,
        h: 50,
        title: 'Checkpoint',
        meta: 'per-stage state · resume',
        detail: {
          vi: {
            mechanism: 'Hợp nhất artifact từ hai nhánh và ghi trạng thái từng stage xuống đĩa.',
            guard: 'Cho phép resume trực tiếp từ transcribe, translate, TTS hoặc render khi job dừng giữa chừng.',
          },
          en: {
            mechanism: 'Merges artifacts from both branches and writes per-stage state snapshots to disk.',
            guard: 'Resumes cleanly from transcribe, translate, TTS or render after any mid-run interruption.',
          },
        },
      },
      {
        id: 'render',
        stage: '07',
        x: 36,
        y: 420,
        w: 348,
        h: 50,
        title: 'Render',
        meta: 'Remotion · Chromium',
        detail: {
          vi: {
            mechanism: 'Remotion dựng lớp phụ đề tiếng Việt động và hiệu ứng trực quan trong Chromium.',
            guard: 'Tách riêng bước render khỏi bước dịch/TTS nên lỗi Chromium không buộc chạy lại AI.',
          },
          en: {
            mechanism: 'Remotion composites animated Vietnamese subtitles and visual cues inside Chromium.',
            guard: 'Isolated from upstream AI stages so a render crash never re-runs transcription or TTS.',
          },
        },
      },
      {
        id: 'deliver',
        stage: '08',
        x: 36,
        y: 496,
        w: 348,
        h: 50,
        title: 'Deliver',
        meta: 'FFmpeg · Drive · Telegram',
        detail: {
          vi: {
            mechanism: 'FFmpeg ghép audio, gắn watermark, encode một pass rồi đẩy Google Drive và báo về Telegram.',
            guard: 'Giữ nguyên file trung gian cho đến khi xác nhận upload hoàn tất.',
          },
          en: {
            mechanism: 'FFmpeg muxes audio, applies watermark, encodes in one pass, uploads to Drive and notifies Telegram.',
            guard: 'Retains staged outputs until delivery confirmation succeeds.',
          },
        },
      },
    ],
    edges: [
      { from: 'ingest', to: 'transcribe', path: 'M 108 66 L 108 108' },
      { from: 'ingest', to: 'vision', path: 'M 312 66 L 312 108' },
      { from: 'transcribe', to: 'translate', path: 'M 108 158 L 108 186' },
      { from: 'translate', to: 'tts', path: 'M 108 236 L 108 264' },
      { from: 'tts', to: 'checkpoint', path: 'M 108 314 L 108 344' },
      { from: 'vision', to: 'checkpoint', path: 'M 312 314 L 312 344' },
      { from: 'checkpoint', to: 'render', path: 'M 210 394 L 210 420' },
      { from: 'render', to: 'deliver', path: 'M 210 470 L 210 496' },
    ],
  },

  'bds-phamland': {
    viewBox: '0 0 420 434',
    defaultNode: 'schema',
    title: {
      vi: 'Sơ đồ hệ thống Pham Land',
      en: 'Pham Land system map',
    },
    desc: {
      vi: 'Luồng quản trị có kiểm soát, nén ảnh client, parser AI và trang công khai Next.js App Router tối ưu SEO cùng Server Actions gửi lead về Telegram.',
      en: 'Controlled admin with client compression and AI news parser feeding normalised Firestore collections, Next.js App Router SSR/SEO and Telegram lead server actions.',
    },
    annotations: [
      { type: 'label', x: 16, y: 24, text: 'PUBLIC / SEO' },
      { type: 'label', x: 220, y: 24, text: 'ADMIN / OPS' },
    ],
    nodes: [
      {
        id: 'public',
        stage: '01',
        x: 16,
        y: 36,
        w: 184,
        h: 72,
        narrow: true,
        title: 'App Router SSR',
        extraLines: ['JSON-LD · sitemap', 'stable VI slugs'],
        detail: {
          vi: {
            mechanism: 'Next.js 16 App Router render phía server toàn bộ danh mục và chi tiết kèm RealEstateAgent/Listing JSON-LD.',
            guard: 'URL tiếng Việt cố định và giới hạn read Firestore ổn định khi số lượng tin tăng.',
          },
          en: {
            mechanism: 'Next.js 16 App Router server-renders listings and articles with RealEstateAgent/Listing JSON-LD.',
            guard: 'Preserves stable Vietnamese URLs and keeps Firestore reads flat as listings grow.',
          },
        },
      },
      {
        id: 'admin',
        stage: '02',
        x: 220,
        y: 36,
        w: 184,
        h: 72,
        narrow: true,
        title: 'Admin + AI parser',
        extraLines: ['Firebase Auth CRUD', 'client image compress'],
        detail: {
          vi: {
            mechanism: 'Quản trị xác thực Firebase Auth, nén ảnh trên trình duyệt trước khi upload và parser AI trích xuất tin tức thành bản ghi nháp.',
            guard: 'Validate dữ liệu trước khi ghi Firestore; mọi bản ghi từ parser AI đều qua kiểm duyệt tay.',
          },
          en: {
            mechanism: 'Firebase Auth CRUD with browser-side image compression and an AI news parser drafting structured listings.',
            guard: 'Validates every field before writing to Firestore; operators review AI-parsed records before publish.',
          },
        },
      },
      {
        id: 'schema',
        stage: '03',
        x: 36,
        y: 146,
        w: 348,
        h: 58,
        key: true,
        title: 'Firestore normalised schema',
        meta: 'properties · articles · consignments',
        detail: {
          vi: {
            mechanism: 'Ba collection chuẩn hoá giá, diện tích, vị trí và ảnh để dùng chung giữa card, bộ lọc và trang chi tiết.',
            guard: 'Tránh query phân mảnh giúp kiểm soát chi phí read trên gói Firestore.',
          },
          en: {
            mechanism: 'Three normalised collections share price, area, location and image shapes across cards, filters and detail views.',
            guard: 'Eliminates fragmented reads to keep per-read Firestore billing predictable.',
          },
        },
      },
      {
        id: 'actions',
        stage: '04',
        x: 36,
        y: 240,
        w: 348,
        h: 54,
        title: 'Server Actions',
        meta: '4 lead forms · payload normaliser',
        detail: {
          vi: {
            mechanism: 'Bốn form lead (trang chủ, liên hệ, ký gửi, sidebar) chuẩn hoá payload qua Next.js Server Actions.',
            guard: 'Token Telegram giữ hoàn toàn ở phía server, không bao giờ lộ ra bundle client.',
          },
          en: {
            mechanism: 'Four lead forms (home, contact, consignment, sidebar) normalise submissions inside Next.js Server Actions.',
            guard: 'Keeps Telegram bot tokens strictly server-side, never exposed in client bundles.',
          },
        },
      },
      {
        id: 'telegram',
        stage: '05',
        x: 36,
        y: 330,
        w: 348,
        h: 54,
        title: 'Telegram lead desk',
        meta: 'instant agency routing · zero polling',
        detail: {
          vi: {
            mechanism: 'Đẩy trực tiếp thông tin khách liên hệ và ký gửi về kênh Telegram vận hành của đại lý.',
            guard: 'Bản ghi ký gửi đồng thời lưu vào collection consignments để không thất lạc lead.',
          },
          en: {
            mechanism: 'Routes contact and property consignment inquiries straight to the agency Telegram channel.',
            guard: 'Persists consignments in Firestore alongside notification so no lead is lost.',
          },
        },
      },
    ],
    edges: [
      { from: 'public', to: 'schema', path: 'M 108 108 L 108 146' },
      { from: 'admin', to: 'schema', path: 'M 312 108 L 312 146' },
      { from: 'schema', to: 'actions', path: 'M 210 204 L 210 240' },
      { from: 'actions', to: 'telegram', path: 'M 210 294 L 210 330' },
    ],
    footerLabel: 'PRIVATE CLIENT REPO · LIVE AT BDSPHAMLAND.COM',
    footerY: 414,
  },

  'gemini-image-studio': {
    viewBox: '0 0 420 434',
    defaultNode: 'proxy',
    title: {
      vi: 'Sơ đồ hệ thống Gemini Image Studio',
      en: 'Gemini Image Studio system map',
    },
    desc: {
      vi: 'Giao diện React cục bộ kết nối qua Cloudflare Tunnel đến proxy Rust/Tauri gom nhiều tài khoản Google và chuyển đổi khi gặp 429.',
      en: 'Local React client connecting over Cloudflare Tunnel to a Rust/Tauri multi-account quota proxy with 429 failover to Gemini image models.',
    },
    nodes: [
      {
        id: 'client',
        stage: '01',
        x: 36,
        y: 16,
        w: 348,
        h: 56,
        title: 'React 4K Studio client',
        meta: '14 refs · templates · Search grounding',
        detail: {
          vi: {
            mechanism: 'Chọn tỉ lệ và độ phân giải đến 4K, ghép tối đa 14 ảnh tham chiếu, bật Google Search grounding và mở rộng prompt qua Gemini Flash.',
            guard: 'Lịch sử và ảnh giữ hoàn toàn dạng local Blob — tải hoặc copy thẳng mà không qua server thứ ba.',
          },
          en: {
            mechanism: 'Controls aspect ratio up to 4K, up to 14 reference images, Search grounding and Gemini Flash prompt expansion.',
            guard: 'History and outputs remain local Blobs for download or clipboard copy — zero third-party storage.',
          },
        },
      },
      {
        id: 'tunnel',
        stage: '02',
        x: 36,
        y: 102,
        w: 348,
        h: 54,
        title: 'Cloudflare Tunnel',
        meta: 'outbound-only · zero open router ports',
        detail: {
          vi: {
            mechanism: 'Mở đường truy cập từ xa bằng kết nối hướng ra ngoài (outbound) không cần IP tĩnh.',
            guard: 'Không mở port router nội bộ, thu nhỏ bề mặt tấn công mạng gia đình.',
          },
          en: {
            mechanism: 'Provides remote reachability through an outbound-only tunnel with no static IP required.',
            guard: 'Zero router port-forwarding, keeping the local host shielded from direct inbound scans.',
          },
        },
      },
      {
        id: 'proxy',
        stage: '03',
        x: 36,
        y: 186,
        w: 348,
        h: 56,
        key: true,
        title: 'Rust / Tauri quota proxy',
        meta: 'multi-account pool · 429 failover',
        detail: {
          vi: {
            mechanism: 'Tiến trình Rust/Tauri theo dõi sức khoẻ quota của nhiều tài khoản Google và chọn tài khoản tốt nhất cho từng request.',
            guard: 'Khi gặp 429 hoặc token hết hạn, tự xoay sang tài khoản kế tiếp trong mili-giây mà không làm đứt phiên tạo ảnh.',
          },
          en: {
            mechanism: 'A Rust/Tauri daemon tracks remaining quota across pooled Google accounts and routes to the healthiest one.',
            guard: 'On HTTP 429 or token expiry, fails over silently to the next healthy account without aborting the render.',
          },
        },
      },
      {
        id: 'models',
        stage: '04',
        x: 36,
        y: 272,
        w: 348,
        h: 54,
        title: 'Gemini model endpoints',
        meta: 'Gemini 3 Pro Image · 2.5 Flash',
        detail: {
          vi: {
            mechanism: 'Gemini 2.5 Flash mở rộng prompt ngắn thành mô tả chi tiết; Gemini 3 Pro Image sinh ảnh 4K.',
            guard: 'Phù hợp tác vụ sáng tạo nội bộ; tách rõ giới hạn không cam kết SLA thương mại do dùng free tier.',
          },
          en: {
            mechanism: 'Gemini 2.5 Flash expands brief prompts into rich descriptions; Gemini 3 Pro Image generates 4K renders.',
            guard: 'Scoped intentionally for internal creative work — free-tier backed without commercial SLA claims.',
          },
        },
      },
    ],
    edges: [
      { from: 'client', to: 'tunnel', path: 'M 210 72 L 210 102' },
      { from: 'tunnel', to: 'proxy', path: 'M 210 156 L 210 186' },
      { from: 'proxy', to: 'models', path: 'M 210 242 L 210 272' },
    ],
    sideBox: {
      x: 36,
      y: 346,
      w: 348,
      h: 70,
      label: 'LOCAL STORAGE BOUNDARY',
      lines: [
        'outputs converted to local Blob · clipboard / download',
        'no external asset server outside Google API',
      ],
    },
  },

  confesso: {
    viewBox: '0 0 420 434',
    defaultNode: 'scanner',
    title: {
      vi: 'Sơ đồ hệ thống Confesso',
      en: 'Confesso system map',
    },
    desc: {
      vi: 'Registry thống nhất 10 template đa stack, bộ quét thẻ lá trong iframe cùng origin và cơ chế chia sẻ URL nén lz-string không cần backend.',
      en: 'Unified registry for 10 heterogeneous templates, same-origin iframe leaf-node inline editor and backend-free lz-string URL hash sharing.',
    },
    annotations: [
      { type: 'label', x: 16, y: 268, text: 'ZERO-BACKEND' },
      { type: 'label', x: 220, y: 268, text: 'OPTIONAL SHORT ID' },
    ],
    nodes: [
      {
        id: 'registry',
        stage: '01',
        x: 36,
        y: 16,
        w: 348,
        h: 54,
        title: 'Template registry',
        meta: '10 templates · HTML · Three.js · GSAP · Next',
        detail: {
          vi: {
            mechanism: 'Hợp nhất 10 mẫu thiệp khác stack qua metadata thống nhất, thumbnail và adapter inject config riêng; Next.js được static export vào public/templates.',
            guard: 'Tách biệt hoàn toàn runtime của từng mẫu để stack này không xung đột CSS/JS với stack khác.',
          },
          en: {
            mechanism: 'Unifies 10 different stacks behind shared metadata, thumbnails and config injectors; Next.js templates export statically into public/templates.',
            guard: 'Isolates each template runtime so dependencies and styles never collide.',
          },
        },
      },
      {
        id: 'scanner',
        stage: '02',
        x: 36,
        y: 100,
        w: 348,
        h: 58,
        key: true,
        title: 'Same-origin iframe editor',
        meta: 'bottom-up leaf scanner · MutationObserver',
        detail: {
          vi: {
            mechanism: 'Config injector bơm dữ liệu trước khi template chạy; scanner duyệt DOM từ dưới lên để bám đúng thẻ lá có thể sửa trực tiếp.',
            guard: 'Dùng MutationObserver bắt nội dung động và so khớp prefix để không gãy trên hiệu ứng typewriter.',
          },
          en: {
            mechanism: 'Injects config before template boot; walks the DOM bottom-up to bind inline edits strictly to leaf text nodes.',
            guard: 'Uses MutationObserver for dynamic re-renders and prefix matching so typewriter animations stay editable.',
          },
        },
      },
      {
        id: 'codec',
        stage: '03',
        x: 36,
        y: 188,
        w: 348,
        h: 54,
        title: 'Config serialiser',
        meta: 'JSON → lz-string compression',
        detail: {
          vi: {
            mechanism: 'Tuần tự hoá toàn bộ tuỳ biến thiệp và nén bằng lz-string để gói gọn vào URL hash.',
            guard: 'Người nhận mở được ngay không cần tài khoản hay truy vấn database.',
          },
          en: {
            mechanism: 'Serialises card customisations and compresses them with lz-string into a portable URL hash.',
            guard: 'Recipients render immediately with zero login and zero backend dependency.',
          },
        },
      },
      {
        id: 'hash',
        stage: '04',
        x: 16,
        y: 280,
        w: 184,
        h: 64,
        narrow: true,
        title: 'URL hash share',
        extraLines: ['decode before boot', 'offline PWA shell'],
        detail: {
          vi: {
            mechanism: 'Giải nén trực tiếp từ URL hash trên máy người nhận và bơm vào template trước lần render đầu.',
            guard: 'Chạy 100% tĩnh; PWA cache app shell và Playwright kiểm thử luồng chính.',
          },
          en: {
            mechanism: 'Decodes directly from the URL hash on the recipient device before initial template mount.',
            guard: 'Fully static delivery; PWA caches the app shell and Playwright verifies critical paths.',
          },
        },
      },
      {
        id: 'shortid',
        stage: '05',
        x: 220,
        y: 280,
        w: 184,
        h: 64,
        narrow: true,
        title: 'Firestore short ID',
        extraLines: ['compact share URL', 'Sentry error capture'],
        detail: {
          vi: {
            mechanism: 'Tuỳ chọn lưu config lấy mã ngắn trên Firestore khi URL hash quá dài cho tin nhắn.',
            guard: 'Sentry chỉ dùng bắt lỗi runtime, không thu thập analytics hành vi.',
          },
          en: {
            mechanism: 'Optional Firestore document generates a short link when a compressed hash gets long.',
            guard: 'Sentry captures runtime exceptions only — zero behavioural tracking.',
          },
        },
      },
    ],
    edges: [
      { from: 'registry', to: 'scanner', path: 'M 210 70 L 210 100' },
      { from: 'scanner', to: 'codec', path: 'M 210 158 L 210 188' },
      { from: 'codec', to: 'hash', path: 'M 108 242 L 108 280' },
      { from: 'codec', to: 'shortid', path: 'M 312 242 L 312 280' },
    ],
    footerLabel: 'LIVE AT CONFESSO.LOVE · PLAYWRIGHT E2E VERIFIED',
    footerY: 382,
  },

  'lumen-reader': {
    viewBox: '0 0 420 460',
    defaultNode: 'idb',
    title: {
      vi: 'Sơ đồ hệ thống Lumen Ebook Reader',
      en: 'Lumen Ebook Reader system map',
    },
    desc: {
      vi: 'Kiến trúc local-first 15 định dạng: nhận diện magic-byte, 17 bảng Dexie v6 khử trùng SHA-256, scheduler render + OCR + FSRS, trợ lý AI BYOK và đồng bộ chunk 680 KiB kèm proxy chống SSRF.',
      en: '15-format local-first architecture: magic-byte sniffing, 17-table Dexie v6 store with SHA-256 dedupe, prioritised render/OCR/FSRS engines, BYOK AI agent and 680 KiB chunk sync with SSRF-guarded proxy.',
    },
    nodes: [
      {
        id: 'ingest',
        stage: '01',
        x: 36,
        y: 16,
        w: 348,
        h: 54,
        title: '15-format ingest & sniff',
        meta: 'magic bytes · pdf.js · Foliate-js · WASM',
        detail: {
          vi: {
            mechanism: 'Kiểm tra magic byte (%PDF-, BOOKMOBI, AT&TFORM, ZIP/RAR/7z/TAR) để phân tuyến sang pdf.js, Foliate-js hoặc bộ giải mã comic/DjVu ngay trên trình duyệt.',
            guard: 'Phát hiện tệp có DRM và định dạng đóng Amazon KFX để báo từ chối rõ ràng trước khi giải mã.',
          },
          en: {
            mechanism: 'Inspects file magic bytes (%PDF-, BOOKMOBI, AT&TFORM, ZIP/RAR/7z/TAR) to route binaries between pdf.js, Foliate-js and WASM comic/DjVu decoders in-browser.',
            guard: 'Detects DRM-locked archives and proprietary Amazon KFX early so unsupported files fail cleanly before decoding.',
          },
        },
      },
      {
        id: 'idb',
        stage: '02',
        x: 36,
        y: 100,
        w: 348,
        h: 54,
        key: true,
        title: 'Dexie v6 & SHA-256 store',
        meta: '17 tables · durable persist · self-heal',
        detail: {
          vi: {
            mechanism: '17 bảng IndexedDB lưu sách, blob, highlight, bản dịch, lịch sử AI, thẻ FSRS, cache OCR/X-Ray và yêu cầu navigator.storage.persist().',
            guard: 'Tái sử dụng blob theo hàm băm SHA-256 và đối soát tự phục hồi giữa books/files/sharedCache để tránh nhân đôi hay mất dữ liệu khi đóng tab.',
          },
          en: {
            mechanism: '17 IndexedDB tables store metadata, binaries, highlights, translations, AI threads, FSRS cards and OCR/X-Ray caches under navigator.storage.persist().',
            guard: 'Deduplicates blobs by SHA-256 digest and runs local reconciliation across books, files and sharedCache to prevent orphaned state.',
          },
        },
      },
      {
        id: 'engines',
        stage: '03',
        x: 36,
        y: 184,
        w: 348,
        h: 54,
        title: 'Render, OCR & study tools',
        meta: 'priority queue · Tesseract · FSRS · TTS',
        detail: {
          vi: {
            mechanism: 'Scheduler 4 mức ưu tiên ACTIVE → THUMBNAIL cho pdf.js, Tesseract.js (vie+eng) OCR cache theo trang, thẻ ts-fsrs và TTS theo câu.',
            guard: 'Giới hạn diện tích canvas HiDPI cho Safari/Android và gắn generation guard chống callback TTS cũ ghi đè phiên đọc mới.',
          },
          en: {
            mechanism: '4-tier priority queue (ACTIVE → THUMBNAIL) drives pdf.js alongside per-page cached Tesseract.js OCR, ts-fsrs decks and sentence TTS.',
            guard: 'Enforces Safari/Android HiDPI canvas area caps and a generation guard so stale Web Speech callbacks never override active playback.',
          },
        },
      },
      {
        id: 'ai',
        stage: '04',
        x: 36,
        y: 268,
        w: 348,
        h: 54,
        title: 'BYOK AI & bilingual layer',
        meta: 'tool agent · iframe/reflow · X-Ray',
        detail: {
          vi: {
            mechanism: 'PDF Agent gọi công cụ đọc/tìm/nhảy trang, bộ dịch song ngữ ưu tiên trang đang xem tiêm vào iframe Foliate hoặc PDF reflow và X-Ray.',
            guard: 'Tự hạ maxTokens khi gặp HTTP 402 và chỉ lấy mẫu trang trong 1..trang hiện tại để X-Ray/Mindmap không bao giờ làm lộ spoiler.',
          },
          en: {
            mechanism: 'Tool-calling PDF agent (read/search/jump), viewport-first bilingual translator injected into Foliate iframes/PDF reflow, and X-Ray/Mindmap.',
            guard: 'Recovers from HTTP 402 token limits automatically and caps X-Ray sampling strictly within pages 1..current to avoid spoilers.',
          },
        },
      },
      {
        id: 'sync',
        stage: '05',
        x: 36,
        y: 352,
        w: 348,
        h: 54,
        title: 'Free chunk sync & proxy',
        meta: '680 KiB Firestore · WebDAV · SSRF guard',
        detail: {
          vi: {
            mechanism: 'Cắt tệp thành chunk 680 KiB Bytes (pool 4 luồng) đẩy lên Firestore Spark kèm manifest, hỗ trợ link #/s/{code}, WebDAV và KOSync.',
            guard: 'Giới hạn 80 MB/tệp cho chunk Firestore và proxy Vercel /api/fetch-proxy chặn mọi dải IP nội bộ/loopback với trần 15 MB.',
          },
          en: {
            mechanism: 'Splits binaries into 680 KiB Bytes chunks (4-way pool) for zero-cost Firestore Spark alongside #/s/{code} shares, WebDAV and KOSync.',
            guard: 'Enforces an 80 MB Firestore file cap and routes OPDS/Web Clipper fetches through /api/fetch-proxy blocking private/loopback IPs at 15 MB max.',
          },
        },
      },
    ],
    edges: [
      { from: 'ingest', to: 'idb', path: 'M 210 70 L 210 100' },
      { from: 'idb', to: 'engines', path: 'M 210 154 L 210 184' },
      { from: 'engines', to: 'ai', path: 'M 210 238 L 210 268' },
      { from: 'ai', to: 'sync', path: 'M 210 322 L 210 352' },
    ],
    footerLabel: 'LIVE AT LUMEN-EBOOK.VERCEL.APP · OFFLINE-FIRST PWA',
    footerY: 438,
  },
};

export const diagramSlugs = new Set(Object.keys(diagrams));
