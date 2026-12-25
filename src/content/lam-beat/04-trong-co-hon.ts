// Làm beat bài 4: làm trống có hồn bằng độ mạnh nhẹ, ghost note, đung đưa, rền và câu dồn.
import { chon } from '../nhac-cu/tao';
import type { Lesson } from './types';

const lesson: Lesson = {
  id: 'trong-co-hon', title: 'Trống có hồn: mạnh nhẹ, đung đưa, dồn trống', summary: 'Vì sao cùng một mẫu mà beat này nghe như máy, beat kia nghe muốn gật đầu.', minutes: 14,
  blocks: [
    { type: 'text', md: `Người đánh trống thật không bao giờ gõ hai tiếng giống hệt nhau. Beat nghe "cứng như máy" thường vì mọi tiếng **to bằng nhau** và **đúng lưới tuyệt đối**. Có năm cách sửa.

**1. Mạnh nhẹ (velocity)**

Chập ở đầu phách gõ mạnh, ở giữa phách gõ nhẹ. Chỉ vậy thôi mà hàng chập đã biết thở.` },
    { type: 'grid', bpm: 88, kit: 'trong-that', rows: [['hat', 'xxxxxxxxxxxxxxxx'], ['snare', '....X.......X...'], ['kick', 'X.....x.x.......']], caption: 'Chưa có mạnh nhẹ: nghe đều đều như máy khâu.' },
    { type: 'grid', bpm: 88, kit: 'trong-that', rows: [['hat', 'X-o-X-o-X-o-X-o-'], ['snare', '....X.......X...'], ['kick', 'X.....x.x.......']], caption: 'Cùng số tiếng, chỉ đổi mạnh nhẹ. Ô nhạt là gõ nhẹ.' },
    { type: 'text', md: `**2. Ghost note**

Là những tiếng snare **rất nhẹ** chen giữa các tiếng chính, nghe như có như không. Tắt đi mới thấy thiếu. Funk, boom bap và R&B sống nhờ ghost note.` },
    { type: 'grid', bpm: 92, kit: 'trong-lofi', swing: 35, rows: [['hat', 'x.o.x.o.x.o.x.o.'], ['snare', '....X..-.-..X..-'], ['kick', 'X.x.......x..x..']], caption: 'Bấm bỏ các ô snare nhạt để nghe khác biệt.' },
    { type: 'text', md: `**3. Đung đưa (swing)**

Đẩy trễ các bước chẵn một chút. Các cặp bước thành dài ngắn, dài ngắn, thay vì đều tăm tắp. Swing khoảng 30 đến 60 hợp lo-fi, boom bap, R&B. Trap, drill và EDM thường để gần 0. Trong Phối nhạc, chỉnh ở thanh **Đung đưa**.` },
    { type: 'clips', items: [
      { label: 'Swing 0', bpm: 80, prog: 'Dm9 G9', minor: true, bars: 4, swing: 0, voices: [['drum', 'trong-lofi', 'lofi', { vol: 72 }], ['chord', 'dan-dien', 'lofi', { vol: 60, tone: 65, rev: 18 }], ['bass', 'bass-dung', 'nhun', { vol: 66 }]] },
      { label: 'Swing 55', bpm: 80, prog: 'Dm9 G9', minor: true, bars: 4, swing: 55, voices: [['drum', 'trong-lofi', 'lofi', { vol: 72 }], ['chord', 'dan-dien', 'lofi', { vol: 60, tone: 65, rev: 18 }], ['bass', 'bass-dung', 'nhun', { vol: 66 }]] },
      { label: 'Swing 100', bpm: 80, prog: 'Dm9 G9', minor: true, bars: 4, swing: 100, voices: [['drum', 'trong-lofi', 'lofi', { vol: 72 }], ['chord', 'dan-dien', 'lofi', { vol: 60, tone: 65, rev: 18 }], ['bass', 'bass-dung', 'nhun', { vol: 66 }]] },
    ] },
    { type: 'text', md: `**4. Rền chập (hat roll)**

Chia một bước thành 2, 3 hoặc 4 tiếng. Rền 3 nghe lăn tròn, rền 4 nghe như máy bắn. Đặt rền ở **cuối ô nhịp hoặc trước tiếng snare** để dẫn vào. Rền khắp nơi thì mất tác dụng.` },
    { type: 'grid', bpm: 142, kit: 'trong-808', rows: [['hat', 'x.x.x2x.x.x.x3x4'], ['clap', '........X.......'], ['kick', 'X.....x...x.....']], caption: 'Bỏ hết các ô rền rồi nghe lại: beat vẫn đúng nhưng hiền hẳn.' },
    { type: 'text', md: `**5. Câu dồn (fill)**

Cứ 4 hoặc 8 ô nhịp, một phách cuối đổi khác đi: dồn tom, rải snare to dần, hoặc **im bặt**. Fill nói với người nghe "sắp sang đoạn mới". Fill xong thường có kick và crash ở đầu đoạn sau.

- Fill ngắn (1 phách) cho giữa đoạn, fill dài (2 phách hoặc cả ô) trước điệp khúc.
- Một khoảng lặng nửa ô nhịp trước điệp khúc nhiều khi mạnh hơn mọi câu dồn.` },
    { type: 'grid', bpm: 92, kit: 'trong-rock', rows: [['crash', 'X...............................'], ['hat', '..x.x.x.x.x.x.x.x.x.x.x.........'], ['snare', '....X.......X.......X...xxx.....'], ['tom1', '...........................xx...'], ['tom3', '.............................xxX'], ['kick', 'X.......X.......X.......x.......']], caption: 'Hai ô nhịp, nửa ô cuối là câu dồn.' },
    { type: 'text', md: `**Quy tắc 2 - 4 - 8**

Tai người chán sau khoảng 2 đến 4 lần lặp y hệt. Vì vậy:

- Mỗi **2** ô nhịp: đổi một tiếng kick nhỏ.
- Mỗi **4** ô nhịp: một câu dồn ngắn.
- Mỗi **8** ô nhịp: thêm hoặc bớt một nhạc cụ.

Trong Phối nhạc, nút **Biến thể khác** đổi vài tiếng nhỏ giúp bạn, còn mức **Căng** tự thêm câu dồn dài hơn.` },
  ],
  quiz: [
    chon('Ghost note là gì?', ['Tiếng snare rất nhẹ chen giữa các tiếng chính', 'Nốt bị tắt tiếng', 'Tiếng vang của kick', 'Nốt ngoài tông'], 'Nghe như có như không, nhưng tạo độ lắc.'),
    chon('Swing làm gì với nhịp?', ['Đẩy trễ các bước chẵn', 'Tăng BPM', 'Làm mọi tiếng to hơn', 'Đổi tông'], 'Các cặp bước thành dài ngắn.'),
    chon('Thể loại nào thường để swing gần 0?', ['Trap', 'Lo-fi', 'Boom bap', 'Jazz'], 'Trap cần lưới thẳng để chập rền nghe sắc.'),
    chon('Nên đặt rền chập ở đâu?', ['Cuối ô nhịp hoặc trước snare', 'Mọi ô', 'Chỉ phách một', 'Không bao giờ dùng'], 'Dùng ít và đúng chỗ thì mới có tác dụng dẫn.'),
    chon('Câu dồn (fill) báo hiệu điều gì?', ['Sắp sang đoạn mới', 'Bài bị lỗi', 'Đổi tông', 'Hết bài'], 'Fill thường nằm ở phách cuối của 4 hoặc 8 ô nhịp.'),
  ],
};
export default lesson;
