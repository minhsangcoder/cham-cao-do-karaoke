// Guitar bài 2: tư thế ôm đàn, tay trái bấm đúng chỗ, số ngón, tay phải gảy bằng pick hoặc ngón, những tiếng đầu tiên.
import type { Lesson } from '../types';
import { chon } from '../tao';

const lesson: Lesson = {
  id: 'tu-the',
  title: 'Ôm đàn, bấm dây và gảy dây',
  summary: 'Tư thế ngồi, cách đặt ngón tay trái để không rè, số ngón và cách gảy bằng pick hoặc ngón tay phải.',
  minutes: 14,
  blocks: [
    { type: 'text', md: `**Tư thế ngồi (kiểu phổ biến cho đệm hát):**

- Ngồi ghế không tay vịn, **lưng thẳng**, hai chân chạm sàn.
- Đặt **eo đàn** (chỗ thắt lại của thùng đàn) lên **đùi phải**. Thùng đàn áp nhẹ vào bụng và ngực.
- **Cần đàn hơi chếch lên** khoảng 15 đến 30 độ, đầu đàn cao hơn thân đàn. Đừng để cần đàn chúi xuống đất.
- **Mặt đàn gần như thẳng đứng**. Người mới hay nghiêng mặt đàn lên để nhìn dây, làm tay trái phải vặn khó chịu. Muốn nhìn thì nghiêng đầu, không nghiêng đàn.
- **Cánh tay phải** gác lên cạnh trên thùng đàn, khoảng chỗ khuỷu tay, để giữ đàn. Tay trái **không cần đỡ đàn**: thử buông tay trái ra, đàn vẫn phải đứng yên.` },
    { type: 'table', head: ['Ký hiệu', 'Tay trái (bấm)', 'Ký hiệu', 'Tay phải (gảy ngón)'], rows: [
      [1, 'Ngón trỏ', 'p', 'Ngón cái (gảy dây 4, 5, 6)'],
      [2, 'Ngón giữa', 'i', 'Ngón trỏ (thường dây 3)'],
      [3, 'Ngón áp út', 'm', 'Ngón giữa (thường dây 2)'],
      [4, 'Ngón út', 'a', 'Ngón áp út (thường dây 1)'],
      ['T', 'Ngón cái (ít dùng)', '', ''],
    ] },
    { type: 'text', md: `**Tay trái: bí quyết để tiếng không rè**

- **Ngón cái đặt sau cần đàn**, khoảng giữa cần, đối diện ngón giữa. Đừng nắm cả cần đàn như cầm gậy, lòng bàn tay không áp vào cần.
- Ngón tay **cong như cái vòm**, bấm bằng **đầu ngón** thẳng đứng xuống dây, để không chạm vào dây bên cạnh.
- Bấm **sát phím đàn phía thân đàn** (sát thanh kim loại bên phải của ngăn, nhưng không đè lên nó). Bấm ở giữa ngăn hoặc xa phím đàn sẽ phải dùng nhiều lực hơn và dễ rè.
- **Lực vừa đủ**: bấm từ nhẹ, tăng dần đến khi tiếng trong thì dừng. Bấm quá mạnh làm mỏi tay và lệch tông.

**Đau đầu ngón là bình thường** trong 1 đến 3 tuần đầu (nhất là dây sắt). Tập ngắn nhiều lần (10 đến 15 phút, vài lần một ngày) thay vì một lần thật lâu. Đầu ngón sẽ chai lại và hết đau. Nếu đau ở **cổ tay** hoặc **cẳng tay** thì là sai tư thế: dừng lại, kiểm tra ngón cái và góc cổ tay.` },
    { type: 'text', md: `**Tay phải: hai cách gảy**

- **Dùng pick (phím gảy)**: kẹp pick giữa **đầu ngón cái và cạnh đốt đầu ngón trỏ**, chỉ để lộ ra khoảng 2 đến 3 mm. Cầm chắc nhưng không cứng. Chuyển động gảy đến từ **cổ tay**, không phải cả cánh tay.
- **Dùng ngón**: ngón cái (p) phụ trách 3 dây trầm, i – m – a lần lượt dây 3 – 2 – 1. Gảy bằng đầu ngón, kéo dây vào lòng bàn tay.

**Bài tập đầu tiên (tay trái và tay phải phối hợp):**

- Dây 1, bấm ngón 1 ở ngăn 1, gảy 4 lần. Rồi ngón 2 ở ngăn 2, ngón 3 ở ngăn 3, ngón 4 ở ngăn 4. Mỗi ngón một ngăn (gọi là bài tập **1-2-3-4**, hay "con nhện").
- Làm lại trên dây 2, 3, 4, 5, 6. Mỗi tiếng phải trong, không rè, không tắt.
- Nếu rè: kiểm tra (1) ngón có sát phím đàn không, (2) ngón có đứng thẳng không, (3) có ngón nào chạm dây bên cạnh không.` },
    { type: 'tab', lines: [
      'e|--1--2--3--4-----------------|',
      'B|-------------1--2--3--4------|',
      'G|-----------------------1-2-3-4',
    ], play: [65, 66, 67, 68, 60, 61, 62, 63, 56, 57, 58, 59], gap: 0.4, caption: 'Bài tập 1-2-3-4 trên ba dây đầu. Cách đọc tab ở bài 4, giờ chỉ cần biết số là ngăn, dòng trên cùng là dây 1.' },
  ],
  quiz: [
    chon('Khi bấm dây, nên đặt ngón ở đâu trong ngăn?', ['Sát phím đàn phía thân đàn', 'Chính giữa ngăn', 'Sát phím đàn phía đầu đàn', 'Đè lên thanh phím đàn'], 'Sát phím đàn (phía thân đàn) cần ít lực nhất và ít rè nhất.'),
    chon('Ngón cái tay trái đặt ở đâu?', ['Sau cần đàn, khoảng giữa cần', 'Vòng lên trên bấm dây 6 mọi lúc', 'Trên mặt phím đàn', 'Không chạm cần đàn'], 'Ngón cái sau cần làm điểm tựa, đối diện ngón giữa.'),
    chon('Tay trái, ngón số 3 là ngón nào?', ['Ngón áp út', 'Ngón giữa', 'Ngón út', 'Ngón trỏ'], 'Tay trái: 1 trỏ, 2 giữa, 3 áp út, 4 út.'),
    chon('Khi gảy ngón, chữ "p" là ngón nào?', ['Ngón cái tay phải', 'Ngón trỏ tay phải', 'Ngón út', 'Phím gảy'], 'p i m a: cái, trỏ, giữa, áp út.'),
    chon('Tuần đầu đau đầu ngón tay trái thì nên làm gì?', ['Tập ngắn nhiều lần mỗi ngày, ngón sẽ chai và hết đau', 'Bỏ học vì không hợp', 'Tập liền 3 tiếng cho quen', 'Đeo găng tay khi tập'], 'Đau đầu ngón là bình thường, đầu ngón sẽ chai trong 1 đến 3 tuần.'),
    chon('Tiếng bị rè, nguyên nhân KHÔNG phải là gì?', ['Gảy bằng pick', 'Bấm xa phím đàn', 'Ngón chạm dây bên cạnh', 'Bấm chưa đủ lực'], 'Ba lỗi còn lại đều gây rè. Dùng pick không gây rè.'),
  ],
};
export default lesson;
