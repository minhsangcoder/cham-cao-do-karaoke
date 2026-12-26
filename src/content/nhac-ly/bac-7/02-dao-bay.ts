// Bậc 7, bài 2: thế đảo, hợp âm bảy, sus và add.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nghe, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'dao-bay', title: 'Thế đảo, hợp âm bảy và sus', minutes: 12,
  summary: 'Đổi nốt trầm cho êm, thêm nốt thứ tư cho màu dày hơn, đọc C/E, G7, Cmaj7, Dsus4.',
  blocks: [
    van(`Hợp âm C là Đô Mi Sol, xếp theo thứ tự nào thì vẫn là C. Nốt **thấp nhất** quyết định **thế** của hợp âm:

- **Thế gốc**: Đô ở dưới cùng.
- **Đảo 1**: Mi (nốt ba) ở dưới cùng. Viết **C/E**.
- **Đảo 2**: Sol (nốt năm) ở dưới cùng. Viết **C/G**.`, 'Thế đảo'),
    nhac([['Nghe ba thế', { v: 'C4+E4+G4:2=C E4+G4+C5:2=C/E G4+C5+E5:1=C/G', bpm: 80 }]]),
    nho('Đọc **C/E** là "C trên E": hợp âm C, tay trái hoặc bass đánh nốt Mi. Chữ sau dấu gạch chỉ là nốt trầm, không phải hợp âm thứ hai.'),
    van(`Dùng toàn thế gốc thì tay phải nhảy xa, nghe giật cục. Dùng thế đảo thì mỗi nốt chỉ nhích một chút sang hợp âm kế, nghe liền như một dàn bè.`, 'Vì sao cần thế đảo?'),
    nghe([['Toàn thế gốc', [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], 1.1], ['Có thế đảo', [[60, 64, 67], [59, 62, 67], [60, 64, 69], [60, 65, 69]], 1.1]], 'Cùng vòng C, G, Am, F. Nút sau các nốt đi rất gần nhau.'),
    hinh('Ba người đổi chỗ trên ghế: thế gốc là cả ba cùng đứng dậy chạy sang ghế khác, thế đảo là mỗi người chỉ nhích một ghế.'),
    van(`Chồng thêm một quãng 3 nữa lên hợp âm ba thì có **hợp âm bảy**, gồm 4 nốt. Có ba loại nên thuộc:`, 'Hợp âm bảy'),
    bang(['Tên', 'Ký hiệu', 'Cách dựng', 'Ví dụ', 'Màu'], [['Bảy át', 'G7', 'trưởng + quãng 7 thứ', 'Sol Si Rê Fa', 'căng, muốn về C'], ['Bảy trưởng', 'Cmaj7, CM7', 'trưởng + quãng 7 trưởng', 'Đô Mi Sol Si', 'mơ màng, lo-fi, R&B'], ['Bảy thứ', 'Am7', 'thứ + quãng 7 thứ', 'La Đô Mi Sol', 'mềm, buồn nhẹ']], [[[55, 59, 62, 65]], [[60, 64, 67, 71]], [[57, 60, 64, 67]]]),
    nghe([['G7 về C', [[55, 59, 62, 65], [60, 64, 67]], 1.2], ['Cmaj7, Am7', [[60, 64, 67, 71], [57, 60, 64, 67]], 1.4]]),
    nham('**C7** và **Cmaj7** khác nhau: C7 có Si♭, Cmaj7 có Si. Chơi lẫn hai cái này là nghe sai ngay.'),
    van(`- **sus4**: thay nốt ba bằng nốt bốn. Csus4 là Đô Fa Sol. Nghe treo lơ lửng, thường về lại C.
- **sus2**: thay nốt ba bằng nốt hai. Csus2 là Đô Rê Sol. Nghe thoáng, rộng.
- **add9**: giữ nguyên hợp âm ba, thêm nốt chín (là nốt hai ở quãng tám trên). Cadd9 là Đô Mi Sol Rê.`, 'Sus và add'),
    nghe([['Csus4 về C', [[60, 65, 67], [60, 64, 67]], 1.1], ['Csus2', [[60, 62, 67]]], ['Cadd9', [[60, 64, 67, 74]]]]),
    lam('Gặp hợp âm phức tạp khi đệm hát, bạn có thể **giản lược**: Cmaj7 đánh C, Am7 đánh Am, C/E đánh C. Vẫn đúng, chỉ bớt màu.'),
  ],
  brief: [
    bang(['Ký hiệu', 'Bậc', 'Từ Đô'], [['7', '1 3 5 ♭7', 'C E G B♭'], ['maj7', '1 3 5 7', 'C E G B'], ['m7', '1 ♭3 5 ♭7', 'C E♭ G B♭'], ['m7♭5', '1 ♭3 ♭5 ♭7', 'C E♭ G♭ B♭'], ['sus2', '1 2 5', 'C D G'], ['sus4', '1 4 5', 'C F G'], ['add9', '1 3 5 9', 'C E G D']],
      [[[60, 64, 67, 70]], [[60, 64, 67, 71]], [[60, 63, 67, 70]], [[60, 63, 66, 70]], [[60, 62, 67]], [[60, 65, 67]], [[60, 64, 67, 74]]]),
    van('- Đảo 1: nốt ba ở dưới (C/E). Đảo 2: nốt năm ở dưới (C/G). Dùng để các bè đi gần nhau.\n- V7 về I là lực kéo mạnh nhất.'),
  ],
  quiz: [
    chon('C/E nghĩa là gì?', ['Hợp âm C với nốt trầm là Mi', 'Hợp âm C rồi tới hợp âm E', 'C hoặc E đều được', 'Nốt Đô và nốt Mi'], 'Sau dấu gạch là nốt trầm.'),
    chon('Hợp âm C thế đảo 2 có nốt nào dưới cùng?', ['Sol', 'Mi', 'Đô', 'Si'], 'Đảo 2 là nốt năm ở dưới cùng.'),
    chon('G7 gồm những nốt nào?', ['Sol Si Rê Fa', 'Sol Si Rê Fa♯', 'Sol Si♭ Rê Fa', 'Sol Đô Rê Fa'], 'Sol trưởng thêm quãng 7 thứ là Fa.'),
    chon('Cmaj7 khác C7 ở nốt nào?', ['Cmaj7 có Si, C7 có Si♭', 'Cmaj7 có Mi, C7 có Mi♭', 'Cmaj7 không có Sol', 'Không khác nhau'], 'maj7 dùng quãng 7 trưởng, 7 dùng quãng 7 thứ.'),
    chon('Dsus4 thiếu nốt nào so với D?', ['Nốt ba (Fa♯)', 'Nốt gốc (Rê)', 'Nốt năm (La)', 'Không thiếu'], 'sus4 thay nốt ba bằng nốt bốn (Sol).'),
    chon('Nghe hợp âm. Yên hay đang căng, muốn đi tiếp?', ['Căng, muốn đi tiếp', 'Yên'], 'Đó là G7, muốn về C.', { play: [[55, 59, 62, 65]] }),
    chon('Vì sao người đệm đàn hay dùng thế đảo?', ['Để các nốt đi gần nhau, nghe liền', 'Để đổi tên hợp âm', 'Để chơi to hơn', 'Để đổi giọng của bài'], 'Tên hợp âm giữ nguyên, chỉ thứ tự nốt thay đổi.'),
  ],
  more: [['/hoc-nhac/hoa-am/hopam', 'Sổ tay: hợp âm'], ['/hoc-nhac/lam-beat/hop-am-mau', 'Khóa Làm beat: hợp âm màu']],
};
export default lesson;
