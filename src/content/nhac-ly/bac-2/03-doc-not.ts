// Bậc 2, bài 3: cách đọc nhanh bằng nốt mốc, dấu hóa trên khuông và phần luyện đọc.
import type { Lesson } from '../types';
import { chon, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'doc-not', title: 'Luyện đọc nốt nhanh', minutes: 12,
  summary: 'Nốt mốc, nhìn khoảng cách thay vì đếm, dấu hóa trên khuông, luyện với nốt ngẫu nhiên.',
  blocks: [
    van(`Người mới hay đếm từ dòng 1 lên mỗi khi gặp một nốt, nên đọc rất chậm. Thay vào đó, hãy thuộc lòng **ba nốt mốc**, nhìn là biết ngay. Nốt khác thì đếm từ mốc gần nhất, nhiều nhất hai, ba bước.`, 'Cách 1: dùng nốt mốc'),
    nhac([['Ba mốc của khóa Sol', { v: 'C4=Đô_giữa G4=Sol C5=Đô_cao', heads: true }], ['Ba mốc của khóa Fa', { v: 'C3=Đô_thấp F3=Fa C4=Đô_giữa', clef: 'fa', heads: true }]]),
    van(`Khi đã biết nốt đầu tiên, đừng đọc lại từng nốt từ đầu. Hãy nhìn nốt sau **so với nốt trước**:

- **Dòng sang khe kế bên** (hoặc ngược lại): lên hoặc xuống 1 tên nốt.
- **Dòng sang dòng kế bên**, khe sang khe kế bên: nhảy qua 1 tên nốt.
- **Đứng yên**: hát lại nốt cũ.`, 'Cách 2: nhìn khoảng cách'),
    nhac([['Đi liền bậc', { v: 'G4 A4 B4 A4 G4', heads: true, names: true }], ['Nhảy dòng sang dòng', { v: 'E4 G4 B4 G4 E4', heads: true, names: true }]]),
    van(`Dấu ♯, ♭, ♮ đặt **ngay trước** nốt, cùng độ cao với nốt đó. Dấu gặp giữa bài như vậy gọi là **dấu hóa bất thường**, theo hai quy tắc:

- Có hiệu lực cho mọi nốt **cùng dòng hoặc cùng khe** đứng sau nó, tới **hết ô nhịp** (hai vạch dọc kế tiếp nhau là một ô nhịp, học kỹ ở bậc 4).
- Muốn hủy sớm thì dùng dấu hoàn ♮.`, 'Dấu hóa trên khuông'),
    nhac([['Nghe', { v: 'F#4=Fa♯ G4=Sol F#4=vẫn_Fa♯ | F4=Fa G4=Sol F#4=Fa♯ F4=Fa |', heads: true }]], 'Ô đầu: dấu thăng chỉ ghi một lần nhưng Fa thứ hai vẫn là Fa♯. Sang ô mới thì hết hiệu lực. Cuối ô hai có dấu hoàn để về Fa.'),
    nham('Dấu đứng ở **đầu khuông**, ngay sau khóa nhạc, thì khác: nó có hiệu lực cho cả bài. Đó là hóa biểu, bạn sẽ học ở bậc 6.'),
    nho('Đọc to tên nốt mỗi ngày 5 phút, đều đặn, tốt hơn một buổi 1 tiếng rồi nghỉ cả tuần.'),
    van('Bấm tên của nốt đang hiện. Mục tiêu đầu tiên: đúng 10 nốt liên tiếp ở khóa Sol.', 'Luyện đọc'),
    { type: 'read', clefs: ['sol', 'fa', 'alto', 'tenor'] },
    lam('Khi đã đúng 10 nốt liên tiếp, tự đặt đồng hồ một phút xem đọc được bao nhiêu nốt. Khoảng 30 nốt mỗi phút là đủ để theo kịp một bài hát chậm.'),
  ],
  brief: [
    van('- Nốt mốc khóa Sol: C4, G4, C5. Khóa Fa: C3, F3, C4. Nốt khác đếm từ mốc gần nhất.\n- Dòng sang khe là 1 bậc, dòng sang dòng là 2 bậc.\n- Dấu hóa bất thường: hiệu lực cho đúng dòng hoặc khe đó, tới hết ô nhịp.'),
    { type: 'read', clefs: ['sol', 'fa', 'alto', 'tenor'] },
  ],
  quiz: [
    chon('Hai nốt này cách nhau mấy tên nốt?', ['Nhảy qua 1 tên (Sol lên Si)', 'Liền nhau (Sol lên La)', 'Cùng một nốt', 'Nhảy qua 3 tên'], 'Dòng 2 sang dòng 3 là Sol sang Si, bỏ qua La.', { score: { v: 'G4 B4', heads: true } }),
    chon('Đây là nốt gì?', ['Đô', 'Si', 'Rê', 'La'], 'Khe 3 khóa Sol là Đô 5, một trong ba nốt mốc.', { score: { v: 'C5', heads: true } }),
    chon('Đây là nốt gì?', ['Sol', 'La', 'Mi', 'Si'], 'Khe 4 khóa Fa: La, Đô, Mi, Sol.', { score: { v: 'G3', clef: 'fa', heads: true } }),
    chon('Đây là nốt gì?', ['Si♭', 'Si', 'La♭', 'Đô♭'], 'Dòng 3 là Si, dấu giáng đứng trước nên là Si♭.', { score: { v: 'Bb4', heads: true } }),
    chon('Trong một ô nhịp, nốt Fa đầu có dấu ♯. Nốt Fa thứ hai ở cùng dòng, không ghi dấu. Hát nốt gì?', ['Fa♯', 'Fa', 'Fa♭', 'Sol♯'], 'Dấu hóa còn hiệu lực tới hết ô nhịp.'),
    chon('Đọc ba nốt này.', ['Mi Fa Sol', 'Fa Sol La', 'Rê Mi Fa', 'Mi Sol Si'], 'Bắt đầu từ dòng 1 là Mi, rồi đi liền bậc lên.', { score: { v: 'E4 F4 G4', heads: true } }),
    chon('Đọc ba nốt này.', ['Đô Mi Sol', 'Rê Fa La', 'Đô Rê Mi', 'Mi Sol Si'], 'Đô giữa, rồi dòng 1 là Mi, dòng 2 là Sol.', { score: { v: 'C4 E4 G4', heads: true } }),
  ],
  more: [['/hoc-nhac/nhac-li/khuong', 'Sổ tay: đọc khuông nhạc và piano roll']],
};
export default lesson;
