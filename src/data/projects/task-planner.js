// Dayline — local-first day planner with an overlap-aware time grid.
export default {
  slug: 'task-planner',
  title: 'Dayline — Task Planner',
  category: { vi: 'Ứng dụng local-first', en: 'Local-first app' },
  year: '2026',
  status: 'shipped',
  group: 'personal',
  domain: 'local',
  role: { vi: 'Thiết kế sản phẩm và frontend', en: 'Product design and frontend' },
  stack: ['React 19', 'TypeScript', 'Zustand', 'dnd-kit', 'date-fns', 'Tailwind CSS 4'],
  specs: [
    {
      label: { vi: 'Bố cục giờ', en: 'Time layout' },
      value: { vi: 'Thuật toán quét chia cột chống chồng', en: 'Start/end sweep overlap columns' },
    },
    {
      label: { vi: 'Kéo thả', en: 'Drag & drop' },
      value: { vi: 'dnd-kit · làm tròn bước 15 phút', en: 'dnd-kit · 15-minute snap grid' },
    },
    {
      label: { vi: 'Trạng thái', en: 'State' },
      value: { vi: 'Zustand persist · localStorage', en: 'Zustand persist · localStorage' },
    },
  ],
  summary: {
    vi: 'Lịch ngày local-first với time grid, kéo thả công việc và layout chống chồng lấn theo khung giờ.',
    en: 'A local-first day planner with a time grid, drag-and-drop tasks and overlap-aware layout.',
  },
  context: {
    vi: 'Các ứng dụng quản lý công việc thường nặng hơn nhu cầu: tài khoản, đồng bộ, nhiều chế độ xem. Tôi cần một lịch ngày đơn giản, mở lên là thấy hôm nay, thêm việc nhanh và không gửi dữ liệu đi đâu.',
    en: 'Task apps are usually heavier than needed: accounts, sync, many views. I wanted a simple day calendar that opens on today, adds tasks quickly and sends nothing anywhere.',
  },
  constraints: {
    vi: [
      'Task trùng giờ phải hiển thị cạnh nhau, không chồng lên nhau.',
      'Kéo thả phải cập nhật cả giờ bắt đầu/kết thúc và thứ tự hiển thị.',
      'Không backend: state phải persist qua reload và vẫn đúng khi mở nhiều tab.',
    ],
    en: [
      'Overlapping tasks must sit side by side, not on top of each other.',
      'Drag-and-drop must update start/end times and display order.',
      'No backend: state must persist across reloads and stay correct across tabs.',
    ],
  },
  approach: {
    vi: [
      {
        title: 'Time grid',
        body: 'Mỗi task được ánh xạ thành block theo phút; các block giao nhau được chia thành cột bằng thuật toán quét theo start/end.',
      },
      {
        title: 'Drag-and-drop',
        body: 'dnd-kit xử lý kéo task trong ngày; khi thả, thời gian được làm tròn theo bước 15 phút và cập nhật store.',
      },
      {
        title: 'State cục bộ',
        body: 'Zustand + persist lưu task và ngày đang chọn vào localStorage; không cần tài khoản hay API.',
      },
      {
        title: 'Hai view',
        body: 'Time grid cho lịch và danh sách cho nhập nhanh; modal task giữ các trường title, description, priority và khung giờ.',
      },
    ],
    en: [
      {
        title: 'Time grid',
        body: 'Each task maps to a minute-based block; intersecting blocks are split into columns by a start/end sweep.',
      },
      {
        title: 'Drag-and-drop',
        body: 'dnd-kit handles dragging within the day; on drop, times snap to 15-minute steps and the store updates.',
      },
      {
        title: 'Local state',
        body: 'Zustand + persist stores tasks and the selected day in localStorage; no account or API.',
      },
      {
        title: 'Two views',
        body: 'A time grid for the calendar and a list for quick entry; the task modal keeps title, description, priority and time range.',
      },
    ],
  },
  notes: {
    vi: ['Chưa có sync hoặc nhắc việc qua notification.'],
    en: ['No sync or notification reminders yet.'],
  },
  links: [],
};
