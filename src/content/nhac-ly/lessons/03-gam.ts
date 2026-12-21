import type { Lesson } from '../types';

const lesson: Lesson = {
  id: 'gam',
  title: 'Gam trưởng và gam thứ',
  summary: 'Công thức cung, nửa cung; nghe khác biệt sáng và buồn.',
  minutes: 12,
  blocks: [
    { type: 'text', md: `**Gam** (âm giai) là chuỗi nốt đi lên theo một công thức khoảng cách cố định. Bài hát thường dùng nốt trong một gam, gọi là **giọng** của bài (ví dụ bài ở giọng Đô trưởng).

**Gam trưởng** có công thức: **cung – cung – nửa – cung – cung – cung – nửa** (2 2 1 2 2 2 1 nửa cung).

Gam **Đô trưởng** đúng công thức này mà chỉ dùng phím trắng: Đô Rê Mi Fa Sol La Si Đô. Hai chỗ nửa cung là Mi–Fa và Si–Đô.` },
    { type: 'piano', from: 60, to: 72, highlight: [60, 62, 64, 65, 67, 69, 71, 72], caption: 'Gam Đô trưởng.' },
    { type: 'text', md: `Bắt đầu từ nốt khác thì phải thêm dấu hóa để giữ đúng công thức. Ví dụ **Sol trưởng**: Sol La Si Đô Rê Mi **Fa#** Sol. Nếu dùng Fa thường thì Mi–Fa chỉ cách nửa cung, sai công thức, nên phải nâng lên Fa#.

**Gam thứ tự nhiên** có công thức: **cung – nửa – cung – cung – nửa – cung – cung** (2 1 2 2 1 2 2). **La thứ** dùng toàn phím trắng: La Si Đô Rê Mi Fa Sol La.

Đô trưởng và La thứ dùng chung bộ nốt nên gọi là hai **giọng song song**. Gam trưởng thường nghe sáng, vui; gam thứ nghe tối, buồn hơn.` },
    { type: 'listen', items: [
      { label: 'Đô trưởng', seq: [60, 62, 64, 65, 67, 69, 71, 72], gap: 0.4 },
      { label: 'Đô thứ', seq: [60, 62, 63, 65, 67, 68, 70, 72], gap: 0.4 },
      { label: 'La thứ', seq: [57, 59, 60, 62, 64, 65, 67, 69], gap: 0.4 },
      { label: 'Sol trưởng', seq: [55, 57, 59, 60, 62, 64, 66, 67], gap: 0.4 },
    ], caption: 'So Đô trưởng với Đô thứ: cùng nốt gốc, nhưng nốt 3, 6, 7 của gam thứ thấp hơn nửa cung.' },
  ],
  quiz: [
    { type: 'choice', q: 'Công thức gam trưởng là gì? (C = cung, N = nửa cung)', options: ['C C N C C C N', 'C N C C N C C', 'C C C N C C N', 'N C C C N C C'], answer: 0, explain: 'Gam trưởng: 2 2 1 2 2 2 1 nửa cung.' },
    { type: 'choice', q: 'Gam Sol trưởng có nốt nào mang dấu hóa?', options: ['Đô#', 'Sib', 'Fa#', 'Không có'], answer: 2, explain: 'Sol La Si Đô Rê Mi Fa# Sol: một dấu thăng là Fa#.' },
    { type: 'choice', q: 'Nghe gam này. Trưởng hay thứ?', play: [62, 64, 65, 67, 69, 70, 72, 74], gap: 0.4, options: ['Trưởng', 'Thứ'], answer: 1, explain: 'Đó là Rê thứ tự nhiên: Rê Mi Fa Sol La Sib Đô Rê.' },
    { type: 'choice', q: 'Nghe gam này. Trưởng hay thứ?', play: [65, 67, 69, 70, 72, 74, 76, 77], gap: 0.4, options: ['Trưởng', 'Thứ'], answer: 0, explain: 'Đó là Fa trưởng: Fa Sol La Sib Đô Rê Mi Fa.' },
    { type: 'choice', q: 'Giọng song song với Đô trưởng là giọng nào?', options: ['Đô thứ', 'Mi thứ', 'La thứ', 'Sol trưởng'], answer: 2, explain: 'La thứ dùng đúng các nốt của Đô trưởng (toàn phím trắng).' },
    { type: 'piano', q: 'Bấm nốt thứ 3 của gam Rê trưởng.', answer: [6], from: 60, to: 74, explain: 'Rê trưởng: Rê Mi Fa# Sol La Si Đô# Rê. Nốt thứ 3 là Fa#.' },
  ],
};
export default lesson;
