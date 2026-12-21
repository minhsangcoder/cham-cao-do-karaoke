// Piano bài 5: trường độ nốt (tròn, trắng, đen, móc đơn), dấu lặng, số chỉ nhịp và cách đếm.
import type { Lesson } from '../types';
import { chon } from '../tao';

const R: number[] = []; // một phách nghỉ khi phát ví dụ

const lesson: Lesson = {
  id: 'nhip',
  title: 'Trường độ và giữ nhịp',
  summary: 'Nốt tròn, trắng, đen, móc đơn, dấu lặng và cách đếm nhịp 4/4, 3/4.',
  minutes: 14,
  blocks: [
    { type: 'text', md: `Vị trí nốt trên khuông cho biết **cao hay thấp**. Còn **hình dạng nốt** cho biết **ngân dài bao lâu**, gọi là **trường độ**. Trường độ được đo bằng **phách**: nhịp đập đều đặn của bài, giống tiếng tích tắc đồng hồ hay khi bạn gõ chân theo nhạc.` },
    { type: 'table', head: ['Tên nốt', 'Hình dạng', 'Số phách (nhịp 4/4)', 'Đếm'], rows: [
      ['Nốt tròn', 'Tròn rỗng, không đuôi', 4, 'một – hai – ba – bốn'],
      ['Nốt trắng', 'Tròn rỗng, có đuôi', 2, 'một – hai'],
      ['Nốt đen', 'Tròn đặc, có đuôi', 1, 'một'],
      ['Nốt móc đơn', 'Tròn đặc, đuôi có 1 móc', '1/2', 'một – và'],
      ['Nốt móc kép', 'Tròn đặc, đuôi có 2 móc', '1/4', 'một – e – và – a'],
    ] },
    { type: 'listen', items: [
      { label: '1 nốt tròn', seq: [60, R, R, R], gap: 0.6 },
      { label: '2 nốt trắng', seq: [60, R, 60, R], gap: 0.6 },
      { label: '4 nốt đen', seq: [60, 60, 60, 60], gap: 0.6 },
      { label: '8 nốt móc đơn', seq: [60, 60, 60, 60, 60, 60, 60, 60], gap: 0.3 },
    ], caption: 'Cả bốn ví dụ đều dài đúng 4 phách (một ô nhịp 4/4), chỉ khác cách chia.' },
    { type: 'text', md: `**Mẹo nhớ:** mỗi lần "chia đôi" là thêm một bậc: 1 nốt tròn = 2 nốt trắng = 4 nốt đen = 8 nốt móc đơn.

**Dấu chấm dôi:** một chấm nhỏ bên phải nốt làm nốt **dài thêm một nửa**. Nốt trắng chấm dôi = 2 + 1 = **3 phách**. Nốt đen chấm dôi = 1 + 1/2 = **1 phách rưỡi**.

**Dấu lặng** là ký hiệu **im lặng**, cũng có trường độ y như nốt: lặng tròn (4 phách), lặng trắng (2), lặng đen (1), lặng đơn (1/2). Lúc gặp dấu lặng: nhấc tay khỏi phím nhưng **vẫn đếm**.` },
    { type: 'text', md: `**Số chỉ nhịp** là hai con số chồng lên nhau ở đầu bài, ngay sau khóa nhạc:

- **Số trên**: mỗi ô nhịp có mấy phách.
- **Số dưới**: loại nốt nào được tính là 1 phách (4 = nốt đen).

**4/4**: 4 phách mỗi ô, đếm "**MỘT** hai ba bốn", phách 1 mạnh nhất. Đây là nhịp phổ biến nhất trong nhạc pop, ballad.
**3/4**: 3 phách mỗi ô, đếm "**MỘT** hai ba", nghe đung đưa như điệu valse (Chúc mừng sinh nhật là nhịp 3/4).
**2/4**: 2 phách mỗi ô, nghe dứt khoát như hành khúc.` },
    { type: 'listen', items: [
      { label: 'Nhịp 4/4 (mạnh nhẹ nhẹ nhẹ)', seq: [[48, 60], 67, 67, 67, [48, 60], 67, 67, 67], gap: 0.5 },
      { label: 'Nhịp 3/4 (mạnh nhẹ nhẹ)', seq: [[48, 60], 67, 67, [48, 60], 67, 67, [48, 60], 67, 67], gap: 0.5 },
      { label: 'Nhịp 2/4 (mạnh nhẹ)', seq: [[48, 60], 67, [48, 60], 67, [48, 60], 67, [48, 60], 67], gap: 0.5 },
    ], caption: 'Phách mạnh được phát bằng hai nốt (trầm và trung) để bạn nghe ra chỗ bắt đầu mỗi ô nhịp.' },
    { type: 'text', md: `**Máy đếm nhịp (metronome)** là trợ thủ số một của người học đàn. Tải bất kỳ app metronome miễn phí nào, hoặc gõ "metronome" trên Google.

- **Tempo** đo bằng **BPM** (số phách mỗi phút). 60 BPM = 1 phách mỗi giây.
- Người mới nên tập ở **60 đến 70 BPM**. Khi chơi đúng 3 lần liên tục, tăng 5 BPM.
- Đếm to khi chơi. Ở nốt dài, **đếm hết số phách** rồi mới nhấc tay. Lỗi phổ biến nhất của người mới là **cắt ngắn nốt dài** và **chơi vội ở chỗ dễ**.

**Bài tập vỗ tay:** trước khi chơi một bài mới, vỗ tay theo trường độ các nốt và đếm to. Vỗ đúng nhịp rồi mới đặt tay lên đàn.` },
  ],
  quiz: [
    chon('Trong nhịp 4/4, nốt trắng ngân mấy phách?', ['2 phách', '1 phách', '4 phách', 'Nửa phách'], 'Nốt trắng = 2 phách, nốt tròn = 4, nốt đen = 1.'),
    chon('Một nốt tròn bằng bao nhiêu nốt đen?', ['4', '2', '8', '3'], '1 nốt tròn = 2 nốt trắng = 4 nốt đen.'),
    chon('Nốt trắng có chấm dôi ngân mấy phách?', ['3 phách', '2 phách', '2 phách rưỡi', '4 phách'], 'Chấm dôi thêm một nửa: 2 + 1 = 3.'),
    chon('Nhịp 3/4 nghĩa là gì?', ['Mỗi ô nhịp 3 phách, nốt đen là 1 phách', 'Mỗi ô 4 phách, nốt trắng là 1 phách', 'Chơi 3 nốt rồi nghỉ 4 phách', 'Tempo 34 BPM'], 'Số trên là số phách mỗi ô, số dưới 4 nghĩa là nốt đen làm đơn vị phách.'),
    chon('Gặp dấu lặng thì làm gì?', ['Nhấc tay, im lặng nhưng vẫn đếm phách', 'Bỏ qua, chơi tiếp nốt sau ngay', 'Giữ phím nốt trước', 'Dừng hẳn bài'], 'Dấu lặng cũng có trường độ, phải đếm đủ.'),
    chon('Người mới nên tập với metronome khoảng bao nhiêu?', ['60 đến 70 BPM rồi tăng dần', '140 BPM ngay từ đầu', 'Không cần metronome', '30 BPM mãi mãi'], 'Chậm, đều, đúng rồi tăng 5 BPM mỗi lần.'),
    chon('Nghe đoạn này. Đây là nhịp mấy?', ['3/4', '4/4', '2/4', 'Không có nhịp'], 'Mạnh nhẹ nhẹ, mạnh nhẹ nhẹ: mỗi ô 3 phách, nhịp 3/4.', [[48, 60], 67, 67, [48, 60], 67, 67, [48, 60], 67, 67], 0.5),
  ],
};
export default lesson;
