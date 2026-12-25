// Tự làm beat bài 1: beat gồm những gì, màn hình Phối nhạc có những phần nào, bấm nhầm thì làm sao.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'lam-quen', title: 'Làm quen với trang trống', summary: 'Beat gồm những gì, mỗi phần trên màn hình để làm gì, và mở trang trống đầu tiên.', minutes: 10,
  blocks: [
    { type: 'text', md: `Khóa này dành cho người **chưa biết gì**: chưa biết nhạc lý, chưa mở phần mềm làm nhạc bao giờ. Bạn không cần đàn, không cần cài gì. Chỉ cần điện thoại hoặc máy tính, và nên có **tai nghe** vì loa điện thoại gần như không phát ra tiếng bass.

Hết khóa bạn có một beat **do chính tay bạn đặt từng nốt**, dài đủ mở đầu, lời và điệp khúc, tải về được. Cả khóa chỉ làm một beat, mỗi bài thêm một lớp. Đây là thứ bạn sẽ làm ra ở phần điệp khúc:` },
    { type: 'board', song: 'cau-tra-loi', kind: 'lead', caption: 'Bấm Nghe cả beat. Mỗi thanh cam là một nốt. Giờ nhìn chưa hiểu cũng không sao, bài 2 sẽ chỉ cách đọc.' },
    { type: 'text', md: `**Một beat gồm bốn lớp**

Beat nào nghe cũng phức tạp, nhưng tách ra thì hầu hết chỉ có bốn việc:

- **Trống**: giữ nhịp, làm bạn gật đầu.
- **Hợp âm**: vài nốt vang cùng lúc, tạo màu vui hay buồn. Thường là piano hoặc guitar.
- **Bass**: nốt trầm nằm dưới cùng, nối trống với hợp âm. Nhỏ mà thiếu là thấy rỗng ngay.
- **Giai điệu**: câu nhạc bạn ngân nga lại được.

Bấm lần lượt bốn nút dưới đây để nghe từng lớp chồng lên nhau.` },
    { type: 'board', song: 'don-trong', kind: 'drum', caption: 'Lớp 1: chỉ có trống.' },
    { type: 'board', song: 'hop-am', kind: 'chord', caption: 'Lớp 2: bấm Nghe cả beat để nghe trống cộng hợp âm.' },
    { type: 'board', song: 'bass-kick', kind: 'bass', caption: 'Lớp 3: thêm bass. Để ý bài bỗng dày và chắc hơn hẳn.' },
    { type: 'text', md: `**Mở trang trống**

- Vào mục **Phối nhạc** (nhóm Công cụ).
- Ở thẻ **Tự làm từ trang trống** có ba nút. **Hướng dẫn từng bước** là web chỉ chỗ cho bạn bấm. **Mở trang trống** là tự do hoàn toàn. **Xem bài giảng** đưa về khóa này.

Lần đầu hãy chọn **Hướng dẫn từng bước**.` },
    { type: 'image', src: 'tu-lam-beat/man-hinh.webp', w: 896, h: 1973, alt: 'Màn hình Phối nhạc với sáu phần được đánh số', caption: 'Màn hình lúc đang làm beat. Số trên hình khớp với bảng bên dưới.' },
    { type: 'table', head: ['Số', 'Tên', 'Để làm gì'], rows: [
      [1, 'Thanh phát', 'Nghe, dừng, đổi tốc độ, đổi tông, hoàn tác. Luôn nằm trên cùng.'],
      [2, 'Thẻ đoạn', 'Đoạn đang sửa: dài mấy ô nhịp, dùng những hợp âm nào.'],
      [3, 'Nhạc cụ', 'Danh sách nhạc cụ. Bấm tên một nhạc cụ để mở bảng nốt của nó.'],
      [4, 'Bảng nốt', 'Chỗ bạn đặt từng nốt. Đây là nơi bạn ở lâu nhất.'],
      [5, 'Sắp xếp bài', 'Nhìn cả bài: đoạn nào có nhạc cụ nào.'],
      [6, 'Xong rồi', 'Đặt tên, tải về, hoặc hát lên beat.'],
    ] },
    { type: 'text', md: `**Bốn điều làm bạn yên tâm bấm lung tung**

- **Bấm nhầm thì hoàn tác.** Mũi tên cong ở thanh phát lùi được 80 bước.
- **Bài tự lưu.** Lần sau vào lại thấy ở thẻ **Bài của bạn**. Bài nằm trên đúng máy và trình duyệt bạn đang dùng, đổi máy thì không thấy.
- **Vừa nghe vừa sửa được.** Cứ để nhạc chạy lặp, bấm thêm nốt là nghe thấy ở vòng sau.
- **Không có đáp án sai.** Hướng dẫn chỉ là một cách. Xong khóa rồi bạn đổi thoải mái.` },
    { type: 'practice', step: 'them-trong', text: 'Mở trang trống và thêm bộ trống đầu tiên.' },
    { type: 'text', md: `**Nếu bạn từng mở FL Studio hoặc BandLab**

Ý tưởng giống nhau, chỉ khác tên gọi. Học ở đây xong, mở mấy phần mềm đó bạn sẽ thấy quen.` },
    { type: 'table', head: ['Ở đây', 'FL Studio', 'BandLab'], rows: [
      ['Bảng nốt của trống', 'Channel Rack', 'Drum Machine'],
      ['Bảng nốt của đàn, bass', 'Piano roll', 'MIDI Editor'],
      ['Đoạn', 'Pattern', 'Region'],
      ['Sắp xếp bài', 'Playlist', 'Timeline (màn hình chính)'],
      ['To nhỏ, trái phải, vang', 'Mixer', 'Volume, Pan, Effects của từng track'],
    ] },
  ],
  quiz: [
    chon('Bốn lớp cơ bản của một beat là gì?', ['Trống, hợp âm, bass, giai điệu', 'Trống, hát, múa, đèn', 'Bốn bộ trống khác nhau', 'Mở đầu, lời, điệp khúc, kết'], 'Mở đầu, lời, điệp khúc là các đoạn của bài, không phải các lớp.'),
    chon('Bấm nhầm thì làm gì?', ['Bấm mũi tên cong để hoàn tác', 'Tải lại trang', 'Làm lại từ đầu', 'Xóa cả bài'], 'Lùi được 80 bước.'),
    chon('Lớp nào nằm trầm nhất và nối trống với hợp âm?', ['Bass', 'Giai điệu', 'Chập', 'Sáo'], 'Bass nghe rõ nhất bằng tai nghe.'),
    chon('Muốn đặt từng nốt cho một nhạc cụ thì vào đâu?', ['Bấm tên nhạc cụ để mở bảng nốt', 'Thẻ Xong rồi', 'Nút Cả bài', 'Mục Phòng thu'], 'Bảng nốt mở ra ngay dưới tên nhạc cụ.'),
    chon('Vì sao nên đeo tai nghe khi làm beat?', ['Loa điện thoại gần như không phát ra tiếng trầm', 'Để nhạc to hơn', 'Bắt buộc mới chạy được', 'Để nhạc nhanh hơn'], 'Không nghe thấy bass thì không chỉnh được bass.'),
  ],
};
export default lesson;
