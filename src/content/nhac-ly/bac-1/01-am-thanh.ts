// Bậc 1, bài 1: âm thanh có nhạc tính, bốn tính chất của âm.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nghe, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'am-thanh', title: 'Âm thanh và âm nhạc', minutes: 7,
  summary: 'Vì sao có tiếng hát theo được, có tiếng thì không. Bốn tính chất của một âm.',
  blocks: [
    van(`Khi một vật rung, nó đẩy không khí rung theo, và tai bạn nghe thành **âm thanh**. Dây đàn rung, mặt trống rung, hai dây thanh trong cổ họng bạn rung khi hát.

Có hai loại âm thanh:

- **Âm có cao độ rõ**: rung đều đặn, bạn hát theo được. Ví dụ tiếng đàn, tiếng sáo, tiếng hát.
- **Tiếng động**: rung lộn xộn, không hát theo được. Ví dụ tiếng vỗ tay, tiếng mưa, tiếng gõ bàn.

Âm nhạc dùng cả hai: giai điệu dùng loại đầu, còn trống và bộ gõ dùng nhiều loại sau.`, 'Âm thanh từ đâu ra?'),
    hinh('Đặt tay lên cổ rồi ngân "a". Bạn sẽ thấy cổ rung. Hát cao hơn thì nó rung nhanh hơn, tuy tay bạn khó đếm được.'),
    van(`Mỗi nốt nhạc bạn nghe đều có đủ bốn tính chất này. Cả lộ trình 7 bậc thật ra là học cách ghi lại và dùng chúng.`, 'Bốn tính chất của một âm'),
    bang(['Tính chất', 'Trả lời câu hỏi', 'Do đâu', 'Học ở'], [
      ['Cao độ', 'Cao hay thấp?', 'Rung nhanh hay chậm', 'Bậc 1, 2'],
      ['Trường độ', 'Dài hay ngắn?', 'Rung trong bao lâu', 'Bậc 3, 4'],
      ['Cường độ', 'To hay nhỏ?', 'Rung mạnh hay nhẹ', 'Bậc 4 (phách mạnh, nhẹ)'],
      ['Âm sắc', 'Tiếng của ai, của đàn gì?', 'Vật nào rung, rung kiểu gì', 'Tai bạn đã biết sẵn'],
    ]),
    nghe([['Thấp rồi cao', [48, 72], 0.9], ['Dài rồi ngắn', [60, [], [], 60, 60, 60], 0.35]], 'Nút đầu đổi cao độ. Nút sau vẫn một nốt, chỉ đổi độ dài.'),
    van(`Tốc độ rung gọi là **tần số**, đo bằng **Hz** (số lần rung trong một giây). Rung càng nhanh, âm càng **cao**.

Nốt La giữa đàn piano rung **440 lần mỗi giây**, viết là 440 Hz. Đây là nốt chuẩn mà các nhạc cụ thường dùng để lên dây cho khớp nhau.`, 'Cao độ và tần số'),
    nham('**Cao** không phải là **to**. "Hát cao lên" là đổi cao độ, "hát to lên" là đổi cường độ. Nhiều người khi lên nốt cao thì tự nhiên hét to hơn, nhưng hai việc này tách rời nhau được.'),
    nho('Bốn chữ: **cao, dài, to, màu**. Cao độ, trường độ, cường độ, âm sắc (màu của tiếng).'),
    lam('Hát một nốt "a" vừa sức. Giữ nguyên nốt đó, hát nhỏ dần rồi to dần. Nếu nốt không bị đẩy lên khi to ra là bạn đã tách được cao độ với cường độ.'),
  ],
  brief: [
    bang(['Tính chất', 'Nghĩa', 'Vật lý'], [['Cao độ', 'cao, thấp', 'tần số (Hz)'], ['Trường độ', 'dài, ngắn', 'thời gian'], ['Cường độ', 'to, nhỏ', 'biên độ'], ['Âm sắc', 'màu tiếng', 'các họa âm']]),
    van('- Âm có cao độ rõ rung đều đặn, tiếng động thì không.\n- Nốt chuẩn: **La 4 (A4) = 440 Hz**.\n- Cao không phải là to.'),
  ],
  quiz: [
    chon('"Cao độ" của một âm là gì?', ['Âm đó cao hay thấp', 'Âm đó to hay nhỏ', 'Âm đó dài hay ngắn', 'Âm đó do nhạc cụ nào phát ra'], 'Cao độ là cao hay thấp, do tốc độ rung quyết định.'),
    chon('Vật rung nhanh hơn thì âm nghe thế nào?', ['Cao hơn', 'To hơn', 'Dài hơn', 'Thấp hơn'], 'Tần số lớn hơn thì cao độ cao hơn. To hay nhỏ là do rung mạnh hay nhẹ.'),
    chon('Piano và sáo cùng chơi nốt La 4, cùng độ dài, cùng độ to. Cái gì giúp bạn phân biệt được?', ['Âm sắc', 'Cao độ', 'Trường độ', 'Cường độ'], 'Ba tính chất kia giống nhau, chỉ còn âm sắc khác.'),
    chon('Nghe hai nốt. Nốt thứ hai khác nốt đầu ở chỗ nào?', ['Cao hơn', 'Thấp hơn', 'Không khác gì'], 'Nốt đầu là Mi, nốt sau là Si ở phía trên.', { play: [64, 71], gap: 0.9 }),
    chon('Tiếng nào KHÔNG có cao độ rõ?', ['Tiếng vỗ tay', 'Tiếng sáo', 'Tiếng hát', 'Tiếng đàn tranh'], 'Tiếng vỗ tay rung lộn xộn nên không hát theo được.'),
    chon('Ca sĩ được nhắc "hát nhỏ lại, giữ nguyên nốt". Người đó cần đổi gì?', ['Cường độ', 'Cao độ', 'Âm sắc', 'Trường độ'], 'Nhỏ lại là đổi cường độ, giữ nguyên nốt là không đổi cao độ.'),
  ],
  more: [['/hoc-nhac/nhac-li/amthanh', 'Sổ tay: âm thanh, tần số và cao độ'], ['/hat', 'Luyện tập: hát theo nốt']],
};
export default lesson;
