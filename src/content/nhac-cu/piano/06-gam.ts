// Piano bài 6: gam Đô trưởng cả quãng tám, kỹ thuật luồn ngón cái và bắt chéo ngón 3, ngón cho tay trái.
import type { Lesson } from '../types';
import { bam, chon } from '../tao';

const UP = [60, 62, 64, 65, 67, 69, 71, 72];
const DOWN = [...UP].reverse();

const lesson: Lesson = {
  id: 'gam',
  title: 'Gam Đô trưởng và luồn ngón',
  summary: 'Chơi 8 nốt liền mạch chỉ với 5 ngón: luồn ngón cái, bắt chéo ngón 3, ngón cho cả hai tay.',
  minutes: 15,
  blocks: [
    { type: 'text', md: `**Gam (âm giai)** là chuỗi nốt đi lên hoặc xuống theo thứ tự. **Gam Đô trưởng** là gam dễ nhất vì chỉ dùng **phím trắng**: Đô Rê Mi Fa Son La Si Đô. Hầu hết bài hát vui, sáng mà bạn biết dùng gam trưởng.

Gam có **8 nốt** (tính cả Đô cao) nhưng tay chỉ có **5 ngón**. Bí quyết là **luồn ngón cái** khi đi lên và **bắt chéo ngón 3** khi đi xuống, để tay di chuyển êm, các nốt nối liền không đứt quãng (gọi là chơi **legato**).` },
    { type: 'table', head: ['Nốt', 'Đô', 'Rê', 'Mi', 'Fa', 'Son', 'La', 'Si', 'Đô'], rows: [
      ['Tay phải đi lên', 1, 2, 3, '1 (luồn)', 2, 3, 4, 5],
      ['Tay phải đi xuống', 1, 2, 3, '1', 2, '3 (bắt chéo)', 4, 5],
      ['Tay trái đi lên', 5, 4, 3, 2, 1, '3 (bắt chéo)', 2, 1],
    ] },
    { type: 'text', md: `**Tay phải đi lên, từng bước:**

- Ngón 1, 2, 3 chơi Đô, Rê, Mi.
- Trong lúc ngón 3 còn giữ Mi, **luồn ngón cái xuống dưới lòng bàn tay** sang Fa. Khuỷu tay hơi mở ra ngoài để tạo đường cho ngón cái, cổ tay giữ ngang, **không xoay lật cổ tay**.
- Bây giờ tay đã ở vị trí mới: ngón 1 Fa, 2 Son, 3 La, 4 Si, 5 Đô cao.

**Tay phải đi xuống:** làm ngược lại. Chơi 5-4-3-2-1 (Đô, Si, La, Son, Fa), rồi **ngón 3 bắt chéo qua trên ngón cái** xuống Mi, sau đó 2 Rê, 1 Đô.

**Tay trái** (bắt đầu từ Đô 3): đi lên chơi 5-4-3-2-1 (Đô đến Son), rồi **ngón 3 bắt chéo qua** lên La, tiếp 2 Si, 1 Đô. Đi xuống thì 1-2-3 rồi **luồn ngón cái** từ Si... cụ thể: Đô(1) Si(2) La(3), luồn ngón cái xuống Son(1), rồi Fa(2) Mi(3) Rê(4) Đô(5).` },
    { type: 'piano', from: 60, to: 72, highlight: UP, caption: 'Gam Đô trưởng một quãng tám. Ngón cái luồn ở Fa khi đi lên.' },
    { type: 'listen', items: [
      { label: 'Đi lên', seq: UP, gap: 0.45 },
      { label: 'Đi xuống', seq: DOWN, gap: 0.45 },
      { label: 'Lên rồi xuống', seq: [...UP, ...DOWN.slice(1)], gap: 0.35 },
      { label: 'Hai tay cùng lúc', seq: UP.map(m => [m - 12, m]), gap: 0.5 },
    ], caption: 'Chơi đều như tiếng metronome, không nhanh dần ở đoạn dễ.' },
    { type: 'text', md: `**Bài tập luồn ngón riêng (làm trước khi chơi cả gam):**

- Chơi Đô (1) – Rê (2) – Mi (3) – Fa (1) rồi ngược lại Fa (1) – Mi (3), lặp 10 lần. Chỉ tập đúng chỗ khó.
- Chơi **Mi (3) – Fa (1)** liên tục: ngón cái luồn qua và về mà cổ tay không nhấp nhô.

**Lộ trình tập gam:**

- Tuần 1: tay phải riêng, 60 BPM, mỗi phách một nốt.
- Tuần 2: tay trái riêng.
- Tuần 3: **hai tay cùng lúc**. Đây là phần khó nhất vì hai tay luồn ngón ở hai chỗ khác nhau. Tập thật chậm.
- Sau đó: hai quãng tám, rồi các gam khác (Son trưởng có Fa♯, Fa trưởng có Si♭).

Chơi gam mỗi ngày 5 phút làm ngón đều, khỏe và quen "bản đồ" bàn phím. Đây là bài khởi động của cả người chơi chuyên nghiệp.` },
  ],
  quiz: [
    chon('Tay phải chơi gam Đô trưởng đi lên, ngón cái luồn xuống ở nốt nào?', ['Fa', 'Mi', 'Son', 'La'], 'Đô Rê Mi bằng 1-2-3, ngón cái luồn sang Fa.'),
    chon('Tay phải đi xuống, sau ngón cái ở Fa thì ngón nào bắt chéo xuống Mi?', ['Ngón 3', 'Ngón 2', 'Ngón 4', 'Ngón 5'], 'Ngón 3 bắt chéo qua trên ngón cái xuống Mi.'),
    chon('Tay trái đi lên từ Đô 3, ngón nào bắt chéo lên La?', ['Ngón 3', 'Ngón 1', 'Ngón 4', 'Ngón 5'], 'Tay trái 5-4-3-2-1 đến Son, rồi ngón 3 bắt chéo qua lên La.'),
    chon('Gam Đô trưởng dùng phím nào?', ['Chỉ phím trắng', 'Chỉ phím đen', 'Có một phím đen Fa♯', 'Có hai phím đen'], 'Đô trưởng là gam duy nhất chỉ dùng phím trắng.'),
    chon('Khi luồn ngón cái, cổ tay nên thế nào?', ['Giữ ngang, không lật, khuỷu hơi mở', 'Xoay lật mạnh sang bên', 'Nhấc cả tay lên khỏi phím', 'Tì xuống thành đàn'], 'Ngón cái đi dưới lòng bàn tay, cổ tay giữ yên.'),
    bam('Bấm nốt thứ 7 của gam Đô trưởng.', [11], 'Đô Rê Mi Fa Son La Si: nốt thứ 7 là Si.'),
  ],
};
export default lesson;
