// Video Localisation Pipeline — Whisper, Gemini, OCR blur, TTS and Remotion.
export default {
  slug: 'video-automation',
  title: 'Video Localisation Pipeline',
  category: { vi: 'Pipeline nội dung', en: 'Content pipeline' },
  year: '2026',
  status: 'operating',
  group: 'systems',
  domain: 'ai',
  role: { vi: 'Thiết kế pipeline và công cụ vận hành', en: 'Pipeline design and operator tooling' },
  stack: ['Python', 'Faster-Whisper', 'Gemini', 'RapidOCR / OpenCV', 'Remotion', 'FFmpeg'],
  specs: [
    {
      label: { vi: 'Cấu trúc', en: 'Topology' },
      value: { vi: '8 stage · 2 nhánh chạy song song', en: '8 stages · 2 parallel branches' },
    },
    {
      label: { vi: 'Phục hồi', en: 'Recovery' },
      value: { vi: 'Checkpoint theo stage · resume tại chỗ', en: 'Per-stage checkpoints · resume' },
    },
    {
      label: { vi: 'Thị giác & render', en: 'Vision & render' },
      value: { vi: 'RapidOCR + CV fallback · Remotion', en: 'RapidOCR + CV fallback · Remotion' },
    },
  ],
  summary: {
    vi: 'Pipeline cục bộ chuyển video review tiếng Trung sang tiếng Việt: Whisper, Gemini, OCR xoá phụ đề gốc, TTS và render bằng Remotion.',
    en: 'A local pipeline that localises Chinese product-review videos into Vietnamese: Whisper, Gemini, OCR subtitle removal, TTS and Remotion rendering.',
  },
  context: {
    vi: 'Kênh nội dung ngắn cần nhiều video review mỗi tuần. Quy trình thủ công gồm dịch, che phụ đề, thu âm và ghép timeline; mỗi bước đều dễ phát sinh lỗi và không thể chạy hàng loạt. Pipeline được tách thành các stage độc lập để có thể chạy lại từng phần.',
    en: 'The short-form channel needs several review videos a week. The manual flow — translate, mask subtitles, record voice, assemble the timeline — is error-prone and does not batch. The pipeline is split into independent stages so any step can be re-run alone.',
  },
  constraints: {
    vi: [
      'Máy chạy CPU; transcribe và render không được chiếm toàn bộ tài nguyên khi có job khác.',
      'Phụ đề gốc nằm trong hình; xoá bằng blur phải không làm mất chi tiết sản phẩm.',
      'TTS phải khớp timeline; kéo giãn video quá mức sẽ làm hỏng nhịp review.',
      'API Gemini và TTS có quota; job lỗi phải resume từ stage, không chạy lại từ đầu.',
    ],
    en: [
      'The machine runs on CPU; transcription and rendering must not starve other jobs.',
      'Original subtitles are burned into the frame; blurring must not erase product detail.',
      'TTS must fit the timeline; stretching the video too far breaks the review rhythm.',
      'Gemini and TTS APIs have quotas; failed jobs must resume from a stage, not restart.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Hai nhánh song song',
        body: 'Nhánh audio/AI (transcribe → translate → TTS) chạy song song với nhánh thị giác (OCR phát hiện phụ đề → blur). Trên CPU đa nhân, cách này rút ngắn wall-clock so với chạy tuần tự.',
      },
      {
        title: 'Checkpoint theo stage',
        body: 'Mỗi stage ghi trạng thái và artifact vào checkpoint. Có thể resume từ transcribe, translate, TTS hoặc render mà không lặp lại các bước trước.',
      },
      {
        title: 'OCR thay vì blur mù',
        body: 'RapidOCR quét các frame mẫu, lọc vùng văn bản theo confidence và vị trí, rồi blur Gaussian. Fallback CV edge dùng temporal diff khi OCR không đủ tin cậy.',
      },
      {
        title: 'TTS bám timeline',
        body: 'Độ dài câu được so với cửa sổ thoại; atempo bị giới hạn, video chỉ co giãn trong biên cho phép. Đoạn không có thoại giữ âm gốc để không mất sound test.',
      },
      {
        title: 'Render một pass',
        body: 'Remotion dựng phụ đề động và hiệu ứng trong Chromium; FFmpeg ghép audio, watermark và encode. Kết quả được đẩy lên Google Drive và thông báo qua Telegram.',
      },
    ],
    en: [
      {
        title: 'Two parallel branches',
        body: 'The audio/AI branch (transcribe, translate, TTS) runs alongside the vision branch (OCR subtitle detection, blur). On a multi-core CPU this cuts wall-clock time versus a serial run.',
      },
      {
        title: 'Per-stage checkpoints',
        body: 'Each stage writes state and artifacts to a checkpoint. A job can resume from transcribe, translate, TTS or render without repeating earlier work.',
      },
      {
        title: 'OCR instead of blind blur',
        body: 'RapidOCR scans sampled frames, filters text regions by confidence and position, then applies Gaussian blur. A CV edge fallback uses temporal difference when OCR confidence is low.',
      },
      {
        title: 'TTS against the timeline',
        body: 'Sentence length is compared with the speech window; atempo is bounded and the video only stretches within a limit. Gaps without speech keep the original audio so sound tests survive.',
      },
      {
        title: 'Single-pass render',
        body: 'Remotion builds animated subtitles and effects in Chromium; FFmpeg muxes audio, watermark and encode. The result uploads to Google Drive and reports through Telegram.',
      },
    ],
  },
  incident: {
    vi: 'Một job render dừng giữa chừng từng buộc chạy lại từ đầu. Checkpoint theo stage cho phép resume từ TTS hoặc render; khi OCR confidence thấp, pipeline chuyển sang CV fallback thay vì blur toàn khung.',
    en: 'A render job that stopped midway used to force a full restart. Per-stage checkpoints allow a resume from TTS or render; when OCR confidence is low, the pipeline falls back to CV edges instead of blurring the whole frame.',
  },
  notes: {
    vi: [
      'Chạy nội bộ, không có demo công khai.',
      'Cần cookie Douyin và quota API; không phù hợp để chạy như dịch vụ công cộng.',
    ],
    en: [
      'Runs privately; there is no public demo.',
      'Requires Douyin cookies and API quota; not suitable as a public service.',
    ],
  },
  links: [],
};
