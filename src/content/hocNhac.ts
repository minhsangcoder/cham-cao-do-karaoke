// Mục "Học nhạc": sổ tay nhạc lí cho producer, chia theo nhóm. Nội dung từng bài nằm ở public/hoc-nhac/index.html
// (sinh từ web gốc bằng scripts/hoc-nhac/import.py); file này chỉ đặt tên nhóm và thứ tự.
import { HOC_NHAC_ITEMS } from './hocNhac.gen';

export interface HocNhacGroup { slug: string; grp: string; title: string; desc: string }
export type HocNhacItem = (typeof HOC_NHAC_ITEMS)[number];

/** Nhóm theo đúng thứ tự trong web gốc. `grp` là data-grp của các mục trong HTML. */
export const GROUPS: HocNhacGroup[] = [
  { slug: 'bat-dau', grp: 'Bắt đầu', title: 'Bắt đầu', desc: 'Lộ trình 12 tuần và cách dùng các bài.' },
  { slug: 'nhac-li', grp: 'Nền tảng', title: 'Nhạc lí nền tảng', desc: 'Âm thanh và tần số, tên nốt, bảng tần số, nhịp, đọc khuông nhạc.' },
  { slug: 'hoa-am', grp: 'Hòa âm', title: 'Quãng, âm giai và hợp âm', desc: 'Quãng nhớ bằng bài quen, tông của bài Việt, hợp âm, vòng hợp âm, vòng quãng 5.' },
  { slug: 'sang-tac', grp: 'Sáng tác', title: 'Sáng tác', desc: 'Giai điệu, trống, cấu trúc bài, từ demo đến bài hoàn chỉnh, bản quyền.' },
  { slug: 'san-xuat', grp: 'Sản xuất', title: 'Mix, master và phát hành', desc: 'Quãng nhạc cụ, EQ, compression, stereo, quy trình mix, master, checklist phát hành.' },
  { slug: 'ableton', grp: 'Ableton Live', title: 'Dạy dùng Ableton', desc: 'Ableton Live cơ bản, từng bước bằng ảnh, thư viện video bài giảng có mục lục.' },
  { slug: 'thuc-hanh', grp: 'Thực hành', title: 'Thực hành và hát theo', desc: 'Phòng hát có micro, áp dụng vào bài của bạn, luyện tai, thuật ngữ, nguồn.' },
];

export const ITEMS: readonly HocNhacItem[] = HOC_NHAC_ITEMS;
export const itemsOf = (g: HocNhacGroup) => ITEMS.filter(i => i.group === g.grp);
export const groupOf = (item: HocNhacItem) => GROUPS.find(g => g.grp === item.group) ?? GROUPS[0];
export const lessonPath = (item: HocNhacItem) => `/hoc-nhac/${groupOf(item).slug}/${item.id}`;
