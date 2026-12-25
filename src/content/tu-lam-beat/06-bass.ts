// Tự làm beat bài 6: đặt nốt gốc cho bass và khóa bass với trống cái.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'bass', title: 'Đặt bass', summary: 'Chỉ cần biết tên hợp âm là đặt được bass, và mẹo khóa bass với trống cái.', minutes: 10,
  blocks: [
    { type: 'text', md: `Bass là lớp dễ đặt nhất mà lại thay đổi beat nhiều nhất. Chỉ có hai quy tắc.

**Quy tắc 1: bass chơi nốt trùng tên hợp âm**

Hợp âm Am thì bass chơi nốt **A**. F chơi **F**, C chơi **C**, G chơi **G**. Nốt đó gọi là **nốt gốc**. Tên nốt ghi ở cột bên trái bảng, ví dụ A1. Số phía sau chỉ độ cao: số càng nhỏ càng trầm. Bass thường nằm ở số 1 và 2.` },
    { type: 'practice', step: 'them-bass', text: 'Thêm bass vào bài.' },
    { type: 'text', md: `**Đặt nốt gốc**

Chọn độ dài **1/2** (nửa ô nhịp). Ở ô lưới đầu tiên của mỗi ô nhịp, bấm vào hàng có tên trùng hợp âm: A1, F1, C2, G1.

Có hai hàng cùng tên thì chọn hàng thấp hơn, trừ khi nó trầm tới mức nghe không ra nốt.` },
    { type: 'board', song: 'bass-goc', kind: 'bass', caption: 'Bốn nốt, bốn ô nhịp. Đeo tai nghe để nghe rõ.' },
    { type: 'practice', step: 'bass-goc', text: 'Đặt bốn nốt gốc.' },
    { type: 'text', md: `**Quy tắc 2: bass đánh cùng lúc với trống cái**

Trống cái của mình rơi vào ô lưới 1, 9 và 11. Bass đã có ở ô 1. Giờ thêm một nốt ở **ô 11**, đúng tiếng trống cái lệch phách, dài **1/4**.

Hai tiếng trầm rơi cùng lúc thì nghe như một cú đấm chắc. Lệch nhau thì nghe lùng bùng. Nếu beat của bạn nghe "bẩn" ở phần trầm, chín phần mười là do bass và trống cái không khớp.` },
    { type: 'board', song: 'bass-kick', kind: 'bass', caption: 'Bấm Nghe cả beat, để ý tiếng bass thứ hai rơi trúng tiếng trống cái lệch.' },
    { type: 'practice', step: 'bass-kick', text: 'Thêm bốn nốt bass đi cùng trống cái.' },
    { type: 'text', md: `**Khoảng lặng cũng là nốt**

Bass không cần vang liên tục. Chừa một khe trống trước tiếng trống lẫy, tiếng "chát" sẽ nổi hẳn lên. Bấm vào nốt rồi bấm **Ngắn bớt** để thử.

**Muốn bass hay hơn**

Khi đã chắc hai quy tắc trên, thêm một trong ba thứ sau, mỗi lần chỉ một:` },
    { type: 'table', head: ['Thêm gì', 'Cách làm', 'Nghe như'], rows: [
      ['Quãng tám', 'Một nốt cùng tên nhưng cao hơn 12 hàng, dài 1/8', 'Nảy, disco, funk'],
      ['Nốt năm', 'Nốt cao hơn nốt gốc 7 hàng, vẫn nằm trên hàng cam', 'Đi lại, bolero, acoustic'],
      ['Nốt dẫn', 'Ô lưới cuối của ô nhịp: một nốt sát ngay dưới hoặc trên nốt gốc kế tiếp', 'Kéo người nghe sang hợp âm sau'],
    ] },
    { type: 'clips', items: [
      { label: 'Chỉ nốt gốc', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 62 }], ['bass', 'bass', 'giu', { vol: 72 }], ['chord', 'piano', 'giu', { vol: 50 }]] },
      { label: 'Bám trống cái', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 62 }], ['bass', 'bass', 'pop', { vol: 72 }], ['chord', 'piano', 'giu', { vol: 50 }]] },
    ] },
    { type: 'text', md: `**Chọn tiếng bass**

- **Bass điện**: hợp hầu hết mọi bài.
- **Bass đứng**: ấm, mộc. Lo-fi, jazz, acoustic.
- **Bass 808**: rất trầm và ngân dài. Trap, hip hop. Dùng cái này thì đặt nốt dài hơn.
- **Bass điện tử**: dày, sáng. Nhạc nhảy, V-pop.` },
  ],
  quiz: [
    chon('Hợp âm là F thì bass nên chơi nốt nào trước tiên?', ['F', 'A', 'G', 'Nốt nào cũng được'], 'Nốt gốc trùng tên hợp âm.'),
    chon('Bass nên rơi cùng lúc với tiếng nào?', ['Trống cái', 'Chập', 'Crash', 'Sáo'], 'Hai tiếng trầm khớp nhau thì beat chắc.'),
    chon('Phần trầm nghe lùng bùng thì kiểm tra gì trước?', ['Bass và trống cái có khớp nhau không', 'Tên bài', 'Số đoạn', 'Tiếng chập'], 'Lệch nhau là lỗi hay gặp nhất.'),
    chon('A1 và A2 khác nhau thế nào?', ['Cùng tên nốt, A2 cao hơn', 'A2 trầm hơn', 'Hai nốt khác tên', 'A2 to hơn'], 'Số càng lớn càng cao.'),
    chon('Chừa khoảng lặng trước trống lẫy để làm gì?', ['Để tiếng trống lẫy nổi lên', 'Để bài ngắn lại', 'Vì bass hết nốt', 'Để đổi tông'], 'Lặng đúng chỗ làm tiếng sau mạnh hơn.'),
  ],
};
export default lesson;
