// Bậc 4, bài 1: phách mạnh, phách nhẹ, ô nhịp, vạch nhịp, số chỉ nhịp.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'o-nhip', title: 'Phách mạnh, ô nhịp và số chỉ nhịp', minutes: 10,
  summary: 'Vì sao đếm tới 3 hay tới 4 rồi quay lại 1. Đọc hai con số ở đầu bài.',
  blocks: [
    van(`Các phách đều nhau về thời gian, nhưng **không đều về độ mạnh**. Cứ vài phách lại có một phách nghe nặng hơn, đó là **phách mạnh**, hay **trọng âm**. Các phách còn lại là **phách nhẹ**.

Chỗ bạn muốn vỗ tay to nhất, hay dậm chân mạnh nhất, thường là phách mạnh.`, 'Mạnh và nhẹ'),
    { type: 'meter', meters: ['2/4', '3/4', '4/4'], caption: 'Chấm to là phách mạnh, chấm vừa là mạnh vừa, chấm nhỏ là nhẹ. Đổi qua lại lúc đang nghe để so.' },
    hinh('2/4 như bước đều: trái, phải, trái, phải. 3/4 như đung đưa khiêu vũ: xoay, nhón, nhón. 4/4 là nhịp gật đầu của hầu hết nhạc trẻ.'),
    van(`Mỗi vòng từ phách mạnh này tới ngay trước phách mạnh sau là một **ô nhịp**. Trên khuông, các ô được ngăn bằng **vạch nhịp** thẳng đứng. **Nốt đứng ngay sau vạch nhịp là phách mạnh.**

Vạch nhịp có vài kiểu:`, 'Ô nhịp và vạch nhịp'),
    bang(['Vạch', 'Ý nghĩa'], [['Một vạch mảnh', 'hết một ô nhịp'], ['Hai vạch mảnh', 'hết một đoạn (ví dụ hết phiên khúc)'], ['Một mảnh, một đậm', 'hết bài'], ['Vạch đậm có hai chấm', 'nhắc lại đoạn trước đó']]),
    nhac([['Ba ô nhịp 4/4', { v: 'C4=1 E4=2 G4=3 E4=4 | D4=1 F4=2 A4=3 F4=4 | C4:1=1–2–3–4 |.', time: '4/4', click: true }]]),
    van(`Hai con số chồng lên nhau ở đầu bài là **số chỉ nhịp**:

- **Số trên**: mỗi ô có **mấy phách**.
- **Số dưới**: **loại nốt nào** được tính là một phách. 4 là nốt đen, 8 là nốt móc đơn, 2 là nốt trắng.

Vậy **3/4** là mỗi ô có 3 phách, mỗi phách dài bằng một nốt đen. Đọc là "ba bốn", hoặc "nhịp ba tư".`, 'Số chỉ nhịp'),
    nho('**Trên đếm, dưới hình.** Số trên để đếm, số dưới là hình nốt.'),
    nham('Số chỉ nhịp không phải phân số và không cho biết nhanh chậm. 3/4 không "nhỏ hơn" 4/4. Nhanh hay chậm là do **tempo**, học ở bài cuối bậc này.'),
    van(`Tổng độ dài các nốt và dấu lặng trong mỗi ô phải **đúng bằng** số chỉ nhịp, không thừa không thiếu. Ô 4/4 có thể là 4 nốt đen, hoặc trắng + đen + hai móc đơn, miễn cộng lại đủ 4 phách.`, 'Ô nào cũng phải đủ'),
    nhac([['Bốn cách lấp đầy ô 4/4', { v: 'G4 G4 G4 G4 | G4:2 A4 B4:8 B4:8 | G4:2. r | r A4 A4:2 |', time: '4/4', click: true }]]),
    van(`Chữ **C** ở vị trí số chỉ nhịp nghĩa là 4/4. Chữ C có gạch dọc nghĩa là 2/2: vẫn từng đó nốt nhưng chỉ đếm 2 phách lớn mỗi ô.`, 'Chữ C ở đầu bài'),
    lam('Mở một bài bạn thích, gõ theo và tìm chỗ nặng nhất. Đếm "một" ở đó rồi đếm tiếp tới khi gặp chỗ nặng kế. Đếm được tới 4 là nhịp 4/4, tới 3 là 3/4.'),
  ],
  brief: [
    van('- **Số trên**: số phách mỗi ô. **Số dưới**: hình nốt tính một phách (2 trắng, 4 đen, 8 móc đơn).\n- Nốt ngay sau vạch nhịp là phách mạnh. 4/4 mạnh ở 1, mạnh vừa ở 3.\n- C = 4/4, C gạch dọc = 2/2.\n- Tổng độ dài mỗi ô phải đủ.'),
    { type: 'meter', meters: ['2/4', '3/4', '4/4', '2/2'] },
  ],
  quiz: [
    chon('Trong nhịp 3/4, số 3 nghĩa là gì?', ['Mỗi ô có 3 phách', 'Có 3 ô nhịp', 'Nốt chia ba', 'Bài có 3 đoạn'], 'Số trên cho biết số phách mỗi ô.'),
    chon('Số 4 ở dưới cho biết gì?', ['Nốt đen là một phách', 'Mỗi ô có 4 nốt', 'Bài hát 4 phút', 'Hát 4 lần'], 'Số dưới cho biết hình nốt tính là một phách: 4 là nốt đen.'),
    chon('Phách mạnh nhất nằm ở đâu?', ['Ngay sau vạch nhịp', 'Ngay trước vạch nhịp', 'Giữa ô nhịp', 'Ở nốt cao nhất'], 'Phách đầu của ô nhịp là phách mạnh.'),
    chon('Ô này thuộc nhịp nào?', ['3/4', '4/4', '2/4', '5/4'], 'Trắng 2 phách + đen 1 phách = 3 phách.', { score: { v: 'G4:2 B4:4 |' } }),
    chon('Ô này thuộc nhịp nào?', ['4/4', '3/4', '2/4', '6/8'], 'Đen 1 + hai móc đơn 1 + trắng 2 = 4 phách.', { score: { v: 'G4:4 A4:8 A4:8 B4:2 |' } }),
    chon('Nghe đoạn này. Đây là nhịp mấy?', ['3/4', '4/4', '2/4'], 'Mạnh, nhẹ, nhẹ rồi lặp lại: 3/4.', { play: [[48, 60], 67, 67, [48, 60], 67, 67, [48, 60], 67, 67], gap: 0.5 }),
    chon('Nghe đoạn này. Đây là nhịp mấy?', ['2/4', '3/4'], 'Mạnh, nhẹ, mạnh, nhẹ: 2/4.', { play: [[48, 60], 67, [48, 60], 67, [48, 60], 67, [48, 60], 67], gap: 0.5 }),
  ],
  more: [['/hoc-nhac/nhac-li/nhip', 'Sổ tay: trường độ, nhịp và tempo']],
};
export default lesson;
