// Bậc 4, bài 2: nhịp đơn, nhịp phức, và cách cảm nhận 6/8.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'nhip-don-phuc', title: 'Nhịp đơn và nhịp phức', minutes: 11,
  summary: 'Một phách mạnh hay nhiều phách mạnh trong ô. Vì sao 6/8 khác 3/4.',
  blocks: [
    van(`**Nhịp đơn** là nhịp mà mỗi ô chỉ có **một** phách mạnh. Có hai kiểu: 2 phách (mạnh, nhẹ) và 3 phách (mạnh, nhẹ, nhẹ).

Hay gặp: **2/4, 3/4, 3/8**.`, 'Nhịp đơn'),
    { type: 'meter', meters: ['2/4', '3/4', '3/8'] },
    van(`**Nhịp phức** (sách khác gọi là nhịp kép) là **ghép nhiều nhịp đơn cùng loại** vào một ô. Vì vậy trong ô có thêm phách **mạnh vừa** ở đầu mỗi phần ghép.

- **4/4** = 2/4 + 2/4. Mạnh ở 1, mạnh vừa ở 3.
- **6/8** = 3/8 + 3/8. Mạnh ở 1, mạnh vừa ở 4.
- **9/8** = ba lần 3/8. **12/8** = bốn lần 3/8.`, 'Nhịp phức'),
    { type: 'meter', meters: ['4/4', '6/8', '9/8', '12/8'], caption: 'Nghe chỗ chấm vừa: đó là nơi một nhịp đơn mới bắt đầu.' },
    hinh('Nhịp đơn là một toa tàu. Nhịp phức là nhiều toa **giống nhau** móc lại, đầu mỗi toa nảy nhẹ một cái.'),
    van(`Cả hai đều dài bằng 6 nốt móc đơn. Khác ở cách **gom nhóm**:

- **3/4** gom thành **3 nhóm 2**: MỘT và hai và ba và.
- **6/8** gom thành **2 nhóm 3**: MỘT hai ba BỐN năm sáu.

Vì vậy 6/8 nghe lắc lư theo **2 nhịp lớn**, còn 3/4 nghe xoay vòng theo 3. Khi hát 6/8, bạn nên gõ chân 2 lần mỗi ô, không gõ cả 6.`, '6/8 khác 3/4 ở chỗ nào?'),
    nhac([['3/4: ba nhóm hai', { v: 'E4:8> F4:8 G4:8> F4:8 E4:8> D4:8 |', time: '3/4', click: true, bpm: 80 }], ['6/8: hai nhóm ba', { v: 'E4:8> F4:8 G4:8 F4:8> E4:8 D4:8 |', time: '6/8', click: true, bpm: 80 }]], 'Sáu nốt giống hệt nhau. Nhìn thanh nối: nó cho thấy cách gom nhóm. Dấu > là nốt nhấn.'),
    nhac([['Một bài đồng dao nhịp 6/8 (Row, Row, Row Your Boat)', { v: 'C4:4. C4:4. | C4:4 D4:8 E4:4. | E4:4 D4:8 E4:4 F4:8 | G4:2. |.', time: '6/8', click: true, bpm: 110 }]]),
    nho('Thấy số dưới là **8** và số trên là **6, 9, 12** thì chia số trên cho 3: đó là số lần gõ chân mỗi ô. 6/8 gõ 2, 9/8 gõ 3, 12/8 gõ 4.'),
    nham('Sách và web tiếng Anh chia khác: **simple meter** là phách chia đôi (gồm cả 4/4), **compound meter** là phách chia ba (6/8, 9/8, 12/8). Theo cách đó 4/4 là "simple", còn theo cách chia ở đây 4/4 là nhịp phức vì có hai trọng âm. Gặp tài liệu nào thì xem họ định nghĩa theo kiểu nào.'),
    bang(['Nhịp', 'Loại', 'Thường gặp ở'], [['2/4', 'đơn', 'hành khúc, đồng dao, nhiều bài dân ca'], ['3/4', 'đơn', 'valse, Happy Birthday'], ['4/4', 'phức', 'pop, rock, ballad, rap, EDM'], ['6/8', 'phức', 'ballad chậm đung đưa, hát ru'], ['12/8', 'phức', 'slow rock, blues chậm']]),
    lam('Bấm nghe 6/8 rồi vỗ đùi ở 1 và 4, vỗ nhẹ hai ngón tay ở các số còn lại. Khi quen, thử hát "la la la" đều theo sáu phách.'),
  ],
  brief: [
    van('- **Nhịp đơn**: một phách mạnh mỗi ô.\n- **Nhịp phức**: ghép nhiều nhịp đơn cùng loại.'),
    bang(['Nhịp', 'Loại', 'Trọng âm ở phách'], [['2/4, 3/4, 3/8', 'đơn', '1'], ['4/4', 'phức', '1, 3'], ['6/8', 'phức', '1, 4'], ['9/8', 'phức', '1, 4, 7'], ['12/8', 'phức', '1, 4, 7, 10']]),
    { type: 'meter', meters: ['3/4', '4/4', '6/8', '9/8', '12/8'] },
    van('- 6/8 là 2 nhóm 3, 3/4 là 3 nhóm 2.\n- Tiếng Anh: simple là phách chia đôi, compound là phách chia ba, nên 4/4 thuộc simple.'),
  ],
  quiz: [
    chon('Nhịp đơn là nhịp như thế nào?', ['Mỗi ô có một phách mạnh', 'Mỗi ô có một nốt', 'Chỉ dùng nốt đen', 'Chỉ có một nhạc cụ chơi'], 'Một ô, một trọng âm: 2/4, 3/4, 3/8.'),
    chon('4/4 do những nhịp đơn nào ghép lại?', ['2/4 + 2/4', '3/4 + 1/4', '3/8 + 3/8', 'Không ghép được'], 'Hai lần 2/4 nên có mạnh ở 1 và mạnh vừa ở 3.'),
    chon('Trong 6/8, phách mạnh vừa nằm ở đâu?', ['Phách 4', 'Phách 3', 'Phách 2', 'Phách 6'], '6/8 = 3/8 + 3/8, phần sau bắt đầu ở phách 4.'),
    chon('Ô này là 3/4 hay 6/8? Nhìn cách nối nốt.', ['6/8', '3/4'], 'Hai nhóm, mỗi nhóm 3 móc đơn: 6/8.', { score: { v: 'G4:8 A4:8 B4:8 A4:8 G4:8 F4:8 |', time: '6/8' } }),
    chon('Hát bài 12/8 thì nên gõ chân mấy lần mỗi ô?', ['4', '12', '3', '6'], '12 chia 3 bằng 4 nhịp lớn.'),
    chon('Nghe đoạn này. Đây là nhịp nào?', ['6/8', '3/4', '2/4'], 'Mạnh nhẹ nhẹ, vừa nhẹ nhẹ, đi nhanh theo từng nhóm ba.', { play: [[48, 60], 72, 72, [55, 60], 72, 72, [48, 60], 72, 72, [55, 60], 72, 72], gap: 0.27 }),
    chon('Vì sao tài liệu tiếng Anh xếp 4/4 vào "simple meter"?', ['Vì họ xét phách chia đôi hay chia ba', 'Vì 4/4 dễ chơi', 'Vì 4/4 chỉ có một trọng âm', 'Vì họ viết sai'], 'Simple nghĩa là mỗi phách chia đôi. Hai cách phân loại dựa trên hai câu hỏi khác nhau.'),
  ],
};
export default lesson;
