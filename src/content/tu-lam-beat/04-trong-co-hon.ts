// Tự làm beat bài 4: thêm tiếng lệch phách, mạnh nhẹ, lặp ra cả đoạn, dồn trống.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'trong-co-hon', title: 'Cho trống bớt cứng', summary: 'Một tiếng lệch phách, gõ mạnh nhẹ khác nhau, lặp ra cả đoạn và câu dồn trống.', minutes: 12,
  blocks: [
    { type: 'text', md: `Nhịp ở bài 3 đúng nhưng cứng như máy khâu. Có bốn cách rẻ tiền làm nó có sức sống. Làm theo thứ tự, mỗi cách chỉ tốn vài lần bấm.

**Cách 1: một tiếng trống cái lệch phách**

Thêm trống cái ở **ô 11**, ngay sau phách 3. Nó không rơi đúng lúc chân bạn gõ xuống, nên người bạn muốn nhún để bù vào. Tên gọi là **đảo phách**.` },
    { type: 'board', song: 'kick-lech', kind: 'drum', bars: 1, caption: 'Chỉ thêm một ô ở hàng Trống cái. So với bản ở bài 3 xem khác thế nào.' },
    { type: 'practice', step: 'kick-lech', text: 'Thêm tiếng trống cái lệch phách.' },
    { type: 'text', md: `**Cách 2: mạnh nhẹ khác nhau**

Người đánh trống thật không gõ mọi tiếng to bằng nhau. Chập thường **mạnh, nhẹ, mạnh, nhẹ**. Trên bảng, ô càng đậm là gõ càng mạnh.

Cách làm: bấm bỏ các tiếng chập ở ô 3, 7, 11, 15, chọn **Nhẹ**, rồi bấm đặt lại đúng bốn ô đó. Nghe hai lưới dưới để thấy khác biệt.` },
    { type: 'grid', bpm: 90, kit: 'trong-that', rows: [['hat', 'x.x.x.x.x.x.x.x.'], ['snare', '....X.......X...'], ['kick', 'X.......X.x.....']], caption: 'Chập đều tăm tắp, nghe như máy.' },
    { type: 'grid', bpm: 90, kit: 'trong-that', rows: [['hat', 'x.-.x.-.x.-.x.-.'], ['snare', '....X..-....X...'], ['kick', 'X.......X.o.....']], caption: 'Chập mạnh nhẹ xen kẽ, thêm một tiếng trống lẫy rất nhẹ ở ô 8. Nghe như có người chơi.' },
    { type: 'text', md: `**Cách 3: lặp ra cả đoạn**

Đoạn của mình dài 4 ô nhịp, mới xong ô 1. Không cần bấm lại 39 lần. Phía trên bảng có ô chọn **Lặp nốt**, chọn **Ô 1 ra cả đoạn**. Web chép ô 1 sang ô 2, 3, 4.

Lưu ý: lệnh này **thay** những gì đang có ở các ô sau. Vì vậy hãy làm ô 1 cho ưng rồi mới lặp. Lỡ lặp sớm thì bấm hoàn tác.` },
    { type: 'practice', step: 'lap-trong', text: 'Lặp ô 1 ra bốn ô nhịp.' },
    { type: 'text', md: `**Cách 4: dồn trống ở cuối**

Bốn ô giống hệt nhau thì người nghe không biết khi nào vòng lặp quay lại. Đặt thêm vài tiếng trống lẫy ở **cuối ô 4** để báo trước. Câu này gọi là **dồn trống** (fill).

Kéo bảng sang phải tới ô nhịp 4, ở hàng Trống lẫy bấm thêm ô 14 và 15 của ô nhịp đó, ngay sau tiếng ở phách 4. Ba tiếng liền nhau "tà tà tà" rồi vào lại phách 1.` },
    { type: 'board', song: 'don-trong', kind: 'drum', caption: 'Kéo ngang để xem cuối ô 4. Nghe hai vòng để cảm được chỗ quay lại.' },
    { type: 'practice', step: 'don-trong', text: 'Đặt câu dồn trống ở cuối ô 4.' },
    { type: 'text', md: `**Nút Rền**

Cạnh Mạnh, Vừa, Nhẹ còn có **Rền 2, Rền 3, Rền 4**: gõ dồn 2, 3, 4 tiếng trong **một** ô lưới. Dùng cho hàng chập trong nhạc trap. Bài 11 sẽ dùng tới.

**Đổi bộ trống**

Cùng những ô đó, đổi tiếng là đổi cả thể loại. Ở ô **Nhạc cụ** phía trên bảng, thử **Trống 808** (hip hop, trap), **Trống dance** (pop, nhạc nhảy), **Trống lo-fi** (thư giãn), **Trống chổi** (nhẹ, jazz). Nốt bạn đặt vẫn giữ nguyên.

**Đừng nhồi**

Người mới hay thêm mãi. Mẹo kiểm tra: tắt đi một tiếng, nếu nghe không thấy thiếu thì bỏ hẳn.` },
  ],
  quiz: [
    chon('Đảo phách là gì?', ['Đặt tiếng trống không rơi đúng phách', 'Đảo ngược bài hát', 'Tăng tốc độ', 'Gõ mọi tiếng to bằng nhau'], 'Nó làm người nghe muốn nhún.'),
    chon('Nên lặp ô 1 ra cả đoạn lúc nào?', ['Khi ô 1 đã ưng', 'Ngay khi đặt tiếng đầu tiên', 'Sau khi làm xong ô 4', 'Không bao giờ'], 'Lặp sẽ thay những gì có ở các ô sau.'),
    chon('Câu dồn trống để làm gì?', ['Báo cho người nghe biết sắp sang vòng mới hoặc đoạn mới', 'Làm bài dài hơn', 'Thay cho bass', 'Để tắt nhạc'], 'Thường nằm ở ô nhịp cuối của đoạn.'),
    chon('Chập gõ mạnh nhẹ xen kẽ thì nghe thế nào?', ['Giống người thật chơi hơn', 'Sai nhịp', 'Nhanh gấp đôi', 'Nhỏ hơn cả bài'], 'Người thật không gõ mọi tiếng to bằng nhau.'),
    chon('Muốn nhịp trống nghe ra chất trap mà không sửa nốt thì thử gì trước?', ['Đổi sang Trống 808', 'Thêm sáo', 'Đổi tông', 'Xóa trống lẫy'], 'Đổi tiếng thì nốt vẫn giữ nguyên.'),
  ],
};
export default lesson;
