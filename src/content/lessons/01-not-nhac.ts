import type { Lesson } from '../types';

const lesson: Lesson = {
  id: 'not-nhac',
  title: 'Tên nốt và phím đàn',
  summary: '7 nốt tự nhiên, phím đen, nửa cung và quãng tám.',
  minutes: 8,
  blocks: [
    { type: 'text', md: `Âm nhạc phương Tây dùng **7 nốt tự nhiên**: Đô, Rê, Mi, Fa, Sol, La, Si. Mỗi nốt còn có tên chữ cái, hay gặp trong hợp âm và phần mềm làm nhạc:

- Đô = **C**, Rê = **D**, Mi = **E**, Fa = **F**
- Sol = **G**, La = **A**, Si = **B**

Trên đàn piano, 7 nốt này là các **phím trắng**. Phím trắng ngay bên trái nhóm 2 phím đen luôn là Đô.` },
    { type: 'piano', from: 60, to: 71, highlight: [60, 62, 64, 65, 67, 69, 71], caption: 'Một quãng tám từ Đô giữa (C4). Bấm thử từng phím.' },
    { type: 'listen', items: [{ label: 'Nghe Đô Rê Mi Fa Sol La Si Đô', seq: [60, 62, 64, 65, 67, 69, 71, 72], gap: 0.45 }] },
    { type: 'text', md: `**Quãng tám**: sau Si lại đến Đô, nhưng cao hơn. Hai nốt Đô cách nhau một quãng tám có tần số gấp đôi nhau, nên nghe "giống nhau" dù một cao một thấp. Con số sau tên nốt cho biết quãng tám: C4 là Đô giữa, C5 là Đô cao hơn một quãng tám.

**Nửa cung** là khoảng cách giữa hai phím đứng liền nhau trên đàn, tính cả phím đen. Đây là khoảng cách nhỏ nhất trong nhạc phổ thông. Một nửa cung bằng **100 cent**, chính là đơn vị trang chấm bài hát dùng để báo bạn lệch bao nhiêu.

**Một cung** bằng 2 nửa cung. Ví dụ Đô lên Rê là 1 cung, vì ở giữa có một phím đen.` },
    { type: 'text', md: `**Phím đen** là các nốt có dấu hóa:

- Dấu **thăng (#)** nâng nốt lên nửa cung: Đô# là phím đen ngay bên phải Đô.
- Dấu **giáng (b)** hạ nốt xuống nửa cung: Rêb là phím đen ngay bên trái Rê.
- Vì vậy Đô# và Rêb là **cùng một phím**, chỉ khác cách gọi.

Giữa **Mi và Fa**, giữa **Si và Đô** không có phím đen. Hai cặp này chỉ cách nhau nửa cung.` },
    { type: 'piano', from: 60, to: 71, highlight: [61, 63, 66, 68, 70], caption: 'Các phím đen: Đô#, Rê#, Fa#, Sol#, La#.' },
  ],
  quiz: [
    { type: 'choice', q: 'Nốt Sol có tên chữ cái là gì?', options: ['A', 'G', 'F', 'D'], answer: 1, explain: 'Đô Rê Mi Fa Sol La Si = C D E F G A B, nên Sol là G.' },
    { type: 'choice', q: 'Cặp nốt nào KHÔNG có phím đen ở giữa?', options: ['Đô – Rê', 'Fa – Sol', 'Mi – Fa', 'La – Si'], answer: 2, explain: 'Mi–Fa và Si–Đô chỉ cách nhau nửa cung nên không có phím đen ở giữa.' },
    { type: 'piano', q: 'Bấm nốt Fa trên đàn.', answer: [5], from: 60, to: 71, explain: 'Fa là phím trắng ngay bên trái nhóm 3 phím đen.' },
    { type: 'choice', q: 'Đô# còn được gọi là gì?', options: ['Rêb', 'Sib', 'Đôb', 'Mi#'], answer: 0, explain: 'Đô nâng nửa cung và Rê hạ nửa cung là cùng một phím đen.' },
    { type: 'choice', q: 'Từ Đô lên Rê cách nhau bao nhiêu?', options: ['Nửa cung', 'Một cung', 'Một cung rưỡi', 'Một quãng tám'], answer: 1, explain: 'Giữa Đô và Rê có phím đen Đô#, nên là 2 nửa cung, tức 1 cung.' },
    { type: 'choice', q: 'Nghe hai nốt. Nốt thứ hai cao hơn hay thấp hơn nốt đầu?', play: [67, 62], options: ['Cao hơn', 'Thấp hơn', 'Bằng nhau'], answer: 1, explain: 'Đó là Sol rồi xuống Rê.' },
  ],
};
export default lesson;
