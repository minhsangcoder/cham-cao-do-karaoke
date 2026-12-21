// Guitar bài 8: hợp âm chặn F và Bm, bản F dễ (Fmaj7), hợp âm 7, chăm sóc đàn và lịch tập.
import type { Lesson } from '../types';
import { HOP_AM } from './hop-am';
import { chon, nghe, quat } from '../tao';

const { F, Fmaj7, Bm, E7, A7, G7, B7 } = HOP_AM;

const lesson: Lesson = {
  id: 'hop-am-chan',
  title: 'Hợp âm chặn và bước tiếp theo',
  summary: 'Chinh phục F và Bm, bản F dễ cho người mới, hợp âm 7, chăm sóc đàn và lịch tập sau khóa học.',
  minutes: 20,
  blocks: [
    { type: 'text', md: `**Hợp âm chặn (barre)** là hợp âm mà **ngón 1 đè ngang nhiều dây cùng lúc**, như một cái capo bằng ngón tay. F và Bm là hai hợp âm chặn gặp nhiều nhất trong nhạc Việt. Đây là "cửa ải" của mọi người học guitar: **hầu như ai cũng mất 2 đến 6 tuần** mới bấm trong. Đừng nản!

**Trước khi chặn được F, dùng bản dễ:** **Fmaj7 (xx3210)** nghe gần giống F và thay được trong đa số bài pop. Dùng nó để không phải dừng tập bài hát trong lúc luyện F.` },
    { type: 'chords', chords: [Fmaj7, F, Bm], caption: 'Fmaj7 (bản dễ), F chặn ngăn 1 và Bm chặn ngăn 2. Thanh ngang là ngón 1 chặn.' },
    { type: 'text', md: `**Cách bấm F chặn (133211), từng bước:**

- **Ngón 1 nằm thẳng, đè ngang cả 6 dây ở ngăn 1**, sát phím đàn. Dùng **cạnh ngoài của ngón trỏ** (hơi xoay ngón về phía đầu đàn), vì phần này cứng và phẳng hơn bụng ngón.
- Ngón 3 dây 5 ngăn 3, ngón 4 dây 4 ngăn 3, ngón 2 dây 3 ngăn 2. Dáng 3 ngón này **giống hệt hợp âm E** nhưng dời lên một ngăn.
- **Lực đến từ cánh tay kéo nhẹ về phía sau**, không phải chỉ ngón cái bóp. Ngón cái hạ thấp xuống giữa cần, khuỷu tay thả lỏng.
- Gảy từng dây kiểm tra. Dây hay rè nhất là **dây 2 và dây 3** (chỗ ngón 1 có nếp gấp đốt). Nhích ngón 1 lên xuống một chút để nếp gấp không rơi đúng dây.

**Bm (x24432)**: ngón 1 chặn từ dây 5 đến dây 1 ở **ngăn 2**, ngón 2 dây 2 ngăn 3, ngón 3 dây 4 ngăn 4, ngón 4 dây 3 ngăn 4. Không gảy dây 6. Dáng giống **Am dời lên 2 ngăn**.

**Lộ trình luyện chặn:** mỗi ngày 5 phút, chặn ngón 1 ở **ngăn 5** trước (dây ở đó mềm hơn ngăn 1), rồi lùi dần về ngăn 1. Nghỉ ngay nếu đau cổ tay.` },
    { type: 'listen', items: [
      { label: 'F (chặn)', seq: quat(F.frets), gap: 0.03 },
      { label: 'Fmaj7 (bản dễ)', seq: quat(Fmaj7.frets), gap: 0.03 },
      { label: 'Bm', seq: quat(Bm.frets), gap: 0.03 },
    ], caption: 'So sánh F và Fmaj7: Fmaj7 nhẹ và mơ màng hơn một chút, nhưng dùng thay được.' },
    { type: 'text', md: `**Hợp âm 7** (thêm một nốt tạo cảm giác "muốn đi tiếp") rất hay dùng ở cuối câu trước khi về hợp âm chính, và trong nhạc bolero, blues:` },
    { type: 'chords', chords: [E7, A7, G7, B7], caption: 'E7 thường đi về Am hoặc A. G7 đi về C. B7 đi về Em. A7 đi về D.' },
    { type: 'text', md: `**Chăm sóc đàn:**

- Lau dây bằng khăn khô sau mỗi lần chơi, rửa tay trước khi chơi: dây lâu gỉ, tiếng sáng hơn.
- **Thay dây** mỗi 2 đến 4 tháng (sớm hơn nếu chơi nhiều hoặc dây gỉ, tiếng đục, khó giữ tông).
- Để đàn **trong bao**, tránh nắng, gần cửa sổ, điều hòa thổi thẳng. Đàn gỗ sợ ẩm và khô đột ngột.

**Lịch tập sau khóa học (20 đến 30 phút mỗi ngày):**

- **5 phút** khởi động 1-2-3-4 trên các dây (bài 2).
- **5 phút** chuyển hợp âm 1 phút cho các cặp khó, ghi kỷ lục (bài 6).
- **5 phút** luyện chặn F hoặc Bm.
- **10 đến 15 phút** đệm một bài hát bạn thích, quạt hoặc rải (bài 6, 7).

**Bước tiếp theo:** học các hợp âm chặn ở dây 5 và dây 6 (dời dáng F và Bm lên các ngăn khác để có mọi hợp âm), điệu bolero, slow rock, và bắt đầu dạo giai điệu bằng tab. Chúc bạn chơi đàn vui!` },
  ],
  quiz: [
    chon('Hợp âm chặn là gì?', ['Ngón 1 đè ngang nhiều dây cùng lúc', 'Hợp âm không gảy dây nào', 'Hợp âm chỉ dùng dây buông', 'Hợp âm chơi bằng capo thật'], 'Ngón 1 chặn như một cái capo bằng ngón tay.'),
    chon('Hợp âm nào dùng thay F khi chưa chặn được?', ['Fmaj7 (xx3210)', 'Em', 'D', 'B7'], 'Fmaj7 nghe gần F, chỉ cần 3 ngón.'),
    chon('Dáng ngón 2, 3, 4 của F chặn giống hợp âm nào dời lên một ngăn?', ['E', 'Am', 'C', 'D'], 'F = E dời lên một ngăn, ngón 1 thay cho lược đàn.'),
    chon('F chặn hay rè ở dây nào nhất?', ['Dây 2 và dây 3', 'Dây 6', 'Dây 5', 'Không bao giờ rè'], 'Nếp gấp đốt ngón 1 thường rơi đúng dây 2, 3. Nhích ngón để tránh.'),
    chon('Nên bắt đầu luyện chặn ở ngăn nào?', ['Ngăn 5 rồi lùi dần về ngăn 1', 'Ngăn 1 ngay', 'Ngăn 12', 'Không cần luyện riêng'], 'Dây ở ngăn 5 mềm hơn, dễ chặn hơn.'),
    chon('G7 thường đi về hợp âm nào?', ['C', 'Em', 'D', 'Bm'], 'G7 là hợp âm át của C, nghe "đòi" về C.'),
    nghe('Nghe hợp âm này. Đây là gì?', ['Bm (Si thứ)', 'D', 'G', 'E'], 'Bm nghe buồn, x24432.', quat(Bm.frets)),
  ],
};
export default lesson;
