// Bài tập phần "Quãng, âm giai và hợp âm" của Sổ tay (mục 6–10).
import type { Question } from '../../nhac-ly/types';
import { bam, chon } from './tao';

export const HOA_AM: Record<string, Question[]> = {
  quang: [
    chon('Quãng 5 đúng có bao nhiêu nửa cung?', ['7', '5', '6', '8'], 'Quãng 5 đúng = 7 nửa cung, vd Đô – Son.'),
    chon('Nghe quãng này. Đây là quãng gì?', ['Quãng 3 trưởng', 'Quãng 3 thứ', 'Quãng 4 đúng', 'Quãng 5 đúng'], 'Đô – Mi, 4 nửa cung: quãng 3 trưởng, nghe sáng.', [60, 64]),
    chon('Nghe quãng này. Đây là quãng gì?', ['Quãng 8', 'Quãng 5 đúng', 'Quãng 7 trưởng', 'Quãng 6 trưởng'], 'Đô – Đô cao, 12 nửa cung: quãng 8 (mở đầu Over the Rainbow).', [60, 72]),
    chon('Hai nốt đầu “Kìa con bướm vàng” (Đô → Rê) là quãng gì?', ['Quãng 2 trưởng', 'Quãng 2 thứ', 'Quãng 3 thứ', 'Đồng âm'], 'Đô → Rê cách 2 nửa cung: quãng 2 trưởng.'),
    chon('Đảo quãng 3 (lật nốt dưới lên trên) thì được quãng mấy?', ['Quãng 6', 'Quãng 5', 'Quãng 4', 'Quãng 7'], 'Quãng + quãng đảo = 9: 3 ↔ 6. Trưởng đảo thành thứ.'),
    chon('Quãng nào nghe nghịch (căng, muốn giải quyết)?', ['Quãng 2 thứ', 'Quãng 3 trưởng', 'Quãng 5 đúng', 'Quãng 8'], 'Nghịch: 2 thứ, 7 trưởng, tritone. Thuận: 3, 6, 5 đúng, 8.'),
    bam('Bài tập: bấm nốt cao hơn Đô một quãng 3 thứ.', [3], 'Đô + 3 nửa cung = Mi♭.', [60]),
  ],
  amgiai: [
    chon('Công thức âm giai trưởng (C = cung, n = nửa cung) là gì?', ['C C n C C C n', 'C n C C n C C', 'C C C n C C n', 'n C C C n C C'], 'Trưởng: C C n C C C n. Thứ tự nhiên: C n C C n C C.'),
    chon('Nghe gam này. Đây là âm giai gì?', ['Trưởng', 'Thứ tự nhiên', 'Thứ hòa âm', 'Ngũ cung thứ'], 'Đô Rê Mi Fa Son La Si Đô: gam Đô trưởng, nghe sáng.', [60, 62, 64, 65, 67, 69, 71, 72], 0.35),
    chon('Nghe gam này. Đây là âm giai gì?', ['Thứ tự nhiên', 'Trưởng', 'Lydian', 'Mixolydian'], 'La Si Đô Rê Mi Fa Son La: gam La thứ tự nhiên, nghe buồn hơn.', [57, 59, 60, 62, 64, 65, 67, 69], 0.35),
    chon('Giọng song song (relative) của Đô trưởng là gì?', ['La thứ', 'Mi thứ', 'Đô thứ', 'Rê thứ'], 'Giọng thứ song song bắt đầu từ bậc 6, dùng chung các nốt.'),
    chon('Bậc 5 của âm giai gọi là gì?', ['Át âm (Dominant)', 'Chủ âm (Tonic)', 'Hạ át (Subdominant)', 'Cảm âm (Leading tone)'], 'Bậc 1 chủ âm, bậc 4 hạ át, bậc 5 át âm, bậc 7 cảm âm.'),
    chon('Ngũ cung trưởng gồm các bậc nào?', ['1 2 3 5 6', '1 ♭3 4 5 ♭7', '1 2 3 4 5', '1 3 5 7 9'], 'Ngũ cung trưởng 1 2 3 5 6, rất dễ viết hook.'),
    chon('Dorian là gì?', ['Âm giai thứ có bậc 6 nâng lên', 'Âm giai trưởng có bậc 4 nâng lên', 'Âm giai thứ có bậc 2 hạ xuống', 'Âm giai trưởng có bậc 7 hạ xuống'], 'Dorian buồn nhưng “cool”: funk, house, lo-fi. Bậc 4 nâng là Lydian.'),
    bam('Bài tập: bấm chủ âm của giọng thứ song song với Rê trưởng.', [11], 'Rê trưởng ↔ Si thứ (cùng 2 dấu thăng). Bài “Em à, 3 giờ sáng” ở Si thứ.'),
  ],
  hopam: [
    chon('Hợp âm trưởng gồm các nốt cách gốc bao nhiêu nửa cung?', ['0 4 7', '0 3 7', '0 3 6', '0 4 8'], 'Trưởng 0 4 7, thứ 0 3 7, giảm 0 3 6, tăng 0 4 8.'),
    chon('Hợp âm Cm gồm những nốt nào?', ['Đô – Mi♭ – Son', 'Đô – Mi – Son', 'Đô – Mi♭ – Son♭', 'Đô – Fa – Son'], 'Thứ = 1 ♭3 5.'),
    chon('Nghe hợp âm này. Đây là hợp âm gì?', ['Trưởng', 'Thứ', 'Giảm', 'Tăng'], 'Đô – Mi – Son: hợp âm Đô trưởng, sáng và ổn định.', [[60, 64, 67]]),
    chon('Nghe hợp âm này. Đây là hợp âm gì?', ['Thứ', 'Trưởng', 'Sus4', 'Tăng'], 'Đô – Mi♭ – Son: hợp âm Đô thứ, nghe buồn.', [[60, 63, 67]]),
    chon('Thế đảo 1 của hợp âm C là gì?', ['Mi – Son – Đô', 'Son – Đô – Mi', 'Đô – Mi – Son', 'Đô – Son – Mi'], 'Đảo 1: bậc 3 ở dưới. Đảo 2: bậc 5 ở dưới.'),
    chon('Ký hiệu C/G nghĩa là gì?', ['Hợp âm C, bass chơi nốt G', 'Chơi C rồi chơi G', 'Hợp âm C thứ', 'Hợp âm G có thêm C'], 'Slash chord: hợp âm trước dấu /, nốt bass sau dấu /.'),
    chon('Trong mix, pad và piano chơi hợp âm nên ở khoảng nào?', ['Khoảng C3 đến C5', 'Dưới C2 cho dày', 'Trên C7', 'Càng thấp càng tốt'], 'Để vùng thấp cho bass; hợp âm chồng nốt quá thấp sẽ đục.'),
  ],
  vonghopam: [
    chon('Trong giọng trưởng, hợp âm bậc vi là loại gì?', ['Thứ', 'Trưởng', 'Giảm', 'Tăng'], 'Giọng trưởng: I ii iii IV V vi vii°. Chữ thường là thứ.'),
    chon('Ở Đô trưởng, hợp âm V là hợp âm nào?', ['G', 'F', 'Am', 'Em'], 'Bậc 5 của Đô trưởng là Son: hợp âm G.'),
    chon('Những hợp âm nào có chức năng Át (căng, muốn về I)?', ['V và vii°', 'I và vi', 'IV và ii', 'iii'], 'Chủ: I, vi, iii. Hạ át: IV, ii. Át: V, vii°.'),
    chon('Trong vòng C – F – Fm – C, hợp âm Fm là gì?', ['Hợp âm iv mượn từ giọng thứ song song', 'Át phụ', 'Hợp âm chủ', 'Hợp âm sai tông'], 'Mượn iv thứ trong giọng trưởng nghe rất “tình cảm”.'),
    chon('Muốn dẫn mạnh tới Am, nên chơi hợp âm nào ngay trước?', ['E hoặc E7 (át phụ)', 'G', 'D', 'F'], 'Át phụ: chơi V của hợp âm đích. V của Am là E.'),
    chon('Vòng I – vi – IV – V ở Son trưởng là gì?', ['G – Em – C – D', 'G – Am – C – D', 'C – Am – F – G', 'G – Em – D – C'], 'Son trưởng: I = G, vi = Em, IV = C, V = D (Hơn cả yêu).'),
  ],
  vongquang5: [
    chon('Đi theo chiều kim đồng hồ trên vòng quãng 5, mỗi bước thì sao?', ['Lên một quãng 5 đúng và thêm một dấu thăng', 'Lên một quãng 4 và thêm một dấu giáng', 'Lên nửa cung', 'Bớt một dấu thăng'], 'Chiều kim đồng hồ: thêm thăng. Ngược chiều: thêm giáng.'),
    chon('Thứ tự dấu thăng bắt đầu bằng những nốt nào?', ['F♯ C♯ G♯', 'B♭ E♭ A♭', 'C♯ F♯ G♯', 'G♯ D♯ A♯'], 'F♯ C♯ G♯ D♯ A♯ E♯ B♯. Dấu giáng thì ngược lại: B♭ E♭ A♭…'),
    chon('Giọng trưởng nào có đúng 1 dấu giáng (Si♭)?', ['Fa trưởng', 'Son trưởng', 'Rê trưởng', 'Si♭ trưởng'], 'Fa trưởng có 1 giáng; Son trưởng có 1 thăng.'),
    chon('Ba ô liền nhau F – C – G là gì của giọng Đô trưởng?', ['IV – I – V', 'I – IV – V', 'ii – V – I', 'vi – IV – I'], 'Ô ở giữa là chủ âm, hai bên là hạ át và át.'),
    chon('Trong Ableton, nâng các clip MIDI lên 1 cung thế nào?', ['Chọn clip rồi nhấn ↑ hai lần', 'Nhấn ↑ một lần', 'Nhấn Shift+↑', 'Nhấn Cmd/Ctrl+D'], '↑ một lần là nửa cung; 1 cung là 2 lần. Shift+↑ là lên quãng 8.'),
    chon('“Hơn cả yêu” nâng tông từ Son trưởng lên giọng nào?', ['La trưởng (1 cung)', 'La♭ trưởng (½ cung)', 'Đô trưởng', 'Rê trưởng'], 'Son → La là nâng 1 cung, trước điệp khúc thứ 2.'),
  ],
};
