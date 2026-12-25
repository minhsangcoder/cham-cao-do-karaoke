// Tự làm beat bài 10: đổi tiếng, cân to nhỏ, trái phải, vang, rồi tải về.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'chinh-tieng', title: 'Chỉnh tiếng và tải về', summary: 'Cân to nhỏ, trái phải, vang, kiểm tra bằng loa điện thoại rồi xuất file.', minutes: 11,
  blocks: [
    { type: 'text', md: `Nốt đã xong, giờ làm cho từng lớp **nghe rõ mà không giành nhau**. Việc này gọi là **mix**. Người mới chỉ cần bốn thanh trượt, và làm đúng thứ tự dưới đây.

**Bước 1: chọn tiếng**

Trước khi chỉnh, hãy chắc mình thích tiếng nhạc cụ đó. Mở từng nhạc cụ, thử vài lựa chọn ở ô **Nhạc cụ**. Chọn đúng tiếng thì gần như không phải chỉnh. Muốn nhiều tiếng hơn, bật **Dân chuyên** ở đầu trang để có đủ khoảng 180 nhạc cụ.

**Bước 2: cân to nhỏ**

Chọn đoạn Điệp khúc, bấm nghe. Kéo **thanh trượt cạnh tên từng nhạc cụ**:

- Kéo hết về bên trái.
- Đưa **trống** lên khoảng hai phần ba.
- Đưa **bass** lên tới khi nghe rõ nốt mà trống cái vẫn nổi.
- Đưa **giai điệu** lên tới khi nghe rõ.
- Đưa **đàn** lên sau cùng, vừa đủ thấy bài đầy. Đàn là lớp hay bị để to quá nhất.` },
    { type: 'table', head: ['Nhạc cụ', 'To nhỏ gợi ý', 'Vang', 'Trái, phải'], rows: [['Trống', 'khoảng 68', '5 đến 15', 'Giữa'], ['Bass', 'khoảng 70', '0', 'Giữa'], ['Đàn', 'khoảng 50', '20 đến 30', 'Trái 15 đến 25'], ['Giai điệu', 'khoảng 58', '30 đến 40', 'Phải 15 đến 25']] },
    { type: 'practice', step: 'can-to-nho', text: 'Cân to nhỏ cho bốn nhạc cụ.' },
    { type: 'text', md: `**Bước 3: vang và trái phải**

Bấm tên nhạc cụ, kéo xuống mở **Chỉnh tiếng**.

- **Vang**: tiếng ngân như trong phòng rộng. Nhiều vang thì nhạc cụ lùi ra xa. Bass và trống cái để gần như khô.
- **Trái, phải**: đặt đàn lệch nhẹ một bên, giai điệu lệch nhẹ bên kia, giữa nhường cho giọng hát. Trống và bass luôn ở giữa.
- **Nhại**: tiếng lặp lại theo nhịp. Thử 15 đến 25 cho giai điệu thưa nốt.
- **Tối, sáng**: kéo về phía tối nếu đàn nghe chói.
- **Nhún theo trống cái**: mỗi lần trống cái đánh thì nhạc cụ này nhỏ xuống một chút. Thử 30 cho bass để trống cái rõ hơn.` },
    { type: 'clips', items: [
      { label: 'Để nguyên mặc định', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 60, rev: 15 }], ['bass', 'bass', 'pop', { vol: 60, rev: 15 }], ['chord', 'piano', 'giu', { vol: 78, rev: 15 }], ['lead', 'dan-dien', 'dap', { vol: 44, rev: 15 }]] },
      { label: 'Đã chỉnh', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 68, rev: 10 }], ['bass', 'bass', 'pop', { vol: 70, rev: 0, duck: 25 }], ['chord', 'piano', 'giu', { vol: 50, rev: 26, pan: -20 }], ['lead', 'dan-dien', 'dap', { vol: 60, rev: 36, pan: 20, echo: 15 }]] },
    ], caption: 'Cùng nốt, cùng nhạc cụ. Bản đầu đàn to lấn hết, bản sau lớp nào ra lớp đó.' },
    { type: 'text', md: `**Bước 4: kiểm tra**

- **Nghe rất nhỏ.** Vẫn nhận ra trống lẫy và giai điệu là được.
- **Nghe bằng loa điện thoại.** Mất hẳn bass thì thử đổi sang tiếng bass sáng hơn như Bass điện.
- **Nghỉ tai 10 phút** rồi nghe lại. Tai mệt sẽ quen với cái sai.
- **Nghe Cả bài một lần không đụng tay.** Ghi ra giấy chỗ nào khó chịu, rồi mới sửa.

**Bước 5: đặt tên và tải về**

Ở thẻ **Xong rồi**:` },
    { type: 'table', head: ['Nút', 'Khi nào dùng'], rows: [['M4A', 'File nhẹ, gửi bạn bè, đăng mạng'], ['WAV', 'Giữ nguyên chất lượng, để làm tiếp hoặc gửi cho người mix'], ['Hát lên beat này', 'Sang Phòng thu, thu giọng trên beat'], ['MIDI', 'Mang nốt sang FL Studio, Ableton, GarageBand'], ['Từng nhạc cụ (ZIP)', 'Mỗi nhạc cụ một file để mix ở phần mềm khác']] },
    { type: 'practice', step: 'tai-ve', text: 'Mở bài đã xong tất cả các bước, đặt tên và tải về.' },
    { type: 'text', md: `Beat này do bạn làm ra nên bạn được đăng, hát lên và dùng để kiếm tiền. Vòng Am F C G ai cũng dùng được, không ai giữ bản quyền một vòng hợp âm. Riêng câu giai điệu trong khóa là bài tập chung, nên khi làm bài của mình hãy **tự viết giai điệu mới**.` },
  ],
  quiz: [
    chon('Việc đầu tiên khi cân to nhỏ là gì?', ['Kéo hết xuống rồi đưa trống lên trước', 'Thêm vang cho mọi thứ', 'Kéo mọi thứ lên tối đa', 'Tải về luôn'], 'Trống làm mốc, các lớp khác theo sau.'),
    chon('Lớp nào hay bị để to quá nhất?', ['Đàn chơi hợp âm', 'Trống lẫy', 'Bass', 'Chập'], 'Nó chỉ là nền, vừa đủ thấy đầy.'),
    chon('Nhiều vang làm nhạc cụ nghe thế nào?', ['Lùi ra xa', 'Gần hơn', 'Nhanh hơn', 'Trầm hơn'], 'Khô là gần, vang là xa.'),
    chon('Những thứ nào nên ở chính giữa?', ['Trống, bass và giọng hát', 'Đàn và sáo', 'Không có gì', 'Tất cả'], 'Các nhạc cụ khác lệch nhẹ hai bên để nhường chỗ.'),
    chon('Muốn làm tiếp trong FL Studio thì tải gì?', ['MIDI hoặc từng nhạc cụ', 'Ảnh chụp màn hình', 'Chỉ M4A', 'Không làm được'], 'MIDI là bản nốt, ZIP là tiếng từng nhạc cụ.'),
  ],
};
export default lesson;
