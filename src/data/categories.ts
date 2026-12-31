import type { LessonCategory } from '../types/tokutei';

export interface CategoryMeta {
  id: LessonCategory;
  titleVi: string;
  titleJa: string;
  reading: string;
  descriptionVi: string;
  accentColor: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'safety',
    titleVi: 'An toàn lao động, 5S & KYT',
    titleJa: '安全衛生・5S・KYT',
    reading: 'あんぜんえいせい・ごえす・けいわいてぃー',
    descriptionVi:
      'Nguyên tắc 5S, dự đoán nguy hiểm KYT, đồ bảo hộ PPE, quy tắc cấm găng tay vải với máy quay và khóa an toàn LOTO.',
    accentColor: '#e11d48',
  },
  {
    id: 'drawing',
    titleVi: 'Đọc bản vẽ kỹ thuật JIS',
    titleJa: '製図・図面の見方',
    reading: 'せいず・ずめんのみかた',
    descriptionVi:
      'Hình chiếu góc thứ ba theo chuẩn JIS, quy ước đường nét, dung sai lắp ghép H7/g6, độ nhám bề mặt Ra và dung sai hình học.',
    accentColor: '#2563eb',
  },
  {
    id: 'measuring',
    titleVi: 'Dụng cụ đo lường cơ khí',
    titleJa: '測定機器',
    reading: 'そくていきき',
    descriptionVi:
      'Cấu tạo, cách đọc và bảo quản thước cặp du xích (0.05/0.02mm), panme (0.01mm), đồng hồ so và dưỡng kiểm giới hạn.',
    accentColor: '#0d9488',
  },
  {
    id: 'machining',
    titleVi: 'Gia công cắt gọt & Máy công cụ / CNC',
    titleJa: '機械加工・工作機械',
    reading: 'きかいかこう・こうさくきかい',
    descriptionVi:
      'Nguyên lý máy tiện, phay, khoan, mài; hệ tọa độ CNC, mã lệnh G/M cơ bản và công thức tính tốc độ cắt V = πDN/1000.',
    accentColor: '#d97706',
  },
  {
    id: 'materials',
    titleVi: 'Vật liệu kim loại & Xử lý nhiệt',
    titleJa: '金属材料・熱処理',
    reading: 'きんぞくざいりょう・ねつしょり',
    descriptionVi:
      'Ký hiệu thép JIS (SS400, S45C, SUS304), gang (FC/FCD), nhôm, đồng; các phương pháp tôi, ram, ủ, thường hóa và xử lý bề mặt.',
    accentColor: '#7c3aed',
  },
  {
    id: 'qc',
    titleVi: 'Quản lý chất lượng QC & Horenso',
    titleJa: '品質管理・報連相',
    reading: 'ひんしつかんり・ほうれんそう',
    descriptionVi:
      '7 công cụ QC cơ bản, quy trình xử lý sản phẩm lỗi (NG), nguyên tắc Horenso, vòng tròn PDCA và tác phong nhà máy Nhật.',
    accentColor: '#059669',
  },
];
