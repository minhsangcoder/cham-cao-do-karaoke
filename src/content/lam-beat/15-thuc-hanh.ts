// Làm beat bài 15: thực hành làm một beat từ đầu tới cuối, danh sách kiểm tra và lộ trình luyện 30 ngày.
import { chon } from '../nhac-cu/tao';
import type { Clip, Lesson } from './types';

const c = { bpm: 96, bars: 4, minor: true, prog: 'F G Em Am' };
const T: Clip['voices'][0] = ['drum', 'trong-dance', 'pop', { vol: 64 }], B: Clip['voices'][0] = ['bass', 'bass-tong-hop', 'pop', { vol: 60, duck: 30 }], P: Clip['voices'][0] = ['chord', 'piano', 'lech', { vol: 58, rev: 18 }], D: Clip['voices'][0] = ['chord', 'pad', 'giu', { vol: 54, rev: 35, duck: 40 }], L: Clip['voices'][0] = ['lead', 'guitar-dien', 'dap', { vol: 62, rev: 30, echo: 20 }];
const lesson: Lesson = {
  id: 'thuc-hanh', title: 'Thực hành: một beat từ A đến Z', summary: 'Làm theo từng bước trong khoảng một giờ, có danh sách kiểm tra và lộ trình 30 ngày.', minutes: 20,
  blocks: [
    { type: 'text', md: `Mở mục **Phối nhạc** ở một tab khác rồi làm theo. Mục tiêu là **làm xong**, không phải làm hay. Mười beat xong dạy bạn nhiều hơn một beat dang dở suốt ba tháng.

**Bước 1 (5 phút): quyết định**

Bài mẫu này: pop buồn mà có nhịp, giọng thứ, 96 BPM. Ở trang đầu, tới thẻ **Dựng beat mới**, chọn V-pop, chọn tông La thứ, bấm **Dựng beat**. Đổi BPM thành 96.

**Bước 2 (10 phút): điệp khúc**

Chọn đoạn **Điệp khúc**, bấm phát để lặp đoạn. Đổi hợp âm thành **F G Em Am**. Nghe từng lớp để biết mình đang nhắm tới đâu:` },
    { type: 'clips', items: [{ label: 'Trống', ...c, voices: [T] }, { label: '+ Bass', ...c, voices: [T, B] }, { label: '+ Piano', ...c, voices: [T, B, P] }, { label: '+ Pad', ...c, voices: [T, B, P, D] }, { label: '+ Guitar đáp', ...c, voices: [T, B, P, D, L] }] },
    { type: 'text', md: `**Bước 3 (10 phút): trống và bass của riêng bạn**

- Mở bảng của Trống. Bỏ một tiếng kick, thêm một tiếng chỗ khác. Thêm hai ghost note.
- Thử ba kiểu bass, giữ kiểu khớp với kick nhất.

**Bước 4 (10 phút): giai điệu**

- Mở bảng nốt của Giai điệu. Xóa hết rồi tự đặt 4 đến 6 nốt trên các hàng cam nhạt.
- Lặp câu đó, đổi hai nốt cuối ở lần thứ hai.

**Bước 5 (10 phút): dựng cả bài**

- **Mở đầu**: chỉ piano và pad. **Lời**: bỏ lead, trống mức Nhẹ. **Chuẩn bị**: bỏ bass.
- **Điệp khúc cuối**: mức Căng. **Kết**: chỉ piano.
- Chuyển sang nghe **Cả bài**, ghi ra chỗ thấy chán. Chỗ đó thêm hoặc bớt đúng một nhạc cụ.

**Bước 6 (10 phút): mix**

Theo thứ tự ở bài 12: âm lượng, trái phải, vang, sáng tối. Nghe thử bằng loa điện thoại.

**Bước 7 (5 phút): xuất**

Đặt tên bài, xuất WAV. Bấm **Hát lên beat này** nếu muốn thu giọng luôn.` },
    { type: 'table', head: ['Kiểm tra', 'Đạt khi'], rows: [['Nhịp', 'Đầu bạn tự gật khi nghe'], ['Trầm', 'Bass và kick không ù, nghe được trên loa nhỏ'], ['Giai điệu', 'Tắt nhạc rồi vẫn ngân nga lại được'], ['Tương phản', 'Điệp khúc to và đầy hơn lời rõ rệt'], ['Chỗ cho lời', 'Bạn hát thử lên mà không phải gào'], ['Độ dài', 'Không đoạn nào làm bạn muốn tua'], ['Giấy phép', 'Mọi sample đều có quyền dùng, đã lưu bằng chứng']] },
    { type: 'text', md: `**Lộ trình 30 ngày**

- **Tuần 1: trống.** Mỗi ngày một mẫu trống 4 ô nhịp ở một thể loại khác. Không làm gì khác.
- **Tuần 2: trống, bass, hợp âm.** Mỗi ngày một loop 8 ô. Thử mỗi ngày một vòng hợp âm mới.
- **Tuần 3: giai điệu.** Lấy lại 7 loop tuần trước, viết hook cho từng cái.
- **Tuần 4: hoàn thiện.** Chọn 3 loop hay nhất, dựng cả bài, mix, xuất, gửi cho ba người nghe.

**Khi thấy mọi thứ đều dở**

Chuyện này ai cũng gặp: tai bạn tiến bộ nhanh hơn tay. Cách qua được là **làm xong nhiều**, đặt giờ một tiếng cho mỗi beat, xong thì cất đi và làm cái mới. Sau một tháng nghe lại cái đầu tiên bạn sẽ thấy khác.

**Học tiếp ở đâu trong web**

- **Sổ tay nhạc lí**: phần sáng tác, mix, master và Ableton đi sâu hơn.
- **Phân tích bài hát**: xem BPM, tông, hợp âm của bài bạn thích.
- **Tạo SFX**: tự làm tiếng dâng, tiếng bùng, tiếng chuyển đoạn.
- **Phòng thu**: thu giọng và hoàn thiện bài.` },
    { type: 'open', beat: 'pho-len-den', text: 'Chưa muốn bắt đầu từ trang trắng? Mở beat này rồi thay hợp âm, giai điệu và trống thành của bạn.' },
  ],
  quiz: [
    chon('Người mới nên ưu tiên điều gì?', ['Làm xong nhiều beat', 'Làm một beat thật hoàn hảo', 'Mua thiết bị đắt', 'Học hết lý thuyết rồi mới làm'], 'Mỗi beat làm xong dạy bạn trọn quy trình.'),
    chon('Nghe cả bài thấy một đoạn chán thì làm gì?', ['Thêm hoặc bớt đúng một nhạc cụ', 'Xóa cả bài', 'Tăng BPM cả bài', 'Thêm năm nhạc cụ'], 'Thay đổi nhỏ thường là đủ.'),
    chon('Dấu hiệu giai điệu tốt là gì?', ['Tắt nhạc vẫn ngân nga lại được', 'Có nhiều nốt', 'Rất cao', 'Rất nhanh'], 'Nhớ được là hay.'),
    chon('Đoạn chuẩn bị trong bài mẫu bỏ nhạc cụ nào?', ['Bass', 'Piano', 'Trống', 'Pad'], 'Để điệp khúc vào nghe nặng hẳn.'),
    chon('Bước nào nên làm trước?', ['Điệp khúc', 'Mở đầu', 'Mix', 'Xuất file'], 'Có đoạn đầy nhất rồi bớt dần ra các đoạn khác.'),
  ],
};
export default lesson;
