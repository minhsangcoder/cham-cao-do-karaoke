// Guitar bài 7: rải ngón (p i m a), điệu rải ballad 4/4, điệu valse 3/4 và cách đệm hát một bài từ đầu đến cuối.
import type { Lesson } from '../types';
import { HOP_AM } from './hop-am';
import { chon, nghe, notes, rai } from '../tao';

const { Am, C, G, Em, D } = HOP_AM;
// Ballad: dây trầm (nốt gốc) rồi 3 – 2 – 3 – 1 – 3 – 2 – 3.
const BALLAD5 = '53231323', BALLAD6 = '63231323', BALLAD4 = '43231323';

const lesson: Lesson = {
  id: 'rai',
  title: 'Rải ngón và đệm hát',
  summary: 'Gảy từng dây bằng p i m a, điệu rải ballad, điệu valse 3/4 và các bước đệm trọn một bài hát.',
  minutes: 20,
  blocks: [
    { type: 'text', md: `**Rải (fingerpicking, arpeggio)** là gảy **từng dây một** của hợp âm thay vì quạt cả hợp âm. Nghe mềm mại, sâu lắng, hợp với ballad, nhạc buồn, đoạn mở đầu bài.

**Phân công ngón tay phải** (nhắc lại bài 2):

- **p (ngón cái)**: gảy **nốt trầm**, là dây gốc của hợp âm. Hợp âm Am, C gốc ở **dây 5**; Em, G, E gốc ở **dây 6**; D gốc ở **dây 4**.
- **i (trỏ)**: dây 3. **m (giữa)**: dây 2. **a (áp út)**: dây 1.

Đặt nhẹ các ngón lên dây phụ trách trước khi gảy. Ngón cái gảy **đẩy xuống**, các ngón i m a **kéo lên** vào lòng bàn tay. Cổ tay giữ yên, chỉ ngón cử động.` },
    { type: 'text', md: `**Bài 1: Rải lên xuống p – i – m – a – m – i**

Bấm Am. Gảy dây 5 (p), dây 3 (i), dây 2 (m), dây 1 (a), dây 2 (m), dây 3 (i). Lặp lại đều, mỗi nốt một nửa phách.` },
    { type: 'tab', lines: [
      'e|-------0-------|',
      'B|-----1---1-----|',
      'G|---2-------2---|',
      'D|---------------|',
      'A|-0-------------|',
      'E|---------------|',
      '   p i m a m i',
    ], play: [...rai('532123', Am.frets), ...rai('532123', Am.frets)], gap: 0.28, caption: 'Rải p i m a m i trên hợp âm Am.' },
    { type: 'text', md: `**Bài 2: Điệu rải ballad 4/4** (dùng cho rất nhiều bài ballad, nhạc nhẹ Việt Nam)

Mỗi ô nhịp 8 nốt (móc đơn): **Trầm – 3 – 2 – 3 – 1 – 3 – 2 – 3**. Tức là: p, i, m, i, a, i, m, i.

Chỉ có **nốt đầu** thay đổi theo hợp âm (dây gốc), phần còn lại tay phải lặp y hệt. Khi tay đã tự động, bạn chỉ cần lo đổi hợp âm và ngón cái.` },
    { type: 'listen', items: [
      { label: 'Ballad trên Am', seq: rai(BALLAD5, Am.frets), gap: 0.28 },
      { label: 'Am – C – G – Em', seq: [...rai(BALLAD5, Am.frets), ...rai(BALLAD5, C.frets), ...rai(BALLAD6, G.frets), ...rai(BALLAD6, Em.frets)], gap: 0.26 },
      { label: 'G – D – Em – C', seq: [...rai(BALLAD6, G.frets), ...rai(BALLAD4, D.frets), ...rai(BALLAD6, Em.frets), ...rai(BALLAD5, C.frets)], gap: 0.26 },
    ], caption: 'Âm thanh tổng hợp để nghe nhịp và thứ tự dây.' },
    { type: 'text', md: `**Bài 3: Điệu valse 3/4** (cho bài nhịp 3, như "Chúc mừng sinh nhật")

Mỗi ô 3 phách: **phách 1 gảy nốt trầm (p)**, **phách 2 và 3 gảy cùng lúc ba dây 3 – 2 – 1 (i m a)**. Đếm "**một** hai ba", nghe "bùm chát chát".

**Chúc mừng sinh nhật** ở giọng Son trưởng dùng ba hợp âm **G, D, C** (thêm D7 hoặc G7 nếu muốn), lần lượt: G – D – D – G – G – C – G D – G. Đây là bài tập đệm hát rất hay vì ai cũng thuộc giai điệu.` },
    { type: 'listen', items: [
      { label: 'Valse trên G', seq: [43, notes(G.frets).slice(-3), notes(G.frets).slice(-3), 43, notes(G.frets).slice(-3), notes(G.frets).slice(-3)], gap: 0.45 },
      { label: 'Valse G – D – G', seq: [43, notes(G.frets).slice(-3), notes(G.frets).slice(-3), 50, notes(D.frets).slice(-3), notes(D.frets).slice(-3), 43, notes(G.frets).slice(-3), notes(G.frets).slice(-3)], gap: 0.45 },
    ] },
    { type: 'text', md: `**Đệm trọn một bài hát: 6 bước**

- **Tìm hợp âm**: tìm "tên bài + hợp âm" trên mạng. Hợp âm thường ghi trong ngoặc vuông ngay trên chữ, ví dụ "[Am]Hôm nay...". Đổi hợp âm **đúng ở chữ đó**.
- **Chọn tông vừa giọng**: nếu bài cao quá hoặc thấp quá, dùng chức năng đổi tông trên trang hợp âm, hoặc kẹp **capo** (bài 3).
- **Tập riêng tay trái**: đi hết các hợp âm trong bài, mỗi hợp âm quạt một nhát.
- **Chọn điệu**: bài vui, nhanh thì quạt pop; bài chậm, buồn thì rải ballad; nhịp 3 thì valse. Nghe bài gốc để biết.
- **Ghép tay**: chơi điệu không hát, chậm với metronome.
- **Thêm giọng hát**: lúc đầu chỉ ngâm nga giai điệu, rồi hát lời. Hát nhỏ thôi, tập trung giữ nhịp tay phải. Mục **Luyện thanh** và **Chấm bài hát** trên web này giúp bạn luyện giọng song song.` },
  ],
  quiz: [
    chon('Khi rải ngón, ngón cái (p) thường gảy gì?', ['Nốt trầm, dây gốc của hợp âm', 'Dây 1', 'Dây 2', 'Không dùng ngón cái'], 'p gảy dây 4, 5, 6, thường là nốt gốc.'),
    chon('Hợp âm Am, ngón cái rải dây nào?', ['Dây 5', 'Dây 6', 'Dây 4', 'Dây 1'], 'Am gốc ở dây 5 buông (La). Dây 6 không gảy.'),
    chon('Điệu rải ballad 4/4 trong bài là thứ tự dây nào?', ['Trầm – 3 – 2 – 3 – 1 – 3 – 2 – 3', '1 – 2 – 3 – 4 – 5 – 6', 'Trầm – 1 – Trầm – 1', '3 – 3 – 3 – 3'], 'p i m i a i m i, chỉ nốt trầm thay đổi theo hợp âm.'),
    chon('Điệu valse dùng cho nhịp nào?', ['3/4', '4/4', '2/4', '6/8 nhanh'], 'Valse là "bùm chát chát", 3 phách mỗi ô.'),
    chon('Bài hát cao quá giọng, không muốn học thế bấm mới thì làm sao?', ['Đổi tông hoặc dùng capo', 'Hát to hơn', 'Bỏ bài đó', 'Lên dây cao hơn chuẩn 3 cung'], 'Đổi tông trên trang hợp âm hoặc kẹp capo để vừa giọng.'),
    chon('Hợp âm D rải ngón cái ở dây nào?', ['Dây 4', 'Dây 6', 'Dây 5', 'Dây 2'], 'D = xx0232, nốt gốc Rê ở dây 4 buông.'),
    nghe('Nghe đoạn này. Đây là điệu gì?', ['Rải ballad', 'Quạt pop', 'Valse', 'Chỉ một hợp âm quạt'], 'Từng dây vang lần lượt theo thứ tự trầm – 3 – 2 – 3 – 1 – 3 – 2 – 3.', rai(BALLAD5, Am.frets), 0.28),
  ],
};
export default lesson;
