// Tự làm beat bài 7: viết giai điệu 4 ô nhịp bằng cách hỏi và trả lời.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'giai-dieu', title: 'Viết giai điệu', summary: 'Một câu hỏi, một câu trả lời, 16 nốt. Không cần năng khiếu, chỉ cần vài quy tắc.', minutes: 14,
  blocks: [
    { type: 'text', md: `Giai điệu là phần người ta nhớ. Nhiều người sợ nhất bước này vì nghĩ phải có cảm hứng. Thật ra giai điệu dễ nhớ thường được dựng bằng vài mẹo rất đơn giản, và bạn làm theo được ngay.

**Bốn quy tắc cho người mới**

- **Ít nốt.** Mỗi ô nhịp 3 đến 5 nốt là đủ.
- **Nốt dài đặt vào hàng cam.** Nốt ngắn lướt qua thì đứng đâu trên hàng sáng cũng được.
- **Đi từng bậc.** Nốt sau cách nốt trước một hai hàng có tên. Thỉnh thoảng mới nhảy xa một lần.
- **Lặp lại.** Nghĩ ra một nhịp ngắn rồi dùng lại, chỉ đổi vài nốt. Lặp là thứ làm người ta nhớ.` },
    { type: 'practice', step: 'them-giai-dieu', text: 'Thêm nhạc cụ giai điệu (mặc định là Piano điện).' },
    { type: 'text', md: `**Câu hỏi: ô 1 và 2**

Nhịp của câu là "dài, ngắn ngắn, dài". Trên lưới: một nốt 1/4 ở ô 1, hai nốt 1/8 ở ô 5 và 7, một nốt 1/2 ở ô 9.` },
    { type: 'table', head: ['Ô nhịp', 'Ô lưới 1', 'Ô lưới 5', 'Ô lưới 7', 'Ô lưới 9'], rows: [['1 (Am)', 'E5', 'D5', 'C5', 'E5'], ['2 (F)', 'C5', 'D5', 'C5', 'A4']] },
    { type: 'board', song: 'cau-hoi', kind: 'lead', bars: 2, caption: 'Câu hỏi dừng ở A4, một nốt của hợp âm F nên nghe yên.' },
    { type: 'practice', step: 'cau-hoi', text: 'Đặt 8 nốt của câu hỏi. Khung dài ngắn đã vẽ sẵn, chỉ cần bấm vào.' },
    { type: 'text', md: `**Câu trả lời: ô 3 và 4**

Giữ **y hệt nhịp**, chỉ đổi vài nốt. Ô 3 mở đầu giống ô 1 nên người nghe nhận ra ngay, rồi nốt cuối vọt lên G5 tạo điểm nhấn. Ô 4 hạ xuống và dừng ở D5, nghe còn lơ lửng, nên tai muốn nghe tiếp vòng sau.` },
    { type: 'table', head: ['Ô nhịp', 'Ô lưới 1', 'Ô lưới 5', 'Ô lưới 7', 'Ô lưới 9'], rows: [['3 (C)', 'E5', 'D5', 'C5', 'G5'], ['4 (G)', 'D5', 'C5', 'B4', 'D5']] },
    { type: 'board', song: 'cau-tra-loi', kind: 'lead', caption: 'Cả câu 4 ô nhịp. Nghe riêng trước, rồi nghe cùng cả beat.' },
    { type: 'practice', step: 'cau-tra-loi', text: 'Đặt 8 nốt của câu trả lời.' },
    { type: 'text', md: `Tới đây bạn đã có đủ bốn lớp. Bấm nghe lặp lại vài vòng, đây là beat **chính tay bạn** đặt.

**Tự viết câu của mình**

Khi đã làm xong bản mẫu, xóa giai điệu (nút **Xóa hết nốt**) và thử tự viết theo bốn bước:

- **Hát trước.** Cho trống, bass, đàn chạy lặp, ngân nga "la la" đại một câu ngắn. Không cần hay.
- **Gõ nhịp của câu đó lên bàn**, rồi đặt đúng số nốt ấy lên bảng, tất cả trên cùng một hàng cam.
- **Dời từng nốt** lên xuống cho giống câu bạn hát. Bấm nốt rồi bấm Cao hơn, Thấp hơn.
- **Lặp** câu đó ở ô 3, đổi hai nốt cuối.

Bí quá thì vào **Hát rồi tự phối beat** ở trang đầu: bạn hát, web chép nốt ra cho bạn xem.` },
    { type: 'table', head: ['Nghe thấy', 'Nguyên nhân hay gặp', 'Sửa'], rows: [
      ['Chỏi', 'Nốt dài không nằm trên hàng cam', 'Bấm Cao hơn hoặc Thấp hơn cho tới hàng cam gần nhất'],
      ['Lan man, không nhớ được', 'Mỗi ô một nhịp khác nhau', 'Dùng lại nhịp của ô 1 cho cả bốn ô'],
      ['Rối', 'Quá nhiều nốt', 'Xóa một nửa, giữ nốt ở đầu phách'],
      ['Nhàm', 'Mọi nốt cùng dài, cùng cao', 'Thêm một nốt cao hẳn ở ô 3, hoặc một chỗ nghỉ'],
      ['Lẫn vào tiếng đàn', 'Giai điệu cùng độ cao với hợp âm', 'Dời cả câu lên 12 hàng, hoặc đổi tiếng khác'],
    ] },
    { type: 'text', md: `**Nếu định hát lên beat**

Giai điệu nhạc cụ và giọng hát sẽ tranh nhau. Chỉ để nhạc cụ giai điệu ở mở đầu, đoạn nghỉ và cuối câu, còn lúc có lời thì tắt đi. Bài 9 chỉ cách bật tắt theo đoạn.` },
  ],
  quiz: [
    chon('Nốt dài nên đặt ở đâu?', ['Trên hàng cam nhạt', 'Hàng cao nhất', 'Hàng tối', 'Đâu cũng được'], 'Nốt dài nằm ngoài hợp âm dễ nghe chỏi.'),
    chon('Câu trả lời nên khác câu hỏi thế nào?', ['Giữ nhịp, đổi vài nốt', 'Khác hoàn toàn', 'Giống hệt từng nốt', 'Nhanh gấp đôi'], 'Quen mà không chán.'),
    chon('Giai điệu nghe rối thì làm gì trước?', ['Xóa bớt nốt', 'Thêm nhạc cụ', 'Tăng BPM', 'Thêm vang'], 'Ba đến năm nốt mỗi ô nhịp là đủ.'),
    chon('Có người hát thì nhạc cụ giai điệu nên thế nào?', ['Tắt hoặc thưa đi lúc có lời', 'To hơn giọng', 'Chơi liên tục', 'Đổi sang trống'], 'Nhường chỗ cho giọng.'),
    chon('Cách dễ nhất để người nghe nhớ giai điệu?', ['Lặp lại một nhịp ngắn', 'Dùng thật nhiều nốt', 'Mỗi ô một kiểu', 'Hát thật cao'], 'Lặp lại tạo ra trí nhớ.'),
  ],
};
export default lesson;
