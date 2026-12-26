// Bậc 7, bài 3: hợp âm trong giọng, số La Mã, vai trò, vòng hợp âm, ghép lại cả lộ trình.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nghe, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'vong-hop-am', title: 'Vòng hợp âm của bài hát', minutes: 13,
  summary: 'Bảy hợp âm của một giọng, số La Mã, vai trò từng hợp âm và các vòng quen thuộc.',
  blocks: [
    van(`Lấy 7 nốt của gam Đô trưởng, dựng hợp âm ba trên từng nốt, chỉ dùng nốt trong gam. Được **7 hợp âm** hợp nhau sẵn. Phần lớn bài hát chỉ dùng 3 tới 6 cái trong số này.`, 'Bảy hợp âm của một giọng'),
    bang(['Bậc', 'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], [['Đô trưởng', 'C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim'], ['Sol trưởng', 'G', 'Am', 'Bm', 'C', 'D', 'Em', 'F♯dim'], ['Rê trưởng', 'D', 'Em', 'F♯m', 'G', 'A', 'Bm', 'C♯dim'], ['Fa trưởng', 'F', 'Gm', 'Am', 'B♭', 'C', 'Dm', 'Edim']]),
    nghe([['Bảy hợp âm của Đô trưởng', [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77], [72, 76, 79]], 0.8]]),
    van(`Người ta đánh số hợp âm bằng **số La Mã**: chữ hoa là trưởng, chữ thường là thứ, thêm ° là giảm. Có số thì chuyển giọng rất nhanh: vòng **I V vi IV** ở Đô là C G Am F, ở Sol là G D Em C.`, 'Vì sao dùng số La Mã?'),
    nho('Giọng trưởng nào cũng vậy: **I, IV, V là trưởng**, **ii, iii, vi là thứ**, **vii là giảm**.'),
    van(`- **Chủ (I, vi, iii)**: yên, là nhà.
- **Hạ át (IV, ii)**: rời nhà, mở ra.
- **Át (V, vii°)**: căng, kéo về nhà.

Vòng cơ bản nhất là **nhà → đi → căng → về**: I, IV, V, I.`, 'Ba vai trò'),
    nghe([['C F G C', [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 67]], 1.1], ['Dừng ở G', [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67]], 1.1]], 'Nút thứ hai dừng ở hợp âm át, nghe chưa xong.'),
    hinh('Như một câu chuyện: ở nhà, ra ngoài, gặp chuyện, trở về. Mỗi bài kể câu chuyện đó theo thứ tự khác nhau.'),
    van('Bấm để nghe từng vòng ở giọng Đô trưởng.', 'Những vòng quen thuộc'),
    bang(['Vòng', 'Ở giọng Đô', 'Màu'], [['I – V – vi – IV', 'C – G – Am – F', 'pop, dễ hát theo'], ['vi – IV – I – V', 'Am – F – C – G', 'tâm trạng, mạnh ở điệp khúc'], ['I – vi – IV – V', 'C – Am – F – G', 'hoài cổ, ngọt'], ['IV – V – iii – vi', 'F – G – Em – Am', 'nhạc Nhật, nhạc Hoa, V-pop'], ['ii – V – I', 'Dm – G – C', 'jazz, chuyển đoạn mượt']], [
      [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]], [[45, 60, 64, 69], [41, 60, 65, 69], [48, 60, 64, 67], [43, 59, 62, 67]], [[48, 60, 64, 67], [45, 60, 64, 69], [41, 60, 65, 69], [43, 59, 62, 67]],
      [[41, 60, 65, 69], [43, 59, 62, 67], [40, 59, 64, 67], [45, 60, 64, 69]], [[50, 62, 65, 69], [43, 59, 62, 67], [48, 60, 64, 67]]]),
    van(`Giọng thứ có bộ hợp âm của giọng trưởng song song. La thứ: Am, Bdim, C, Dm, Em, F, G. Riêng hợp âm bậc 5 hay đổi từ **Em** thành **E** hoặc **E7** để kéo về Am mạnh hơn (đó là gam thứ hòa thanh ở bậc 6).`, 'Giọng thứ thì sao?'),
    nham('Gặp hợp âm **ngoài bảy cái** của giọng thì chưa chắc là ghi sai. Tác giả hay mượn hợp âm để tạo bất ngờ, ví dụ Fm trong bài giọng Đô trưởng.'),
    van(`Bạn đã đi hết 7 bậc. Thử áp dụng cho một bài thật:

- Tìm **nhịp** (bậc 4) bằng cách đếm phách mạnh.
- Tìm **giọng** (bậc 6) từ hóa biểu hoặc hợp âm kết.
- Viết các hợp âm thành **số La Mã** (bậc 7).
- Xem câu hát **bắt đầu và kết** ở bậc nào, có **quãng nhảy** nào khó (bậc 5).
- Cao hoặc thấp quá thì **dịch giọng** cho vừa.`, 'Ghép tất cả lại'),
    lam('Mở Phân tích bài hát, thả vào một bài bạn thích. Lấy tông và hợp âm web tìm được, tự đổi ra số La Mã.'),
  ],
  brief: [
    bang(['Giọng', '1', '2', '3', '4', '5', '6', '7'], [['Trưởng', 'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], ['C', 'C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim'], ['Thứ tự nhiên', 'i', 'ii°', 'III', 'iv', 'v (V)', 'VI', 'VII'], ['Am', 'Am', 'Bdim', 'C', 'Dm', 'Em (E7)', 'F', 'G']]),
    van('- Chủ: I, vi, iii. Hạ át: IV, ii. Át: V, vii°.'),
    bang(['Vòng', 'Ở giọng Đô'], [['I – V – vi – IV', 'C – G – Am – F'], ['vi – IV – I – V', 'Am – F – C – G'], ['IV – V – iii – vi', 'F – G – Em – Am'], ['ii – V – I', 'Dm – G – C']], [
      [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]], [[45, 60, 64, 69], [41, 60, 65, 69], [48, 60, 64, 67], [43, 59, 62, 67]], [[41, 60, 65, 69], [43, 59, 62, 67], [40, 59, 64, 67], [45, 60, 64, 69]], [[50, 62, 65, 69], [43, 59, 62, 67], [48, 60, 64, 67]]]),
  ],
  quiz: [
    chon('Trong giọng Đô trưởng, hợp âm bậc V là gì?', ['G', 'F', 'Am', 'Em'], 'Bậc 5 của gam là Sol, dựng được Sol Si Rê.'),
    chon('Trong giọng trưởng, những bậc nào cho hợp âm trưởng?', ['I, IV, V', 'ii, iii, vi', 'I, ii, iii', 'Tất cả'], 'ii, iii, vi là thứ, vii là giảm.'),
    chon('Vòng I – V – vi – IV ở giọng Sol trưởng là gì?', ['G – D – Em – C', 'G – C – Em – D', 'C – G – Am – F', 'G – D – Am – C'], 'Sol trưởng: I là G, V là D, vi là Em, IV là C.'),
    chon('Hợp âm nào kéo về C mạnh nhất?', ['G7', 'Am', 'Em', 'F'], 'G7 là hợp âm át, có cảm âm Si.'),
    chon('Hợp âm nào KHÔNG nằm trong giọng Đô trưởng?', ['Fm', 'Dm', 'Em', 'G'], 'Trong giọng Đô trưởng, bậc IV là F trưởng.'),
    chon('Bài giọng La thứ hay dùng E7 thay cho Em. Vì sao?', ['Có Sol♯ kéo về La mạnh hơn', 'Vì E7 dễ bấm hơn', 'Vì Em không thuộc La thứ', 'Để đổi sang giọng Mi'], 'Sol♯ là cảm âm của La, lấy từ gam thứ hòa thanh.'),
    chon('Nghe đoạn này. Hợp âm cuối đã về nhà chưa?', ['Chưa, đang ở hợp âm át', 'Rồi, đã về hợp âm chủ'], 'C – F – G: dừng ở G nên nghe lửng.', { play: [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67]], gap: 1.1 }),
    chon('Bài giọng C có vòng C – G – Am – F. Hạ xuống 2 nửa cung thì vòng mới là gì?', ['B♭ – F – Gm – E♭', 'A – E – F♯m – D', 'B – F♯ – G♯m – E', 'D – A – Bm – G'], 'Mỗi hợp âm cùng xuống 2 nửa cung, trưởng vẫn trưởng, thứ vẫn thứ.'),
  ],
  more: [['/phan-tich', 'Phân tích bài hát: tìm tông và hợp âm'], ['/hoc-nhac/hoa-am/vonghopam', 'Sổ tay: hợp âm trong giọng và vòng hợp âm'], ['/phoi-nhac', 'Phối nhạc: nghe vòng hợp âm với nhiều nhạc cụ']],
};
export default lesson;
