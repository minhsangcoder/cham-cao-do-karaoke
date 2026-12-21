// Piano bài 4: đọc nốt trên khuông nhạc khóa Sol (tay phải) và khóa Fa (tay trái), mẹo nhớ dòng và khe.
import type { Lesson } from '../types';
import { chon } from '../tao';

const lesson: Lesson = {
  id: 'doc-not',
  title: 'Đọc nốt trên khuông nhạc',
  summary: 'Khóa Sol cho tay phải, khóa Fa cho tay trái, mẹo nhớ nốt trên dòng và trong khe.',
  minutes: 15,
  blocks: [
    { type: 'text', md: `Đến giờ bạn chơi bằng số ngón. Để học được mọi bài, bạn cần đọc **khuông nhạc**: 5 dòng kẻ ngang song song. Nốt nhạc là các hình tròn đặt **trên dòng** (dòng kẻ xuyên qua giữa nốt) hoặc **trong khe** (nằm giữa hai dòng).

**Nguyên tắc vàng: càng lên cao trên khuông, nốt càng cao.** Mỗi bậc đi từ dòng lên khe ngay trên nó (hoặc từ khe lên dòng) là lên **một phím trắng**.

Dòng được đếm **từ dưới lên**: dòng 1 là dòng dưới cùng, dòng 5 là dòng trên cùng.` },
    { type: 'text', md: `**Khóa Sol (𝄞)** đặt ở đầu khuông, dùng cho **tay phải** và các nốt cao. Hình xoắn của khóa Sol quấn quanh **dòng 2**, đánh dấu dòng đó là nốt **Son 4 (G4)**, vì vậy có tên khóa Sol.

- **Nốt trên 5 dòng** (từ dưới lên): **Mi, Son, Si, Rê, Fa**. Mẹo nhớ tiếng Anh: "**E**very **G**ood **B**oy **D**oes **F**ine".
- **Nốt trong 4 khe**: **Fa, La, Đô, Mi**. Mẹo: ghép chữ cái thành chữ **F-A-C-E** (khuôn mặt).
- **Đô giữa** nằm dưới khuông, trên một **dòng kẻ phụ** (đoạn gạch ngắn).` },
    { type: 'staff', clef: 'sol', notes: [64, 67, 71, 74, 77], caption: 'Khóa Sol, 5 nốt trên dòng: Mi Son Si Rê Fa. Bấm vào từng nốt để nghe.' },
    { type: 'staff', clef: 'sol', notes: [65, 69, 72, 76], caption: 'Khóa Sol, 4 nốt trong khe: Fa La Đô Mi.' },
    { type: 'staff', clef: 'sol', notes: [60, 62, 64, 65, 67, 69, 71, 72], caption: 'Gam Đô trưởng từ Đô giữa (có dòng kẻ phụ) lên Đô 5.' },
    { type: 'text', md: `**Khóa Fa (𝄢)** dùng cho **tay trái** và các nốt trầm. Hai dấu chấm của khóa Fa kẹp **dòng 4**, đánh dấu dòng đó là **Fa 3 (F3)**.

- **Nốt trên 5 dòng** (từ dưới lên): **Son, Si, Rê, Fa, La**. Mẹo: "**G**ood **B**oys **D**o **F**ine **A**lways".
- **Nốt trong 4 khe**: **La, Đô, Mi, Son**. Mẹo: "**A**ll **C**ows **E**at **G**rass".
- **Đô giữa** nằm trên khuông khóa Fa, trên một dòng kẻ phụ. Như vậy Đô giữa là "chiếc cầu" nối hai khuông.` },
    { type: 'staff', clef: 'fa', notes: [43, 47, 50, 53, 57], caption: 'Khóa Fa, 5 nốt trên dòng: Son Si Rê Fa La.' },
    { type: 'staff', clef: 'fa', notes: [45, 48, 52, 55, 60], caption: 'Khóa Fa, 4 nốt trong khe: La Đô Mi Son, và Đô giữa trên dòng kẻ phụ.' },
    { type: 'text', md: `**Khuông đôi của piano:** bản nhạc piano gồm **hai khuông nối với nhau bằng một dấu ngoặc**: khuông trên khóa Sol cho tay phải, khuông dưới khóa Fa cho tay trái. Đọc cùng lúc theo chiều dọc: các nốt thẳng hàng nhau thì bấm cùng lúc.

**Dấu hóa:** dấu **♯ (thăng)** trước nốt nghĩa là bấm phím ngay bên phải (thường là phím đen). Dấu **♭ (giáng)** là phím ngay bên trái. Dấu **♮ (bình)** hủy thăng hoặc giáng, trở về phím trắng.

**Cách luyện đọc nốt mỗi ngày (5 phút):**

- Học thuộc **3 nốt mốc**: Đô giữa, Son trên dòng 2 khóa Sol, Fa trên dòng 4 khóa Fa. Nốt nào lạ thì đếm lên xuống từ mốc gần nhất.
- Đọc to tên nốt của một bài đơn giản, **không chơi**, chỉ đọc. Sau đó vừa đọc vừa chơi.
- Đừng viết tên nốt bằng bút chì lên mọi nốt trong bản nhạc: mắt sẽ đọc chữ thay vì đọc nốt.` },
  ],
  quiz: [
    chon('Khóa Sol đánh dấu dòng nào là nốt Son?', ['Dòng 2 (đếm từ dưới lên)', 'Dòng 1', 'Dòng 3', 'Dòng 5'], 'Hình xoắn khóa Sol quấn quanh dòng 2: đó là Son 4.'),
    chon('Năm nốt trên dòng của khóa Sol, từ dưới lên là?', ['Mi Son Si Rê Fa', 'Fa La Đô Mi Son', 'Son Si Rê Fa La', 'Đô Mi Son Si Rê'], 'Mẹo Every Good Boy Does Fine: E G B D F.'),
    chon('Bốn nốt trong khe của khóa Sol, từ dưới lên là?', ['Fa La Đô Mi', 'Mi Son Si Rê', 'La Đô Mi Son', 'Rê Fa La Đô'], 'Ghép chữ cái thành F-A-C-E.'),
    chon('Khóa Fa thường dùng cho tay nào?', ['Tay trái (nốt trầm)', 'Tay phải (nốt cao)', 'Cả hai tay cùng lúc', 'Chỉ dùng cho guitar'], 'Khóa Fa ghi các nốt trầm, thường do tay trái chơi.'),
    chon('Đô giữa trên khuông khóa Sol nằm ở đâu?', ['Dưới khuông, trên một dòng kẻ phụ', 'Dòng 1', 'Khe thứ 3', 'Trên cùng khuông'], 'Đô giữa nằm ngay dưới khuông khóa Sol, trên một dòng kẻ phụ.'),
    chon('Một nốt có dấu ♯ đứng trước thì bấm thế nào?', ['Phím ngay bên phải nốt đó (cao hơn nửa cung)', 'Phím ngay bên trái', 'Bấm hai lần', 'Bấm mạnh hơn'], 'Thăng là lên nửa cung, giáng là xuống nửa cung.'),
    chon('Nốt nằm trên dòng giữa (dòng 3) của khóa Sol là gì?', ['Si', 'La', 'Đô', 'Son'], 'Dòng 1 Mi, dòng 2 Son, dòng 3 Si.'),
  ],
};
export default lesson;
