// Bậc 3, bài 1: phách, các hình nốt từ tròn đến móc kép, cách đếm.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'hinh-not', title: 'Hình nốt: ngân dài hay ngắn', minutes: 10,
  summary: 'Nốt tròn, trắng, đen, móc đơn, móc kép. Mỗi hình bằng một nửa hình trước.',
  blocks: [
    van(`Khi nghe nhạc, chân bạn tự nhiên gõ đều đều. Mỗi lần gõ là một **phách**. Phách đều như tiếng tích tắc của đồng hồ, chỉ nhanh hay chậm tùy bài.

Độ dài của nốt được đo bằng phách: nốt này ngân 1 phách, nốt kia ngân 2 phách.`, 'Đo thời gian bằng phách'),
    van(`**Vị trí** của nốt cho biết cao hay thấp. **Hình dạng** của nốt cho biết dài hay ngắn. Một nốt có thể gồm ba phần: **đầu nốt** (rỗng hoặc đặc), **đuôi nốt** (gạch dọc) và **móc** (dấu cong ở ngọn đuôi). Càng nhiều chi tiết thì nốt càng ngắn.`, 'Hình dạng cho biết độ dài'),
    bang(['Tên', 'Hình', 'Số phách (nốt đen = 1)'], [['Nốt tròn', 'đầu rỗng, không đuôi', 4], ['Nốt trắng', 'đầu rỗng, có đuôi', 2], ['Nốt đen', 'đầu đặc, có đuôi', 1], ['Nốt móc đơn', 'đầu đặc, 1 móc', '1/2'], ['Nốt móc kép', 'đầu đặc, 2 móc', '1/4']]),
    nhac([
      ['1 nốt tròn', { v: 'B4:1=1–2–3–4 |', time: '4/4', click: true }],
      ['2 nốt trắng', { v: 'B4:2=1–2 B4:2=3–4 |', time: '4/4', click: true }],
      ['4 nốt đen', { v: 'B4=1 B4=2 B4=3 B4=4 |', time: '4/4', click: true }],
      ['8 nốt móc đơn', { v: 'B4:8=1 B4:8=và B4:8=2 B4:8=và B4:8=3 B4:8=và B4:8=4 B4:8=và |', time: '4/4', click: true }],
      ['16 nốt móc kép', { v: 'B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 B4:16 |', time: '4/4', click: true, bpm: 72 }],
    ], 'Cả năm dòng đều dài đúng 4 phách. Tiếng "tạch" là phách, đều nhau từ đầu tới cuối.'),
    hinh('Nốt tròn là cả cái bánh. Cắt đôi được 2 nốt trắng, cắt tiếp được 4 nốt đen, rồi 8 móc đơn, 16 móc kép. Cái bánh không to ra, chỉ là chia nhỏ hơn.'),
    nho('Mỗi bậc **chia đôi**: tròn 4, trắng 2, đen 1, móc đơn nửa, móc kép một phần tư.'),
    van(`Hai, ba, bốn nốt móc đứng cạnh nhau trong cùng một phách thường được **nối bằng một thanh ngang** thay cho móc rời. Một thanh là móc đơn, hai thanh là móc kép. Cách viết khác nhau nhưng độ dài không đổi, chỉ giúp mắt nhìn ra từng phách.`, 'Móc rời và thanh nối'),
    nhac([['Móc rời (khi đứng một mình)', { v: 'A4:8 r:8 A4:8 r:8' }], ['Nối nhau', { v: 'A4:8 A4:8 A4:16 A4:16 A4:16 A4:16 A4:8 A4:16 A4:16' }]]),
    van(`- **Nốt đen**: đếm "một, hai, ba, bốn".
- **Móc đơn**: chèn chữ "và": "một và hai và ba và bốn và".
- **Móc kép**: bốn âm đều nhau trong một phách, ví dụ "ta ka đi mi".`, 'Cách đếm thành tiếng'),
    nhac([['Kìa con bướm vàng', { v: 'C4=Kìa D4=con E4=bướm C4=vàng | C4=kìa D4=con E4=bướm C4=vàng | E4=xòe F4=đôi G4:2=cánh | E4=xòe F4=đôi G4:2=cánh |.', time: '4/4', bpm: 110 }]], 'Bài này chỉ dùng nốt đen và nốt trắng. Chữ "cánh" ngân gấp đôi các chữ khác.'),
    nham('Đuôi nốt quay lên hay quay xuống **không đổi** gì về độ dài hay cao độ. Nốt từ dòng 3 trở lên thường quay đuôi xuống, nốt thấp hơn quay lên, chỉ để gọn khuông.'),
    lam('Gõ chân đều, miệng đọc "ta" theo từng dòng ở trên. Khó nhất là giữ chân **không nhanh lên** khi chuyển sang móc đơn.'),
  ],
  brief: [
    nhac([['Tròn 4', { v: 'B4:1' }], ['Trắng 2', { v: 'B4:2' }], ['Đen 1', { v: 'B4:4' }], ['Móc đơn 1/2', { v: 'B4:8' }], ['Móc kép 1/4', { v: 'B4:16' }]]),
    van('- Mỗi hình bằng nửa hình trước. Số phách ở trên tính theo nốt đen = 1 phách.\n- Thanh nối ngang thay cho móc: 1 thanh là móc đơn, 2 thanh là móc kép.\n- Hướng đuôi không ảnh hưởng gì.'),
  ],
  quiz: [
    chon('Nốt này ngân mấy phách (nốt đen = 1 phách)?', ['2 phách', '1 phách', '4 phách', 'Nửa phách'], 'Đầu rỗng, có đuôi là nốt trắng: 2 phách.', { score: { v: 'B4:2' } }),
    chon('Đây là nốt gì?', ['Nốt móc đơn', 'Nốt đen', 'Nốt móc kép', 'Nốt trắng'], 'Đầu đặc, đuôi có một móc.', { score: { v: 'A4:8' } }),
    chon('Một nốt tròn bằng mấy nốt đen?', ['4', '2', '8', '1'], 'Tròn = 2 trắng = 4 đen.'),
    chon('Một phách nốt đen chứa được mấy nốt móc kép?', ['4', '2', '8', '3'], 'Đen = 2 móc đơn = 4 móc kép.'),
    chon('Nhóm này dài tổng cộng mấy phách?', ['1 phách', '2 phách', 'Nửa phách', '3 phách'], 'Móc đơn 1/2 + hai móc kép 1/4 + 1/4 = 1 phách.', { score: { v: 'A4:8 A4:16 A4:16' } }),
    chon('Nốt B có đuôi quay xuống, nốt A có đuôi quay lên. Điều đó cho biết gì?', ['Không gì cả, chỉ là cách trình bày', 'B ngân dài hơn', 'B hát nhỏ hơn', 'A cao hơn B'], 'Hướng đuôi chỉ để bản nhạc gọn.'),
    chon('Nghe đoạn này. Mỗi phách có mấy nốt?', ['2 nốt (móc đơn)', '1 nốt (nốt đen)', '4 nốt (móc kép)'], 'Giữa hai tiếng gõ có hai nốt: móc đơn.', { score: { v: 'G4:8 G4:8 A4:8 A4:8 B4:8 B4:8 A4:8 A4:8 |', time: '4/4', click: true, bpm: 80 } }),
  ],
  more: [['/hoc-nhac/nhac-li/nhip', 'Sổ tay: trường độ, nhịp và tempo'], ['/nhac-cu/piano/nhip', 'Khóa Piano: trường độ và giữ nhịp']],
};
export default lesson;
