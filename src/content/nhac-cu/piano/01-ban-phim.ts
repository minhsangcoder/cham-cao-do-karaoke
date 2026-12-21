// Piano bài 1: làm quen bàn phím, phím trắng phím đen, tìm nốt Đô và quãng tám.
import type { Lesson } from '../types';
import { bam, chon } from '../tao';

const lesson: Lesson = {
  id: 'ban-phim',
  title: 'Làm quen bàn phím',
  summary: 'Phím trắng, phím đen, cách tìm nốt Đô và hiểu quãng tám chỉ trong 10 phút.',
  minutes: 10,
  blocks: [
    { type: 'text', md: `Chào bạn! Bài này dành cho người **chưa từng chạm vào đàn**. Bạn chưa cần biết đọc nốt nhạc. Hết bài, bạn sẽ tìm được bất kỳ nốt nào trên bàn phím chỉ bằng cách nhìn.

**Đàn piano và đàn điện (organ, keyboard) có bàn phím giống nhau.** Piano cơ có 88 phím. Đàn điện cho người mới thường có 61 phím (5 quãng tám) là đủ dùng trong nhiều năm. Nếu mua đàn, ưu tiên loại có **phím cảm lực** (bấm mạnh kêu to, bấm nhẹ kêu nhỏ), vì tay bạn sẽ quen lực ngay từ đầu.` },
    { type: 'text', md: `**Bàn phím lặp lại một mẫu 12 phím**: 7 phím trắng và 5 phím đen. Nhìn kỹ các phím đen, bạn sẽ thấy chúng đứng thành nhóm:

- **Nhóm 2 phím đen** đứng cạnh nhau.
- **Nhóm 3 phím đen** đứng cạnh nhau.
- Hai nhóm này xen kẽ nhau suốt cây đàn: 2, 3, 2, 3...

Đây là "bản đồ" giúp bạn định vị. Người mới thường nhìn phím trắng, nhưng người chơi lâu năm định vị bằng **phím đen**.` },
    { type: 'piano', from: 60, to: 83, caption: 'Hai quãng tám từ Đô giữa. Bấm thử từng phím, để ý nhóm 2 và nhóm 3 phím đen lặp lại.' },
    { type: 'text', md: `**Tên 7 phím trắng** lần lượt từ trái sang phải là: **Đô, Rê, Mi, Fa, Son (Sol), La, Si**, rồi lại Đô. Tên quốc tế dùng chữ cái: **C, D, E, F, G, A, B**. Trên bản nhạc và hợp âm bạn sẽ gặp cả hai cách gọi, nên nhớ luôn cả hai.

**Mẹo tìm nốt Đô (C):** Đô luôn là **phím trắng nằm ngay bên trái nhóm 2 phím đen**. Tìm được Đô thì đếm lên: Rê nằm giữa hai phím đen, Mi nằm bên phải nhóm 2 phím đen.

**Mẹo tìm nốt Fa (F):** Fa là **phím trắng ngay bên trái nhóm 3 phím đen**. Từ Fa đếm lên: Son, La, Si.` },
    { type: 'piano', from: 60, to: 71, highlight: [60, 65], caption: 'Đô (trái nhóm 2 phím đen) và Fa (trái nhóm 3 phím đen) được tô sáng.' },
    { type: 'text', md: `**Đô giữa (C4)** là nốt Đô nằm gần chính giữa cây đàn, thường ngay trước tên hãng in trên đàn. Đây là mốc quan trọng nhất: hầu hết bài tập cho người mới bắt đầu từ Đô giữa.

**Quãng tám:** đi từ một nốt Đô lên nốt Đô kế tiếp (qua 12 phím cả trắng lẫn đen) gọi là một **quãng tám**. Hai nốt Đô nghe "giống nhau" nhưng một cái cao, một cái thấp. Con số trong tên quốc tế cho biết quãng tám nào: C3 thấp hơn C4, C5 cao hơn C4.

**Phím đen** là các nốt thăng (♯) hoặc giáng (♭). Phím đen ngay bên phải Đô gọi là **Đô thăng (C♯)**, cũng chính là **Rê giáng (D♭)**: một phím, hai cách gọi. Bài 5 sẽ nói kỹ hơn. Bây giờ bạn chỉ cần nhớ: thăng là lên nửa cung (sang phải một phím), giáng là xuống nửa cung (sang trái một phím).` },
    { type: 'listen', items: [
      { label: 'Đô 3 → Đô 4 → Đô 5', seq: [48, 60, 72], gap: 0.7 },
      { label: 'Đô Rê Mi Fa Son La Si Đô', seq: [60, 62, 64, 65, 67, 69, 71, 72], gap: 0.4 },
      { label: 'Đô và Đô thăng', seq: [60, 61], gap: 0.7 },
    ], caption: 'Nghe ba nốt Đô ở ba quãng tám: cùng tên, khác độ cao.' },
    { type: 'text', md: `**Tự luyện 5 phút (có đàn hay không đều được):**

- Nhắm mắt, rê ngón tay trên phím đen, tìm nhóm 2 phím rồi mở mắt kiểm tra.
- Bấm tất cả các nốt Đô trên đàn, từ trái sang phải. Sau đó làm vậy với Fa, rồi với Son.
- Không có đàn: dùng bàn phím ở trên, hoặc mở mục **Đoán nốt** của web để luyện tai.` },
  ],
  quiz: [
    chon('Nốt Đô (C) nằm ở đâu?', ['Ngay bên trái nhóm 2 phím đen', 'Ngay bên trái nhóm 3 phím đen', 'Giữa hai phím đen bất kỳ', 'Ngay bên phải nhóm 3 phím đen'], 'Đô là phím trắng bên trái nhóm 2 phím đen. Bên trái nhóm 3 phím đen là Fa.'),
    chon('Một quãng tám gồm bao nhiêu phím (trắng và đen) trước khi lặp lại?', ['12', '7', '8', '5'], '7 phím trắng + 5 phím đen = 12 phím, sau đó mẫu lặp lại.'),
    chon('Nốt G là nốt nào?', ['Son (Sol)', 'Rê', 'La', 'Fa'], 'C D E F G A B = Đô Rê Mi Fa Son La Si.'),
    chon('Đô thăng (C♯) còn được gọi là gì?', ['Rê giáng (D♭)', 'Si thăng', 'Đô giáng', 'Mi giáng'], 'Phím đen giữa Đô và Rê vừa là Đô thăng vừa là Rê giáng.'),
    chon('C5 so với C4 thì sao?', ['Cao hơn đúng một quãng tám', 'Thấp hơn một quãng tám', 'Là cùng một phím', 'Cao hơn một nốt'], 'Số càng lớn càng cao. C5 là nốt Đô ngay trên C4.'),
    bam('Bấm nốt Fa trên đàn.', [5], 'Fa là phím trắng ngay bên trái nhóm 3 phím đen.'),
    bam('Bấm nốt Mi trên đàn.', [4], 'Mi là phím trắng bên phải nhóm 2 phím đen, ngay trước Fa.'),
  ],
};
export default lesson;
