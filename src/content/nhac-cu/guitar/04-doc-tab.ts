// Guitar bài 4: đọc tab (6 dòng, số là ngăn) và sơ đồ hợp âm (dây dọc, phím ngang, O và X), chơi giai điệu đầu tiên.
import type { Lesson } from '../types';
import { HOP_AM } from './hop-am';
import { chon } from '../tao';

const ODE = [64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64, 64, 62, 62];

const lesson: Lesson = {
  id: 'doc-tab',
  title: 'Đọc tab và sơ đồ hợp âm',
  summary: 'Hai cách ghi nhạc guitar dễ nhất, không cần biết khuông nhạc. Chơi giai điệu đầu tiên bằng tab.',
  minutes: 14,
  blocks: [
    { type: 'text', md: `Người chơi guitar, kể cả chuyên nghiệp, phần lớn dùng hai cách ghi nhạc rất dễ đọc: **tab** (cho giai điệu, đoạn dạo) và **sơ đồ hợp âm** (cho đệm hát). Bạn không cần biết khuông nhạc vẫn chơi được hàng nghìn bài.

**Tab (tablature)** có **6 dòng ngang, mỗi dòng là một dây**:

- **Dòng trên cùng là dây 1** (Mi cao, mảnh nhất). Dòng dưới cùng là dây 6. Đúng như khi bạn cúi nhìn xuống đàn đang ôm.
- **Con số** trên dòng là **ngăn cần bấm**. Số 0 là gảy dây buông. Số 3 là bấm ngăn 3.
- **Đọc từ trái sang phải** theo thứ tự thời gian. Các số **thẳng hàng dọc** thì gảy **cùng lúc**.
- Tab thường **không ghi trường độ**, nên hãy nghe bài gốc để biết nhịp.` },
    { type: 'tab', lines: [
      'e|-0-0-1-3-3-1-0---------0-0-----|',
      'B|---------------3-1-1-3-----3-3-|',
      'G|-------------------------------|',
      'D|-------------------------------|',
      'A|-------------------------------|',
      'E|-------------------------------|',
    ], play: [...ODE, []], gap: 0.45, caption: 'Bài ca Niềm vui (Beethoven) trên dây 1 và dây 2. Dây 1: buông, ngăn 1 (ngón 1), ngăn 3 (ngón 3). Dây 2: ngăn 1 (ngón 1), ngăn 3 (ngón 3).' },
    { type: 'text', md: `**Tập đoạn tab trên:**

- Đọc tên: dây 1 buông là **Mi**, ngăn 1 là **Fa**, ngăn 3 là **Son**. Dây 2 ngăn 1 là **Đô**, ngăn 3 là **Rê**.
- Ngón 1 phụ trách ngăn 1, ngón 3 phụ trách ngăn 3 (**một ngón một ngăn**), tay trái không phải di chuyển.
- Gảy bằng pick xuống (hoặc ngón i và m luân phiên). Chậm, đều, mỗi nốt một phách.` },
    { type: 'text', md: `**Sơ đồ hợp âm** là hình vẽ một đoạn cần đàn **dựng đứng**, mặt đàn quay về phía bạn:

- **6 đường dọc là 6 dây**: bên **trái là dây 6** (trầm), bên **phải là dây 1** (cao).
- **Đường ngang là phím đàn**. Thanh đậm trên cùng là **lược đàn**; nếu không có thanh đậm mà có số bên cạnh (ví dụ 5) thì sơ đồ bắt đầu ở ngăn đó.
- **Chấm tròn** là chỗ bấm, **số trong chấm** là ngón tay trái nên dùng.
- **O** phía trên dây: gảy dây buông. **X** (×): **không gảy** dây đó.
- Một **thanh dài ngang qua nhiều dây** là **chặn** (một ngón đè nhiều dây), sẽ học ở bài 8.

Bấm vào sơ đồ dưới đây để nghe. Thử đọc sơ đồ **Em**: dây 5 và dây 4 bấm ngăn 2 bằng ngón 2 và ngón 3, bốn dây còn lại buông. Còn **Am**: dây 6 có X nên không gảy, gảy từ dây 5.` },
    { type: 'chords', chords: [HOP_AM.Em, HOP_AM.Am], caption: 'Hai sơ đồ đầu tiên. Bấm để nghe quạt từ dây trầm đến dây cao.' },
    { type: 'table', head: ['Dây', '6', '5', '4', '3', '2', '1'], rows: [
      ['Em', '0 (buông)', '2 (ngón 2)', '2 (ngón 3)', '0', '0', '0'],
      ['Am', 'X (không gảy)', '0', '2 (ngón 2)', '2 (ngón 3)', '1 (ngón 1)', '0'],
    ] },
    { type: 'text', md: `**Cách ghi hợp âm dạng chữ** (rất hay gặp trên mạng): viết ngăn của 6 dây từ dây 6 đến dây 1. Ví dụ **Em = 022000**, **Am = x02210**. Đọc là: dây 6 không gảy, dây 5 buông, dây 4 ngăn 2, dây 3 ngăn 2, dây 2 ngăn 1, dây 1 buông.` },
  ],
  quiz: [
    chon('Trong tab, dòng trên cùng là dây nào?', ['Dây 1 (Mi cao, mảnh nhất)', 'Dây 6 (Mi trầm)', 'Dây 3', 'Tùy bài'], 'Dòng trên cùng của tab là dây 1, giống khi cúi nhìn xuống đàn.'),
    chon('Số 3 trên một dòng tab nghĩa là gì?', ['Bấm ngăn 3 của dây đó', 'Dùng ngón 3', 'Gảy 3 lần', 'Nghỉ 3 phách'], 'Số trong tab là số ngăn. 0 là dây buông.'),
    chon('Trên sơ đồ hợp âm, dấu X phía trên dây nghĩa là?', ['Không gảy dây đó', 'Gảy dây buông', 'Bấm ngăn 10', 'Dây đó bị đứt'], 'X là không gảy, O là gảy dây buông.'),
    chon('Trên sơ đồ hợp âm, đường dọc ngoài cùng bên trái là dây nào?', ['Dây 6 (trầm nhất)', 'Dây 1 (cao nhất)', 'Lược đàn', 'Phím đàn số 1'], 'Sơ đồ dựng đứng, mặt đàn hướng về bạn: trái là dây 6.'),
    chon('Ký hiệu x02210 là hợp âm nào?', ['Am', 'Em', 'C', 'G'], 'Dây 6 không gảy, dây 4 và 3 ngăn 2, dây 2 ngăn 1: thế bấm Am.'),
    chon('Hai số thẳng hàng dọc trong tab nghĩa là gì?', ['Gảy hai dây đó cùng lúc', 'Gảy lần lượt từ trên xuống', 'Chọn một trong hai', 'Lỗi đánh máy'], 'Các số thẳng cột thì vang cùng lúc.'),
  ],
};
export default lesson;
