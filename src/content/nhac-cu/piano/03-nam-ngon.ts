// Piano bài 3: chơi giai điệu đầu tiên bằng 5 ngón ở thế tay Đô (Bài ca Niềm vui, Mary có chú cừu non).
import type { Lesson } from '../types';
import { bam, chon } from '../tao';

const ODE_1 = [64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64, 64, 62, 62, []];
const ODE_2 = [64, 64, 65, 67, 67, 65, 64, 62, 60, 60, 62, 64, 62, 60, 60, []];
const MARY = [64, 62, 60, 62, 64, 64, 64, [], 62, 62, 62, [], 64, 67, 67, [], 64, 62, 60, 62, 64, 64, 64, 64, 62, 62, 64, 62, 60, []];

const lesson: Lesson = {
  id: 'nam-ngon',
  title: 'Giai điệu đầu tiên với 5 ngón',
  summary: 'Không cần đọc nốt: chơi "Bài ca Niềm vui" và "Mary có chú cừu non" bằng tay phải.',
  minutes: 15,
  blocks: [
    { type: 'text', md: `Đặt tay phải ở **thế tay Đô** như bài trước: ngón 1 Đô, 2 Rê, 3 Mi, 4 Fa, 5 Son. Ở thế tay này, **mỗi ngón phụ trách đúng một phím**, tay không cần di chuyển. Vì vậy bạn có thể chơi nhạc ngay, chỉ cần nhìn số ngón.

Cách đọc bài bên dưới: mỗi số là **một ngón tay phải**, dấu gạch đứng | ngăn các ô nhịp (mỗi ô 4 phách). Dấu **–** nghĩa là giữ nốt trước thêm một phách.` },
    { type: 'table', head: ['Ngón', '1', '2', '3', '4', '5'], rows: [['Nốt', 'Đô (C)', 'Rê (D)', 'Mi (E)', 'Fa (F)', 'Son (G)']] },
    { type: 'text', md: `**Bài 1: Bài ca Niềm vui (Beethoven, giai điệu đã hết bản quyền)**

- Câu 1: **3 3 4 5 | 5 4 3 2 | 1 1 2 3 | 3 2 2 –**
- Câu 2: **3 3 4 5 | 5 4 3 2 | 1 1 2 3 | 2 1 1 –**

Đọc thành tên nốt: Mi Mi Fa Son | Son Fa Mi Rê | Đô Đô Rê Mi | Mi Rê Rê. Câu 2 giống câu 1, chỉ khác cuối: Rê Đô Đô, kết về nốt Đô nghe "về nhà".` },
    { type: 'listen', items: [
      { label: 'Câu 1', seq: ODE_1, gap: 0.42 },
      { label: 'Câu 2', seq: ODE_2, gap: 0.42 },
      { label: 'Cả bài chậm', seq: [...ODE_1, ...ODE_2], gap: 0.6 },
    ], caption: 'Nghe trước vài lần cho thuộc giai điệu, rồi chơi theo.' },
    { type: 'piano', from: 60, to: 67, highlight: [60, 62, 64, 65, 67], caption: 'Thử chơi ngay trên bàn phím này nếu chưa có đàn: Mi Mi Fa Son Son Fa Mi Rê...' },
    { type: 'text', md: `**Bài 2: Mary có chú cừu non (dân ca Mỹ)**

- **3 2 1 2 | 3 3 3 – | 2 2 2 – | 3 5 5 –**
- **3 2 1 2 | 3 3 3 3 | 2 2 3 2 | 1 – – –**

Để ý câu thứ hai có nốt 5 (Son): ngón út phải bấm chắc, giữ cong, đừng để gập đốt.` },
    { type: 'listen', items: [{ label: 'Mary có chú cừu non', seq: MARY, gap: 0.42 }] },
    { type: 'text', md: `**Cách tập để không vấp:**

- **Chậm trước, nhanh sau.** Chơi chậm đến mức không sai lần nào. Nhanh mà sai là đang tập cái sai.
- **Đếm to** "một, hai, ba, bốn" khi chơi để giữ nhịp đều. Nốt có dấu – thì giữ phím và tiếp tục đếm.
- **Tập từng câu**: chơi đúng 3 lần liên tiếp mới chuyển câu sau, rồi ghép hai câu lại.
- **Mắt nhìn bài, không nhìn tay** (khi đã quen vị trí). Tay sẽ tự nhớ chỗ.
- Muốn thử tay trái: đặt ngón 5 trái trên Đô 3, ngón 1 trên Son 3, chơi cùng bài nhưng **đổi số ngón**: 3 vẫn là Mi, nhưng ở tay trái Mi là ngón 3, Rê là ngón 4, Đô là ngón 5.` },
  ],
  quiz: [
    chon('Ở thế tay Đô tay phải, ngón 5 bấm nốt nào?', ['Son', 'La', 'Fa', 'Đô cao'], 'Ngón 1 đến 5 lần lượt là Đô, Rê, Mi, Fa, Son.'),
    chon('Dòng số "3 3 4 5" ứng với các nốt nào?', ['Mi Mi Fa Son', 'Rê Rê Mi Fa', 'Đô Đô Rê Mi', 'Mi Mi Son La'], '3 = Mi, 4 = Fa, 5 = Son.'),
    chon('Dấu – trong bài tập có nghĩa gì?', ['Giữ nốt trước thêm một phách', 'Nghỉ, không bấm gì', 'Bấm lại nốt trước', 'Chơi nhanh gấp đôi'], 'Dấu – là ngân thêm: giữ phím và vẫn đếm phách.'),
    chon('Câu nào là cách tập đúng cho người mới?', ['Chơi chậm đến mức không sai, rồi tăng dần', 'Chơi thật nhanh cho quen tay', 'Chơi cả bài nhiều lần dù sai chỗ nào', 'Chỉ nghe, không cần chơi'], 'Tập chậm và đúng giúp tay nhớ đúng. Sai nhiều lần là tay nhớ cái sai.'),
    chon('Nghe đoạn này. Đây là bài nào?', ['Bài ca Niềm vui', 'Mary có chú cừu non', 'Gam Đô trưởng', 'Chúc mừng sinh nhật'], 'Mi Mi Fa Son Son Fa Mi Rê: mở đầu Bài ca Niềm vui.', [64, 64, 65, 67, 67, 65, 64, 62], 0.42),
    bam('Bài ca Niềm vui bắt đầu bằng nốt nào? Bấm nốt đó.', [4], 'Bắt đầu bằng Mi (ngón 3): Mi Mi Fa Son.'),
  ],
};
export default lesson;
