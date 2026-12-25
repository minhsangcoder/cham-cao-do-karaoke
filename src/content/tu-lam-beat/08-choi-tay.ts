// Tự làm beat bài 8: chơi bằng phím đệm, bàn phím máy tính, gõ nhịp và ghi lại.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'choi-tay', title: 'Chơi bằng tay và ghi lại', summary: 'Gõ trống, chơi đàn bằng ngón tay hoặc bàn phím máy tính, web chép thành nốt.', minutes: 9,
  blocks: [
    { type: 'text', md: `Bấm từng ô thì chính xác, nhưng nhiều người nghĩ ra nhạc bằng tay nhanh hơn bằng mắt. Mỗi nhạc cụ đều có nút **Chơi tay**. Bấm vào, một hàng phím to hiện ra.

- **Trống**: mỗi phím một tiếng trống.
- **Hợp âm**: mỗi phím là **cả một hợp âm**, chỉ gồm các hợp âm hợp tông. Bấm phím nào cũng thuận tai.
- **Bass, giai điệu**: mỗi phím một nốt trong tông, thấp đến cao từ trái sang phải. Không có phím nào chỏi.

Vì vậy bạn cứ bấm bừa rồi nghe, không sợ sai.` },
    { type: 'image', src: 'tu-lam-beat/choi-tay.webp', w: 792, h: 150, alt: 'Bảng Chơi tay của trống với các phím và nút Ghi', caption: 'Bảng Chơi tay của trống. Chữ nhỏ dưới mỗi phím là phím tương ứng trên bàn phím máy tính.' },
    { type: 'text', md: `**Trên máy tính** dùng hàng phím giữa: **A S D F G H J K L ;** ứng với phím thứ nhất đến thứ mười. **Trên điện thoại** thì chạm bằng ngón tay, dùng hai ngón cũng được.

**Ghi lại**

- Bấm **Gõ nhịp** để có tiếng tích tắc theo phách. Tiếng cao là đầu ô nhịp.
- Bấm **Ghi**. Đoạn tự chạy lặp.
- Nghe một vòng cho quen, rồi chơi. Bạn chơi gì, vòng sau nghe lại cái đó.
- Chơi tiếp thì nốt mới **chồng thêm** lên nốt cũ. Vòng đầu gõ trống cái, vòng hai gõ trống lẫy, vòng ba gõ chập, không cần chơi cùng lúc.
- Bấm **Đang ghi** lần nữa để thôi ghi, nhạc vẫn chạy.

Bạn chơi hơi sớm hay hơi muộn cũng không sao: web tự kéo nốt vào ô lưới gần nhất. Hỏng thì hoàn tác, hoặc bấm **Xóa hết nốt** rồi ghi lại.` },
    { type: 'practice', step: 'cau-hoi', text: 'Mở bài đã có trống, đàn, bass. Bấm Chơi tay ở nhạc cụ giai điệu, bấm Ghi rồi thử tìm một câu của riêng bạn. Bỏ qua các khung nét đứt cũng được.' },
    { type: 'text', md: `**Bài tập 10 phút**

- Mở trang trống mới, thêm Trống, bấm Chơi tay.
- Vòng 1: chỉ gõ trống cái theo tiếng tích tắc cao và tiếng thứ ba.
- Vòng 2: gõ trống lẫy ở tiếng thứ hai và thứ tư.
- Vòng 3: gõ chập đều.
- Thêm Hợp âm, bấm Chơi tay, mỗi ô nhịp giữ một phím.
- Dừng, mở bảng nốt xem web đã chép những gì. Chỗ nào lệch thì sửa bằng tay.` },
    { type: 'text', md: `**Khi ghi bị trễ**

Tai nghe **Bluetooth** phát tiếng chậm hơn thật một quãng khá rõ, nên nghe và bấm không khớp. Dùng tai nghe có dây hoặc loa máy lúc ghi. Nếu vẫn lệch đều một ô, ghi xong thì dời nốt trên bảng.

**Giảm tốc độ để ghi**

Câu khó quá thì hạ BPM xuống 60, ghi xong trả lại 90. Nốt giữ nguyên chỗ trên lưới nên không bị méo.` },
  ],
  quiz: [
    chon('Các phím Chơi tay của nhạc cụ giai điệu gồm những nốt nào?', ['Nốt trong tông của bài', 'Đủ 88 phím đàn', 'Chỉ một nốt', 'Các tiếng trống'], 'Nên bấm phím nào cũng thuận tai.'),
    chon('Chơi thêm ở vòng sau khi đang ghi thì sao?', ['Nốt mới chồng thêm lên nốt cũ', 'Nốt cũ bị xóa', 'Bài dừng lại', 'Tạo bài mới'], 'Nhờ vậy ghi được từng tiếng trống một.'),
    chon('Chơi hơi lệch nhịp thì web làm gì?', ['Kéo nốt vào ô lưới gần nhất', 'Bỏ nốt đó', 'Báo lỗi', 'Đổi BPM'], 'Bạn không cần chơi chính xác tuyệt đối.'),
    chon('Vì sao không nên dùng tai nghe Bluetooth khi ghi?', ['Tiếng tới tai bị trễ nên bấm lệch', 'Tiếng nhỏ', 'Không nghe được bass', 'Làm hỏng bài'], 'Dùng tai nghe có dây hoặc loa máy.'),
    chon('Câu nhạc khó chơi kịp thì làm gì?', ['Hạ BPM, ghi xong trả lại', 'Bỏ luôn', 'Tăng BPM', 'Đổi sang trống'], 'Nốt giữ nguyên vị trí trên lưới.'),
  ],
};
export default lesson;
