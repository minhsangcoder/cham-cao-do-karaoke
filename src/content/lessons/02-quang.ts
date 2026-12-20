import type { Lesson } from '../types';

const lesson: Lesson = {
  id: 'quang',
  title: 'Quãng: khoảng cách giữa hai nốt',
  summary: 'Đếm nửa cung, gọi tên quãng và nhận ra quãng bằng tai.',
  minutes: 10,
  blocks: [
    { type: 'text', md: `**Quãng** là khoảng cách cao độ giữa hai nốt. Cách dễ nhất để xác định quãng là **đếm số nửa cung** giữa chúng (đếm từng phím, kể cả phím đen).

Tên quãng gồm hai phần: **con số** (đếm số tên nốt, tính cả hai đầu: Đô–Mi là Đô, Rê, Mi nên là quãng 3) và **tính chất** (trưởng, thứ, đúng, tăng, giảm).` },
    { type: 'table', head: ['Số nửa cung', 'Tên quãng', 'Ví dụ từ Đô'], rows: [
      [0, 'Đồng âm', 'Đô – Đô'], [1, 'Quãng 2 thứ', 'Đô – Rêb'], [2, 'Quãng 2 trưởng', 'Đô – Rê'], [3, 'Quãng 3 thứ', 'Đô – Mib'],
      [4, 'Quãng 3 trưởng', 'Đô – Mi'], [5, 'Quãng 4 đúng', 'Đô – Fa'], [6, 'Quãng 4 tăng / 5 giảm', 'Đô – Fa#'], [7, 'Quãng 5 đúng', 'Đô – Sol'],
      [8, 'Quãng 6 thứ', 'Đô – Lab'], [9, 'Quãng 6 trưởng', 'Đô – La'], [10, 'Quãng 7 thứ', 'Đô – Sib'], [11, 'Quãng 7 trưởng', 'Đô – Si'], [12, 'Quãng 8 đúng', 'Đô – Đô cao'],
    ], play: Array.from({ length: 13 }, (_, i) => [60, 60 + i]) },
    { type: 'text', md: `Bấm vào từng dòng của bảng để nghe. Nên luyện tai với vài quãng quen thuộc trước:

- **Quãng 3 trưởng** (4 nửa cung): sáng, vui. Mở đầu bài "When the Saints Go Marching In".
- **Quãng 4 đúng** (5 nửa cung): mở đầu "Here Comes the Bride".
- **Quãng 5 đúng** (7 nửa cung): rỗng, vững. Hai nốt đầu của "Twinkle Twinkle Little Star" (Đô Đô Sol Sol).
- **Quãng 8** (12 nửa cung): hai nốt đầu "Somewhere Over the Rainbow".` },
    { type: 'listen', items: [
      { label: 'Quãng 3 trưởng', seq: [60, 64] }, { label: 'Quãng 3 thứ', seq: [60, 63] }, { label: 'Quãng 4 đúng', seq: [60, 65] },
      { label: 'Quãng 5 đúng', seq: [60, 67] }, { label: 'Quãng 8', seq: [60, 72] },
    ], caption: 'So sánh quãng 3 trưởng (sáng) và quãng 3 thứ (buồn hơn).' },
  ],
  quiz: [
    { type: 'choice', q: 'Đô lên Mi là quãng gì?', options: ['Quãng 2 trưởng', 'Quãng 3 thứ', 'Quãng 3 trưởng', 'Quãng 4 đúng'], answer: 2, explain: 'Đô → Mi là 4 nửa cung: quãng 3 trưởng.' },
    { type: 'choice', q: 'Quãng 5 đúng có bao nhiêu nửa cung?', options: ['5', '6', '7', '8'], answer: 2, explain: 'Quãng 5 đúng = 7 nửa cung, ví dụ Đô – Sol.' },
    { type: 'choice', q: 'Nghe quãng này. Đây là quãng gì?', play: [60, 67], options: ['Quãng 3 trưởng', 'Quãng 4 đúng', 'Quãng 5 đúng', 'Quãng 8'], answer: 2, explain: 'Đô – Sol, quãng 5 đúng, giống mở đầu "Twinkle Twinkle".' },
    { type: 'choice', q: 'Nghe quãng này. Đây là quãng gì?', play: [62, 74], options: ['Quãng 5 đúng', 'Quãng 7 trưởng', 'Quãng 8', 'Quãng 6 trưởng'], answer: 2, explain: 'Rê – Rê cao: hai nốt cùng tên cách 12 nửa cung là quãng 8.' },
    { type: 'piano', q: 'Bấm nốt cao hơn Đô một quãng 4 đúng.', answer: [5], from: 60, to: 71, explain: 'Đô + 5 nửa cung = Fa.', play: [60] },
    { type: 'choice', q: 'Mi lên Fa là quãng gì?', options: ['Quãng 2 thứ', 'Quãng 2 trưởng', 'Đồng âm', 'Quãng 3 thứ'], answer: 0, explain: 'Mi – Fa cách nửa cung (không có phím đen ở giữa): quãng 2 thứ.' },
  ],
};
export default lesson;
