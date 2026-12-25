// Làm beat bài 2: phách, ô nhịp, BPM và lưới 16 bước.
import { chon } from '../nhac-cu/tao';
import type { Lesson } from './types';

const lesson: Lesson = {
  id: 'nhip-va-luoi', title: 'Phách, BPM và lưới 16 bước', summary: 'Hiểu cái lưới mà mọi phần mềm làm nhạc đều dùng, và chọn tốc độ hợp thể loại.', minutes: 12,
  blocks: [
    { type: 'text', md: `**Phách** là nhịp đều mà chân bạn tự gõ khi nghe nhạc. Bốn phách gộp thành một **ô nhịp** (tiếng Anh là bar). Đếm "một, hai, ba, bốn" rồi quay lại "một" là bạn đang đếm từng ô nhịp 4/4, loại nhịp của phần lớn nhạc pop.

**BPM** là số phách trong một phút. 60 BPM là mỗi giây một phách. 120 BPM nhanh gấp đôi.` },
    { type: 'grid', bpm: 90, kit: 'trong-that', rows: [['hat', 'X...x...x...x...'], ['kick', 'X...............']], caption: 'Mỗi tiếng chập là một phách, trống cái đánh dấu phách một. Bấm nghe rồi đếm theo.' },
    { type: 'text', md: `**Chia nhỏ phách**

Mỗi phách chia làm bốn phần đều nhau thì một ô nhịp có 4 x 4 = **16 bước**. Đó là lưới 16 bước (step sequencer), xuất hiện từ những chiếc trống máy ngày xưa và nay có trong mọi phần mềm.

- Bước **1, 5, 9, 13** là bốn phách chính.
- Bước **3, 7, 11, 15** là giữa phách, hay đếm là "và": một **và** hai **và** ba **và** bốn **và**.
- Các bước chẵn là phần tư phách, chỗ đặt những tiếng làm beat nghe lắt léo.` },
    { type: 'table', head: ['Độ dài', 'Số bước', 'Một ô nhịp có', 'Đếm'], rows: [['Nốt đen (1/4)', 4, '4 nốt', 'một, hai, ba, bốn'], ['Móc đơn (1/8)', 2, '8 nốt', 'một và hai và...'], ['Móc kép (1/16)', 1, '16 nốt', 'một-i-và-a...'], ['Nốt trắng (1/2)', 8, '2 nốt', 'một... ba...'], ['Nốt tròn', 16, '1 nốt', 'giữ cả ô nhịp']] },
    { type: 'text', md: `Bấm thử lưới dưới đây. Hàng chập đang ở móc đơn. Thử bấm vào các ô trống để thành móc kép và nghe cảm giác **nhanh gấp đôi dù BPM không đổi**.` },
    { type: 'grid', bpm: 90, kit: 'trong-808', rows: [['hat', 'x.x.x.x.x.x.x.x.'], ['clap', '....X.......X...'], ['kick', 'X.......X.......']], caption: 'Bấm ô để thêm hoặc bỏ tiếng, kể cả lúc đang nghe.' },
    { type: 'text', md: `**Chọn BPM theo thể loại**

Bảng dưới là khoảng hay gặp, không phải luật. Mẹo: mở một bài bạn muốn làm giống, dùng mục **Phân tích bài hát** của web để biết BPM của nó.` },
    { type: 'table', head: ['Thể loại', 'BPM hay gặp', 'Cảm giác'], rows: [['Ballad', '60 đến 84', 'Chậm, để lời ngân'], ['Lo-fi', '68 đến 90', 'Thong thả'], ['R&B', '62 đến 96', 'Lả lơi'], ['Boom bap', '80 đến 98', 'Gật đầu'], ['V-pop vừa', '88 đến 120', 'Nhún'], ['House', '118 đến 130', 'Nhảy'], ['Trap, drill', '126 đến 160', 'Đếm nửa nhịp nên nghe như 65 đến 80']] },
    { type: 'text', md: `**Nửa nhịp và gấp đôi nhịp**

Trap ghi 140 BPM nhưng bạn gật đầu theo 70. Vì tiếng vỗ tay chỉ rơi vào **phách ba** thay vì phách hai và bốn, nên tai nghe như chậm một nửa. Cách này gọi là **half-time**. Người làm trap vẫn ghi 140 để có đủ ô nhỏ cho hàng chập chạy nhanh.

**Nhịp chia ba**

Có những bài mỗi phách chia **ba** thay vì chia bốn: slow rock, nhiều bản ballad da diết. Đếm "một-và-a, hai-và-a". Web gọi là nhịp 12 bước. Beat mẫu **Thư chờ em** là loại này.` },
    { type: 'clips', items: [
      { label: 'Chia bốn', bpm: 70, prog: 'C Am F G', voices: [['drum', 'trong-that', 'ballad', { vol: 62, rev: 15 }], ['chord', 'piano', 'phach', { vol: 62, rev: 20 }], ['bass', 'bass', 'ballad', { vol: 64 }]] },
      { label: 'Chia ba', bpm: 70, prog: 'C Am F G', spb: 12, voices: [['drum', 'trong-that', 'chia3', { vol: 62, rev: 15 }], ['chord', 'piano', 'chia3', { vol: 62, rev: 20 }], ['bass', 'bass', 'chia3', { vol: 64 }]] },
    ], caption: 'Cùng tốc độ, cùng hợp âm. Bản chia ba nghe đung đưa như ru.' },
  ],
  quiz: [
    chon('Một ô nhịp 4/4 trên lưới có bao nhiêu bước móc kép?', ['16', '8', '4', '12'], '4 phách, mỗi phách 4 phần: 16 bước.'),
    chon('Bốn phách chính nằm ở các bước nào?', ['1, 5, 9, 13', '1, 2, 3, 4', '3, 7, 11, 15', '4, 8, 12, 16'], 'Mỗi phách dài 4 bước nên cách nhau 4.'),
    chon('Vì sao trap 140 BPM nghe như 70?', ['Tiếng vỗ tay chỉ rơi vào phách ba', 'Vì nhạc bị phát chậm', 'Vì không có trống cái', 'Vì hợp âm buồn'], 'Đó là half-time: tiếng đánh dấu nhịp thưa đi một nửa.'),
    chon('Ở 120 BPM, một phách dài bao lâu?', ['0,5 giây', '1 giây', '2 giây', '0,25 giây'], '60 giây chia 120 phách.'),
    chon('Slow rock chia mỗi phách làm mấy phần?', ['Ba', 'Bốn', 'Hai', 'Năm'], 'Đếm "một-và-a, hai-và-a".'),
  ],
};
export default lesson;
