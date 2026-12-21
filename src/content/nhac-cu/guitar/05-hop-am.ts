// Guitar bài 5: sáu hợp âm thế mở đầu tiên (Em, Am, E, C, G, D), cách bấm từng ngón và tự kiểm tra tiếng rè.
import type { Lesson } from '../types';
import { HOP_AM } from './hop-am';
import { chon, nghe, notes, quat } from '../tao';

const { Em, Am, E, C, G, D } = HOP_AM;

const lesson: Lesson = {
  id: 'hop-am',
  title: 'Sáu hợp âm đầu tiên',
  summary: 'Em, Am, E, C, G, D: bấm từng ngón theo thứ tự, kiểm tra từng dây, sửa tiếng rè và tắt tiếng.',
  minutes: 20,
  blocks: [
    { type: 'text', md: `Sáu hợp âm trong bài này gọi là **hợp âm thế mở** (có dây buông). Chỉ với chúng, bạn đã đệm được rất nhiều bài hát Việt và quốc tế. Học theo thứ tự từ dễ đến khó dưới đây.

**Cách tập một hợp âm mới (áp dụng cho mọi hợp âm):**

- Nhìn sơ đồ, đặt **từng ngón một**, bắt đầu từ ngón ở **dây trầm nhất**.
- **Gảy từng dây một** từ dây trầm đến dây cao. Dây nào rè hoặc tắt tiếng thì sửa ngón đó.
- Khi cả 6 dây (hoặc 5, 4 với hợp âm có X) đều trong, **quạt cả hợp âm**.
- Nhấc cả bàn tay ra, rồi **đặt lại tất cả ngón cùng lúc**. Lặp 10 lần. Đây là bước giúp tay nhớ "hình dạng" hợp âm.` },
    { type: 'chords', chords: [Em, Am, E], caption: 'Nhóm 1, dễ nhất. Bấm vào sơ đồ để nghe.' },
    { type: 'text', md: `**Em (Mi thứ), 022000**: ngón 2 dây 5 ngăn 2, ngón 3 dây 4 ngăn 2. Quạt cả 6 dây. Đây là hợp âm dễ nhất, nghe buồn, sâu.

**Am (La thứ), x02210**: ngón 1 dây 2 ngăn 1, ngón 2 dây 4 ngăn 2, ngón 3 dây 3 ngăn 2. **Không gảy dây 6.** Để ý: dáng tay giống hệt E nhưng **dời xuống một dây**.

**E (Mi trưởng), 022100**: như Em, thêm ngón 1 ở dây 3 ngăn 1. So sánh Em và E: chỉ một ngón khác mà buồn thành vui.` },
    { type: 'listen', items: [
      { label: 'Em rồi E', seq: [notes(Em.frets), notes(E.frets)], gap: 1.3 },
      { label: 'Am', seq: quat(Am.frets), gap: 0.03 },
    ], caption: 'Em (thứ) nghe buồn, E (trưởng) nghe sáng. Khác nhau chỉ một nốt trên dây 3.' },
    { type: 'chords', chords: [C, G, D], caption: 'Nhóm 2, cần duỗi ngón xa hơn.' },
    { type: 'text', md: `**C (Đô trưởng), x32010**: ngón 3 dây 5 ngăn 3, ngón 2 dây 4 ngăn 2, ngón 1 dây 2 ngăn 1. Không gảy dây 6. Lỗi hay gặp: **ngón 1 chạm dây 1** làm dây 1 tắt tiếng. Giữ ngón 1 thật cong, đứng thẳng.

**G (Son trưởng), 320003**: ngón 2 dây 6 ngăn 3, ngón 1 dây 5 ngăn 2, ngón 3 dây 1 ngăn 3. Quạt cả 6 dây, nghe rất vang. (Có người bấm bằng ngón 3-2-4; cả hai cách đều đúng, chọn cách tay bạn thấy thoải mái.)

**D (Rê trưởng), xx0232**: ngón 1 dây 3 ngăn 2, ngón 3 dây 2 ngăn 3, ngón 2 dây 1 ngăn 2. Ba ngón tạo **hình tam giác**. **Chỉ gảy 4 dây** (từ dây 4). Gảy cả dây 5, 6 sẽ nghe đục.` },
    { type: 'table', head: ['Hợp âm', 'Ký hiệu', 'Dây bắt đầu gảy', 'Lỗi hay gặp'], rows: [
      ['Em', '022000', 'Dây 6', 'Bấm không đủ sát phím đàn'],
      ['Am', 'x02210', 'Dây 5', 'Lỡ gảy dây 6'],
      ['E', '022100', 'Dây 6', 'Ngón 1 chạm dây 2'],
      ['C', 'x32010', 'Dây 5', 'Ngón 1 chạm dây 1, ngón 3 chạm dây 4'],
      ['G', '320003', 'Dây 6', 'Ngón 2 chạm dây 5'],
      ['D', 'xx0232', 'Dây 4', 'Gảy cả dây 5, 6'],
    ], play: [Em, Am, E, C, G, D].map(c => [notes(c.frets)]) },
    { type: 'text', md: `**Sửa tiếng rè, tiếng tắt (kiểm tra theo thứ tự):**

- **Rè** ("rè rè" như tiếng ve): ngón bấm chưa đủ sát phím đàn hoặc chưa đủ lực.
- **Tắt tiếng** (dây kêu "bụp", không ngân): có phần thịt ngón khác chạm vào dây đó. Cong ngón hơn, đưa cổ tay ra trước một chút.
- **Đau, mỏi nhanh**: kiểm tra ngón cái có đang bóp chặt sau cần đàn không. Thả lỏng.

**Kế hoạch tuần này:** mỗi ngày 10 phút, học Em và Am ngày 1–2, thêm E và C ngày 3–4, thêm G và D ngày 5–7. Mỗi hợp âm làm bài "nhấc ra, đặt lại" 10 lần.` },
  ],
  quiz: [
    chon('Hợp âm nào dễ nhất, chỉ cần 2 ngón?', ['Em', 'C', 'D', 'G'], 'Em = 022000: ngón 2 và ngón 3 ở ngăn 2.'),
    chon('Hợp âm D gảy từ dây nào?', ['Dây 4', 'Dây 6', 'Dây 5', 'Dây 1'], 'D = xx0232, không gảy dây 5 và 6.'),
    chon('Em và E khác nhau ở đâu?', ['E thêm ngón 1 ở dây 3 ngăn 1', 'E bấm ở ngăn 5', 'Em gảy 4 dây', 'Không khác gì'], 'Em 022000, E 022100: chỉ thêm một nốt mà thứ thành trưởng.'),
    chon('Dây bị tắt tiếng (kêu bụp) khi quạt hợp âm C thường do đâu?', ['Ngón khác chạm vào dây đó', 'Lên dây sai', 'Gảy quá nhẹ', 'Dùng pick'], 'Ngón 1 chạm dây 1 là lỗi hay gặp nhất của hợp âm C.'),
    chon('Ký hiệu 320003 là hợp âm nào?', ['G', 'C', 'Em', 'D'], 'Dây 6 ngăn 3, dây 5 ngăn 2, dây 1 ngăn 3: G.'),
    chon('Cách tập để tay nhớ hình dạng hợp âm là?', ['Nhấc cả tay ra rồi đặt lại tất cả ngón cùng lúc, lặp nhiều lần', 'Giữ hợp âm thật lâu', 'Chỉ nhìn sơ đồ', 'Quạt thật nhanh'], 'Đặt lại cả hình hợp âm cùng lúc giúp chuyển hợp âm nhanh về sau.'),
    nghe('Nghe hợp âm này. Thứ hay trưởng?', ['Thứ (Am)', 'Trưởng (C)'], 'Đây là Am, nghe buồn hơn hợp âm trưởng.', quat(Am.frets)),
  ],
};
export default lesson;
