// Tự làm beat bài 3: đặt trống cái, trống lẫy, chập cho một ô nhịp.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'trong-dau-tien', title: 'Đặt nhịp trống đầu tiên', summary: 'Ba tiếng trống, 12 lần bấm, và bạn có một nhịp trống chạy được.', minutes: 12,
  blocks: [
    { type: 'text', md: `Bắt đầu bằng trống vì mọi thứ khác bám vào nó. Bài này chỉ làm **một ô nhịp**, gồm ba tiếng:

- **Trống cái** (tiếng Anh là kick): tiếng "bùm" trầm, chân đạp.
- **Trống lẫy** (snare): tiếng "chát" đanh, chỗ khán giả vỗ tay.
- **Chập đóng** (hi-hat): tiếng "xì" ngắn chạy đều phía trên.` },
    { type: 'text', md: `**Bước 1: thêm bộ trống**

Ở trang trống, thẻ **Nhạc cụ** đang hỏi bạn muốn thêm gì. Bấm **+ Trống**. Bộ **Trống thật** hiện ra và bảng nốt mở sẵn bên dưới. Lúc này bấm nghe chưa có tiếng gì, vì bảng còn trống trơn.` },
    { type: 'practice', step: 'them-trong', text: 'Thêm bộ trống vào trang trống.' },
    { type: 'text', md: `**Bước 2: trống cái ở phách 1 và 3**

Ở hàng **Trống cái**, bấm ô 1 và ô 9. Cách tìm ô 9: nhìn vạch vừa thứ ba (tính cả vạch đầu tiên), bấm ô ngay sau nó.

Hai tiếng này là hai chân của beat. Nghe chỉ thấy "bùm ... bùm ...", đúng rồi, cứ đi tiếp.` },
    { type: 'board', song: 'kick', kind: 'drum', bars: 1 },
    { type: 'practice', step: 'kick', text: 'Đặt hai tiếng trống cái. Web vẽ khung nét đứt ở đúng chỗ cần bấm.' },
    { type: 'text', md: `**Bước 3: trống lẫy ở phách 2 và 4**

Ở hàng **Trống lẫy**, bấm ô 5 và ô 13. Giờ nghe thành "bùm, chát, bùm, chát". Đây là khung xương của gần như mọi bài pop, rock, hip hop bạn từng nghe.` },
    { type: 'board', song: 'snare', kind: 'drum', bars: 1 },
    { type: 'practice', step: 'snare', text: 'Đặt hai tiếng trống lẫy.' },
    { type: 'text', md: `**Bước 4: chập chạy đều**

Ở hàng **Chập đóng**, bấm cách một ô: 1, 3, 5, 7, 9, 11, 13, 15. Tổng cộng tám tiếng. Trước khi bấm hãy chọn **Vừa** ở hàng nút phía trên bảng, vì chập nên nhỏ hơn trống cái và trống lẫy.

Đừng tắt nhạc. Cứ để đoạn chạy lặp rồi bấm từng ô, bạn sẽ nghe nhịp dần đầy lên.` },
    { type: 'board', song: 'hat', kind: 'drum', bars: 1, caption: 'Nhịp trống hoàn chỉnh đầu tiên của bạn: 2 trống cái, 2 trống lẫy, 8 chập.' },
    { type: 'practice', step: 'hat', text: 'Đặt tám tiếng chập.' },
    { type: 'text', md: `**Nghe thử vài cách khác**

Bấm sửa ngay ở lưới dưới. Mỗi lần chỉ đổi **một thứ** rồi nghe, đó là cách tai học nhanh nhất:

- Bỏ bớt chập, chỉ để ở ô 1, 5, 9, 13. Nhịp nghe thong thả hơn.
- Điền chập vào tất cả 16 ô. Nhịp nghe gấp gáp dù tốc độ không đổi.
- Dời tiếng trống cái ở ô 9 sang ô 11. Nhịp bắt đầu lắc lư.` },
    { type: 'grid', bpm: 90, kit: 'trong-that', rows: [['hat', 'o.o.o.o.o.o.o.o.'], ['snare', '....x.......x...'], ['kick', 'X.......X.......']] },
    { type: 'text', md: `**Không nghe thấy gì?**

- Kiểm tra công tắc bên trái tên nhạc cụ có đang bật không.
- Nút **M** (tắt tiếng) có đang sáng không.
- Lần đầu dùng một nhạc cụ, web phải tải tiếng về, đợi vài giây.
- iPhone đang gạt nút im lặng thì tắt chế độ đó đi.` },
  ],
  quiz: [
    chon('Trống lẫy trong nhịp cơ bản nằm ở đâu?', ['Phách 2 và 4', 'Phách 1 và 3', 'Mọi phách', 'Chỉ phách 1'], 'Chỗ khán giả vỗ tay.'),
    chon('Phách 2 và 4 là ô lưới thứ mấy?', ['5 và 13', '2 và 4', '1 và 9', '3 và 7'], 'Mỗi phách cách nhau 4 ô.'),
    chon('Vì sao đặt chập nhỏ hơn trống cái và trống lẫy?', ['Chập chỉ giữ nhịp đều, to quá sẽ chói', 'Vì web không cho to', 'Vì chập hỏng', 'Để nhịp nhanh hơn'], 'Chọn Vừa hoặc Nhẹ trước khi bấm.'),
    chon('Điền chập vào cả 16 ô thì nghe ra sao?', ['Gấp gáp hơn dù BPM không đổi', 'Chậm lại', 'Không khác gì', 'BPM tăng gấp đôi'], 'Nhiều tiếng hơn trong cùng thời gian nên tai thấy nhanh.'),
    chon('Muốn bỏ một tiếng trống đã đặt thì làm gì?', ['Bấm lại ô đó', 'Xóa cả bộ trống', 'Giảm BPM', 'Bấm Cả bài'], 'Bấm một lần để thêm, bấm lần nữa để bỏ.'),
  ],
};
export default lesson;
