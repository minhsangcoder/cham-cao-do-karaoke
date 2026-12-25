// Làm beat bài 5: tông, bậc hợp âm và cách chọn vòng hợp âm.
import { bam, chon } from '../nhac-cu/tao';
import type { Clip, Lesson } from './types';

const V: Clip['voices'] = [['chord', 'piano', 'phach', { vol: 64, rev: 22 }], ['bass', 'bass', 'giu', { vol: 62 }]];
const lesson: Lesson = {
  id: 'hop-am-cho-beat', title: 'Tông và vòng hợp âm', summary: 'Bảy hợp âm trong tông, đọc số La Mã, và chọn vòng hợp âm theo cảm xúc.', minutes: 16,
  blocks: [
    { type: 'text', md: `**Tông** là "nhà" của bài nhạc: một nốt mà mọi thứ đều muốn quay về. Bài tông Đô trưởng thì kết ở Đô nghe là thấy xong. Tông còn cho biết **7 nốt** nên dùng, và từ 7 nốt đó ta xếp được **7 hợp âm** chắc chắn đi được với nhau.` },
    { type: 'table', head: ['Bậc', 'Đô trưởng', 'La thứ', 'Vai trò'], rows: [['1', 'C', 'Am', 'Nhà, nghe ổn định'], ['2', 'Dm', 'Bdim', 'Chuẩn bị đi xa'], ['3', 'Em', 'C', 'Mềm, thay cho bậc 1'], ['4', 'F', 'Dm', 'Rời nhà, mở ra'], ['5', 'G', 'Em hoặc E', 'Căng, muốn về nhà'], ['6', 'Am', 'F', 'Buồn hơn (trưởng), ấm hơn (thứ)'], ['7', 'Bdim', 'G', 'Ít dùng (trưởng), rất hay dùng (thứ)']] },
    { type: 'text', md: `**Vì sao dùng số La Mã**

Người làm nhạc ghi vòng hợp âm bằng số bậc: **I V vi IV**. Chữ hoa là hợp âm trưởng, chữ thường là hợp âm thứ. Nhờ vậy một vòng dùng được cho mọi tông: ở Đô trưởng là C G Am F, ở Sol trưởng là G D Em C. Trong Phối nhạc, số bậc hiện nhỏ dưới mỗi hợp âm.

**Vòng hợp âm theo cảm xúc**

Bấm nghe rồi nhớ cảm giác của từng vòng, đó là "từ điển" của bạn.` },
    { type: 'clips', items: [
      { label: 'C G Am F (I V vi IV)', bpm: 88, prog: 'C G Am F', voices: V }, { label: 'C Am F G (I vi IV V)', bpm: 88, prog: 'C Am F G', voices: V }, { label: 'F G Em Am (IV V iii vi)', bpm: 88, prog: 'F G Em Am', voices: V }, { label: 'C G/B Am G F', bpm: 88, prog: 'C G/B Am G F C/E Dm7 G', bars: 8, voices: V },
    ], caption: 'Giọng trưởng: tươi, hoài niệm, dâng lên, bass đi xuống từng bậc.' },
    { type: 'clips', items: [
      { label: 'Am F C G (i VI III VII)', bpm: 88, prog: 'Am F C G', minor: true, voices: V }, { label: 'Am G F E7 (i VII VI V)', bpm: 88, prog: 'Am G F E7', minor: true, voices: V }, { label: 'Am Dm E7 Am (i iv V i)', bpm: 88, prog: 'Am Dm E7 Am', minor: true, voices: V }, { label: 'F G Em Am (VI VII v i)', bpm: 88, prog: 'F G Em Am', minor: true, voices: V },
    ], caption: 'Giọng thứ: buồn quen tai, căng dần, trữ tình, điệp khúc dâng trào.' },
    { type: 'text', md: `**Căng rồi thả**

Nhạc hấp dẫn vì có chỗ căng và chỗ được thả ra. Bậc 5 là chỗ căng nhất, bậc 1 là chỗ thả. Ở giọng thứ, đổi Em thành **E hoặc E7** (thêm nốt Sol thăng) thì lực kéo về Am mạnh hơn hẳn. Bolero và nhiều ballad Việt dùng rất nhiều chỗ này.

- Muốn vòng lặp **không bao giờ xong**, đừng kết ở bậc 1. Vòng F G Em Am bắt đầu lơ lửng nên hợp điệp khúc.
- Muốn đoạn **khép lại**, kết bằng V rồi I.

**Một ô nhịp bao nhiêu hợp âm?**

- Rap, trap: 1 hợp âm giữ 2 đến 4 ô nhịp, nhường chỗ cho lời.
- Pop: 1 hợp âm mỗi ô nhịp.
- Ballad, bolero: có chỗ đổi hai lần trong một ô, nhất là ô cuối câu.

**Lời và điệp khúc nên khác nhau**

Cách dễ nhất: giữ cùng tông nhưng điệp khúc bắt đầu bằng hợp âm khác. Lời là Am F C G thì điệp khúc thử F G Am C. Người nghe thấy "sang chỗ khác" mà không bị lạc.` },
    { type: 'clips', items: [
      { label: 'Kết bằng Em (mềm)', bpm: 84, prog: 'Am F Dm Em', minor: true, voices: V }, { label: 'Kết bằng E7 (kéo mạnh)', bpm: 84, prog: 'Am F Dm E7', minor: true, voices: V },
    ], caption: 'Nghe chỗ quay lại đầu vòng: E7 kéo về Am rõ hơn.' },
    { type: 'text', md: `**Tự tìm vòng hợp âm trong 3 phút**

- Mở Phối nhạc, dựng một beat, bấm **Lặp đoạn**.
- Bấm vào từng ô hợp âm rồi thử lần lượt 7 hợp âm có sẵn trong tông. Không có đáp án sai.
- Dừng lại ở tổ hợp làm bạn muốn ngân nga theo. Đó là dấu hiệu tốt nhất.` },
  ],
  quiz: [
    chon('Trong Đô trưởng, vòng I V vi IV là gì?', ['C G Am F', 'C F G C', 'C Dm Em F', 'Am F C G'], 'Bậc 1 là C, bậc 5 là G, bậc 6 là Am, bậc 4 là F.'),
    chon('Bậc nào căng nhất, muốn kéo về nhà?', ['Bậc 5', 'Bậc 1', 'Bậc 3', 'Bậc 6'], 'V kéo về I là lực kéo mạnh nhất trong nhạc.'),
    chon('Số La Mã viết thường (vi, ii) nghĩa là gì?', ['Hợp âm thứ', 'Hợp âm trưởng', 'Chơi nhỏ', 'Chơi nhanh'], 'Chữ hoa trưởng, chữ thường thứ.'),
    chon('Ở La thứ, vì sao hay đổi Em thành E7?', ['Lực kéo về Am mạnh hơn', 'Dễ bấm hơn', 'Nghe vui hơn hẳn', 'Để đổi tông'], 'Nốt Sol thăng trong E7 chỉ cách La nửa cung nên kéo rất mạnh.'),
    bam('Hợp âm E7 khác Em ở nốt nào? Bấm nốt có trong E7 mà Em không có (nốt giữa).', [8], 'E7 có Sol thăng, Em có Sol thường.', [[64, 68, 71, 74]]),
    chon('Beat để rap thường đổi hợp âm thế nào?', ['Thưa, một hợp âm giữ vài ô nhịp', 'Mỗi phách một hợp âm', 'Không dùng hợp âm', 'Luôn 4 hợp âm một ô'], 'Hợp âm thưa thì lời rap có chỗ.'),
  ],
};
export default lesson;
