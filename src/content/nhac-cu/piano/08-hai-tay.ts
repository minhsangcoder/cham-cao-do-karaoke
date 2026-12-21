// Piano bài 8: phối hai tay (giai điệu + nốt trầm), các kiểu đệm hát, pedal và lịch tập hằng ngày.
import type { Lesson } from '../types';
import { chon } from '../tao';

const R: number[] = [];
// Bài ca Niềm vui: tay phải giai điệu, tay trái nốt trầm mỗi đầu ô nhịp.
const ODE_2H = [[48, 64], 64, 65, 67, [55, 67], 65, 64, 62, [48, 60], 60, 62, 64, [55, 64], 62, 62, R];
// Các kiểu đệm trên vòng C – G – Am – F, mỗi hợp âm một ô 4 phách.
const BLOCK = [[48, 60, 64, 67], R, R, R, [43, 59, 62, 67], R, R, R, [45, 60, 64, 69], R, R, R, [41, 60, 65, 69], R, R, R];
const PULSE = [[48, 60, 64, 67], [60, 64, 67], [60, 64, 67], [60, 64, 67], [43, 59, 62, 67], [59, 62, 67], [59, 62, 67], [59, 62, 67],
  [45, 60, 64, 69], [60, 64, 69], [60, 64, 69], [60, 64, 69], [41, 60, 65, 69], [60, 65, 69], [60, 65, 69], [60, 65, 69]];
const ARP = [48, 55, 60, 64, 67, 64, 60, 55, 43, 50, 55, 59, 62, 59, 55, 50, 45, 52, 57, 60, 64, 60, 57, 52, 41, 48, 53, 57, 60, 57, 53, 48];

