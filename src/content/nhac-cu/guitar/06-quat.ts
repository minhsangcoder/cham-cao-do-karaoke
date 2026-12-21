// Guitar bài 6: quạt chả (xuống, lên), điệu quạt pop "Xuống – Xuống Lên – Lên Xuống Lên", tập chuyển hợp âm nhanh.
import type { Lesson } from '../types';
import { HOP_AM } from './hop-am';
import { chon, tiet } from '../tao';

const { Em, C, G, D } = HOP_AM;
const POP = 'D-DU-UDU';

const lesson: Lesson = {
  id: 'quat',
  title: 'Quạt chả và chuyển hợp âm',
  summary: 'Quạt xuống, quạt lên, điệu quạt pop dùng cho rất nhiều bài, và mẹo chuyển hợp âm không bị ngắt nhịp.',
  minutes: 18,
  blocks: [
    { type: 'text', md: `**Quạt chả (strumming)** là gảy nhiều dây cùng lúc bằng một động tác quét. Đây là cách đệm hát phổ biến nhất.

**Động tác:**

- Chuyển động từ **cổ tay**, thả lỏng như đang **vẩy nước khỏi tay**. Cánh tay chỉ đi theo nhẹ nhàng.
- **Quạt xuống (ký hiệu ↓ hoặc D)**: từ dây trầm xuống dây cao. Quạt bằng pick hoặc mặt móng ngón trỏ.
- **Quạt lên (↑ hoặc U)**: từ dây cao lên, chỉ cần chạm **3 đến 4 dây cao**, nhẹ hơn quạt xuống.
- **Tay quạt luôn chuyển động đều lên xuống như con lắc**, kể cả khi không chạm dây. Đây là bí quyết giữ nhịp: xuống ở phách, lên ở "và".` },
    { type: 'text', md: `**Bài 1: Quạt xuống mỗi phách.** Bấm Em, đếm "một hai ba bốn", quạt xuống mỗi số. Rồi đổi sang Am, 4 phách. Lặp lại.

**Bài 2: Xuống lên đều.** Đếm "**một** và **hai** và **ba** và **bốn** và": quạt xuống ở số, quạt lên ở "và". 8 nhát mỗi ô nhịp.

**Bài 3: Điệu quạt pop** (dùng cho rất nhiều bài pop, ballad nhanh, nhạc trẻ):

**Xuống – Xuống Lên – Lên Xuống Lên**

Đếm: **một** (xuống), hai (xuống) **và** (lên), ba (**trượt qua không chạm dây**) **và** (lên), bốn (xuống) **và** (lên). Ở phách 3, tay vẫn đi xuống nhưng **không chạm dây**: đó là chỗ tạo nên "nhún nhảy" của điệu này.` },
    { type: 'table', head: ['Phách', '1', 'và', '2', 'và', '3', 'và', '4', 'và'], rows: [
      ['Tay đi', '↓', '↑', '↓', '↑', '↓', '↑', '↓', '↑'],
      ['Chạm dây?', '↓ Có', '(trượt)', '↓ Có', '↑ Có', '(trượt)', '↑ Có', '↓ Có', '↑ Có'],
    ] },
    { type: 'listen', items: [
      { label: 'Quạt xuống mỗi phách (Em)', seq: tiet('D-D-D-D-', Em.frets), gap: 0.3 },
      { label: 'Xuống lên đều (Em)', seq: tiet('DUDUDUDU', Em.frets), gap: 0.3 },
      { label: 'Điệu pop (Em)', seq: tiet(POP, Em.frets), gap: 0.28 },
      { label: 'Điệu pop: G – D – Em – C', seq: [G, D, Em, C].flatMap(c => tiet(POP, c.frets)), gap: 0.26 },
    ], caption: 'Âm thanh tổng hợp chỉ để nghe nhịp. Nghe nhiều lần, vừa nghe vừa vẩy tay theo trên đùi trước khi cầm đàn.' },
    { type: 'text', md: `**Chuyển hợp âm không ngắt nhịp: 5 mẹo**

- **Tìm ngón chung, ngón trụ**: C sang Am giữ nguyên ngón 1 (dây 2 ngăn 1) và ngón 2 (dây 4 ngăn 2), chỉ di chuyển ngón 3. Em sang G, ngón 2 và 3 trượt theo cùng một hướng.
- **Di chuyển cả hình**: nhấc tất cả ngón lên một chút và đặt xuống cùng lúc, không đặt từng ngón.
- **Nhịp quan trọng hơn hợp âm**: tay phải **không bao giờ dừng**. Nếu tay trái chưa kịp, ở nhát quạt cuối ô nhịp cứ quạt **dây buông**, rồi bắt kịp ở phách 1 ô sau. Người nghe hầu như không nhận ra.
- **Bài tập 1 phút**: đặt đồng hồ 1 phút, đổi qua lại giữa hai hợp âm (ví dụ Am và C) càng nhiều lần càng tốt, mỗi lần quạt một nhát. Ghi lại số lần, ngày mai cố vượt kỷ lục.
- **Học cặp hợp âm hay đi cùng**: Em – C, Am – C, G – D, D – Em, C – G.` },
    { type: 'chords', chords: [G, D, Em, C], caption: 'Vòng G – D – Em – C, cùng "họ" với vòng C – G – Am – F của piano. Rất nhiều bài pop dùng vòng này.' },
    { type: 'text', md: `**Tập vòng G – D – Em – C:** mỗi hợp âm một ô nhịp (4 phách), quạt xuống mỗi phách. Khi chuyển trơn tru, chuyển sang điệu pop. Đặt metronome 60 BPM, tăng dần khi đã chơi đều.

**Vòng thứ hai cho bài buồn:** **Am – F – C – G** (F học ở bài 8, tạm thời dùng **Fmaj7** dễ hơn ở bài đó) hoặc **Em – C – G – D**.` },
  ],
  quiz: [
    chon('Quạt chả nên dùng động tác từ đâu?', ['Cổ tay, thả lỏng như vẩy nước', 'Cả cánh tay cứng', 'Chỉ ngón tay', 'Vai'], 'Cổ tay thả lỏng giúp quạt đều, không mỏi.'),
    chon('Điệu quạt pop trong bài là?', ['Xuống – Xuống Lên – Lên Xuống Lên', 'Xuống – Xuống – Xuống – Xuống', 'Lên – Lên – Xuống', 'Xuống Lên – Xuống Lên – Xuống'], 'D – DU – UDU, phách 3 trượt qua không chạm dây.'),
    chon('Ở phách 3 của điệu pop, tay quạt làm gì?', ['Vẫn đi xuống nhưng không chạm dây', 'Dừng hẳn', 'Quạt xuống thật mạnh', 'Đổi hợp âm'], 'Tay vẫn đi như con lắc để giữ nhịp, chỉ không chạm dây.'),
    chon('Khi tay trái chưa kịp chuyển hợp âm thì nên làm gì?', ['Tay phải vẫn giữ nhịp, quạt dây buông ở nhát cuối', 'Dừng quạt chờ tay trái', 'Bắt đầu lại từ đầu bài', 'Quạt nhanh hơn'], 'Nhịp quan trọng hơn hợp âm: tay phải không dừng.'),
    chon('Chuyển C sang Am, ngón nào giữ nguyên?', ['Ngón 1 và ngón 2', 'Chỉ ngón 3', 'Không ngón nào', 'Ngón 4'], 'C x32010 và Am x02210 chung ngón 1 (dây 2 ngăn 1) và ngón 2 (dây 4 ngăn 2).'),
    chon('Quạt lên thường chạm những dây nào?', ['3 đến 4 dây cao', 'Chỉ dây 6', 'Cả 6 dây thật mạnh', 'Chỉ dây 3'], 'Quạt lên nhẹ, chủ yếu ở các dây cao.'),
  ],
};
export default lesson;
