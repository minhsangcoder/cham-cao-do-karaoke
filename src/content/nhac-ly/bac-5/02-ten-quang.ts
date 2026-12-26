// Bậc 5, bài 2: tính chất quãng (đúng, trưởng, thứ, tăng, giảm) đếm bằng nửa cung.
import type { Lesson } from '../types';
import { bam, bang, chon, hinh, lam, nghe, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'ten-quang', title: 'Trưởng, thứ, đúng, tăng, giảm', minutes: 12,
  summary: 'Cùng là quãng 3 mà có hai cỡ. Đếm nửa cung để gọi đủ tên quãng.',
  blocks: [
    van(`Đô lên Mi và Rê lên Fa đều là quãng 3, nhưng không rộng bằng nhau. Đếm nửa cung:

- Đô lên Mi: **4** nửa cung. Rộng hơn, gọi là quãng 3 **trưởng**.
- Rê lên Fa: **3** nửa cung (vì Mi và Fa sát nhau). Hẹp hơn, gọi là quãng 3 **thứ**.

Tên đầy đủ của một quãng luôn có hai phần: **con số** (đếm tên nốt) và **tính chất** (đếm nửa cung).`, 'Cùng con số, khác độ rộng'),
    nghe([['Quãng 3 trưởng', [[60, 64]]], ['Quãng 3 thứ', [[60, 63]]]], 'Trưởng nghe sáng hơn, thứ nghe trầm lắng hơn. Đây là gốc của "vui" và "buồn" trong hợp âm.'),
    van(`Các quãng chia thành hai nhóm, mỗi nhóm có cách gọi riêng:

- **Nhóm "đúng"**: quãng **1, 4, 5, 8**. Chỉ có một cỡ chuẩn, gọi là **đúng**.
- **Nhóm "trưởng, thứ"**: quãng **2, 3, 6, 7**. Có hai cỡ: **trưởng** (rộng) và **thứ** (hẹp hơn nửa cung).`, 'Hai nhóm quãng'),
    bang(['Nửa cung', 'Tên quãng', 'Từ Đô', 'Viết tắt'], [
      [0, '1 đúng', 'Đô – Đô', 'P1'], [1, '2 thứ', 'Đô – Rê♭', 'm2'], [2, '2 trưởng', 'Đô – Rê', 'M2'], [3, '3 thứ', 'Đô – Mi♭', 'm3'], [4, '3 trưởng', 'Đô – Mi', 'M3'],
      [5, '4 đúng', 'Đô – Fa', 'P4'], [6, '4 tăng / 5 giảm', 'Đô – Fa♯ / Sol♭', 'A4 / d5'], [7, '5 đúng', 'Đô – Sol', 'P5'], [8, '6 thứ', 'Đô – La♭', 'm6'], [9, '6 trưởng', 'Đô – La', 'M6'],
      [10, '7 thứ', 'Đô – Si♭', 'm7'], [11, '7 trưởng', 'Đô – Si', 'M7'], [12, '8 đúng', 'Đô – Đô', 'P8']], Array.from({ length: 13 }, (_, i) => [60, 60 + i])),
    nho('Từ nốt đầu của **gam trưởng** đi lên, mọi quãng đều là **đúng** hoặc **trưởng**. Lấy quãng trưởng hạ nửa cung thì thành **thứ**.'),
    van(`Khi quãng rộng hơn hoặc hẹp hơn cỡ chuẩn:

- **Tăng**: rộng hơn quãng đúng hoặc quãng trưởng nửa cung. Đô – Fa♯ là quãng 4 tăng.
- **Giảm**: hẹp hơn quãng đúng hoặc quãng thứ nửa cung. Đô – Sol♭ là quãng 5 giảm.

Quãng 6 nửa cung còn có tên **ba cung** (tritone), nghe căng và bất ổn, hay dùng trong nhạc phim hồi hộp.`, 'Tăng và giảm'),
    nghe([['Tăng 4 / giảm 5', [[60, 66]]], ['Giải quyết về nơi yên', [[60, 66], [59, 67]], 0.9]], 'Quãng căng luôn muốn đi tiếp. Nghe nút thứ hai để thấy nó "về nhà".'),
    van(`**Bước 1.** Đếm tên nốt để có con số. **Bước 2.** Đếm nửa cung. **Bước 3.** Tra bảng.

Ví dụ **Mi lên Đô**: Mi Fa Sol La Si Đô là 6 tên, quãng 6. Đếm nửa cung: 8. Quãng 6 mà 8 nửa cung là **6 thứ**.`, 'Ba bước tìm tên quãng'),
    hinh('Con số giống như họ, tính chất giống như tên. "Quãng 3" mới chỉ là họ, phải thêm "trưởng" hay "thứ" mới biết đích danh.'),
    nham('Đô – Fa♯ và Đô – Sol♭ bấm cùng hai phím, nghe như nhau, nhưng tên khác: một cái là quãng **4** tăng, một cái là quãng **5** giảm. Luôn đếm tên nốt trước.'),
    lam('Không nhìn bảng, tìm tên quãng Rê – La và La – Đô. Đáp án: 5 đúng (7 nửa cung) và 3 thứ (3 nửa cung).'),
  ],
  brief: [
    bang(['Nửa cung', 'Quãng', 'Viết tắt'], [[1, '2 thứ', 'm2'], [2, '2 trưởng', 'M2'], [3, '3 thứ', 'm3'], [4, '3 trưởng', 'M3'], [5, '4 đúng', 'P4'], [6, '4 tăng / 5 giảm', 'A4 / d5'], [7, '5 đúng', 'P5'], [8, '6 thứ', 'm6'], [9, '6 trưởng', 'M6'], [10, '7 thứ', 'm7'], [11, '7 trưởng', 'M7'], [12, '8 đúng', 'P8']], Array.from({ length: 12 }, (_, i) => [60, 61 + i])),
    van('- 1, 4, 5, 8: đúng. 2, 3, 6, 7: trưởng hoặc thứ.\n- Tăng: rộng hơn đúng hoặc trưởng nửa cung. Giảm: hẹp hơn đúng hoặc thứ nửa cung.\n- Đếm tên nốt trước, nửa cung sau.'),
  ],
  quiz: [
    chon('Đô lên Mi là quãng gì?', ['3 trưởng', '3 thứ', '4 đúng', '2 trưởng'], '3 tên nốt, 4 nửa cung: 3 trưởng.'),
    chon('La lên Đô là quãng gì?', ['3 thứ', '3 trưởng', '2 trưởng', '4 đúng'], '3 tên nốt, 3 nửa cung: 3 thứ.'),
    chon('Quãng 5 đúng có mấy nửa cung?', ['7', '5', '6', '8'], 'Ví dụ Đô – Sol: 7 nửa cung.'),
    chon('Quãng nào KHÔNG có dạng trưởng, thứ?', ['Quãng 5', 'Quãng 3', 'Quãng 6', 'Quãng 7'], '1, 4, 5, 8 thuộc nhóm đúng.'),
    bam('Bấm nốt cao hơn Đô một quãng 4 đúng.', [5], 'Đô cộng 5 nửa cung là Fa.', { play: [60] }),
    bam('Bấm nốt cao hơn Rê một quãng 3 trưởng.', [6], 'Rê cộng 4 nửa cung là Fa♯. Fa thường chỉ là quãng 3 thứ.', { play: [62] }),
    chon('Quãng Fa lên Si là quãng gì?', ['4 tăng', '4 đúng', '5 giảm', '5 đúng'], 'Fa Sol La Si là 4 tên, 6 nửa cung: rộng hơn 4 đúng nửa cung.', { play: [[65, 71]] }),
    chon('Nghe hai quãng 3. Quãng sau so với quãng đầu?', ['Hẹp hơn: đang từ trưởng sang thứ', 'Rộng hơn: đang từ thứ sang trưởng'], 'Quãng đầu Đô – Mi (trưởng), quãng sau Đô – Mi♭ (thứ).', { play: [[60, 64], [60, 63]], gap: 1.2 }),
  ],
  more: [['/hoc-nhac/hoa-am/quang', 'Sổ tay: quãng, nhớ bằng bài quen']],
};
export default lesson;
