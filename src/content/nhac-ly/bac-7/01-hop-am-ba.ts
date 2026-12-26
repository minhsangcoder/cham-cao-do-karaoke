// Bậc 7, bài 1: hợp âm ba trưởng, thứ, giảm, tăng. Giữ mã 'hop-am' của bài cũ.
import type { Lesson } from '../types';
import { bam, bang, chon, dan, hinh, lam, nghe, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'hop-am', title: 'Hợp âm ba', minutes: 11,
  summary: 'Chồng hai quãng 3 lên nhau thành hợp âm. Đọc các ký hiệu C, Am, Bdim.',
  blocks: [
    van(`**Hợp âm** là từ ba nốt trở lên vang cùng lúc. Loại cơ bản nhất là **hợp âm ba**: lấy một nốt trong gam, **bỏ một nốt, lấy một nốt**, rồi lại bỏ một, lấy một.

Từ Đô: lấy **Đô**, bỏ Rê, lấy **Mi**, bỏ Fa, lấy **Sol**. Ta có hợp âm Đô trưởng.`, 'Dựng hợp âm từ quãng 3'),
    dan(60, 71, [60, 64, 67], 'Hợp âm Đô trưởng (C): Đô Mi Sol.'),
    nhac([['Từng nốt rồi cùng lúc', { v: 'C4=nốt_gốc E4=nốt_ba G4=nốt_năm C4+E4+G4:2=hợp_âm', bpm: 80 }]], 'Trên khuông, ba nốt xếp như người tuyết: cùng ở trên dòng, hoặc cùng ở trong khe.'),
    hinh('Nốt gốc là móng nhà, đặt tên cho hợp âm. Nốt năm là cột, giữ vững. Nốt ba là màu sơn, quyết định sáng hay tối.'),
    van(`Đếm nửa cung từ nốt gốc lên nốt ba, rồi từ nốt ba lên nốt năm:`, 'Bốn loại hợp âm ba'),
    bang(['Loại', 'Ký hiệu', 'Công thức', 'Ví dụ', 'Cảm giác'], [['Trưởng', 'C', '4 + 3', 'Đô Mi Sol', 'sáng'], ['Thứ', 'Cm', '3 + 4', 'Đô Mi♭ Sol', 'trầm'], ['Giảm', 'Cdim, C°', '3 + 3', 'Đô Mi♭ Sol♭', 'căng, hồi hộp'], ['Tăng', 'Caug, C+', '4 + 4', 'Đô Mi Sol♯', 'lơ lửng, lạ']], [[[60, 64, 67]], [[60, 63, 67]], [[60, 63, 66]], [[60, 64, 68]]]),
    nho('Trưởng **4-3**, thứ **3-4**. Hạ **nốt ba** của hợp âm trưởng nửa cung là thành thứ. Nốt gốc và nốt năm giữ nguyên.'),
    nghe([['C rồi Cm', [[60, 64, 67], [60, 63, 67]], 1.3], ['G rồi Gm', [[55, 59, 62], [55, 58, 62]], 1.3]]),
    van(`Trên web hợp âm:

- Chữ cái đứng một mình là **trưởng**: C, F, G.
- Có chữ **m** nhỏ là **thứ**: Am, Dm, Em.
- Dấu hóa đi liền chữ cái: **F♯m** là Fa thăng thứ, **B♭** là Si giáng trưởng.`, 'Đọc ký hiệu'),
    nham('**m** thường là thứ, còn **M** hoa hay **maj** là trưởng. Cm7 và CM7 là hai hợp âm khác hẳn nhau.'),
    bang(['Hợp âm hay gặp', 'Các nốt'], [['C', 'Đô Mi Sol'], ['Dm', 'Rê Fa La'], ['Em', 'Mi Sol Si'], ['F', 'Fa La Đô'], ['G', 'Sol Si Rê'], ['Am', 'La Đô Mi']], [[[60, 64, 67]], [[62, 65, 69]], [[64, 67, 71]], [[53, 57, 60]], [[55, 59, 62]], [[57, 60, 64]]]),
    lam('Tự dựng hợp âm **D** (Rê trưởng) bằng công thức 4 + 3. Đáp án: Rê Fa♯ La. Rồi hạ nốt ba để ra Dm: Rê Fa La.'),
  ],
  brief: [
    bang(['Loại', 'Ký hiệu', 'Nửa cung', 'Bậc'], [['Trưởng', 'C', '4 + 3', '1 3 5'], ['Thứ', 'Cm', '3 + 4', '1 ♭3 5'], ['Giảm', 'Cdim, C°', '3 + 3', '1 ♭3 ♭5'], ['Tăng', 'Caug, C+', '4 + 4', '1 3 ♯5']], [[[60, 64, 67]], [[60, 63, 67]], [[60, 63, 66]], [[60, 64, 68]]]),
    van('- Nốt ba quyết định trưởng hay thứ.\n- m là thứ, M hoặc maj là trưởng.'),
  ],
  quiz: [
    chon('Hợp âm C gồm những nốt nào?', ['Đô Mi Sol', 'Đô Mi♭ Sol', 'Đô Fa La', 'Đô Mi Sol♯'], 'Gốc Đô, +4 là Mi, +3 là Sol.'),
    chon('Hợp âm Am gồm những nốt nào?', ['La Đô Mi', 'La Đô♯ Mi', 'La Rê Fa', 'La Đô Mi♭'], 'La, +3 là Đô, +4 là Mi.'),
    bam('Bấm nốt ba của hợp âm G (Sol trưởng).', [11], 'G là Sol Si Rê, nốt ba là Si.', { from: 55 }),
    bam('Bấm nốt ba của hợp âm D (Rê trưởng).', [6], 'Rê + 4 nửa cung là Fa♯.'),
    chon('Muốn đổi hợp âm trưởng thành thứ thì làm gì?', ['Hạ nốt ba nửa cung', 'Hạ nốt gốc nửa cung', 'Nâng nốt năm nửa cung', 'Bỏ nốt ba'], 'Từ 4 + 3 thành 3 + 4.'),
    chon('Nghe hợp âm. Trưởng hay thứ?', ['Trưởng', 'Thứ'], 'Rê Fa♯ La là D.', { play: [[62, 66, 69]] }),
    chon('Nghe hợp âm. Trưởng hay thứ?', ['Thứ', 'Trưởng'], 'Mi Sol Si là Em.', { play: [[64, 67, 71]] }),
    chon('Đây là hợp âm gì?', ['F', 'Am', 'C', 'Dm'], 'Fa La Đô, cả ba nằm trong khe: Fa trưởng.', { score: { v: 'F4+A4+C5:1' } }),
  ],
  more: [['/hoc-nhac/hoa-am/hopam', 'Sổ tay: hợp âm'], ['/nhac-cu/guitar/hop-am', 'Khóa Guitar: thế bấm hợp âm'], ['/nhac-cu/piano/hop-am', 'Khóa Piano: hợp âm']],
};
export default lesson;
