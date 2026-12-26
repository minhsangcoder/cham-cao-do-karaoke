// Bậc 2, bài 2: khóa Fa, khóa Đô (alto và tenor), khuông đôi của piano.
import type { Lesson } from '../types';
import { bang, chon, hinh, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'khoa-fa-khoa-do', title: 'Khóa Fa và khóa Đô', minutes: 10,
  summary: 'Vì sao cần nhiều khóa, cách đọc nốt trầm, và khóa Đô dành cho viola, cello.',
  blocks: [
    van(`Khuông chỉ có 5 dòng, vừa đủ cho khoảng 11 nốt. Nếu viết tiếng bass trầm bằng khóa Sol thì phải thêm rất nhiều dòng kẻ phụ, nhìn rối mắt. Đổi sang khóa khác, các nốt trầm lại nằm gọn trong khuông.`, 'Vì sao cần nhiều khóa?'),
    nhac([['Viết bằng khóa Sol', { v: 'C3 E3 G3', heads: true, names: true }], ['Viết bằng khóa Fa', { v: 'C3 E3 G3', clef: 'fa', heads: true, names: true }]], 'Ba nốt giống hệt nhau, nghe như nhau. Khóa Fa đọc dễ hơn hẳn.'),
    hinh('Khóa nhạc như bản đồ phóng to từng vùng. Khóa Sol phóng to vùng cao, khóa Fa phóng to vùng trầm, khóa Đô phóng to vùng giữa.'),
    van(`**Khóa Fa** có hai dấu chấm kẹp **dòng 4**. Nốt trên dòng đó là **Fa** (F3).

Dùng cho: tay trái piano, bass, cello, trombone, giọng nam trầm.`, 'Khóa Fa'),
    nhac([['Trên dòng', { v: 'G2 B2 D3 F3 A3', clef: 'fa', heads: true, names: true }], ['Trong khe', { v: 'A2 C3 E3 G3', clef: 'fa', heads: true, names: true }]]),
    nho('Khóa Fa, trên dòng: **Sol Si Rê Fa La**. Trong khe: **La Đô Mi Sol**. Mẹo nhanh nếu đã thuộc khóa Sol: cứ đọc như khóa Sol rồi **tiến thêm 2 tên nốt**. Dòng 1 khóa Sol là Mi, tiến 2 tên thành Sol, đúng là dòng 1 của khóa Fa.'),
    van(`Bản nhạc piano có hai khuông đi cùng nhau: khuông trên khóa Sol cho tay phải, khuông dưới khóa Fa cho tay trái. **Đô giữa** nằm ngay ở giữa hai khuông: dưới khóa Sol một dòng kẻ phụ, và trên khóa Fa cũng một dòng kẻ phụ. Đó là cùng một phím.`, 'Hai khuông gặp nhau ở Đô giữa'),
    nhac([['Đô giữa ở khóa Sol', { v: 'C4', heads: true, names: true }], ['Đô giữa ở khóa Fa', { v: 'C4', clef: 'fa', heads: true, names: true }]]),
    van(`**Khóa Đô** nhìn như chữ B có hai vòng cung. Chỗ hai vòng gặp nhau chỉ vào dòng của **Đô giữa** (C4). Điều đặc biệt là khóa này đặt được ở các dòng khác nhau. Ngày nay còn gặp hai kiểu:

- **Khóa Đô dòng 3** (khóa alto): Đô giữa nằm ở dòng chính giữa. Dùng cho đàn **viola**.
- **Khóa Đô dòng 4** (khóa tenor): Đô giữa nằm ở dòng 4. Dùng khi **cello, trombone, bassoon** chơi lên cao.`, 'Khóa Đô'),
    nhac([['Khóa Đô dòng 3', { v: 'F3 A3 C4 E4 G4', clef: 'alto', heads: true, names: true }], ['Khóa Đô dòng 4', { v: 'D3 F3 A3 C4 E4', clef: 'tenor', heads: true, names: true }]], 'Các nốt nằm trên năm dòng. Tìm nốt Đô ở chỗ hai vòng cung gặp nhau.'),
    nham('Không cần thuộc khóa Đô nếu bạn chỉ hát, chơi piano, guitar hay làm beat. Biết cách tìm Đô giữa là đủ để không bỡ ngỡ khi gặp.'),
    bang(['Khóa', 'Mốc', 'Ai dùng'], [['Sol', 'dòng 2 = Sol 4', 'giọng hát, violin, sáo, guitar, tay phải piano'], ['Fa', 'dòng 4 = Fa 3', 'bass, cello, giọng nam trầm, tay trái piano'], ['Đô dòng 3', 'dòng 3 = Đô 4', 'viola'], ['Đô dòng 4', 'dòng 4 = Đô 4', 'cello, trombone, bassoon khi lên cao']]),
  ],
  brief: [
    bang(['Khóa', 'Mốc', 'Trên dòng', 'Trong khe'], [['Sol', 'dòng 2 = G4', 'E G B D F', 'F A C E'], ['Fa', 'dòng 4 = F3', 'G B D F A', 'A C E G'], ['Đô dòng 3 (alto)', 'dòng 3 = C4', 'F A C E G', 'G B D F'], ['Đô dòng 4 (tenor)', 'dòng 4 = C4', 'D F A C E', 'E G B D']]),
    nhac([['Cùng là Đô giữa: khóa Sol', { v: 'C4', heads: true }], ['Khóa Fa', { v: 'C4', clef: 'fa', heads: true }], ['Khóa Đô dòng 3', { v: 'C4', clef: 'alto', heads: true }], ['Khóa Đô dòng 4', { v: 'C4', clef: 'tenor', heads: true }]]),
  ],
  quiz: [
    chon('Khóa Fa đánh dấu dòng nào là nốt Fa?', ['Dòng 4', 'Dòng 2', 'Dòng 3', 'Dòng 1'], 'Hai dấu chấm của khóa Fa kẹp dòng 4.'),
    chon('Đây là nốt gì?', ['Rê', 'Si', 'Fa', 'Đô'], 'Khóa Fa, dòng 3: Sol, Si, Rê, Fa, La.', { score: { v: 'D3', clef: 'fa', heads: true } }),
    chon('Đây là nốt gì?', ['Đô', 'La', 'Mi', 'Fa'], 'Khóa Fa, khe 2: La, Đô, Mi, Sol.', { score: { v: 'C3', clef: 'fa', heads: true } }),
    chon('Đây là nốt gì?', ['Đô', 'Si', 'Sol', 'Mi'], 'Chỗ hai vòng cung của khóa Đô gặp nhau luôn là Đô giữa.', { score: { v: 'C4', clef: 'alto', heads: true } }),
    chon('Đàn nào thường viết bằng khóa Đô dòng 3?', ['Viola', 'Guitar', 'Sáo', 'Trống'], 'Khóa Đô dòng 3 còn gọi là khóa alto, dùng cho viola.'),
    chon('Vì sao tiếng bass không viết ở khóa Sol?', ['Phải thêm quá nhiều dòng kẻ phụ', 'Vì bass không có cao độ', 'Vì khóa Sol chỉ dành cho hát', 'Vì sẽ nghe cao hơn'], 'Khóa chỉ đổi cách viết cho dễ đọc, không đổi âm nghe được.'),
    chon('Đô giữa trên khuông khóa Fa nằm ở đâu?', ['Dòng kẻ phụ thứ nhất phía trên khuông', 'Dòng kẻ phụ phía dưới khuông', 'Dòng 1', 'Khe 3'], 'Khóa Fa: dòng 5 là La, sát trên là Si, rồi Đô trên dòng kẻ phụ.'),
  ],
  more: [['/nhac-cu/piano/doc-not', 'Khóa Piano: đọc nốt trên khuông nhạc']],
};
export default lesson;
