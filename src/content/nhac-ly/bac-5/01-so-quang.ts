// Bậc 5, bài 1: quãng là gì, đếm con số của quãng, quãng giai điệu và quãng hòa âm. Giữ mã 'quang' của bài cũ.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nghe, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'quang', title: 'Quãng: khoảng cách giữa hai nốt', minutes: 8,
  summary: 'Đếm quãng 2, quãng 3, quãng 5 bằng tên nốt. Nền tảng của giai điệu và hợp âm.',
  blocks: [
    van(`**Quãng** là khoảng cách về độ cao giữa hai nốt. Một giai điệu thật ra là một chuỗi quãng nối nhau: lên một chút, nhảy xa, rồi đi xuống.

Khi bạn chuyển tông một bài cho vừa giọng, mọi nốt đều đổi nhưng **các quãng giữ nguyên**, nên người nghe vẫn nhận ra bài đó.`, 'Quãng là gì?'),
    nghe([['Câu nhạc ở tông Đô', [60, 60, 67, 67, 69, 69, 67], 0.42], ['Vẫn câu đó, lên tông Mi', [64, 64, 71, 71, 73, 73, 71], 0.42]], 'Khác nốt, cùng quãng, nên vẫn là một giai điệu.'),
    van(`Đếm **tên nốt** từ nốt dưới lên nốt trên, **tính cả hai đầu**:

- Đô lên Mi: Đô, Rê, Mi là 3 tên, nên là **quãng 3**.
- Đô lên Sol: Đô, Rê, Mi, Fa, Sol là 5 tên, nên là **quãng 5**.
- Hai nốt cùng độ cao là **quãng 1** (đồng âm).`, 'Đếm con số của quãng'),
    nhac([['Từ quãng 1 tới quãng 8', { v: 'C4+C4=1 C4+D4=2 C4+E4=3 C4+F4=4 C4+G4=5 C4+A4=6 C4+B4=7 C4+C5=8', heads: true }]], 'Bấm vào từng cặp nốt để nghe.'),
    nham('Phải tính **cả nốt đầu**. Đô lên Rê là quãng 2, không phải quãng 1. Vì vậy cộng hai quãng 3 lại ra quãng 5, không phải quãng 6 (nốt ở giữa bị đếm hai lần).'),
    hinh('Giống đếm tầng nhà: từ tầng 1 lên tầng 3 bạn đi qua 3 tầng, dù chỉ leo 2 cầu thang.'),
    van(`Trên khuông không cần đếm tên, chỉ cần nhìn vị trí:

- **Dòng với dòng**, hoặc khe với khe: quãng **lẻ** (3, 5, 7).
- **Dòng với khe**: quãng **chẵn** (2, 4, 6, 8).`, 'Nhìn nhanh trên khuông'),
    nhac([['Quãng lẻ: 3, 5, 7', { v: 'E4+G4=3 E4+B4=5 E4+D5=7', heads: true }], ['Quãng chẵn: 2, 4, 6, 8', { v: 'E4+F4=2 E4+A4=4 E4+C5=6 E4+E5=8', heads: true }]]),
    bang(['Cách vang', 'Tên', 'Gặp ở đâu'], [['Hai nốt nối tiếp', 'quãng giai điệu', 'câu hát'], ['Hai nốt cùng lúc', 'quãng hòa âm', 'hát bè, hợp âm']]),
    nghe([['Quãng 3, nối tiếp', [60, 64], 0.6], ['Quãng 3, cùng lúc', [[60, 64]]]]),
    nho('**Đếm tên, tính cả hai đầu.** Dấu thăng, giáng chưa làm đổi con số: Đô lên Mi♭ vẫn là quãng 3. Khác nhau ra sao thì học ở bài sau.'),
    lam('Lấy câu đầu của "Kìa con bướm vàng" (Đô Rê Mi Đô) và gọi tên từng quãng: lên 2, lên 2, xuống 3.'),
  ],
  brief: [
    van('- Con số của quãng = đếm tên nốt, tính cả hai đầu. Dấu hóa không đổi con số.\n- Dòng với dòng (khe với khe): quãng lẻ. Dòng với khe: quãng chẵn.\n- Quãng 3 + quãng 3 = quãng 5.\n- Nối tiếp là quãng giai điệu, cùng lúc là quãng hòa âm.'),
    nhac([['Quãng 1 tới 8 từ Đô', { v: 'C4+C4=1 C4+D4=2 C4+E4=3 C4+F4=4 C4+G4=5 C4+A4=6 C4+B4=7 C4+C5=8', heads: true }]]),
  ],
  quiz: [
    chon('Rê lên La là quãng mấy?', ['5', '4', '6', '3'], 'Rê, Mi, Fa, Sol, La: 5 tên.'),
    chon('Mi lên Sol là quãng mấy?', ['3', '2', '4', '5'], 'Mi, Fa, Sol: 3 tên.'),
    chon('Quãng này là quãng mấy?', ['4', '3', '5', '6'], 'Sol, La, Si, Đô: 4 tên. Nốt dưới ở dòng, nốt trên ở khe nên là quãng chẵn.', { score: { v: 'G4+C5', heads: true } }),
    chon('Quãng này là quãng mấy?', ['3', '2', '4', '5'], 'Fa, Sol, La. Khe với khe kế bên là quãng 3.', { score: { v: 'F4+A4', heads: true } }),
    chon('Hai nốt cùng nằm trên dòng thì quãng của chúng là?', ['Số lẻ', 'Số chẵn', 'Luôn là quãng 3', 'Không biết được'], 'Dòng với dòng: 3, 5, 7.'),
    chon('Chồng hai quãng 3 lên nhau được quãng mấy?', ['5', '6', '4', '7'], 'Đô Mi rồi Mi Sol: từ Đô tới Sol là quãng 5.'),
    chon('Chuyển tông một bài lên cao hơn thì cái gì giữ nguyên?', ['Các quãng giữa những nốt', 'Tên các nốt', 'Tần số các nốt', 'Không có gì'], 'Mọi nốt cùng dời một khoảng nên quãng không đổi.'),
  ],
  more: [['/hoc-nhac/hoa-am/quang', 'Sổ tay: quãng, nhớ bằng bài quen']],
};
export default lesson;
