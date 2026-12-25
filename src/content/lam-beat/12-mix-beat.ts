// Làm beat bài 12: mix beat bằng âm lượng, trái phải, vang, lặp tiếng, sáng tối và nhún theo trống cái.
import { chon } from '../nhac-cu/tao';
import type { Lesson } from './types';

const c = { bpm: 96, prog: 'Am F C G', minor: true, bars: 4 };
const lesson: Lesson = {
  id: 'mix-beat', title: 'Mix beat', summary: 'Cân to nhỏ, đặt trái phải, dùng vang đúng chỗ, và quy trình mix trong 15 phút.', minutes: 14,
  blocks: [
    { type: 'text', md: `Mix là làm cho **mỗi lớp nghe được mà không phải cố**. Khoảng 80% chất lượng mix nằm ở một thanh duy nhất: **âm lượng**. Đừng vội tìm hiệu ứng.

**Bước 1: cân to nhỏ**

Kéo mọi thứ về 0 rồi đưa lên từng cái theo thứ tự: **kick, bass, snare, giai điệu, hợp âm, nền**. Mỗi cái đưa lên vừa đủ nghe rồi dừng. Nền nên ở mức "tắt đi mới thấy thiếu".` },
    { type: 'clips', items: [
      { label: 'Chưa cân', ...c, voices: [['drum', 'trong-that', 'pop', { vol: 38 }], ['bass', 'bass', 'pop', { vol: 40 }], ['chord', 'day', 'giu', { vol: 86 }], ['chord', 'piano', 'lech', { vol: 78 }], ['lead', 'sao', 'bay', { vol: 40 }]] },
      { label: 'Đã cân', ...c, voices: [['drum', 'trong-that', 'pop', { vol: 66 }], ['bass', 'bass', 'pop', { vol: 66 }], ['chord', 'day', 'giu', { vol: 50, rev: 40 }], ['chord', 'piano', 'lech', { vol: 58, rev: 18 }], ['lead', 'sao', 'bay', { vol: 66, rev: 35 }]] },
    ], caption: 'Cùng nhạc cụ, cùng nốt. Chỉ đổi âm lượng và chút vang.' },
    { type: 'text', md: `**Bước 2: trái phải (pan)**

- **Giữa**: kick, snare, bass, giọng hát. Bốn thứ này gần như luôn ở giữa.
- **Lệch vừa 20 đến 40**: guitar, piano phụ, chập.
- **Lệch nhiều 50 trở lên**: tiếng điểm, bè, hiệu ứng.
- Lệch một cái sang trái thì tìm một cái sang phải cho cân.

**Bước 3: vang (reverb)**

Vang cho biết nhạc cụ đứng gần hay xa. **Khô là gần, ướt là xa.** Vì vậy kick và bass gần như không vang, giai điệu có vừa, nền vang nhiều. Mọi thứ cùng vang nhiều thì cả bài lùi hết ra xa và đục.` },
    { type: 'clips', items: [
      { label: 'Khô hết', ...c, voices: [['drum', 'trong-that', 'pop', { vol: 64, rev: 0 }], ['bass', 'bass', 'pop', { vol: 64, rev: 0 }], ['chord', 'piano', 'phach', { vol: 58, rev: 0 }], ['lead', 'violin', 'bay', { vol: 62, rev: 0 }]] },
      { label: 'Vang đúng chỗ', ...c, voices: [['drum', 'trong-that', 'pop', { vol: 64, rev: 8 }], ['bass', 'bass', 'pop', { vol: 64, rev: 0 }], ['chord', 'piano', 'phach', { vol: 58, rev: 22 }], ['lead', 'violin', 'bay', { vol: 62, rev: 42 }]] },
      { label: 'Vang quá tay', ...c, voices: [['drum', 'trong-that', 'pop', { vol: 64, rev: 90 }], ['bass', 'bass', 'pop', { vol: 64, rev: 90 }], ['chord', 'piano', 'phach', { vol: 58, rev: 100 }], ['lead', 'violin', 'bay', { vol: 62, rev: 100 }]] },
    ] },
    { type: 'text', md: `**Bước 4: nhại tiếng (delay, echo)**

Nhại theo nhịp của bài làm giai điệu dài hơn mà không đục như vang. Hợp với câu **thưa**. Câu dày mà thêm nhại thì rối.

**Bước 5: sáng tối (lọc tần số)**

Kéo tối những thứ đứng sau: pad, guitar đệm. Chừa phần sáng cho giọng và chập. Đây là cách nhường chỗ nhanh nhất khi không muốn bỏ nhạc cụ.

**Bước 6: nhún theo trống cái (sidechain)**

Bass và pad thụt xuống mỗi lần kick đánh. Mức nhẹ chỉ để dọn chỗ, mức mạnh thành phong cách.` },
    { type: 'clips', items: [
      { label: 'Không nhún', bpm: 124, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-dance', 'house', { vol: 66 }], ['bass', 'bass-tong-hop', 'ngoai', { vol: 74 }], ['chord', 'pad', 'giu', { vol: 74, rev: 25 }]] },
      { label: 'Nhún mạnh', bpm: 124, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-dance', 'house', { vol: 66 }], ['bass', 'bass-tong-hop', 'ngoai', { vol: 74, duck: 50 }], ['chord', 'pad', 'giu', { vol: 74, rev: 25, duck: 85 }]] },
    ] },
    { type: 'text', md: `**Mix 15 phút**

- 5 phút cân âm lượng ở **điệp khúc**, nghe nhỏ tiếng.
- 2 phút đặt trái phải.
- 3 phút vang và nhại.
- 2 phút sáng tối cho nền.
- 3 phút nghe cả bài, chỉ sửa chỗ làm bạn nhăn mặt.

**Kiểm tra trước khi xong**

- Nghe bằng **loa điện thoại**: còn nghe ra bass và giai điệu không?
- Nghe **rất nhỏ**: snare và giai điệu còn nổi không?
- So với một bài đã phát hành cùng thể loại, **vặn hai bài to bằng nhau** rồi mới so. Bài to hơn luôn nghe có vẻ hay hơn.
- Nghỉ 15 phút rồi nghe lại. Tai mệt thì chỉnh sai.

**Lỗi hay gặp**

- Cái gì cũng tăng. Muốn nghe rõ A hơn thì thử **giảm B** trước.
- Bass to vì nghe loa nhỏ không thấy bass.
- Mix lúc đang solo từng nhạc cụ.
- Tăng tổng quá 0 dB thì tiếng vỡ. Web tự chặn đỉnh khi xuất, nhưng phần mềm khác thì bạn phải tự để ý.` },
  ],
  quiz: [
    chon('Việc quan trọng nhất khi mix là gì?', ['Cân âm lượng', 'Thêm vang', 'Tăng tất cả', 'Thêm nhạc cụ'], 'Phần lớn chất lượng mix nằm ở thanh âm lượng.'),
    chon('Thứ nào nên ở chính giữa?', ['Kick và bass', 'Guitar phụ', 'Tiếng điểm', 'Bè'], 'Năng lượng trầm ở giữa thì chắc và đều hai tai.'),
    chon('Muốn một nhạc cụ nghe xa hơn thì làm gì?', ['Tăng vang, giảm âm lượng', 'Bỏ hết vang', 'Đưa ra giữa', 'Tăng âm lượng'], 'Ướt là xa, khô là gần.'),
    chon('So beat với bài đã phát hành thì phải làm gì trước?', ['Vặn hai bài to bằng nhau', 'Vặn bài mình to hơn', 'Đổi tông', 'Nghe bằng một tai'], 'Tai luôn thấy bản to hơn là hay hơn.'),
    chon('Muốn nghe rõ giai điệu hơn, thử gì trước?', ['Giảm những thứ đang che nó', 'Tăng cả bài', 'Thêm một giai điệu nữa', 'Tăng bass'], 'Bớt chỗ khác thì không phải tăng mãi.'),
  ],
};
export default lesson;
