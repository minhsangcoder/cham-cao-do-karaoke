// Bậc 6, bài 3: hóa biểu, thứ tự dấu thăng giáng, vòng quãng 5, dịch giọng.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'hoa-bieu', title: 'Hóa biểu và vòng quãng 5', minutes: 12,
  summary: 'Nhìn mấy dấu thăng, giáng ở đầu khuông là biết bài ở giọng gì.',
  blocks: [
    van(`Bài ở giọng Sol trưởng thì mọi nốt Fa đều là Fa♯. Thay vì ghi dấu ♯ trước từng nốt, người ta ghi **một lần ở đầu khuông**, ngay sau khóa nhạc. Nhóm dấu đó là **hóa biểu**.

Hóa biểu có hiệu lực cho **cả bài** và cho **mọi quãng tám** của nốt đó.`, 'Ghi một lần cho cả bài'),
    nhac([['Dấu ghi từng nốt', { v: 'G4 B4 D5 F#5 | G5 F#5 D5 B4 |', time: '4/4' }], ['Dùng hóa biểu', { v: 'G4 B4 D5 F#5 | G5 F#5 D5 B4 |', time: '4/4', key: 1 }]], 'Hai cách viết, nghe hoàn toàn giống nhau.'),
    van(`Dấu trong hóa biểu luôn xuất hiện theo thứ tự cố định, không bao giờ lộn xộn:

- **Dấu thăng**: Fa, Đô, Sol, Rê, La, Mi, Si.
- **Dấu giáng**: Si, Mi, La, Rê, Sol, Đô, Fa. Đúng là thứ tự thăng đọc ngược lại.

Có 1 dấu thăng thì chắc chắn là Fa♯. Có 2 dấu thì là Fa♯ và Đô♯.`, 'Thứ tự các dấu'),
    nhac([['4 dấu thăng: Mi trưởng', { v: 'E4 F#4 G#4 A4 B4 C#5 D#5 E5', heads: true, key: 4, bpm: 130 }], ['3 dấu giáng: Mi♭ trưởng', { v: 'Eb4 F4 G4 Ab4 Bb4 C5 D5 Eb5', heads: true, key: -3, bpm: 130 }]]),
    van(`- **Dấu thăng**: lấy dấu thăng **cuối cùng**, lên **nửa cung** là chủ âm trưởng. Ví dụ Fa♯, Đô♯: dấu cuối là Đô♯, lên nửa cung là **Rê trưởng**.
- **Dấu giáng**: dấu giáng **áp chót** chính là chủ âm trưởng. Ví dụ Si♭, Mi♭: áp chót là Si♭, vậy là **Si♭ trưởng**.
- **Không có dấu**: Đô trưởng. **Một dấu giáng**: Fa trưởng, phải học thuộc.
- Rồi kiểm tra nốt kết: nếu bài kết thấp hơn 3 nửa cung, đó là giọng **thứ** song song.`, 'Từ hóa biểu ra tên giọng'),
    bang(['Số dấu', 'Giọng trưởng (thứ), dấu thăng', 'Giọng trưởng (thứ), dấu giáng'], [[0, 'C (Am)', 'C (Am)'], [1, 'G (Em)', 'F (Dm)'], [2, 'D (Bm)', 'B♭ (Gm)'], [3, 'A (F♯m)', 'E♭ (Cm)'], [4, 'E (C♯m)', 'A♭ (Fm)'], [5, 'B (G♯m)', 'D♭ (B♭m)'], [6, 'F♯ (D♯m)', 'G♭ (E♭m)']]),
    nho('Thăng: **dấu cuối, lên nửa cung**. Giáng: **dấu áp chót**.'),
    van(`Nhìn cột dấu thăng: C, G, D, A, E, B. Mỗi giọng cao hơn giọng trước **một quãng 5 đúng** và thêm đúng **một dấu thăng**. Đi ngược lại từ C: F, B♭, E♭, A♭... mỗi bước thêm một dấu giáng. Xếp thành hình tròn, ta có **vòng quãng 5**.

Hai giọng nằm cạnh nhau trên vòng chỉ khác nhau **một nốt**, nên chuyển qua lại rất mượt.`, 'Vòng quãng 5'),
    hinh('Như bản đồ các nhà hàng xóm: nhà sát vách thì đồ đạc gần giống hệt, nhà ở đầu kia vòng tròn thì khác gần hết.'),
    nham('Hóa biểu khác **dấu hóa bất thường** (bậc 2): hóa biểu ở đầu khuông, hiệu lực cả bài; dấu bất thường ở giữa bài, chỉ tới hết ô nhịp. Gặp nốt có dấu ♮ là đang tạm bỏ hóa biểu ở ô đó.'),
    van(`Chuyển bài sang giọng khác gọi là **dịch giọng** (transpose). Mọi nốt và hợp âm cùng dời một khoảng. Karaoke ghi "+2" là lên 2 nửa cung: bài giọng C thành D, hợp âm C G Am F thành D A Bm G.`, 'Dịch giọng cho vừa tông'),
    lam('Lấy một bài bạn hay hát, xem tông ghi trên web hợp âm, rồi thử nói ra: giọng đó có mấy dấu, là những dấu gì? Tra bảng để kiểm tra.'),
  ],
  brief: [
    van('- Thứ tự thăng: **F C G D A E B**. Giáng: **B E A D G C F**.\n- Thăng: dấu cuối + nửa cung = chủ âm trưởng. Giáng: dấu áp chót = chủ âm trưởng. Một giáng là F.\n- Thứ song song: thấp hơn 3 nửa cung.'),
    bang(['Số dấu', 'Thăng', 'Giáng'], [[1, 'G / Em', 'F / Dm'], [2, 'D / Bm', 'B♭ / Gm'], [3, 'A / F♯m', 'E♭ / Cm'], [4, 'E / C♯m', 'A♭ / Fm'], [5, 'B / G♯m', 'D♭ / B♭m'], [6, 'F♯ / D♯m', 'G♭ / E♭m']]),
    van('**Vòng quãng 5**: lên quãng 5 thêm một thăng, xuống quãng 5 thêm một giáng. Hai giọng kề nhau khác một nốt.'),
  ],
  quiz: [
    chon('Hóa biểu này là giọng trưởng nào?', ['Rê trưởng', 'Sol trưởng', 'La trưởng', 'Si♭ trưởng'], 'Hai dấu thăng Fa♯, Đô♯. Dấu cuối Đô♯, lên nửa cung là Rê.', { score: { v: 'D4 F#4 A4', heads: true, key: 2 } }),
    chon('Hóa biểu này là giọng trưởng nào?', ['Fa trưởng', 'Si♭ trưởng', 'Sol trưởng', 'Đô trưởng'], 'Một dấu giáng (Si♭) là Fa trưởng, trường hợp phải thuộc.', { score: { v: 'F4 A4 C5', heads: true, key: -1 } }),
    chon('Hóa biểu này là giọng trưởng nào?', ['Mi♭ trưởng', 'La♭ trưởng', 'Si♭ trưởng', 'La trưởng'], 'Ba dấu giáng Si♭, Mi♭, La♭. Áp chót là Mi♭.', { score: { v: 'Eb4 G4 Bb4', heads: true, key: -3 } }),
    chon('Hóa biểu có 1 dấu thăng, bài kết ở nốt Mi. Giọng gì?', ['Mi thứ', 'Mi trưởng', 'Sol trưởng', 'Si thứ'], 'Một thăng là Sol trưởng hoặc Mi thứ. Kết ở Mi nên là Mi thứ.'),
    chon('Dấu thăng đầu tiên trong hóa biểu luôn là gì?', ['Fa♯', 'Đô♯', 'Sol♯', 'Si♯'], 'Thứ tự: Fa Đô Sol Rê La Mi Si.'),
    chon('Từ Đô trưởng đi lên một quãng 5 trên vòng quãng 5 là giọng nào?', ['Sol trưởng', 'Fa trưởng', 'La trưởng', 'Mi trưởng'], 'Đô lên quãng 5 là Sol, thêm một dấu thăng.'),
    chon('Bài giọng C, bấm +2 trên karaoke thì sang giọng nào?', ['D', 'E', 'B♭', 'C♯'], 'Lên 2 nửa cung: C, C♯, D.'),
  ],
  more: [['/hoc-nhac/hoa-am/vongquang5', 'Sổ tay: vòng quãng 5'], ['/giong?che-do=do-quang', 'Đo quãng giọng và chọn tông hợp giọng']],
};
export default lesson;
