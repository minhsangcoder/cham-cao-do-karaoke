// Hướng dẫn các mục luyện tập bằng micro và đàn: Luyện thanh, Hát theo nốt, Đoán nốt, Giọng của bạn.
import { VOCALISES } from '../vocalises';
import type { Guide } from './types';
import { GHI_AM } from './ghi-am';

const HEADPHONE = 'Đeo tai nghe để micro không bắt tiếng đàn phát ra.';

export const LUYEN_THANH: Guide = {
  id: 'luyen-thanh',
  intro: 'Khởi động và luyện giọng: hát theo các thanh nốt chạy qua vạch trắng, hết bài có điểm phần trăm.',
  steps: [
    'Chọn mẫu luyện và giọng của bạn. Bấm nút tròn để nghe thử mẫu.',
    'Bấm Bắt đầu, nghe nốt mồi rồi hát theo các thanh nốt.',
    'Nốt hát đúng chuyển cam, nốt lệch chuyển đỏ. Đường xanh là giọng bạn.',
  ],
  groups: [
    { title: 'Các mẫu luyện', items: VOCALISES.map(v => [v.name, v.desc] as [string, string]) },
    { title: 'Tùy chọn thêm', items: [
      ['Đàn hát cùng', 'Tắt đi thì chỉ nghe nốt mồi đầu mỗi lượt, khó hơn nhưng luyện tai tốt hơn.'],
      ['Tự điều chỉnh', 'Bắt đầu đi lên. Trượt nốt cao liên tiếp thì tự đi xuống, trượt nốt trầm liên tiếp thì đi lên. Dừng sau 3 lần đổi hướng hoặc hết số lượt.'],
      ['Khác quãng tám', 'Bật thì hát thấp hoặc cao hơn một quãng tám vẫn tính là đúng.'],
      ['Độ khắt khe', 'Lệch bao nhiêu cent thì vẫn tính là đúng. 100 cent là một phím đàn.'],
    ] },
  ],
  tips: ['Một nốt được tính đạt khi ít nhất một nửa thời gian bạn hát nằm trong khoảng cho phép. Đoạn đầu nốt được bỏ qua để bạn kịp vào.', HEADPHONE, GHI_AM],
};

export const HAT_NOT: Guide = {
  id: 'hat-theo-not',
  intro: 'Nghe một nốt rồi hát lại, kim chỉ cho biết bạn đang cao hay thấp.',
  steps: ['Chọn giọng của bạn cho vừa sức.', 'Bấm Nốt mới để nghe, rồi bấm Bật micro.', 'Hát và giữ kim trong vùng giữa (±20 cent) đủ 1,2 giây là đúng.'],
  groups: [{ title: 'Các lựa chọn', items: [
    ['Chỉ nốt tự nhiên', 'Chỉ ra Đô Rê Mi Fa Sol La Si, không có nốt thăng.'],
    ['Khác quãng tám', 'Hát thấp hoặc cao hơn một quãng tám vẫn tính là đúng.'],
    ['Tự ra nốt mới', 'Hát đúng thì tự sang nốt tiếp theo.'],
  ] }],
  tips: [HEADPHONE, GHI_AM],
};

export const DOAN_NOT: Guide = {
  id: 'doan-not',
  intro: 'Luyện tai: nghe một nốt rồi bấm phím đàn bạn nghĩ là đúng.',
  steps: ['Bấm Nốt mới để nghe.', 'Bấm phím đàn bạn đoán. Đúng thì tự sang câu tiếp, sai thì đàn chỉ phím đúng.'],
  groups: [{ title: 'Các lựa chọn', items: [
    ['Chỉ phím trắng', 'Dễ hơn, hợp với người mới.'],
    ['Phát Đô làm mốc', 'Nghe nốt Đô trước mỗi câu để so.'],
    ['Bỏ qua quãng tám', 'Đúng tên nốt là được, không cần đúng độ cao.'],
    ['Nốt hay nhầm', 'Danh sách các nốt bạn đoán sai nhiều nhất, để luyện thêm.'],
  ] }],
  tips: ['Khi chưa có câu hỏi, bấm phím chỉ để nghe tiếng cho quen tai.'],
};

export const GIONG: Guide = {
  id: 'giong',
  intro: 'Hát vào micro để biết đang hát nốt nào, giọng bạn thuộc loại nào và nên hát bài ở tông nào cho vừa sức.',
  steps: [
    'Khám phá giọng: bấm Bắt đầu rồi hát hoặc ngân bất kỳ, phím đàn sáng theo. Hát càng nhiều nốt, trang đoán tông và loại giọng càng chắc.',
    'Đo quãng: hát trượt xuống nốt thấp nhất, rồi trượt lên nốt cao nhất. Khoảng 1 phút.',
    'Đo xong, kéo xuống phần Gợi ý tông để biết nên nâng hay hạ bài bao nhiêu.',
  ],
  groups: [
    { title: 'Đọc kết quả', items: [
      ['Một nốt, nhiều loại giọng', 'Các loại giọng chồng lên nhau nên một nốt có thể thuộc nhiều loại. Cần nghe nhiều nốt mới đoán được.'],
      ['Chưa chắc', 'Quãng đo được còn hẹp (dưới 14 nửa cung). Khởi động giọng rồi đo lại sẽ chuẩn hơn.'],
      ['Loại giọng', 'Chỉ là ước lượng theo quãng. Loại giọng thật còn tùy màu giọng và chỗ chuyển giọng.'],
      ['Đoán tông', 'Hát trọn một câu hát quen thuộc thì đoán chuẩn hơn hát vài nốt rời.'],
    ] },
    { title: 'Gợi ý tông', items: [
      ['Nốt thấp nhất, cao nhất', 'Của giai điệu bài bạn định hát. Xem được ở mục Phân tích bài hát.'],
      ['Nâng, hạ tông', 'Karaoke và app nhạc thường có nút Key hoặc Tone: bấm + hay − đúng số nửa cung trang gợi ý. Hợp âm cũng dời theo.'],
    ] },
  ],
  tips: ['Dừng ở nốt thấp nhất vẫn ra tiếng rõ, không phải thì thào. Dừng khi lên cao bắt đầu phải gào hay đau cổ. Giọng óc vẫn tính.', 'Âm thanh chỉ xử lý trên máy bạn, không gửi đi đâu.', GHI_AM],
};
