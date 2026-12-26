// Bậc 6, bài 1: gam trưởng, công thức cung nửa cung, dựng gam từ nốt bất kỳ. Giữ mã 'gam' của bài cũ.
import type { Lesson } from '../types';
import { bam, bang, chon, dan, hinh, lam, nghe, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'gam', title: 'Gam trưởng', minutes: 11,
  summary: 'Bộ 7 nốt của một bài hát và công thức để dựng nó từ bất kỳ nốt nào.',
  blocks: [
    van(`Đàn có 12 nốt trong mỗi quãng tám, nhưng một bài hát thường chỉ dùng khoảng **7 nốt** hợp với nhau. Bộ nốt đó xếp theo thứ tự từ thấp lên cao gọi là **gam** (hay âm giai).

Nốt bắt đầu gam gọi là **chủ âm**, là "nhà" của bài. Câu cuối bài thường về chủ âm nên nghe trọn vẹn. Bài dùng gam Đô trưởng thì nói bài đó ở **giọng Đô trưởng**, hoặc **tông C**.`, 'Gam là bộ nốt của bài hát'),
    nghe([['Câu chưa về nhà', [60, 64, 67, 65, 64, 62], 0.45], ['Câu đã về nhà', [60, 64, 67, 65, 62, 60], 0.45]], 'Câu đầu dừng ở Rê, nghe như còn dang dở. Câu sau dừng ở Đô, nghe như đã xong.'),
    hinh('Gam như bảng màu của một bức tranh. Họa sĩ có thể có 12 màu, nhưng mỗi bức chỉ chọn 7 màu hợp nhau.'),
    van(`Gam trưởng nào cũng theo đúng một công thức khoảng cách:

**Cung – Cung – Nửa – Cung – Cung – Cung – Nửa**

Bắt đầu từ Đô, công thức này rơi đúng vào toàn bộ phím trắng, vì Mi – Fa và Si – Đô sẵn là nửa cung.`, 'Công thức gam trưởng'),
    dan(60, 72, [60, 62, 64, 65, 67, 69, 71, 72], 'Gam Đô trưởng.'),
    nhac([['Gam Đô trưởng đi lên', { v: 'C4=1 D4=2 E4=3 F4=4 G4=5 A4=6 B4=7 C5=1', heads: true, bpm: 130 }]], 'Các con số là thứ tự nốt trong gam, gọi là bậc. Nửa cung nằm giữa bậc 3 và 4, bậc 7 và 1.'),
    nho('Công thức đọc nhanh: **1 1 ½ 1 1 1 ½**. Hoặc chỉ nhớ: nửa cung ở **3-4** và **7-8**.'),
    van(`Bắt đầu từ nốt khác, phải thêm dấu hóa để giữ đúng công thức. Thử với **Sol trưởng**:

- Sol, La (cung), Si (cung), Đô (nửa cung), Rê (cung), Mi (cung): tới đây đều đúng.
- Bậc 7 phải cách Mi **một cung**. Mi lên Fa chỉ có nửa cung, nên phải nâng thành **Fa♯**.
- Fa♯ lên Sol là nửa cung, đúng công thức.`, 'Dựng gam từ nốt khác'),
    nhac([['Sol trưởng', { v: 'G4 A4 B4 C5 D5 E5 F#5 G5', heads: true, names: true, bpm: 130 }], ['Fa trưởng', { v: 'F4 G4 A4 Bb4 C5 D5 E5 F5', heads: true, names: true, bpm: 130 }]], 'Sol trưởng cần một dấu thăng. Fa trưởng cần một dấu giáng.'),
    nham('Mỗi gam phải có **đủ bảy tên nốt, mỗi tên một lần**. Vì vậy Fa trưởng viết Si♭ chứ không viết La♯, dù cùng một phím. Viết La♯ thì gam có hai nốt La mà không có Si.'),
    bang(['Gam trưởng', 'Các nốt'], [['Đô (C)', 'C D E F G A B'], ['Sol (G)', 'G A B C D E F♯'], ['Rê (D)', 'D E F♯ G A B C♯'], ['Fa (F)', 'F G A B♭ C D E'], ['Si♭ (Bb)', 'B♭ C D E♭ F G A']],
      [60, 55, 62, 53, 58].map(r => [0, 2, 4, 5, 7, 9, 11, 12].map(x => r + x))),
    lam('Tự dựng gam **La trưởng** ra giấy theo công thức. Đáp án: La Si Đô♯ Rê Mi Fa♯ Sol♯.'),
  ],
  brief: [
    van('- Gam trưởng: **1 1 ½ 1 1 1 ½** (nửa cung ở bậc 3-4 và 7-8).\n- Đủ bảy tên nốt, mỗi tên một lần.\n- Chủ âm là nốt "nhà", bài thường kết ở đó.'),
    bang(['Gam', 'Các nốt'], [['C', 'C D E F G A B'], ['G', 'G A B C D E F♯'], ['D', 'D E F♯ G A B C♯'], ['A', 'A B C♯ D E F♯ G♯'], ['F', 'F G A B♭ C D E'], ['Bb', 'B♭ C D E♭ F G A'], ['Eb', 'E♭ F G A♭ B♭ C D']],
      [60, 55, 62, 57, 53, 58, 63].map(r => [0, 2, 4, 5, 7, 9, 11, 12].map(x => r + x))),
  ],
  quiz: [
    chon('Công thức gam trưởng là gì? (C là cung, N là nửa cung)', ['C C N C C C N', 'C N C C N C C', 'C C C N C C N', 'N C C C N C C'], 'Nửa cung nằm ở bậc 3-4 và 7-8.'),
    chon('Gam Sol trưởng có nốt nào mang dấu hóa?', ['Fa♯', 'Đô♯', 'Si♭', 'Không có'], 'Sol La Si Đô Rê Mi Fa♯ Sol.'),
    chon('Vì sao gam Fa trưởng viết Si♭ mà không viết La♯?', ['Mỗi tên nốt chỉ xuất hiện một lần trong gam', 'Vì Si♭ cao hơn La♯', 'Vì dấu giáng dễ đọc hơn', 'Viết thế nào cũng được'], 'Gam cần đủ bảy tên: Fa Sol La Si Đô Rê Mi.'),
    bam('Bấm nốt bậc 3 của gam Rê trưởng.', [6], 'Rê, Mi, Fa♯. Từ Mi lên một cung là Fa♯.', { to: 74 }),
    bam('Bấm nốt bậc 7 của gam Đô trưởng.', [11], 'Bậc 7 là Si, chỉ cách chủ âm nửa cung.'),
    chon('Chủ âm là gì?', ['Nốt đầu của gam, "nhà" của bài', 'Nốt cao nhất bài', 'Nốt hát to nhất', 'Nốt bị thăng'], 'Câu kết thường về chủ âm để nghe trọn vẹn.'),
    chon('Nghe câu nhạc ở giọng Đô trưởng. Nó đã "về nhà" chưa?', ['Chưa, dừng ở Si', 'Rồi, dừng ở Đô'], 'Dừng ở bậc 7 nghe rất lửng, muốn lên Đô.', { play: [67, 65, 64, 62, 60, 59], gap: 0.45 }),
  ],
  more: [['/hoc-nhac/hoa-am/amgiai', 'Sổ tay: âm giai và giọng'], ['/phan-tich', 'Phân tích bài hát: tìm tông của một bài']],
};
export default lesson;
