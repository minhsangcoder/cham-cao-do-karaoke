// Làm beat bài 3: các tiếng trống và mẫu trống cơ bản.
import { chon } from '../nhac-cu/tao';
import type { Lesson } from './types';

const lesson: Lesson = {
  id: 'trong-co-ban', title: 'Trống: kick, snare, hi-hat', summary: 'Nhiệm vụ của từng tiếng trống và năm mẫu trống nền tảng bạn sẽ dùng suốt đời.', minutes: 15,
  blocks: [
    { type: 'text', md: `Trống của một beat xoay quanh ba tiếng. Nắm ba tiếng này là dựng được 90% số beat.

- **Trống cái (kick)**: tiếng "bùm" trầm, thường nằm ở **phách một** và **phách ba**. Cho biết sức nặng rơi vào đâu.
- **Trống lẫy (snare)** hoặc **vỗ tay (clap)**: tiếng "chát", nằm ở **phách hai và bốn**. Chỗ này gọi là **backbeat**, chính là chỗ khán giả vỗ tay theo.
- **Chập (hi-hat)**: tiếng "xì" ngắn, chạy đều phía trên để giữ tốc độ. **Chập đóng** ngắn, **chập mở** ngân dài hơn và tạo cảm giác hít vào trước phách tiếp theo.

Các tiếng còn lại là gia vị: **crash** đánh dấu đầu đoạn mới, **ride** thay chập khi muốn rộng hơn, **tom** để dồn trống, **gõ vành (rim)** thay trống lẫy khi muốn nhẹ, **shaker, lục lạc, conga** thêm chuyển động.` },
    { type: 'text', md: `**Mẫu 1: khung xương**

Kick ở phách một và ba, snare ở hai và bốn, chập móc đơn. Mọi mẫu khác đều là biến thể của mẫu này.` },
    { type: 'grid', bpm: 92, kit: 'trong-that', rows: [['hat', 'x.x.x.x.x.x.x.x.'], ['snare', '....X.......X...'], ['kick', 'X.......X.......']], caption: 'Thử bỏ một tiếng kick, hoặc dời nó sang ô bên cạnh, rồi nghe khác đi ra sao.' },
    { type: 'text', md: `**Mẫu 2: pop**

Thêm một tiếng kick ngay **trước** phách ba và một tiếng **sau** nó. Kick không rơi đúng phách gọi là **đảo phách (syncopation)**, làm người nghe muốn nhún.` },
    { type: 'grid', bpm: 100, kit: 'trong-dance', rows: [['hat', 'x.o.x.o.x.o.x.o.'], ['snare', '....X.......X...'], ['kick', 'X......xX.x.....']] },
    { type: 'text', md: `**Mẫu 3: four on the floor**

Kick ở **cả bốn phách**, chập mở ở giữa phách. Đây là house, disco, nhạc nhảy, và chachacha remix.` },
    { type: 'grid', bpm: 124, kit: 'trong-dance', rows: [['ohat', '..x...x...x...x.'], ['clap', '....X.......X...'], ['kick', 'X...X...X...X...']] },
    { type: 'text', md: `**Mẫu 4: trap**

Vỗ tay chỉ ở **phách ba** (half-time), kick thưa và lệch, chập chạy liên tục và thỉnh thoảng **rền** (gõ dồn 2, 3, 4 tiếng trong một ô).` },
    { type: 'grid', bpm: 140, kit: 'trong-808', rows: [['hat', 'x.x.x.x.x.x.2.x.x.x.x.3.x.x.x.4.'], ['clap', '........X...............X.......'], ['kick', 'X.....x...x.....X..x......x.....']], caption: 'Mẫu này dài hai ô nhịp để đỡ lặp.' },
    { type: 'text', md: `**Mẫu 5: ballad**

Đoạn lời chỉ cần gõ vành ở phách ba. Vào điệp khúc mới đổi sang snare đầy đủ. Khoảng cách giữa nhẹ và đầy chính là thứ làm điệp khúc nổi lên.` },
    { type: 'clips', items: [
      { label: 'Lời: trống nhẹ', bpm: 72, prog: 'C G Am F', lv: 1, voices: [['drum', 'trong-that', 'ballad', { vol: 66, rev: 22 }], ['chord', 'piano', 'ballad', { vol: 62, rev: 24 }]] },
      { label: 'Điệp khúc: trống đầy', bpm: 72, prog: 'C G Am F', lv: 2, voices: [['drum', 'trong-that', 'ballad', { vol: 66, rev: 22 }], ['chord', 'piano', 'ballad', { vol: 62, rev: 24 }]] },
    ] },
    { type: 'text', md: `**Lỗi người mới hay gặp**

- **Nhồi quá nhiều tiếng.** Bắt đầu với ba tiếng, nghe thấy thiếu mới thêm.
- **Chọn tiếng dở rồi chữa bằng hiệu ứng.** Đổi sang bộ trống khác hợp hơn thì nhanh hơn nhiều.
- **Kick và bass đánh hai kiểu khác nhau.** Bài 7 nói cách khóa hai cái lại.
- **Mọi tiếng to bằng nhau.** Bài sau nói cách làm trống có hồn.` },
  ],
  quiz: [
    chon('Backbeat, chỗ khán giả vỗ tay theo, nằm ở đâu?', ['Phách hai và bốn', 'Phách một và ba', 'Chỉ phách một', 'Giữa các phách'], 'Snare hoặc clap ở phách hai và bốn.'),
    chon('"Four on the floor" nghĩa là gì?', ['Kick ở cả bốn phách', 'Bốn nhạc cụ', 'Bốn tiếng chập', 'Nhịp 3/4'], 'Nền của house, disco và nhạc nhảy.'),
    chon('Muốn trống nhẹ hơn ở đoạn lời thì thay snare bằng gì?', ['Gõ vành (rim)', 'Crash', 'Tom trầm', 'Thêm một kick nữa'], 'Tiếng gõ vành nhỏ gọn, vẫn giữ nhịp mà không lấn lời.'),
    chon('Crash thường dùng lúc nào?', ['Đánh dấu đầu một đoạn mới', 'Mọi phách', 'Thay cho bass', 'Chỉ ở cuối bài'], 'Crash báo cho người nghe biết vừa sang đoạn mới.'),
    chon('Kick rơi lệch khỏi phách chính gọi là gì?', ['Đảo phách', 'Half-time', 'Chuyển tông', 'Vang'], 'Syncopation, thứ làm người ta muốn nhún.'),
  ],
};
export default lesson;