const lesson: Lesson = {
  id: 'hai-tay',
  title: 'Phối hai tay và đệm hát',
  summary: 'Chơi giai điệu kèm bè trầm, ba kiểu đệm hát cho người mới, cách dùng pedal và lịch tập 20 phút mỗi ngày.',
  minutes: 20,
  blocks: [
    { type: 'text', md: `Chơi hai tay là bước khó nhất với người mới, vì não phải điều khiển hai tay làm hai việc khác nhau. Tin vui: **ai cũng vượt qua được nếu tập đúng cách**. Quy tắc duy nhất: **tách ra tập riêng trước, ghép lại thật chậm sau**.

**Bước 1: Giai điệu + một nốt trầm**

Tay phải chơi Bài ca Niềm vui như bài 3. Tay trái chỉ bấm **một nốt ở đầu mỗi ô nhịp** và giữ 4 phách:

- Ô 1: tay trái **Đô 3** (ngón 5), tay phải Mi Mi Fa Son.
- Ô 2: tay trái **Son 3** (ngón 1, tay trái vẫn ở thế tay Đô nên không phải di chuyển), tay phải Son Fa Mi Rê.
- Ô 3: tay trái **Đô 3**, tay phải Đô Đô Rê Mi.
- Ô 4: tay trái **Son 3** (ngón 1), tay phải Mi Rê Rê.

Hai tay bấm **cùng lúc** ở phách 1 của mỗi ô. Các phách còn lại chỉ tay phải chơi.` },
    { type: 'listen', items: [{ label: 'Hai tay: Bài ca Niềm vui', seq: ODE_2H, gap: 0.45 }] },
    { type: 'text', md: `**Bước 2: Đệm hát bằng vòng hợp âm**

Khi đệm cho mình hoặc người khác hát, tay trái chơi **nốt gốc**, tay phải chơi **hợp âm**. Ba kiểu đệm từ dễ đến khó, đều trên vòng **C – G – Am – F** của bài trước:

- **Kiểu 1, giữ hợp âm**: bấm hai tay một lần ở phách 1, giữ 4 phách. Hợp với đoạn chậm, đoạn mở đầu.
- **Kiểu 2, nhấn theo phách**: tay trái giữ nốt gốc, tay phải bấm hợp âm lại ở **mỗi phách**. Hợp với bài vui, nhịp vừa.
- **Kiểu 3, rải hợp âm (arpeggio)**: chơi từng nốt của hợp âm lần lượt lên rồi xuống (Đô – Son – Đô – Mi – Son – Mi – Đô – Son). Nghe mềm mại, hợp với ballad. Tay trái thường làm việc này, tay phải rảnh để chơi giai điệu.` },
    { type: 'listen', items: [
      { label: 'Kiểu 1: giữ hợp âm', seq: BLOCK, gap: 0.5 },
      { label: 'Kiểu 2: nhấn theo phách', seq: PULSE, gap: 0.5 },
      { label: 'Kiểu 3: rải hợp âm', seq: ARP, gap: 0.25 },
    ], caption: 'Ba kiểu đệm trên cùng vòng hợp âm C – G – Am – F.' },
    { type: 'text', md: `**Pedal ngân (pedal phải)**

Pedal bên phải giúp các nốt **tiếp tục vang sau khi nhấc tay**, làm tiếng đàn đầy và liền mạch. Đàn điện thường có một pedal rời cắm vào đàn.

- Đặt **gót chân phải trên sàn**, mũi chân trên pedal. Đạp bằng mũi chân, gót không rời sàn.
- **Đổi pedal khi đổi hợp âm**: bấm hợp âm mới → **nhấc pedal lên** → **đạp xuống ngay**. Nếu không nhấc, hai hợp âm sẽ lẫn vào nhau nghe đục.
- Người mới nên tập không pedal trước cho tay chơi liền. Pedal là "gia vị", không dùng để che lỗi tay.` },
    { type: 'text', md: `**Lịch tập 20 phút mỗi ngày** (tập đều mỗi ngày tốt hơn nhiều so với tập 3 tiếng một lần mỗi tuần):

- **2 phút** khởi động: 1-2-3-4-5 hai tay (bài 2).
- **5 phút** gam Đô trưởng (bài 6), thêm gam Son trưởng khi đã quen.
- **3 phút** đọc nốt: đọc to tên nốt một đoạn nhạc mới (bài 4).
- **10 phút** bài đang học: tập riêng từng tay, chỗ khó tập riêng 5 lần, rồi ghép hai tay chậm với metronome.

**Bước tiếp theo sau khóa này:** học các gam có phím đen (Son, Rê, Fa trưởng), hợp âm 7 (C7, G7), và chọn một bài bạn thích, tìm "sheet piano dễ" hoặc "hợp âm" của bài đó để tập đệm. Mỗi bài mới bạn chơi được là một bước lớn.` },
  ],
  quiz: [
    chon('Cách tập một bài hai tay đúng nhất là?', ['Tập riêng từng tay, rồi ghép lại thật chậm', 'Chơi hai tay ngay từ đầu ở tốc độ thật', 'Chỉ tập tay phải, tay trái tự biết', 'Tập cả bài một lần thật lâu'], 'Tách tay, chậm, rồi mới ghép.'),
    chon('Khi đệm hát cơ bản, tay trái thường chơi gì?', ['Nốt gốc của hợp âm', 'Giai điệu chính', 'Không chơi gì', 'Nốt cao nhất'], 'Tay trái giữ nốt gốc (bè trầm), tay phải bấm hợp âm.'),
    chon('Rải hợp âm (arpeggio) là gì?', ['Chơi lần lượt từng nốt của hợp âm', 'Bấm tất cả nốt cùng lúc thật mạnh', 'Chơi gam lên xuống', 'Đạp pedal liên tục'], 'Rải là tách hợp âm ra từng nốt, nghe mềm, hợp ballad.'),
    chon('Khi đổi hợp âm có dùng pedal ngân thì làm sao?', ['Bấm hợp âm mới, nhấc pedal rồi đạp lại ngay', 'Giữ pedal suốt bài', 'Đạp pedal trước khi bấm', 'Đạp bằng gót chân'], 'Đổi pedal theo hợp âm để tiếng không bị lẫn, nghe đục.'),
    chon('Tập đàn thế nào hiệu quả hơn?', ['20 phút mỗi ngày', '3 tiếng mỗi Chủ nhật', 'Chỉ tập khi có hứng', 'Tập đến khi đau tay'], 'Ngón tay và trí nhớ cần lặp lại đều đặn.'),
    chon('Nghe đoạn đệm này. Đây là kiểu đệm nào?', ['Rải hợp âm', 'Giữ hợp âm', 'Nhấn theo phách', 'Chỉ có giai điệu'], 'Từng nốt của hợp âm vang lần lượt: rải hợp âm.', ARP.slice(0, 16), 0.25),
  ],
};
export default lesson;
