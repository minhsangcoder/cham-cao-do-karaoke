// Piano bài 2: tư thế ngồi, dáng tay, số ngón và bài khởi động ngón.
import type { Lesson } from '../types';
import { chon } from '../tao';

const lesson: Lesson = {
  id: 'tu-the',
  title: 'Tư thế ngồi, dáng tay và số ngón',
  summary: 'Ngồi đúng, đặt tay đúng và đánh số ngón để đọc được mọi bài tập về sau.',
  minutes: 12,
  blocks: [
    { type: 'text', md: `Tư thế đúng giúp bạn **chơi lâu không mỏi, không đau cổ tay** và tiến bộ nhanh. Sửa thói quen xấu sau này khó hơn nhiều so với tập đúng ngay từ đầu, nên đừng bỏ qua bài này.

**Cách ngồi, kiểm tra theo thứ tự:**

- **Ngồi giữa đàn**: rốn của bạn thẳng với Đô giữa.
- **Ngồi nửa trước của ghế**, không dựa lưng. Hai bàn chân đặt phẳng trên sàn, chân phải hơi đưa lên trước để sau này đạp pedal.
- **Khoảng cách**: duỗi thẳng tay, nắm tay chạm vừa nắp đàn phía sau phím. Khi chơi, khuỷu tay hơi đưa ra trước thân người.
- **Độ cao ghế**: cẳng tay gần như song song với mặt sàn, cổ tay ngang bằng mặt phím, không gập lên hay rủ xuống.
- **Vai thả lỏng**, lưng thẳng tự nhiên, hơi nghiêng về phía trước.` },
    { type: 'text', md: `**Dáng bàn tay: "cầm quả cam"**

Thả tay xuôi theo người, để ý các ngón tự cong nhẹ: đó chính là dáng tay chơi đàn. Hãy tưởng tượng bạn đang **úp tay lên một quả cam** hoặc một quả bóng nhỏ.

- Các ngón **cong**, chạm phím bằng **đầu ngón** (phần thịt gần móng), không bằng cả đốt ngón phẳng.
- Ngón cái chạm phím bằng **cạnh ngoài** của đầu ngón.
- **Cắt móng tay ngắn**. Móng dài làm ngón bị duỗi thẳng và trượt trên phím.
- Lực bấm đến từ cả cánh tay thả lỏng rơi xuống, không phải chỉ ngón tay gồng lên.` },
    { type: 'table', head: ['Số ngón', 'Ngón tay', 'Ghi chú'], rows: [
      [1, 'Ngón cái', 'Cả hai tay ngón cái đều là số 1'],
      [2, 'Ngón trỏ', ''],
      [3, 'Ngón giữa', 'Ngón dài nhất, khỏe nhất'],
      [4, 'Ngón áp út', 'Ngón yếu nhất, cần tập riêng'],
      [5, 'Ngón út', 'Tay phải: ngoài cùng bên phải. Tay trái: ngoài cùng bên trái'],
    ] },
    { type: 'text', md: `**Số ngón** được in trên bản nhạc ngay trên (hoặc dưới) nốt nhạc để chỉ ngón nào bấm nốt nào. Đây là quy ước dùng trên toàn thế giới, nên nhớ thật kỹ.

Mẹo nhớ: giơ hai bàn tay ra trước mặt, lòng bàn tay úp xuống. **Hai ngón cái (số 1) nằm gần nhau ở giữa**, hai ngón út (số 5) ở hai đầu ngoài.

**Khởi động ngón (2 phút, làm trước mỗi buổi tập):**

- Đặt tay phải lên 5 phím trắng từ Đô giữa: ngón 1 trên Đô, 2 trên Rê, 3 trên Mi, 4 trên Fa, 5 trên Son.
- Bấm lần lượt 1-2-3-4-5 rồi 5-4-3-2-1, mỗi nốt một tiếng đếm "một". Chỉ ngón đang bấm cử động, các ngón khác nghỉ trên mặt phím.
- Tay trái đặt từ Đô thấp hơn một quãng tám (Đô 3): ngón **5** trên Đô, 4 Rê, 3 Mi, 2 Fa, **1** trên Son. Bấm 5-4-3-2-1 rồi ngược lại.
- Nhả phím hoàn toàn trước khi bấm nốt tiếp theo, để các nốt không dính vào nhau.` },
    { type: 'piano', from: 60, to: 67, highlight: [60, 62, 64, 65, 67], caption: 'Tay phải ở "thế tay Đô": ngón 1 đến 5 đặt trên Đô, Rê, Mi, Fa, Son.' },
    { type: 'listen', items: [
      { label: 'Ngón 1-2-3-4-5-4-3-2-1', seq: [60, 62, 64, 65, 67, 65, 64, 62, 60], gap: 0.45 },
      { label: 'Tay trái 5-4-3-2-1', seq: [48, 50, 52, 53, 55], gap: 0.45 },
    ], caption: 'Nghe để biết tốc độ nên tập: đều, chậm, rõ từng nốt.' },
    { type: 'text', md: `**Lỗi hay gặp ở người mới:**

- **Cổ tay rủ xuống** thấp hơn phím, hoặc gồng nhô lên cao. Hãy giữ cổ tay ngang.
- **Ngón út và ngón 4 bị duỗi thẳng** hoặc gập ngược đốt đầu. Tập chậm, nhìn tay trong gương.
- **Nín thở, nhún vai.** Sau mỗi câu, thả lỏng vai và thở ra.
- Đau cổ tay hoặc cẳng tay là dấu hiệu sai tư thế: nghỉ ngay, đừng cố.` },
  ],
  quiz: [
    chon('Ngón số 1 là ngón nào?', ['Ngón cái, ở cả hai tay', 'Ngón út tay phải', 'Ngón trỏ', 'Ngón cái tay phải, ngón út tay trái'], 'Cả hai tay đều đánh số từ ngón cái (1) đến ngón út (5).'),
    chon('Tay phải ở thế tay Đô, ngón 3 đặt trên nốt nào?', ['Mi', 'Rê', 'Fa', 'Son'], 'Ngón 1 Đô, 2 Rê, 3 Mi, 4 Fa, 5 Son.'),
    chon('Bấm phím bằng phần nào của ngón tay?', ['Đầu ngón (phần thịt gần móng), ngón cong', 'Cả đốt ngón, ngón duỗi thẳng', 'Móng tay', 'Cạnh ngón út'], 'Ngón cong, chạm bằng đầu ngón. Riêng ngón cái chạm bằng cạnh đầu ngón.'),
    chon('Cổ tay khi chơi nên thế nào?', ['Ngang với mặt phím, thả lỏng', 'Rủ thấp dưới phím', 'Nhô cao, gồng chặt', 'Tì lên thành đàn'], 'Cổ tay ngang, cẳng tay gần song song với sàn.'),
    chon('Ngồi cách đàn bao xa là vừa?', ['Duỗi thẳng tay thì nắm tay chạm nắp đàn sau phím', 'Sát đến mức bụng chạm phím', 'Xa đến mức phải với tay', 'Bao xa cũng được'], 'Khoảng cách này cho khuỷu tay hơi ra trước thân, cử động thoải mái.'),
    chon('Tay trái ở thế tay Đô (Đô 3 đến Son 3), ngón nào đặt trên Đô?', ['Ngón 5 (út)', 'Ngón 1 (cái)', 'Ngón 3', 'Ngón 2'], 'Tay trái ngược tay phải: ngón út (5) ở bên trái, nên ngón 5 trên Đô, ngón 1 trên Son.'),
  ],
};
export default lesson;
