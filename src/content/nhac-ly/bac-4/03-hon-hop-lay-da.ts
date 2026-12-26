// Bậc 4, bài 3: nhịp hỗn hợp (5/4, 7/8...) và nhịp lấy đà.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'hon-hop-lay-da', title: 'Nhịp hỗn hợp và nhịp lấy đà', minutes: 10,
  summary: 'Nhịp 5, nhịp 7 đếm sao cho không rối. Vì sao nhiều bài vào hát trước phách 1.',
  blocks: [
    van(`**Nhịp hỗn hợp** cũng là ghép nhiều nhịp đơn, nhưng là các nhịp đơn **khác loại**: có phần 2, có phần 3. Vì vậy trọng âm rơi không đều, nghe hơi "khập khiễng" và rất cuốn khi đã quen.

- **5/4** = 3 + 2 hoặc 2 + 3
- **7/4** = 4 + 3 hoặc 3 + 4 (phần 4 là 2 + 2)
- **5/8, 7/8**: tương tự, tính bằng móc đơn`, 'Nhịp hỗn hợp'),
    { type: 'meter', meters: ['5/4', '5/4-23', '7/4', '5/8', '7/8'], caption: 'Hai kiểu 5/4 có cùng số phách, chỉ khác chỗ rơi của phách mạnh vừa.' },
    hinh('Nhịp phức là các toa tàu giống nhau. Nhịp hỗn hợp là một toa dài móc với một toa ngắn: "MỘT hai ba, MỘT hai".'),
    nho('Đừng đếm tới 5 hay 7. Đếm **theo nhóm**: "một hai ba, một hai". Miệng dễ theo, và trọng âm tự rơi đúng chỗ.'),
    nhac([['5/4 ghép 3 + 2', { v: 'C4=1 E4=2 G4=3 A4=1 G4=2 | F4=1 E4=2 D4=3 C4:2=1–2 |.', time: '5/4', click: true, bpm: 126 }], ['7/8 ghép 2 + 2 + 3', { v: 'C4:8 D4:8 E4:8 D4:8 E4:8 F4:8 G4:8 | E4:8 D4:8 E4:8 F4:8 G4:4. |.', time: '7/8', click: true, bpm: 100 }]]),
    van(`Bản nhạc nổi tiếng nhất viết ở 5/4 là "Take Five" của nhóm Dave Brubeck, ghép 3 + 2. Trong nhạc pop Việt thì nhịp hỗn hợp khá hiếm.`),
    van(`Nhiều câu hát không bắt đầu ở phách 1 mà vào **sớm hơn một chút**, rồi chữ quan trọng mới rơi vào phách mạnh. Phần vào sớm đó nằm trong một ô **thiếu phách** ở đầu bài, gọi là **nhịp lấy đà**.

"Happy Birthday" là ví dụ quen nhất: chữ "Hap-py" là lấy đà, chữ "**birth**" mới rơi vào phách 1.`, 'Nhịp lấy đà'),
    nhac([['Happy Birthday', { v: 'G4:8.=Hap- G4:16=py | A4=birth- G4=day C5=to | B4:2=you G4:8.=Hap- G4:16=py | A4=birth- G4=day D5=to | C5:2=you |.', time: '3/4', click: true, bpm: 100 }]], 'Nghe tiếng gõ to: nó rơi đúng chữ "birth", không phải chữ "Hap".'),
    hinh('Như nhảy xa: bạn chạy vài bước lấy đà rồi mới giậm chân vào vạch. Vạch là phách 1.'),
    van(`Vì ô đầu bị thiếu, **ô cuối bài thường cũng thiếu** đúng phần đó. Cộng ô đầu với ô cuối lại thành một ô đủ. Trong ví dụ trên: ô đầu 1 phách, ô cuối 2 phách, cộng lại là 3.

Khi đánh số ô nhịp, ô lấy đà không tính. Ô đủ đầu tiên mới là ô số 1.`, 'Ô thiếu ở đầu, ô thiếu ở cuối'),
    nham('Ô lấy đà không phải lỗi in thiếu nốt, và khác với bài bắt đầu bằng dấu lặng: ô bắt đầu bằng dấu lặng vẫn đủ phách.'),
    lam('Mở một bài karaoke, đếm "một hai ba bốn" theo trống dạo đầu và để ý chữ đầu tiên rơi vào số mấy. Nếu bạn hay vào sai chỗ thì rất có thể câu đó là lấy đà.'),
  ],
  brief: [
    bang(['Nhịp hỗn hợp', 'Cách ghép'], [['5/4, 5/8', '3+2 hoặc 2+3'], ['7/4, 7/8', '2+2+3, 3+2+2 hoặc 2+3+2']]),
    { type: 'meter', meters: ['5/4', '5/4-23', '7/4', '5/8', '7/8'] },
    van('**Lấy đà**: ô đầu thiếu phách, ô cuối bù phần còn lại, không tính vào số ô.'),
    nhac([['Lấy đà 1 phách, nhịp 3/4', { v: 'G4:8. G4:16 | A4 G4 C5 | B4:2 |.', time: '3/4', click: true, bpm: 100 }]]),
  ],
  quiz: [
    chon('Nhịp hỗn hợp khác nhịp phức ở điểm nào?', ['Ghép các nhịp đơn khác loại', 'Ghép các nhịp đơn cùng loại', 'Chỉ có một trọng âm', 'Luôn nhanh hơn'], 'Phức ghép cùng loại (3+3), hỗn hợp ghép khác loại (3+2).'),
    chon('5/4 thường được ghép thế nào?', ['3 + 2 hoặc 2 + 3', '4 + 4', '5 + 5', '2 + 2'], 'Tổng phải là 5 và gồm nhóm 3 với nhóm 2.'),
    chon('Nhịp nào là nhịp hỗn hợp?', ['7/8', '6/8', '9/8', '4/4'], '7 không chia đều thành các nhóm giống nhau được.'),
    chon('Đoạn này bắt đầu bằng gì?', ['Nhịp lấy đà', 'Dấu lặng', 'Nhịp hỗn hợp', 'Dấu nhắc lại'], 'Ô đầu chỉ có 1 phách trong khi nhịp 4/4 cần 4: đó là lấy đà.', { score: { v: 'G4 | C5:2 B4 C5 | D5:2. |.', time: '4/4' } }),
    chon('Bài nhịp 4/4 lấy đà 1 phách thì ô cuối thường có mấy phách?', ['3', '4', '1', '5'], 'Ô đầu cộng ô cuối là một ô đủ: 1 + 3 = 4.'),
    chon('Trong "Happy Birthday", chữ nào rơi vào phách mạnh đầu tiên?', ['birth', 'Hap', 'py', 'day'], '"Hap-py" là lấy đà, "birth" nằm ngay sau vạch nhịp.'),
    chon('Nghe đoạn này. Trọng âm chia thế nào?', ['3 + 2', '2 + 3', '3 + 3'], 'Mạnh nhẹ nhẹ, vừa nhẹ: ba rồi hai.', { play: [[48, 60], 72, 72, [55, 60], 72, [48, 60], 72, 72, [55, 60], 72], gap: 0.45 }),
  ],
};
export default lesson;
