import type { Lesson } from '../types';

const lesson: Lesson = {
  id: 'hop-am',
  title: 'Hợp âm ba',
  summary: 'Dựng hợp âm trưởng, thứ và vòng hợp âm phổ biến.',
  minutes: 12,
  blocks: [
    { type: 'text', md: `**Hợp âm** là nhiều nốt vang cùng lúc. Loại cơ bản nhất là **hợp âm ba**: 3 nốt xếp chồng cách nhau quãng 3, gồm **nốt gốc**, **nốt ba** và **nốt năm**.

- **Trưởng**: gốc + 4 nửa cung + 3 nửa cung. Đô trưởng (C) = Đô Mi Sol.
- **Thứ**: gốc + 3 nửa cung + 4 nửa cung. La thứ (Am) = La Đô Mi.
- **Giảm**: gốc + 3 + 3. Si giảm (Bdim) = Si Rê Fa.
- **Tăng**: gốc + 4 + 4. Đô tăng (Caug) = Đô Mi Sol#.

Trưởng và thứ chỉ khác nhau ở **nốt ba**: hạ nốt ba của hợp âm trưởng xuống nửa cung sẽ được hợp âm thứ.` },
    { type: 'piano', from: 60, to: 71, highlight: [60, 64, 67], caption: 'Hợp âm Đô trưởng (C): Đô Mi Sol.' },
    { type: 'listen', items: [
      { label: 'C (trưởng)', seq: [[60, 64, 67]] }, { label: 'Cm (thứ)', seq: [[60, 63, 67]] },
      { label: 'Cdim (giảm)', seq: [[60, 63, 66]] }, { label: 'Caug (tăng)', seq: [[60, 64, 68]] },
    ] },
    { type: 'text', md: `Dựng hợp âm ba trên từng nốt của gam Đô trưởng (chỉ dùng phím trắng) được 7 hợp âm, đánh số La Mã theo bậc:

- **I** C, **ii** Dm, **iii** Em, **IV** F, **V** G, **vi** Am, **vii°** Bdim

Vòng **I – V – vi – IV** (C – G – Am – F) xuất hiện trong rất nhiều bài pop. Khi làm nhạc, bạn có thể bắt đầu từ vòng này rồi đổi thứ tự để có màu sắc khác.` },
    { type: 'listen', items: [
      { label: 'I – V – vi – IV', seq: [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]], gap: 1.1 },
      { label: 'vi – IV – I – V', seq: [[45, 60, 64, 69], [41, 60, 65, 69], [48, 60, 64, 67], [43, 59, 62, 67]], gap: 1.1 },
    ], caption: 'Cùng 4 hợp âm, đổi thứ tự cho cảm giác khác hẳn.' },
  ],
  quiz: [
    { type: 'choice', q: 'Hợp âm Đô trưởng (C) gồm những nốt nào?', options: ['Đô Mib Sol', 'Đô Mi Sol', 'Đô Fa La', 'Đô Mi Sol#'], answer: 1, explain: 'C = gốc Đô, +4 nửa cung là Mi, +3 nửa cung là Sol.' },
    { type: 'choice', q: 'Hợp âm La thứ (Am) gồm những nốt nào?', options: ['La Đô# Mi', 'La Đô Mi', 'La Rê Fa', 'La Đô Mib'], answer: 1, explain: 'Am = La, +3 là Đô, +4 là Mi.' },
    { type: 'choice', q: 'Nghe hợp âm. Trưởng hay thứ?', play: [[62, 66, 69]], options: ['Trưởng', 'Thứ'], answer: 0, explain: 'Rê Fa# La là Rê trưởng (D).' },
    { type: 'choice', q: 'Nghe hợp âm. Trưởng hay thứ?', play: [[64, 67, 71]], options: ['Trưởng', 'Thứ'], answer: 1, explain: 'Mi Sol Si là Mi thứ (Em).' },
    { type: 'choice', q: 'Trong giọng Đô trưởng, hợp âm bậc V là gì?', options: ['F', 'Am', 'G', 'Em'], answer: 2, explain: 'Bậc V là nốt thứ 5 của gam, Sol, dựng hợp âm Sol Si Rê = G.' },
    { type: 'piano', q: 'Bấm nốt ba của hợp âm Sol trưởng (G).', answer: [11], from: 55, to: 71, explain: 'G = Sol Si Rê. Nốt ba là Si.' },
  ],
};
export default lesson;
