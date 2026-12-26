// Bậc 1, bài 2: bảy tên nốt, tên chữ cái, phím đàn và quãng tám. Giữ mã 'not-nhac' của bài cũ để không mất tiến độ.
import type { Lesson } from '../types';
import { bam, bang, chon, dan, hinh, lam, nghe, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'not-nhac', title: 'Bảy tên nốt và phím đàn', minutes: 9,
  summary: 'Đô Rê Mi Fa Sol La Si, tên chữ cái C D E F G A B, tìm nốt trên đàn, quãng tám.',
  blocks: [
    van(`Âm nhạc có rất nhiều độ cao, nhưng chỉ cần **7 tên** để gọi: **Đô, Rê, Mi, Fa, Sol, La, Si**. Đọc theo thứ tự này là đi từ thấp lên cao. Hết Si thì quay lại Đô, nhưng là một Đô cao hơn.`, 'Chỉ có bảy tên'),
    nghe([['Đi lên: Đô Rê Mi Fa Sol La Si Đô', [60, 62, 64, 65, 67, 69, 71, 72], 0.45], ['Đi xuống: Đô Si La Sol Fa Mi Rê Đô', [72, 71, 69, 67, 65, 64, 62, 60], 0.45]]),
    hinh('Giống bảy ngày trong tuần: hết Chủ nhật lại tới thứ Hai, vẫn tên cũ nhưng sang tuần mới.'),
    van(`Trong hợp âm, phần mềm làm nhạc và app karaoke, bảy nốt được viết bằng chữ cái. Bạn cần thuộc cả hai cách gọi.`, 'Tên bằng chữ cái'),
    bang(['Tên', 'Chữ cái'], [['Đô', 'C'], ['Rê', 'D'], ['Mi', 'E'], ['Fa', 'F'], ['Sol', 'G'], ['La', 'A'], ['Si', 'B']]),
    nho('Bảng chữ cái bắt đầu từ **La = A**. Đếm tiếp: A La, B Si, C Đô, D Rê, E Mi, F Fa, G Sol. Fa và F cùng chữ đầu nên dễ nhớ nhất.'),
    nham('Si là **B**, không phải S. Trong vài sách kiểu Đức, Si lại viết là H còn B là Si giáng. Web này và hầu hết bài hát ở Việt Nam dùng B là Si.'),
    van(`Bảy nốt nằm trên các **phím trắng**. Phím đen xếp thành nhóm 2 phím và nhóm 3 phím xen kẽ, đây là cột mốc để bạn tìm nốt:

- **Đô**: phím trắng ngay bên trái nhóm **2** phím đen.
- **Fa**: phím trắng ngay bên trái nhóm **3** phím đen.
- Từ hai mốc này, đếm sang phải là ra các nốt còn lại.`, 'Tìm nốt trên đàn'),
    dan(60, 83, [60, 72, 65, 77], 'Các phím sáng là Đô và Fa, lặp lại ở hai chỗ. Bấm thử, nhìn nhóm phím đen bên phải nó.'),
    van(`Khoảng cách từ một nốt tới nốt cùng tên kế tiếp là một **quãng tám**. Nốt trên rung nhanh gấp đúng **2 lần** nốt dưới, nên hai nốt nghe rất hợp, gần như một.

Để biết đang nói Đô nào, người ta thêm số sau chữ cái: **C4** là Đô giữa đàn piano, **C5** cao hơn một quãng tám, **C3** thấp hơn một quãng tám. Số đổi tại nốt Đô: sau B4 là C5.`, 'Quãng tám và con số sau tên nốt'),
    nghe([['C3', [48]], ['C4', [60]], ['C5', [72]], ['C4 và C5 cùng lúc', [[60, 72]]]], 'Ba nốt cùng tên Đô. Nghe hai nốt chồng lên nhau hòa vào một.'),
    hinh('Khi nam và nữ cùng hát một câu, thường hai người đang hát cách nhau một quãng tám mà vẫn nghe là cùng giai điệu.'),
    lam('Che màn hình lại, đọc xuôi rồi đọc ngược bảy tên nốt. Đọc ngược trôi chảy thì sau này đọc khuông nhạc nhanh hơn nhiều.'),
  ],
  brief: [
    bang(['Đô', 'Rê', 'Mi', 'Fa', 'Sol', 'La', 'Si'], [['C', 'D', 'E', 'F', 'G', 'A', 'B']]),
    dan(60, 71, [60, 65], 'Đô ở bên trái nhóm 2 phím đen, Fa ở bên trái nhóm 3 phím đen.'),
    van('- Quãng tám: cùng tên, tần số gấp đôi.\n- C4 là Đô giữa. Số đổi tại nốt Đô: B4 rồi tới C5.\n- B là Si (kiểu Đức viết Si là H).'),
  ],
  quiz: [
    chon('Nốt Sol viết bằng chữ cái nào?', ['G', 'S', 'F', 'A'], 'La là A, lùi một chữ là G, tức Sol.'),
    chon('Chữ cái B là nốt nào?', ['Si', 'La', 'Đô', 'Rê'], 'A La, B Si, C Đô.'),
    bam('Bấm nốt Fa trên đàn.', [5], 'Fa là phím trắng ngay bên trái nhóm 3 phím đen.'),
    bam('Bấm nốt La trên đàn.', [9], 'Từ Fa đếm lên: Fa, Sol, La.'),
    chon('Nốt nào đứng ngay trên Si?', ['Đô', 'La', 'Rê', 'Không còn nốt nào'], 'Hết Si thì quay lại Đô, cao hơn một quãng tám.'),
    chon('C5 so với C4 thì thế nào?', ['Cao hơn một quãng tám', 'Thấp hơn một quãng tám', 'Cao hơn năm quãng tám', 'Là hai nốt khác tên'], 'Cùng tên Đô, số lớn hơn một là cao hơn một quãng tám.'),
    chon('Nghe hai nốt. Chúng có cùng tên không?', ['Cùng tên, cách một quãng tám', 'Khác tên'], 'Đó là La 3 và La 4: nghe "giống nhau", một thấp một cao.', { play: [57, 69], gap: 0.8 }),
  ],
  more: [['/hoc-nhac/nhac-li/notnhac', 'Sổ tay: tên nốt và bàn phím đàn'], ['/dan', 'Luyện tập: đoán nốt'], ['/nhac-cu/piano', 'Khóa Piano']],
};
export default lesson;
