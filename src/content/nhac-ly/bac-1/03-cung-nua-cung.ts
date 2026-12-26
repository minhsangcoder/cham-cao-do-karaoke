// Bậc 1, bài 3: nửa cung, một cung, phím đen, dấu thăng, giáng, hoàn và nốt trùng âm.
import type { Lesson } from '../types';
import { bam, bang, chon, dan, hinh, lam, nghe, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'cung-nua-cung', title: 'Nửa cung, dấu thăng và dấu giáng', minutes: 10,
  summary: 'Đo khoảng cách giữa hai phím, gọi tên phím đen, một phím hai tên.',
  blocks: [
    van(`**Nửa cung** là khoảng cách giữa hai phím **sát nhau** trên đàn, tính cả phím đen lẫn phím trắng. Đây là bước nhỏ nhất trong nhạc phổ thông.

**Một cung** bằng hai nửa cung, tức là ở giữa có đúng một phím bị bỏ qua.

Trên đàn guitar còn dễ thấy hơn: lên một ngăn là nửa cung, lên hai ngăn là một cung.`, 'Bước nhỏ nhất'),
    nghe([['Nửa cung: Mi lên Fa', [64, 65], 0.7], ['Một cung: Đô lên Rê', [60, 62], 0.7]]),
    hinh('Đàn piano như một cầu thang. Mỗi phím, dù trắng hay đen, là một bậc thang. Nửa cung là bước một bậc, một cung là bước hai bậc.'),
    van(`Bảy phím trắng không cách đều nhau. Giữa phần lớn các cặp có một phím đen, nên cách **một cung**. Riêng hai cặp không có phím đen ở giữa, chỉ cách **nửa cung**: **Mi và Fa**, **Si và Đô**.`, 'Hai chỗ đặc biệt'),
    bang(['Cặp nốt', 'Phím đen ở giữa', 'Khoảng cách'], [['Đô – Rê', 'Có', 'Một cung'], ['Rê – Mi', 'Có', 'Một cung'], ['Mi – Fa', '**Không**', '**Nửa cung**'], ['Fa – Sol', 'Có', 'Một cung'], ['Sol – La', 'Có', 'Một cung'], ['La – Si', 'Có', 'Một cung'], ['Si – Đô', '**Không**', '**Nửa cung**']]),
    nho('**Mi Fa, Si Đô** đi sát nhau. Thuộc hai cặp này là chìa khóa để học quãng và gam ở bậc 5, bậc 6.'),
    van(`Phím đen mượn tên của phím trắng bên cạnh, thêm một **dấu hóa**:

- **Dấu thăng (♯)**: nâng lên nửa cung. Đô♯ là phím đen ngay bên phải Đô.
- **Dấu giáng (♭)**: hạ xuống nửa cung. Rê♭ là phím đen ngay bên trái Rê.
- **Dấu hoàn (♮)**, còn gọi là dấu bình: bỏ thăng hoặc giáng, trở về nốt gốc.

Gõ trên máy tính thì hay viết # thay cho ♯ và b thay cho ♭.`, 'Tên của phím đen'),
    dan(60, 71, [61, 63, 66, 68, 70], 'Năm phím đen trong một quãng tám. Cộng bảy phím trắng là đủ 12 nốt.'),
    van(`Phím đen giữa Đô và Rê vừa là **Đô♯** vừa là **Rê♭**. Hai tên, một phím, một độ cao, gọi là **nốt trùng âm**.`, 'Một phím, hai tên'),
    bang(['Phím đen', 'Gọi theo thăng', 'Gọi theo giáng'], [[1, 'Đô♯ (C#)', 'Rê♭ (Db)'], [2, 'Rê♯ (D#)', 'Mi♭ (Eb)'], [3, 'Fa♯ (F#)', 'Sol♭ (Gb)'], [4, 'Sol♯ (G#)', 'La♭ (Ab)'], [5, 'La♯ (A#)', 'Si♭ (Bb)']], [[61], [63], [66], [68], [70]]),
    nham('Dấu thăng không nhất thiết ra phím đen. **Mi♯** chính là phím Fa, **Si♯** chính là phím Đô, vì hai cặp đó sát nhau. Tương tự, Fa♭ là phím Mi.'),
    van(`Trong web này, độ lệch khi hát được đo bằng **cent**. Một nửa cung chia thành **100 cent**. Hát lệch 20 cent là lệch một phần năm nửa cung, tai thường khó nhận ra. Lệch 100 cent là hát hẳn sang nốt bên cạnh.`, 'Liên hệ với chấm bài hát'),
    lam('Hát "Đô Đô♯ Đô" rồi "Đô Rê Đô". Bấm đàn ở trên để kiểm tra. Nửa cung nghe như nhích nhẹ, một cung nghe như bước hẳn.'),
  ],
  brief: [
    dan(60, 72, [64, 65, 71, 72], 'Mi – Fa và Si – Đô cách nửa cung. Các cặp phím trắng liền nhau khác cách một cung.'),
    bang(['Dấu', 'Tác dụng'], [['♯ thăng', 'lên nửa cung'], ['♭ giáng', 'xuống nửa cung'], ['♮ hoàn (bình)', 'trở về nốt gốc']]),
    van('- Một quãng tám có **12 nửa cung**.\n- Trùng âm: C#=Db, D#=Eb, F#=Gb, G#=Ab, A#=Bb. Còn E#=F, B#=C, Fb=E, Cb=B.\n- Một nửa cung = 100 cent.'),
  ],
  quiz: [
    chon('Cặp nốt nào chỉ cách nhau nửa cung?', ['Mi – Fa', 'Đô – Rê', 'Fa – Sol', 'La – Si'], 'Giữa Mi và Fa không có phím đen.'),
    chon('Một cung bằng mấy nửa cung?', ['2', '1', '4', '12'], 'Một cung là hai nửa cung.'),
    bam('Bấm nốt Si♭ (Bb).', [10], 'Si hạ nửa cung là phím đen ngay bên trái Si.'),
    bam('Bấm nốt Fa♯ (F#).', [6], 'Fa nâng nửa cung là phím đen ngay bên phải Fa.'),
    chon('Sol♯ trùng âm với nốt nào?', ['La♭', 'Sol♭', 'La♯', 'Fa♯'], 'Phím đen giữa Sol và La: Sol nâng lên hoặc La hạ xuống.'),
    chon('Si♯ nằm ở phím nào?', ['Phím Đô', 'Một phím đen', 'Phím Si', 'Không tồn tại'], 'Si và Đô sát nhau, nên Si nâng nửa cung là tới phím Đô.'),
    chon('Dấu ♮ dùng để làm gì?', ['Bỏ thăng hoặc giáng, về nốt gốc', 'Nâng lên một cung', 'Hạ xuống một cung', 'Lặp lại nốt trước'], 'Dấu hoàn đưa nốt về phím trắng ban đầu.'),
    chon('Nghe hai nốt: nửa cung hay một cung?', ['Nửa cung', 'Một cung'], 'Đó là Si lên Đô, cách nửa cung.', { play: [59, 60], gap: 0.8 }),
  ],
  more: [['/hoc-nhac/nhac-li/bangtanso', 'Sổ tay: bảng tần số của các nốt'], ['/cham-bai', 'Chấm bài hát: xem mình lệch bao nhiêu cent']],
};
export default lesson;
