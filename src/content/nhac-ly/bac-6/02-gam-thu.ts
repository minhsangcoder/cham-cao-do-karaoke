// Bậc 6, bài 2: gam thứ tự nhiên, hòa thanh, giai điệu; giọng song song và giọng cùng tên.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nghe, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'gam-thu', title: 'Gam thứ và giọng song song', minutes: 11,
  summary: 'Màu trầm buồn của gam thứ, ba dạng gam thứ, hai giọng dùng chung bộ nốt.',
  blocks: [
    van(`Gam thứ cũng có 7 nốt nhưng theo công thức khác:

**Cung – Nửa – Cung – Cung – Nửa – Cung – Cung**

Bắt đầu từ **La**, công thức này lại rơi đúng vào toàn phím trắng: La Si Đô Rê Mi Fa Sol La.`, 'Công thức gam thứ tự nhiên'),
    nhac([['La thứ tự nhiên', { v: 'A3 B3 C4 D4 E4 F4 G4 A4', heads: true, names: true, bpm: 130 }]]),
    nghe([['Đô trưởng', [60, 62, 64, 65, 67, 69, 71, 72], 0.4], ['Đô thứ', [60, 62, 63, 65, 67, 68, 70, 72], 0.4]], 'Cùng chủ âm Đô. Gam thứ hạ bậc 3, 6, 7 xuống nửa cung.'),
    nho('So với gam trưởng cùng chủ âm, gam thứ tự nhiên **hạ bậc 3, 6, 7**. Quan trọng nhất là **bậc 3**: nó quyết định nghe sáng hay tối.'),
    nham('"Trưởng vui, thứ buồn" chỉ là khuynh hướng. Tempo, nhịp, lời hát cũng quyết định cảm xúc. Rất nhiều bài nhạc nhảy sôi động viết ở giọng thứ.'),
    van(`**Đô trưởng** và **La thứ** dùng chung đúng 7 nốt, chỉ khác chủ âm. Hai giọng như vậy là **hai giọng song song**.

Từ giọng trưởng, tìm giọng thứ song song bằng cách **đi xuống 3 nửa cung** (quãng 3 thứ): Đô xuống La, Sol xuống Mi, Fa xuống Rê.`, 'Giọng song song'),
    bang(['Giọng trưởng', 'Thứ song song', 'Dấu hóa chung'], [['Đô (C)', 'La thứ (Am)', 'không có'], ['Sol (G)', 'Mi thứ (Em)', 'Fa♯'], ['Rê (D)', 'Si thứ (Bm)', 'Fa♯, Đô♯'], ['Fa (F)', 'Rê thứ (Dm)', 'Si♭'], ['Si♭ (Bb)', 'Sol thứ (Gm)', 'Si♭, Mi♭']]),
    hinh('Hai anh em ở chung một căn nhà, dùng chung đồ đạc, nhưng mỗi người coi một phòng là phòng của mình.'),
    van(`Giọng **cùng tên** thì khác: Đô trưởng và Đô thứ cùng chủ âm nhưng khác bộ nốt.

Vậy bài có 7 nốt trắng là Đô trưởng hay La thứ? Nhìn **nốt kết bài** và **hợp âm kết bài**: về Đô (C) là Đô trưởng, về La (Am) là La thứ.`, 'Phân biệt hai giọng song song'),
    van(`Gam thứ tự nhiên có bậc 7 cách chủ âm **một cung**, nên lực "kéo về nhà" yếu. Người ta chỉnh lại:

- **Thứ hòa thanh**: nâng **bậc 7**. La thứ có **Sol♯**. Giữa bậc 6 và 7 hở ra 3 nửa cung, nghe đặc trưng, hơi "Trung Đông".
- **Thứ giai điệu**: đi lên nâng **bậc 6 và 7** (Fa♯, Sol♯), đi xuống trở lại như thứ tự nhiên.`, 'Ba dạng gam thứ'),
    nhac([['Tự nhiên', { v: 'A3 B3 C4 D4 E4 F4 G4 A4', heads: true, names: true, bpm: 130 }], ['Hòa thanh', { v: 'A3 B3 C4 D4 E4 F4 G#4 A4', heads: true, names: true, bpm: 130 }], ['Giai điệu (đi lên)', { v: 'A3 B3 C4 D4 E4 F#4 G#4 A4', heads: true, names: true, bpm: 130 }]]),
    van('Trong nhạc trẻ, dấu hiệu của thứ hòa thanh là hợp âm **E hoặc E7** trong bài La thứ. Nốt Sol♯ của nó chính là bậc 7 được nâng.'),
    lam('Hát "Kìa con bướm vàng" bình thường: Đô Rê Mi Đô. Rồi hạ Mi xuống Mi♭: Đô Rê Mi♭ Đô. Chỉ một nốt đổi mà bài đã sang màu khác.'),
  ],
  brief: [
    bang(['Gam thứ', 'So với trưởng cùng tên', 'La thứ'], [['Tự nhiên', '♭3 ♭6 ♭7', 'A B C D E F G'], ['Hòa thanh', '♭3 ♭6', 'A B C D E F G♯'], ['Giai điệu (đi lên)', '♭3', 'A B C D E F♯ G♯']],
      [[57, 59, 60, 62, 64, 65, 67, 69], [57, 59, 60, 62, 64, 65, 68, 69], [57, 59, 60, 62, 64, 66, 68, 69]]),
    van('- Công thức tự nhiên: 1 ½ 1 1 ½ 1 1.\n- Song song: cùng bộ nốt, thứ thấp hơn trưởng 3 nửa cung (C và Am). Cùng tên: cùng chủ âm (C và Cm).\n- Phân biệt trưởng hay thứ song song: nhìn nốt và hợp âm kết.'),
  ],
  quiz: [
    chon('Giọng thứ song song của Đô trưởng là?', ['La thứ', 'Đô thứ', 'Mi thứ', 'Rê thứ'], 'Đi xuống 3 nửa cung từ Đô là La.'),
    chon('Giọng thứ song song của Sol trưởng là?', ['Mi thứ', 'Sol thứ', 'Si thứ', 'La thứ'], 'Sol xuống 3 nửa cung là Mi, cùng có Fa♯.'),
    chon('So với Đô trưởng, Đô thứ tự nhiên hạ những bậc nào?', ['3, 6, 7', '2, 5', '4, 5', 'Tất cả'], 'Mi, La, Si thành Mi♭, La♭, Si♭.'),
    chon('Nghe gam này. Trưởng hay thứ?', ['Thứ', 'Trưởng'], 'Rê thứ tự nhiên: Rê Mi Fa Sol La Si♭ Đô Rê.', { play: [62, 64, 65, 67, 69, 70, 72, 74], gap: 0.4 }),
    chon('Nghe gam này. Trưởng hay thứ?', ['Trưởng', 'Thứ'], 'Fa trưởng: Fa Sol La Si♭ Đô Rê Mi Fa.', { play: [65, 67, 69, 70, 72, 74, 76, 77], gap: 0.4 }),
    chon('La thứ hòa thanh nâng nốt nào?', ['Sol thành Sol♯', 'Fa thành Fa♯', 'Đô thành Đô♯', 'Rê thành Rê♯'], 'Nâng bậc 7 để có lực kéo về La.'),
    chon('Bài chỉ dùng phím trắng, câu cuối và hợp âm cuối đều về La thứ (Am). Bài ở giọng nào?', ['La thứ', 'Đô trưởng', 'La trưởng', 'Không xác định được'], 'Hai giọng song song phân biệt bằng nơi bài "về nhà".'),
  ],
  more: [['/hoc-nhac/hoa-am/amgiai', 'Sổ tay: âm giai và giọng']],
};
export default lesson;
