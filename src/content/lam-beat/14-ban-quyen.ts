// Làm beat bài 14: bản quyền beat, các loại giấy phép, nguồn beat và tiếng miễn phí hợp lệ.
import { chon } from '../nhac-cu/tao';
import type { Lesson } from './types';

const lesson: Lesson = {
  id: 'ban-quyen', title: 'Bản quyền và nguồn beat miễn phí', summary: 'Beat free thật sự được làm gì, thuê hay mua đứt, và nơi lấy beat, tiếng trống hợp lệ.', minutes: 13,
  blocks: [
    { type: 'text', md: `Phần này giúp bạn tránh video bị tắt tiếng hoặc bài bị gỡ. Đây là kiến thức chung, không thay cho tư vấn pháp lý. Điều khoản của từng trang có thể đổi, nên **đọc lại trang giấy phép trước khi phát hành**.

**"Free" không có nghĩa là dùng gì cũng được**

Beat ghi "free" trên YouTube nhiều khi chỉ miễn phí **để nghe hoặc viết thử**. Đăng kiếm tiền thì phải mua giấy phép. Luôn tìm câu trả lời cho năm câu hỏi:

- Có được **đăng công khai** không?
- Có được **kiếm tiền** không (YouTube, Spotify, đi diễn)?
- Có phải **ghi tên** tác giả không, ghi thế nào?
- Có được **sửa** và hát lên không?
- Có **giới hạn** lượt nghe hoặc thời hạn không?

Không tìm thấy câu trả lời thì coi như **không được phép**, và nhắn hỏi tác giả. Chụp lại trang giấy phép và lưu cùng dự án.` },
    { type: 'table', head: ['Loại', 'Nghĩa là', 'Cần nhớ'], rows: [
      ['Thuê, không độc quyền (lease)', 'Bạn được dùng, người khác cũng thuê được beat đó', 'Thường có giới hạn lượt nghe và thời hạn'],
      ['Độc quyền (exclusive)', 'Sau bạn, tác giả không bán tiếp cho ai', 'Tác giả vẫn có thể giữ quyền tác giả, đọc hợp đồng'],
      ['CC0', 'Tác giả bỏ hết quyền', 'Dùng tự do, không cần ghi tên'],
      ['CC BY', 'Dùng tự do, kể cả kiếm tiền', 'Bắt buộc ghi tên tác giả và giấy phép'],
      ['CC BY-NC', 'Chỉ dùng không kiếm tiền', 'Bật kiếm tiền là vi phạm'],
      ['CC BY-ND', 'Không được sửa', 'Hát lên có thể bị coi là sửa, nên tránh'],
    ] },
    { type: 'text', md: `Hướng dẫn của TuneCore cho biết thuê beat không độc quyền thường khoảng **30 đến 150 đô la Mỹ**, mua độc quyền thường từ **300 đến hơn 1.000 đô la**.

**Beat trong web này**

15 beat mẫu trong mục Phối nhạc do MV Gym tự soạn. Bạn được **hát lên, đăng, kiếm tiền, sửa thoải mái, không cần ghi nguồn**. Một lưu ý: người khác cũng dùng được các beat đó, nên hãy đổi hợp âm, giai điệu hoặc nhạc cụ để bài của bạn không giống ai.

**Nơi lấy nhạc nền hợp lệ**` },
    { type: 'links', items: [
      { name: 'Pixabay Music', url: 'https://pixabay.com/music/', note: 'Miễn phí, không cần ghi tên, được sửa. Không được bán lại nguyên bản file nhạc. Xem trang giấy phép của họ trước khi dùng.' },
      { name: 'Giấy phép của Pixabay', url: 'https://pixabay.com/service/license-summary/', note: 'Bản tóm tắt được làm gì và không được làm gì.' },
      { name: 'Incompetech (Kevin MacLeod)', url: 'https://incompetech.com/music/royalty-free/music.html', note: 'Giấy phép CC BY 4.0: dùng được cả khi kiếm tiền, bắt buộc ghi tên tác giả đúng mẫu.' },
      { name: 'Thư viện âm thanh YouTube', url: 'https://support.google.com/youtube/answer/3376882', note: 'Trong YouTube Studio. Bài có biểu tượng CC thì phải ghi tên. YouTube không hướng dẫn việc dùng ở nền tảng khác.' },
      { name: 'BandLab: giấy phép beat', url: 'https://help.bandlab.com/hc/en-us/articles/17686306885913-Beat-Licenses-FAQ', note: 'Ví dụ dễ đọc về giấy phép không độc quyền có thời hạn.' },
      { name: 'TuneCore: thuê và mua beat', url: 'https://www.tunecore.com/guides/beat-licensing-101', note: 'Giải thích thuê, độc quyền và khoảng giá (tiếng Anh).' },
    ] },
    { type: 'text', md: `**Sample cắt từ bài khác**

Cắt một đoạn bài hát có sẵn để làm beat thì phải xin phép **hai bên**: người giữ bản thu (thường là hãng đĩa) và người giữ tác phẩm (nhạc sĩ, nhà xuất bản). Câu "dưới 7 giây thì không sao" là **lời đồn, không có cơ sở**.

**Cái gì được bảo hộ, cái gì dùng chung**

- **Được bảo hộ**: giai điệu, lời, bản thu.
- **Thường dùng chung được**: vòng hợp âm phổ biến như C G Am F, mẫu trống cơ bản, tốc độ, thể loại.
- **"Type beat"**: làm beat theo phong cách một nghệ sĩ là chuyện bình thường, chép giai điệu của họ thì không.

**Karaoke và nhạc tách lời**

Bản karaoke trên mạng, hoặc nhạc nền do AI tách ra từ một bài hát, vẫn thuộc về chủ bài hát. Hát chơi, luyện tập thì ổn, đăng kiếm tiền thì cần phép.

**Khi hệ thống báo bản quyền dù bạn dùng hợp lệ**

Chuyện này có xảy ra, vì nhiều người dùng chung một beat và có người đăng ký nhầm. Hãy gửi khiếu nại kèm ảnh chụp giấy phép. Đây là lý do phải lưu bằng chứng từ đầu.` },
  ],
  quiz: [
    chon('Beat ghi "free" trên YouTube mà không nói gì thêm thì sao?', ['Coi như chưa được phép kiếm tiền, phải hỏi tác giả', 'Được dùng thoải mái', 'Được bán lại', 'Được đăng ký bản quyền thành của mình'], 'Không có giấy phép rõ ràng thì chưa được phép.'),
    chon('Giấy phép CC BY yêu cầu gì?', ['Ghi tên tác giả', 'Trả tiền mỗi tháng', 'Không được kiếm tiền', 'Không được sửa'], 'BY nghĩa là ghi công.'),
    chon('Thuê beat không độc quyền nghĩa là gì?', ['Người khác cũng dùng được beat đó', 'Beat là của riêng bạn mãi mãi', 'Không được đăng', 'Không phải trả tiền'], 'Muốn không ai dùng nữa thì mua độc quyền.'),
    chon('Cắt 5 giây của một bài hát có sẵn làm sample thì sao?', ['Vẫn phải xin phép', 'Dưới 7 giây là được', 'Chỉ cần ghi tên', 'Được nếu đổi tông'], 'Không có mức "vài giây thì miễn".'),
    chon('Thứ nào thường không ai giữ riêng được?', ['Vòng hợp âm C G Am F', 'Giai điệu điệp khúc', 'Lời bài hát', 'Bản thu'], 'Vòng hợp âm phổ biến có trong hàng nghìn bài.'),
  ],
};
export default lesson;
