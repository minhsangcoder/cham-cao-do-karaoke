// Guitar bài 1: các loại đàn, bộ phận của đàn, cách gọi tên dây, ngăn phím và chọn cây đàn đầu tiên.
import type { Lesson } from '../types';
import { DAY, chon, nghe } from '../tao';

const lesson: Lesson = {
  id: 'lam-quen',
  title: 'Làm quen cây đàn guitar',
  summary: 'Các loại guitar, tên từng bộ phận, cách đếm dây và ngăn, chọn cây đàn đầu tiên.',
  minutes: 10,
  blocks: [
    { type: 'text', md: `Chào bạn! Khóa này dành cho người **chưa từng cầm đàn**. Sau 8 bài, bạn sẽ bấm được các hợp âm cơ bản, quạt và rải để **đệm hát** những bài quen thuộc.

**Có ba loại guitar phổ biến:**

- **Guitar classic (cổ điển)**: dây **nilon**, mềm, ít đau tay, cần đàn rộng. Tiếng ấm, tròn. Hợp với người mới, nhạc cổ điển, bolero, rải êm.
- **Guitar acoustic (dây sắt)**: tiếng sáng, vang, to. Hợp với đệm hát pop, ballad, quạt chả. Dây cứng hơn nên tuần đầu đầu ngón sẽ đau.
- **Guitar điện**: cần cắm ampli. Dây mảnh, dễ bấm, dùng cho rock, blues.

Người mới chọn **classic hoặc acoustic** đều được. Chọn loại hợp với nhạc bạn muốn chơi. Quan trọng nhất là đàn có **dây không quá cao** so với cần (dễ bấm) và **giữ dây đúng tông** (không chùng dây liên tục).` },
    { type: 'text', md: `**Các bộ phận chính (từ đầu đến đuôi đàn):**

- **Đầu đàn** có **khóa đàn** (núm vặn) để lên dây căng hoặc chùng.
- **Lược đàn (nut)**: thanh nhỏ màu trắng giữa đầu và cần, có rãnh giữ 6 dây.
- **Cần đàn**: phần dài tay trái bấm. Trên cần có các **phím đàn (fret)**: thanh kim loại nằm ngang.
- **Ngăn**: khoảng trống giữa hai phím đàn. **Ngăn 1** là ngăn gần lược đàn nhất, ngăn 2 tiếp theo, cứ thế đi về phía thân đàn. Các **chấm tròn** trên cần (thường ở ngăn 3, 5, 7, 9, 12) giúp bạn nhìn vị trí nhanh.
- **Thùng đàn** có **lỗ thoát âm**: tay phải gảy dây ở khu vực này.
- **Ngựa đàn**: chỗ dây được gắn ở thân đàn.` },
    { type: 'text', md: `**Đếm dây: dây 1 là dây mảnh nhất**

Ôm đàn lên, dây **gần mặt đất nhất là dây 1** (mảnh nhất, kêu cao nhất). Dây **gần mặt bạn nhất là dây 6** (to nhất, kêu trầm nhất). Người mới hay nhầm vì dây 1 lại nằm ở dưới, hãy nhớ: **dây 1 = dây mảnh, tiếng cao**.

Khi gảy dây mà tay trái không bấm gì, gọi là **dây buông**. Tên nốt của 6 dây buông (lên dây chuẩn) từ dây 6 đến dây 1:` },
    { type: 'table', head: ['Dây', 'Độ dày', 'Nốt (dây buông)', 'Tên quốc tế'], rows: [
      [6, 'To nhất', 'Mi trầm', 'E2'], [5, '', 'La', 'A2'], [4, '', 'Rê', 'D3'], [3, '', 'Son', 'G3'], [2, '', 'Si', 'B3'], [1, 'Mảnh nhất', 'Mi cao', 'E4'],
    ], play: DAY.map(m => [m]) },
    { type: 'text', md: `Bấm nút ở bảng để nghe từng dây. **Mẹo nhớ E – A – D – G – B – E**: "**E**m **Ă**n **D**ưa **G**ang **B**ỏ **E**m". Dây 6 và dây 1 đều là Mi, cách nhau hai quãng tám.

**Mỗi ngăn = nửa cung.** Bấm dây ở ngăn 1 thì nốt cao hơn dây buông nửa cung, ngăn 2 cao hơn một cung, cứ thế. Ngăn 12 cao hơn dây buông đúng **một quãng tám** (thường có hai chấm tròn ở ngăn 12).` },
    { type: 'listen', items: [
      { label: 'Gảy 6 dây buông lần lượt', seq: DAY, gap: 0.5 },
      { label: 'Quạt cả 6 dây buông', seq: DAY, gap: 0.03 },
      { label: 'Dây 1: buông, ngăn 1, 2, 3', seq: [64, 65, 66, 67], gap: 0.5 },
    ] },
    { type: 'text', md: `**Chuẩn bị trước buổi tập đầu tiên:**

- Một **cây đàn đã lên dây** (nhờ người bán lên dây sẵn, bài 3 sẽ dạy bạn tự lên).
- Một **app lên dây (tuner)** miễn phí trên điện thoại, ví dụ GuitarTuna hoặc bất kỳ app "guitar tuner" nào.
- Một **phím gảy (pick)** mỏng (khoảng 0,5 đến 0,7 mm) nếu chơi acoustic. Chơi classic có thể gảy bằng ngón.
- **Cắt móng tay trái thật ngắn** để đầu ngón chạm dây. Móng tay phải có thể để hơi dài nếu muốn rải ngón.` },
  ],
  quiz: [
    chon('Dây số 1 của guitar là dây nào?', ['Dây mảnh nhất, tiếng cao nhất', 'Dây to nhất, tiếng trầm nhất', 'Dây ở giữa', 'Dây gần mặt người chơi nhất'], 'Dây 1 mảnh nhất, nằm gần mặt đất khi ôm đàn.'),
    chon('Tên 6 dây buông từ dây 6 đến dây 1 là?', ['E A D G B E', 'E B G D A E', 'C D E F G A', 'A D G C E A'], 'Mi La Rê Son Si Mi: "Em Ăn Dưa Gang Bỏ Em".'),
    chon('Ngăn 1 nằm ở đâu?', ['Ngăn gần lược đàn (đầu đàn) nhất', 'Ngăn gần thùng đàn nhất', 'Ngăn có chấm tròn đầu tiên', 'Ngăn ở giữa cần'], 'Đếm ngăn từ lược đàn đi vào thân đàn.'),
    chon('Bấm lên một ngăn thì cao độ thay đổi bao nhiêu?', ['Cao lên nửa cung', 'Cao lên một quãng tám', 'Cao lên một cung', 'Không đổi'], 'Mỗi ngăn là nửa cung, giống một phím cạnh nhau trên piano.'),
    chon('Loại guitar nào dùng dây nilon, mềm tay, tiếng ấm?', ['Guitar classic', 'Guitar acoustic', 'Guitar điện', 'Guitar bass'], 'Classic dùng dây nilon, acoustic dùng dây sắt.'),
    nghe('Nghe nốt này. Đây là dây buông nào?', ['Dây 6 (Mi trầm)', 'Dây 1 (Mi cao)', 'Dây 3 (Son)', 'Dây 5 (La)'], 'Nốt trầm nhất của guitar lên dây chuẩn là dây 6, Mi 2.', [40], 0.5),
  ],
};
export default lesson;
