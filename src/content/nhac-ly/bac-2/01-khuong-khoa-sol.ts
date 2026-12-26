// Bậc 2, bài 1: khuông năm dòng, dòng và khe, dòng kẻ phụ, khóa Sol.
import type { Lesson } from '../types';
import { chon, hinh, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'khuong-khoa-sol', title: 'Khuông nhạc và khóa Sol', minutes: 10,
  summary: 'Năm dòng, bốn khe, dòng kẻ phụ. Khóa quan trọng nhất với người hát.',
  blocks: [
    van(`**Khuông nhạc** gồm **5 dòng kẻ** song song, giữa chúng là **4 khe**. Dòng và khe đều đếm **từ dưới lên**: dòng 1 ở dưới cùng, dòng 5 ở trên cùng.

Nốt nhạc được đặt **trên dòng** (dòng kẻ xuyên qua giữa nốt) hoặc **trong khe** (nốt nằm lọt giữa hai dòng). Nốt càng ở trên cao thì hát càng cao.`, 'Năm dòng, bốn khe'),
    hinh('Khuông nhạc như một cái thang đặt nghiêng để nhìn. Mỗi dòng, mỗi khe là một chỗ đặt chân. Bước từ dòng sang khe kế bên là sang nốt kế tiếp: Đô sang Rê, Rê sang Mi.'),
    nhac([['Nghe từng nốt đi lên', { v: 'E4 F4 G4 A4 B4 C5 D5 E5 F5', heads: true, names: true, bpm: 120 }]], 'Đi từng bậc: dòng 1, khe 1, dòng 2, khe 2... Bấm vào từng nốt để nghe.'),
    van(`Chỉ có 5 dòng thì chưa biết nốt nào là nốt nào. Cần một **khóa nhạc** ở đầu khuông để làm mốc.

**Khóa Sol** có vòng xoắn ôm quanh **dòng 2**. Nó nói rằng: nốt nằm trên dòng 2 là **Sol** (G4). Biết Sol rồi thì đếm lên, đếm xuống ra mọi nốt khác.

Hầu hết bài hát, giai điệu, sáo, violin, guitar đều viết ở khóa Sol. Nếu chỉ học một khóa, hãy học khóa này.`, 'Khóa Sol là cái mốc'),
    nhac([['Nghe nốt Sol', { v: 'G4=Sol', heads: true }]], 'Vòng xoắn của khóa Sol ôm đúng dòng có nốt Sol.'),
    van(`Đếm từng nốt từ Sol thì chậm. Tách riêng dòng và khe sẽ dễ thuộc hơn.`, 'Thuộc nốt trên dòng và trong khe'),
    nhac([['Trên dòng', { v: 'E4 G4 B4 D5 F5', heads: true, names: true }], ['Trong khe', { v: 'F4 A4 C5 E5', heads: true, names: true }]]),
    nho('Trên dòng, từ dưới lên: **Mi Sol Si Rê Fa**. Trong khe: **Fa La Đô Mi**, chữ cái ghép thành F-A-C-E, tiếng Anh là "khuôn mặt".'),
    van(`Khi nốt thấp hơn hoặc cao hơn khuông, người ta vẽ thêm những đoạn kẻ ngắn gọi là **dòng kẻ phụ**, vừa đủ cho nốt đó.

**Đô giữa (C4)** nằm trên một dòng kẻ phụ ngay dưới khuông. Rê nằm sát dưới dòng 1, không cần kẻ phụ. Phía trên khuông, Sol cao nằm sát trên dòng 5, La cao có một dòng kẻ phụ.`, 'Ra ngoài khuông: dòng kẻ phụ'),
    nhac([['Phía dưới', { v: 'C4 D4 E4', heads: true, names: true }], ['Phía trên', { v: 'F5 G5 A5', heads: true, names: true }]]),
    nham('Bài hát cho giọng nam cũng thường viết ở khóa Sol, nhưng nam hát **thấp hơn một quãng tám** so với nốt ghi. Nhìn thấy C5 thì nam thường hát C4. Có bản ghi số 8 nhỏ dưới khóa Sol để nhắc điều này.'),
    lam('Lấy một bản nhạc bất kỳ, chỉ tay vào từng nốt của câu đầu và đọc tên. Chưa cần đúng nhịp, chỉ cần đúng tên.'),
  ],
  brief: [
    nhac([['Trên dòng', { v: 'E4 G4 B4 D5 F5', heads: true, names: true }], ['Trong khe', { v: 'F4 A4 C5 E5', heads: true, names: true }], ['Dòng kẻ phụ', { v: 'C4 D4 G5 A5', heads: true, names: true }]]),
    van('- Đếm dòng và khe từ dưới lên. Dòng sang khe kế bên là một bậc tên nốt.\n- Khóa Sol: dòng 2 là **G4**. Đô giữa ở dòng kẻ phụ thứ nhất bên dưới.\n- Giọng nam đọc khóa Sol thường hát thấp hơn một quãng tám.'),
  ],
  quiz: [
    chon('Dòng số 1 của khuông nhạc nằm ở đâu?', ['Dưới cùng', 'Trên cùng', 'Ở giữa', 'Tùy khóa nhạc'], 'Dòng và khe luôn đếm từ dưới lên.'),
    chon('Khóa Sol cho biết điều gì?', ['Nốt trên dòng 2 là Sol', 'Nốt trên dòng 1 là Sol', 'Bài hát ở giọng Sol', 'Bài phải hát to'], 'Vòng xoắn ôm dòng 2, đánh dấu nốt Sol.'),
    chon('Đây là nốt gì?', ['Si', 'La', 'Đô', 'Sol'], 'Dòng 3 của khóa Sol: Mi, Sol, Si.', { score: { v: 'B4', heads: true } }),
    chon('Đây là nốt gì?', ['Đô', 'Rê', 'Mi', 'La'], 'Đô giữa nằm trên dòng kẻ phụ thứ nhất dưới khuông.', { score: { v: 'C4', heads: true } }),
    chon('Đây là nốt gì?', ['La', 'Fa', 'Đô', 'Sol'], 'Khe 2: Fa, La, Đô, Mi.', { score: { v: 'A4', heads: true } }),
    chon('Đây là nốt gì?', ['Rê', 'Đô', 'Mi', 'Si'], 'Dòng 4: Mi, Sol, Si, Rê, Fa.', { score: { v: 'D5', heads: true } }),
    chon('Từ một dòng sang khe ngay trên nó là đi mấy tên nốt?', ['Một tên, ví dụ Sol lên La', 'Hai tên, ví dụ Sol lên Si', 'Luôn đúng một cung', 'Một quãng tám'], 'Đi một tên nốt. Khoảng cách có thể là nửa cung hoặc một cung, tùy cặp nốt.'),
  ],
  more: [['/hoc-nhac/nhac-li/khuong', 'Sổ tay: đọc khuông nhạc và piano roll'], ['/nhac-cu/piano/doc-not', 'Khóa Piano: đọc nốt trên khuông nhạc']],
};
export default lesson;
