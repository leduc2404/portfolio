// Video Localisation Pipeline — Whisper, Gemini, OCR blur, TTS and Remotion.
export default {
  slug: 'video-automation',
  code: 'SYS-02',
  title: 'Video Localisation Pipeline',
  kind: { vi: 'Hệ thống tự vận hành', en: 'Operated system' },
  category: { vi: 'Pipeline AI & Media', en: 'AI & Media pipeline' },
  year: '2026',
  status: 'operating',
  group: 'systems',
  domain: 'ai',
  role: { vi: 'Kiến trúc pipeline & công cụ vận hành', en: 'Pipeline architecture & tooling' },
  stack: ['Python', 'Faster-Whisper', 'Gemini', 'RapidOCR / OpenCV', 'Remotion', 'FFmpeg'],
  ledgerMeta: {
    vi: '8 stage · 2 nhánh song song · Remotion',
    en: '8 stages · 2 parallel branches · Remotion',
  },
  specs: [
    {
      label: { vi: 'Kiến trúc', en: 'Topology' },
      value: { vi: '8 stage · 2 nhánh song song', en: '8 stages · 2 parallel branches' },
    },
    {
      label: { vi: 'Phục hồi', en: 'Recovery' },
      value: { vi: 'Checkpoint từng stage · resume', en: 'Per-stage checkpoints · resume' },
    },
    {
      label: { vi: 'Thị giác & render', en: 'Vision & render' },
      value: { vi: 'RapidOCR + CV fallback · Remotion', en: 'RapidOCR + CV fallback · Remotion' },
    },
  ],
  cvBullets: {
    vi: [
      'Tách pipeline Việt hoá video thành 8 stage với 2 nhánh song song (Whisper → Gemini → TTS chạy cùng RapidOCR + OpenCV), lưu checkpoint từng bước để resume ngay khi lỗi.',
      'Kết hợp lọc confidence với CV temporal-diff edge fallback để xoá phụ đề cứng không làm mờ sản phẩm, xuất bản một pass qua Remotion và FFmpeg.',
    ],
    en: [
      'Architected an 8-stage video localisation pipeline running Audio/AI concurrently with RapidOCR + OpenCV vision masking and per-stage disk checkpoints.',
      'Paired confidence-filtered OCR with temporal-diff CV fallback to mask hard-coded subtitles cleanly before single-pass Remotion and FFmpeg output.',
    ],
  },
  summary: {
    vi: 'Pipeline cục bộ Việt hoá video review: Faster-Whisper, dịch Gemini, OCR xoá phụ đề gốc, TTS khớp nhịp và render Remotion.',
    en: 'Local video localisation pipeline combining Faster-Whisper, Gemini, OCR subtitle masking, TTS timing, and Remotion.',
  },
  context: {
    vi: 'Dịch, che phụ đề cứng, thu âm và ghép timeline thủ công không thể đáp ứng tần suất xuất bản hằng tuần. Pipeline tách thành 8 stage độc lập.',
    en: 'Manual translation, subtitle masking, voiceover, and timeline assembly could not scale to weekly cadence. Splitting into 8 stages enabled batch runs.',
  },
  constraints: {
    vi: [
      'Chạy trên workstation CPU; không được chiếm nghẽn luồng của các job khác.',
      'Xoá phụ đề cứng trong khung hình nhưng phải giữ nguyên độ nét chi tiết sản phẩm.',
      'Sự cố API hoặc Chromium giữa chừng phải resume tại stage lỗi, không chạy lại từ đầu.',
    ],
    en: [
      'CPU-bound host must cap worker threads so concurrent jobs stay responsive.',
      'Hard-coded subtitle masking cannot blur surrounding product detail.',
      'Mid-run API or Chromium crashes must resume cleanly at the failed stage.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Hai nhánh chạy song song',
        body: 'Nhánh Audio/AI (Whisper → Gemini → TTS) chạy đồng thời với nhánh Thị giác (RapidOCR → blur) để rút ngắn thời gian hoàn thành.',
      },
      {
        title: 'Checkpoint theo từng stage',
        body: 'Lưu trạng thái và artifact xuống đĩa sau mỗi bước, cho phép chạy tiếp ngay từ bước dịch, TTS hoặc render.',
      },
      {
        title: 'RapidOCR kết hợp CV fallback',
        body: 'Lọc vùng chữ theo confidence và vị trí; tự chuyển sang CV temporal-diff edge khi confidence giảm thay vì làm mờ mù.',
      },
      {
        title: 'Khớp timeline & render một pass',
        body: 'Giữ tốc độ atempo trong biên an toàn, dựng phụ đề động bằng Remotion và xuất file qua FFmpeg lên Google Drive.',
      },
    ],
    en: [
      {
        title: 'Parallel audio and vision branches',
        body: 'Runs speech transcription, translation, and TTS concurrently with RapidOCR subtitle masking to cut wall-clock latency.',
      },
      {
        title: 'Per-stage disk checkpoints',
        body: 'Persists intermediate outputs after every stage so retries resume straight from translate, TTS, or render.',
      },
      {
        title: 'Confidence-filtered OCR + CV fallback',
        body: 'Blurs verified subtitle regions only and switches to temporal-diff edge detection when OCR confidence drops.',
      },
      {
        title: 'Bounded timeline fit & single-pass encode',
        body: 'Clamps audio atempo stretch, composites dynamic Vietnamese subtitles in Remotion, and delivers via FFmpeg and Drive.',
      },
    ],
  },
  incident: {
    vi: 'Lỗi Chromium ở bước render từng buộc chạy lại cả chuỗi AI. Checkpoint từng stage cho phép resume trực tiếp ở bước dựng video.',
    en: 'Chromium crashes during final render used to force full restarts. Stage checkpoints now resume straight from render.',
  },
  notes: {
    vi: ['Vận hành nội bộ trên workstation cá nhân với quota API riêng.'],
    en: ['Operated on a local workstation with dedicated API quotas.'],
  },
  links: [],
};
