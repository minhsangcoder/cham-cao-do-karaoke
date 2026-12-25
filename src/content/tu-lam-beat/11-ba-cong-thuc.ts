// Tự làm beat bài 11: ba công thức ballad, lo-fi, trap để tự làm lại từ trang trống mà không có khung chỉ dẫn.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'ba-cong-thuc', title: 'Ba công thức làm lại từ đầu', summary: 'Ballad, lo-fi, trap: số liệu đầy đủ để bạn tự đặt trên trang trống, không còn khung chỉ dẫn.', minutes: 25,
  blocks: [
    { type: 'text', md: `Giờ bỏ khung chỉ dẫn. Chọn **một** công thức bạn thích, bấm **Mở trang trống** và tự đặt theo. Làm xong mới bấm nút mở bài mẫu để so.

Thứ tự lúc nào cũng vậy: đặt BPM, sửa bốn hợp âm ở thẻ đoạn, rồi **trống, đàn, bass, giai điệu**.

**Cách đọc**: các số trong bảng là **ô lưới** trong một ô nhịp, từ 1 đến 16.` },
    { type: 'text', md: `**Công thức 1: Ballad**

Khi mở trang trống, bấm **Màu bài, loại nhịp** và chọn **Trưởng, sáng**. Đặt 72 BPM. Hợp âm sẵn là C G Am F, giữ nguyên.` },
    { type: 'grid', bpm: 72, kit: 'trong-that', rows: [['hat', 'x.x.x.x.x.x.x.x.'], ['snare', '....X.......X...'], ['kick', 'X.......X.x.....']], caption: 'Bộ Trống thật. Làm ô 1 rồi lặp ra cả đoạn.' },
    { type: 'table', head: ['Lớp', 'Tiếng', 'Đặt thế nào'], rows: [
      ['Đàn', 'Piano', 'Cả hợp âm, dài 1/4, ở ô lưới 1, 5, 9, 13 của mọi ô nhịp'],
      ['Bass', 'Bass điện', 'Nốt gốc dài 1/2 ở ô lưới 1 và 9: C, G, A, rồi F và G ở ô nhịp cuối'],
      ['Giai điệu', 'Violin', 'Mỗi ô nhịp hai nốt: 1/4 ở ô lưới 5, 1/2 ở ô lưới 9'],
      ['Chỉnh tiếng', '', 'Vang của Violin khoảng 45, của Piano khoảng 26'],
    ] },
    { type: 'board', song: 'tay-ballad', kind: 'lead', caption: 'Giai điệu violin. Mỗi ô nhịp nghỉ một phách rồi mới vào, nghe như đang thở.' },
    { type: 'board', song: 'tay-ballad', kind: 'bass', caption: 'Bass. Nốt cuối cùng đi lên G để dẫn về C ở vòng sau.' },
    { type: 'recipe', id: 'tay-ballad', text: 'So với bài mẫu ballad đã làm xong.' },
    { type: 'text', md: `**Công thức 2: Lo-fi**

Trang trống màu **Thứ, buồn**, 78 BPM. Đổi bốn hợp âm thành **Dm7 G7 Cmaj7 Am7**: bấm vào ô hợp âm, bấm **Hợp âm khác**, chọn nốt gốc và loại. Số 7 là thêm một nốt nữa vào hợp âm, nghe mơ màng hơn.

Hai thứ tạo nên chất lo-fi nằm ở thẻ **Xong rồi**: kéo **Đung đưa** lên khoảng 55 (các ô chẵn bị trễ đi một chút, nghe lười biếng) và **Tiếng đĩa than** khoảng 45.` },
    { type: 'grid', bpm: 78, kit: 'trong-lofi', swing: 55, rows: [['hat', 'x.o.x.o.x.o.x.o.'], ['snare', '....x.......x...'], ['kick', 'X......xX.......']], caption: 'Bộ Trống lo-fi, chập xen kẽ Vừa và Nhẹ.' },
    { type: 'table', head: ['Lớp', 'Tiếng', 'Đặt thế nào'], rows: [
      ['Đàn', 'Piano điện', 'Cả hợp âm ở ô lưới 1 (dài 6 ô) và ô lưới 7 (dài 10 ô). Đặt 1/4 rồi bấm Dài thêm'],
      ['Bass', 'Bass đứng', 'Nốt gốc ở ô lưới 1, một nốt gốc ngắn ở ô 8, rồi nốt năm (cao hơn 7 hàng) ở ô 9'],
      ['Giai điệu', 'Chuông rung', 'Chỉ hai nốt, chỉ ở ô nhịp 1 và 3. Lo-fi cần chỗ trống'],
      ['Chỉnh tiếng', '', 'Kéo Tối, sáng của đàn và bass xuống khoảng 60'],
    ] },
    { type: 'board', song: 'tay-lofi', kind: 'chord', caption: 'Hợp âm bốn nốt, tiếng thứ hai vào lệch phách.' },
    { type: 'board', song: 'tay-lofi', kind: 'bass', caption: 'Bass đi từ nốt gốc lên nốt năm.' },
    { type: 'recipe', id: 'tay-lofi', text: 'So với bài mẫu lo-fi đã làm xong.' },
    { type: 'text', md: `**Công thức 3: Trap**

Trang trống màu **Thứ, buồn**, 140 BPM. Hợp âm **Am Am F E**. Tiếng vỗ tay chỉ rơi vào **phách 3**, nên dù 140 BPM nghe vẫn chậm rãi.

Mẫu trống dài **hai** ô nhịp. Đặt xong hai ô đầu thì chọn **2 ô đầu ra cả đoạn** ở ô Lặp nốt. Ô có số là chỗ dùng nút **Rền 2, Rền 3, Rền 4**.` },
    { type: 'grid', bpm: 140, kit: 'trong-808', rows: [['hat', 'x.x.x.x.x.x.2.x.x.x.x.3.x.x.x.4.'], ['clap', '........X...............X.......'], ['kick', 'X.....x...x.....X..x......x.....']], caption: 'Bộ Trống 808. Hàng trên là ô nhịp 1, hàng dưới là ô nhịp 2.' },
    { type: 'table', head: ['Lớp', 'Tiếng', 'Đặt thế nào'], rows: [
      ['Bass', 'Bass 808', 'Bám đúng từng tiếng trống cái, nốt dài tới tiếng kế tiếp'],
      ['Đàn', 'Piano', 'Cả hợp âm, dài Cả ô, ở ô lưới 1. Kéo tối bớt, để nhỏ'],
      ['Giai điệu', 'Chuông điện tử', 'Bốn nốt 1/4 đi xuống ở ô nhịp 1, rồi nghỉ gần hết ô nhịp 2'],
      ['Chỉnh tiếng', '', 'Giai điệu thêm Vang 35 và Nhại 25'],
    ] },
    { type: 'board', song: 'tay-trap', kind: 'bass', caption: 'So hình này với hàng Trống cái ở lưới trên: các nốt bass bắt đầu cùng lúc với trống cái.' },
    { type: 'board', song: 'tay-trap', kind: 'lead', caption: 'Giai điệu chuông. Nốt cuối G#4 không nằm trong tông nhưng thuộc hợp âm E, tạo cảm giác căng.' },
    { type: 'recipe', id: 'tay-trap', text: 'So với bài mẫu trap đã làm xong.' },
    { type: 'text', md: `**Biến công thức thành của bạn**

Đổi theo thứ tự từ dễ tới khó, mỗi lần một thứ:

- Đổi BPM lên hoặc xuống 5 đến 10.
- Đổi nhạc cụ giai điệu.
- Dời một tiếng trống cái.
- Đổi hai hợp âm cuối.
- Xóa giai điệu và tự viết câu mới.

Làm hết năm việc này thì người nghe không còn nhận ra công thức gốc nữa.` },
  ],
  quiz: [
    chon('Tiếng vỗ tay trong mẫu trap rơi vào đâu?', ['Phách 3', 'Phách 2 và 4', 'Phách 1', 'Mọi phách'], 'Nên 140 BPM nghe như 70.'),
    chon('Hai thứ tạo chất lo-fi trong công thức là gì?', ['Đung đưa và tiếng đĩa than', 'BPM thật cao và trống 808', 'Violin và vang', 'Rền 4 và crash'], 'Cả hai nằm ở thẻ Xong rồi.'),
    chon('Bass trap nên đặt theo tiếng nào?', ['Trống cái', 'Chập', 'Vỗ tay', 'Giai điệu'], 'Nốt bass bắt đầu cùng lúc với trống cái.'),
    chon('Mẫu trống dài hai ô nhịp thì lặp thế nào?', ['Chọn 2 ô đầu ra cả đoạn', 'Chọn Ô 1 ra cả đoạn', 'Bấm Cả bài', 'Tăng BPM'], 'Chọn Ô 1 thì mất ô nhịp thứ hai.'),
    chon('Thứ tự làm một beat trong khóa này là gì?', ['Trống, đàn, bass, giai điệu', 'Giai điệu, mix, trống', 'Tải về rồi mới đặt nốt', 'Vang, nhại, bass'], 'Lớp sau bám vào lớp trước.'),
  ],
};
export default lesson;
