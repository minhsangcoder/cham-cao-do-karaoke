// Làm beat bài 6: hợp âm màu, thế đảo và cách chơi hợp âm.
import { chon } from '../nhac-cu/tao';
import type { Clip, Lesson } from './types';

const E: Clip['voices'] = [['chord', 'dan-dien', 'lofi', { vol: 64, rev: 22, tone: 75 }], ['bass', 'bass-dung', 'giu', { vol: 62 }]];
const lesson: Lesson = {
  id: 'hop-am-mau', title: 'Hợp âm màu, thế đảo, cách đệm', summary: 'Biến bốn hợp âm trơn thành thứ nghe đắt tiền, chuyển hợp âm mượt, và chọn kiểu đệm.', minutes: 14,
  blocks: [
    { type: 'text', md: `Hợp âm ba nốt giống màu cơ bản. Thêm nốt vào thì được màu trung gian, nghe chín hơn.

- **Hợp âm bảy** (Am7, Cmaj7, G7): thêm nốt thứ bảy. Mềm, hơi jazz.
- **Hợp âm chín** (Am9, Cmaj9): thêm nốt nữa. Mơ màng, là tiếng nói của lo-fi và R&B.
- **add9** (Cadd9): thêm nốt chín mà không có nốt bảy. Sáng, trong, hợp acoustic.
- **sus2, sus4**: thay nốt giữa, không vui không buồn. Hay dùng để trì hoãn rồi mới thả về hợp âm thường.` },
    { type: 'clips', items: [
      { label: 'Trơn: F Em Dm C', bpm: 78, prog: 'F Em Dm C', swing: 40, voices: E }, { label: 'Bảy: Fmaj7 Em7 Dm7 Cmaj7', bpm: 78, prog: 'Fmaj7 Em7 Dm7 Cmaj7', swing: 40, voices: E }, { label: 'Chín: Fmaj9 Em7 Dm9 Cmaj9', bpm: 78, prog: 'Fmaj9 Em7 Dm9 Cmaj9', swing: 40, voices: E },
    ], caption: 'Cùng bốn gốc hợp âm. Chỉ thêm nốt mà đổi hẳn không khí.' },
    { type: 'table', head: ['Muốn cảm giác', 'Thử'], rows: [['Pop sáng, trong', 'add9, sus2'], ['Lo-fi, R&B', 'm7, maj7, m9, maj9'], ['Bolero, trữ tình', 'Giữ trơn, chỉ dùng 7 ở bậc 5 (E7, A7)'], ['Căng, gay cấn', 'dim, bậc 5 trưởng ở giọng thứ'], ['Rock', 'Hợp âm quãng năm (5), chỉ hai nốt']] },
    { type: 'text', md: `**Thế đảo: chuyển mà không nhảy**

C là Đô Mi Son, nhưng xếp thành Mi Son Đô hay Son Đô Mi vẫn là C. Khi chuyển từ C sang F, nếu giữ nốt Đô chung và chỉ nhích hai nốt kia, tai nghe thấy mượt. Nếu nhấc cả bàn tay nhảy lên thì nghe giật.

Trong Phối nhạc, web **tự chọn thế đảo gần nhất** mỗi lần đổi hợp âm. Bạn mở bảng nốt của Piano sẽ thấy các nốt gần như đi ngang, đó là lý do.

**Nốt trầm khác gốc**

Ký hiệu **G/B** nghĩa là hợp âm G nhưng bass chơi Si. Nhờ vậy bass đi được từng bậc: C, G/B, Am là Đô, Si, La. Cách này làm vòng hợp âm cũ nghe như mới.` },
    { type: 'clips', items: [
      { label: 'C G Am F', bpm: 74, prog: 'C G Am F', voices: [['chord', 'piano', 'phach', { vol: 62, rev: 24 }], ['bass', 'bass', 'giu', { vol: 70 }]] },
      { label: 'C G/B Am F', bpm: 74, prog: 'C G/B Am F', voices: [['chord', 'piano', 'phach', { vol: 62, rev: 24 }], ['bass', 'bass', 'giu', { vol: 70 }]] },
    ], caption: 'Nghe riêng tiếng bass: bản sau bước xuống từng bậc.' },
    { type: 'text', md: `**Cùng hợp âm, bốn cách đệm**

Kiểu đệm quyết định beat đứng yên hay chuyển động.

- **Giữ dài**: phẳng lặng, dành chỗ cho lời. Hợp pad, dàn dây.
- **Rải**: từng nốt một, trôi chảy. Hợp ballad, mở đầu.
- **Nhấn lệch phách**: có nhún. Hợp pop, house.
- **Quạt**: đầy, ấm. Hợp guitar, acoustic.` },
    { type: 'clips', items: [
      { label: 'Giữ dài', bpm: 90, prog: 'G D Em C', voices: [['chord', 'piano', 'giu', { vol: 66, rev: 22 }]] }, { label: 'Rải', bpm: 90, prog: 'G D Em C', voices: [['chord', 'guitar-go', 'rai', { vol: 70, rev: 22 }]] }, { label: 'Lệch phách', bpm: 90, prog: 'G D Em C', voices: [['chord', 'piano', 'lech', { vol: 66, rev: 18 }]] }, { label: 'Quạt', bpm: 90, prog: 'G D Em C', voices: [['chord', 'guitar-thep', 'quat', { vol: 70, rev: 15 }]] },
    ] },
    { type: 'text', md: `**Hai nhạc cụ hợp âm thì chia việc**

Đừng để piano và guitar cùng đập một kiểu ở cùng quãng. Cho một cái **giữ dài**, cái kia **rải**. Hoặc một cái chơi quãng thấp, cái kia quãng cao. Tai sẽ nghe ra hai người chơi thay vì một đống lẫn lộn.` },
    { type: 'open', beat: 'hai-gio-sang', text: 'Mở beat Lo-fi toàn hợp âm chín, thử đổi từng hợp âm về loại Thứ hoặc Trưởng để nghe mất màu.' },
  ],
  quiz: [
    chon('Hợp âm nào là màu đặc trưng của lo-fi?', ['Dm9', 'C', 'E5', 'Bdim'], 'Hợp âm bảy và chín tạo cảm giác mơ màng.'),
    chon('G/B nghĩa là gì?', ['Hợp âm G, bass chơi Si', 'Chơi G rồi chơi B', 'G hoặc B', 'G giáng'], 'Chữ sau dấu gạch là nốt trầm nhất.'),
    chon('Thế đảo giúp gì?', ['Chuyển hợp âm mượt vì các nốt đi gần', 'Làm bài nhanh hơn', 'Đổi trưởng thành thứ', 'Tăng âm lượng'], 'Giữ nốt chung, chỉ nhích nốt khác.'),
    chon('sus4 nghe thế nào?', ['Lơ lửng, chưa vui chưa buồn', 'Rất buồn', 'Rất chói', 'Giống hệt hợp âm trưởng'], 'Nốt giữa bị thay nên mất tính trưởng thứ.'),
    chon('Piano và guitar cùng đệm thì nên làm gì?', ['Chia việc: một giữ dài, một rải', 'Chơi y hệt nhau', 'Cùng quãng, cùng to', 'Bỏ cả hai'], 'Khác nhịp hoặc khác quãng thì không lẫn.'),
  ],
};
export default lesson;
