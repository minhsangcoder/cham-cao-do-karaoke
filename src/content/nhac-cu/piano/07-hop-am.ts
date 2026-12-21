// Piano bài 7: hợp âm ba trưởng và thứ, cách xếp ngón, thế đảo và vòng hợp âm C–G–Am–F.
import type { Lesson } from '../types';
import { bam, chon } from '../tao';

const C = [60, 64, 67], F = [65, 69, 72], G = [67, 71, 74], Am = [69, 72, 76];

const lesson: Lesson = {
  id: 'hop-am',
  title: 'Hợp âm ba và vòng hợp âm',
  summary: 'Bấm C, F, G, Am bằng ngón 1-3-5, đổi thế đảo cho mượt và chơi vòng hợp âm của hàng nghìn bài pop.',
  minutes: 18,
  blocks: [
    { type: 'text', md: `**Hợp âm** là nhiều nốt vang cùng lúc. Hợp âm cơ bản nhất là **hợp âm ba**: 3 nốt, cách xếp là **bấm một, bỏ một**.

Đặt tay phải trên Đô, bấm ngón **1, 3, 5** cùng lúc: Đô, Mi, Son. Đó là **hợp âm Đô trưởng (C)**. Nốt thấp nhất (Đô) là **nốt gốc**, đặt tên cho hợp âm.

Áp dụng cùng dáng tay "bấm một bỏ một" (ngón 1-3-5) trên các phím trắng khác:

- Đặt ngón 1 trên Fa: Fa La Đô = **F (Fa trưởng)**.
- Đặt ngón 1 trên Son: Son Si Rê = **G (Son trưởng)**.
- Đặt ngón 1 trên La: La Đô Mi = **Am (La thứ)**. Chữ "m" nghĩa là **thứ** (minor).` },
    { type: 'table', head: ['Hợp âm', 'Tên đọc', 'Ba nốt', 'Màu sắc'], rows: [
      ['C', 'Đô trưởng', 'Đô – Mi – Son', 'Sáng, vững'],
      ['F', 'Fa trưởng', 'Fa – La – Đô', 'Ấm, mở'],
      ['G', 'Son trưởng', 'Son – Si – Rê', 'Sáng, muốn đi tiếp'],
      ['Am', 'La thứ', 'La – Đô – Mi', 'Buồn, sâu lắng'],
      ['Dm', 'Rê thứ', 'Rê – Fa – La', 'Buồn nhẹ'],
      ['Em', 'Mi thứ', 'Mi – Son – Si', 'Trầm, man mác'],
    ], play: [[C], [F], [G], [Am], [[62, 65, 69]], [[64, 67, 71]]] },
    { type: 'text', md: `**Trưởng hay thứ khác nhau ở đâu?** Đếm số phím (kể cả phím đen) từ nốt gốc lên nốt giữa:

- **Hợp âm trưởng**: nốt gốc lên nốt giữa **4 nửa cung**, nốt giữa lên nốt trên **3 nửa cung**. Nghe sáng, vui.
- **Hợp âm thứ**: nốt gốc lên nốt giữa **3 nửa cung**, rồi **4 nửa cung**. Nghe buồn hơn.

Thử ngay: bấm C (Đô Mi Son), rồi hạ ngón giữa xuống phím đen Mi♭: Đô Mi♭ Son là **Cm (Đô thứ)**. Chỉ một nốt đổi mà màu sắc khác hẳn.` },
    { type: 'listen', items: [
      { label: 'C (trưởng)', seq: [C], gap: 1 }, { label: 'Cm (thứ)', seq: [[60, 63, 67]], gap: 1 },
      { label: 'C rồi Cm', seq: [C, [60, 63, 67]], gap: 1.2 },
    ] },
    { type: 'text', md: `**Thế đảo: chuyển hợp âm mà tay gần như không phải nhảy**

Cùng ba nốt Đô Mi Son, bạn có thể xếp theo thứ tự khác: **Mi Son Đô** (đảo 1) hoặc **Son Đô Mi** (đảo 2). Vẫn là hợp âm C, chỉ đổi nốt nào nằm dưới.

Nhờ thế đảo, ta chơi vòng **C → F → G → C** mà tay phải chỉ dịch chút xíu:

- **C**: Đô – Mi – Son (ngón 1-3-5)
- **F** đảo 2: Đô – Fa – La (ngón 1-3-5, ngón 1 vẫn nằm yên trên Đô)
- **G** đảo 1: Si – Rê – Son (ngón 1-2-5, ngón 1 lùi xuống Si)
- Về **C**: Đô – Mi – Son

Nốt chung giữa hai hợp âm thì **giữ nguyên ngón**, chỉ di chuyển nốt khác. Đây là cách người chơi đệm chuyển hợp âm nhanh.` },
    { type: 'listen', items: [
      { label: 'C – F – G – C (nhảy thế gốc)', seq: [C, F, G, C], gap: 1 },
      { label: 'C – F – G – C (dùng thế đảo)', seq: [C, [60, 65, 69], [59, 62, 67], C], gap: 1 },
    ], caption: 'Hai cách cùng một vòng hợp âm. Cách dùng thế đảo nghe liền mạch hơn và dễ chơi hơn.' },
    { type: 'text', md: `**Vòng hợp âm "thần thánh": C – G – Am – F**

Bốn hợp âm này, lặp đi lặp lại, là nền của **hàng nghìn bài pop** Việt Nam và thế giới. Tập vòng này thành thạo là bạn đã đệm được rất nhiều bài.

Cách tập: tay trái bấm **nốt gốc** (Đô, Son, La, Fa ở quãng tám thấp), tay phải bấm hợp âm. Mỗi hợp âm giữ **4 phách**, đếm to "một hai ba bốn" rồi chuyển. Khi quen, thử vòng thứ hai rất phổ biến: **Am – F – C – G** (nghe buồn hơn vì bắt đầu từ hợp âm thứ).` },
    { type: 'listen', items: [
      { label: 'C – G – Am – F', seq: [[48, ...C], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]], gap: 1.1 },
      { label: 'Am – F – C – G', seq: [[45, 60, 64, 69], [41, 60, 65, 69], [48, ...C], [43, 59, 62, 67]], gap: 1.1 },
    ] },
  ],
  quiz: [
    chon('Hợp âm C (Đô trưởng) gồm những nốt nào?', ['Đô – Mi – Son', 'Đô – Rê – Mi', 'Đô – Fa – La', 'Đô – Mi♭ – Son'], 'Bấm một bỏ một từ Đô: Đô, (Rê), Mi, (Fa), Son.'),
    chon('Hợp âm Am gồm những nốt nào?', ['La – Đô – Mi', 'La – Đô♯ – Mi', 'La – Si – Đô', 'Fa – La – Đô'], 'Từ La bấm một bỏ một trên phím trắng: La, Đô, Mi.'),
    chon('Hợp âm trưởng khác hợp âm thứ ở đâu?', ['Nốt giữa: trưởng cách gốc 4 nửa cung, thứ cách 3', 'Hợp âm thứ có 4 nốt', 'Hợp âm trưởng luôn dùng phím đen', 'Không khác gì, chỉ khác tên'], 'Nốt giữa (quãng 3) quyết định trưởng hay thứ.'),
    chon('Mi – Son – Đô là gì?', ['Hợp âm C ở thế đảo 1', 'Hợp âm Em', 'Hợp âm G', 'Không phải hợp âm'], 'Vẫn ba nốt Đô Mi Son, nhưng nốt Mi nằm dưới: đảo 1.'),
    chon('Vòng hợp âm pop phổ biến nhất trong bài là?', ['C – G – Am – F', 'C – C♯ – D – D♯', 'Am – Bm – Cm – Dm', 'G – G – G – G'], 'C – G – Am – F là nền của rất nhiều bài pop.'),
    chon('Nghe hợp âm này. Trưởng hay thứ?', ['Thứ', 'Trưởng'], 'Đây là La thứ (La Đô Mi): nghe buồn, tối hơn.', [Am], 1),
    bam('Hợp âm F gồm Fa, La và nốt nào nữa? Bấm nốt đó.', [0], 'Fa – La – Đô. Nốt Đô cao nằm trên Fa một quãng 5.', undefined, 60, 76),
  ],
};
export default lesson;
