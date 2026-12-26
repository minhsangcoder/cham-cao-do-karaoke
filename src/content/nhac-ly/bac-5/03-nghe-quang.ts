// Bậc 5, bài 3: nhận ra quãng bằng tai, quãng thuận và nghịch, đảo quãng, hát bè.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nghe, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'nghe-quang', title: 'Nghe ra quãng, đảo quãng', minutes: 11,
  summary: 'Nhớ quãng bằng câu hát quen, phân biệt thuận và nghịch, lật ngược một quãng.',
  blocks: [
    van(`Đếm trên giấy là một chuyện, **nghe rồi hát lại được** mới giúp bạn hát chuẩn. Cách nhanh nhất là gắn mỗi quãng với hai nốt đầu của một giai điệu đã thuộc.`, 'Nhớ quãng bằng bài quen'),
    bang(['Quãng (đi lên)', 'Giai điệu quen'], [
      ['2 trưởng', 'Kìa con bướm vàng: "Kìa con"'], ['3 thứ', 'Greensleeves: hai nốt đầu'], ['3 trưởng', 'When the Saints Go Marching In: "Oh when"'], ['4 đúng', 'Here Comes the Bride: "Here comes"'],
      ['5 đúng', 'Twinkle Twinkle: từ "twinkle" thứ nhất sang "twinkle" thứ hai'], ['6 trưởng', 'My Bonnie: "My Bon-"'], ['8 đúng', 'Happy Birthday, câu ba: "Happy **birth**-"'],
    ], [[60, 62], [69, 72], [60, 64], [55, 60], [60, 67], [55, 64], [55, 67]]),
    lam('Chọn 3 quãng trước: 2 trưởng, 3 trưởng, 5 đúng. Bấm nghe, hát lại bằng "la", rồi tự hát từ một nốt khác bất kỳ. Thuộc 3 quãng này rồi mới thêm quãng mới.'),
    van(`Khi hai nốt vang cùng lúc, có cặp nghe êm, có cặp nghe gắt:

- **Thuận hoàn toàn**: 1, 4, 5, 8 đúng. Rất êm nhưng hơi "rỗng".
- **Thuận không hoàn toàn**: 3 và 6 (trưởng, thứ). Êm và đầy, là màu của hát bè.
- **Nghịch**: 2 và 7, cùng các quãng tăng, giảm. Căng, muốn đi tiếp.`, 'Thuận và nghịch'),
    nghe([['5 đúng', [[60, 67]]], ['3 trưởng', [[60, 64]]], ['6 trưởng', [[60, 69]]], ['2 thứ', [[60, 61]]], ['7 trưởng', [[60, 71]]]]),
    nham('Nghịch không có nghĩa là sai hay dở. Thiếu quãng nghịch thì bài nhạc nhạt. Chúng tạo căng để lúc về quãng thuận nghe đã hơn.'),
    van(`Lấy nốt dưới đưa lên một quãng tám, quãng bị **lật ngược**. Đô – Mi thành Mi – Đô. Hai quy tắc:

- Hai con số **cộng lại bằng 9**: quãng 3 đảo thành quãng 6, quãng 4 thành quãng 5.
- Tính chất đổi chỗ: **trưởng thành thứ**, **tăng thành giảm**, riêng **đúng vẫn là đúng**.`, 'Đảo quãng'),
    bang(['Quãng gốc', 'Đảo thành', 'Ví dụ'], [['2 trưởng', '7 thứ', 'Đô Rê → Rê Đô'], ['3 trưởng', '6 thứ', 'Đô Mi → Mi Đô'], ['3 thứ', '6 trưởng', 'La Đô → Đô La'], ['4 đúng', '5 đúng', 'Đô Fa → Fa Đô'], ['4 tăng', '5 giảm', 'Fa Si → Si Fa']], [[60, 62, 62, 72], [60, 64, 64, 72], [57, 60, 60, 69], [60, 65, 65, 72], [65, 71, 71, 77]]),
    hinh('Tổng hai quãng luôn vừa đủ một quãng tám (12 nửa cung), như hai mảnh ghép kín một cái hộp. 3 trưởng là 4 nửa cung, phần còn lại là 8 nửa cung, đúng bằng 6 thứ.'),
    nho('**Cộng lại bằng 9.** Gặp quãng 6, 7 rộng khó đếm thì đảo lại thành quãng 3, 2 cho dễ.'),
    van(`Bè phổ biến nhất trong nhạc trẻ là hát **cao hơn giai điệu một quãng 3** (có lúc trưởng, có lúc thứ, tùy nốt trong gam). Đảo lại, hát **thấp hơn một quãng 6** cũng ra cùng tên nốt, hợp khi bè cao quá sức bạn.`, 'Dùng để hát bè'),
    nghe([['Giai điệu', [60, 62, 64, 65, 64, 62, 60], 0.5], ['Thêm bè quãng 3 trên', [[60, 64], [62, 65], [64, 67], [65, 69], [64, 67], [62, 65], [60, 64]], 0.5]]),
  ],
  brief: [
    bang(['Nhóm', 'Quãng'], [['Thuận hoàn toàn', '1, 4, 5, 8 đúng'], ['Thuận không hoàn toàn', '3, 6 trưởng và thứ'], ['Nghịch', '2, 7, các quãng tăng và giảm']]),
    van('- **Đảo quãng**: hai con số cộng lại bằng 9, trưởng ↔ thứ, tăng ↔ giảm, đúng giữ nguyên. Tổng 12 nửa cung.\n- Hát bè: quãng 3 trên, hoặc quãng 6 dưới.'),
    nghe([['2 trưởng', [60, 62]], ['3 thứ', [60, 63]], ['3 trưởng', [60, 64]], ['4 đúng', [60, 65]], ['5 đúng', [60, 67]], ['6 trưởng', [60, 69]], ['8 đúng', [60, 72]]]),
  ],
  quiz: [
    chon('Nghe quãng này. Đây là quãng gì?', ['5 đúng', '3 trưởng', '8 đúng', '2 trưởng'], 'Đô – Sol, giống "Twinkle Twinkle".', { play: [60, 67], gap: 0.7 }),
    chon('Nghe quãng này. Đây là quãng gì?', ['8 đúng', '5 đúng', '4 đúng', '6 trưởng'], 'Rê – Rê cao, cùng tên nốt.', { play: [62, 74], gap: 0.7 }),
    chon('Nghe quãng này. Đây là quãng gì?', ['3 trưởng', '2 trưởng', '5 đúng', '8 đúng'], 'Fa – La, 4 nửa cung.', { play: [65, 69], gap: 0.7 }),
    chon('Nghe hai nốt cùng lúc. Thuận hay nghịch?', ['Nghịch', 'Thuận'], 'Đó là quãng 2 thứ, nghe gắt.', { play: [[64, 65]] }),
    chon('Nghe hai nốt cùng lúc. Thuận hay nghịch?', ['Thuận', 'Nghịch'], 'Đó là quãng 6 trưởng, êm và đầy.', { play: [[60, 69]] }),
    chon('Đảo quãng 3 trưởng được quãng gì?', ['6 thứ', '6 trưởng', '5 đúng', '7 thứ'], '9 trừ 3 bằng 6, trưởng đổi thành thứ.'),
    chon('Đảo quãng 4 đúng được quãng gì?', ['5 đúng', '5 giảm', '4 đúng', '6 thứ'], '9 trừ 4 bằng 5, đúng vẫn là đúng.'),
    chon('Bè quãng 3 phía trên quá cao. Hát thay bằng gì mà vẫn giữ tên nốt của bè?', ['Thấp hơn giai điệu một quãng 6', 'Thấp hơn giai điệu một quãng 3', 'Cao hơn một quãng 6', 'Trùng giai điệu'], 'Hạ bè xuống một quãng tám: quãng 3 trên thành quãng 6 dưới.'),
  ],
  more: [['/hoc-nhac/thuc-hanh/luyentai', 'Sổ tay: luyện tai'], ['/dan', 'Luyện tập: đoán nốt'], ['/thanh', 'Luyện thanh: tập các quãng theo mẫu']],
};
export default lesson;
