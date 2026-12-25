// Hướng dẫn các mục học (Học nhạc, Học chơi nhạc cụ, Kiến thức âm nhạc) và công cụ Tạo SFX.
import type { Guide } from './types';

const SAVE = 'Tiến độ được lưu trên máy bạn đang dùng. Xóa dữ liệu duyệt web là mất.';

export const HOC_NHAC: Guide = {
  id: 'hoc-nhac',
  intro: 'Bốn khóa độc lập, tiến độ tính riêng: Sổ tay (đầy đủ, cho người tự làm nhạc), Nhạc lý căn bản (ngắn, cho người mới), Tự làm beat từ trang trống (làm theo từng bước, chưa biết gì cũng học được) và Làm beat (giải thích sâu, từ trống, bass tới mix, bản quyền).',
  steps: ['Chưa biết gì về nhạc thì học Nhạc lý căn bản trước.', 'Đọc bài, bấm các nút nghe, rồi làm bài tập cuối bài.', 'Dùng Ôn tập để trộn câu hỏi từ nhiều bài. Làm xong sẽ thấy bài nào nên đọc lại.'],
  groups: [{ title: 'Cách tính tiến độ', items: [
    ['Sổ tay', 'Bấm "Đánh dấu đã học" cuối mỗi bài, hoặc làm bài tập đúng từ 70%.'],
    ['Nhạc lý căn bản, hai khóa làm beat', 'Bài kiểm tra đúng từ 70% là đạt.'],
  ] }, { title: 'Trong hai khóa làm beat', items: [
    ['Nút nghe', 'Đoạn nhạc lặp tới khi bạn bấm dừng. Bấm nút bên cạnh lúc đang nghe để so hai cách phối.'],
    ['Lưới trống', 'Mỗi hàng một tiếng, mỗi ô một bước, đọc từ trái sang phải. Bấm ô để thêm hoặc bỏ tiếng, kể cả lúc đang nghe. Ô nhạt là gõ nhẹ, ô có số là gõ dồn mấy tiếng.'],
    ['Hình bảng nốt', 'Giống hệt bảng trong Phối nhạc. Vuốt ngang để xem hết. Nghe riêng là chỉ nhạc cụ đó, Nghe cả beat là mọi lớp đã làm tới bước này.'],
    ['Làm thử ngay', 'Mở Phối nhạc ở đúng bước của bài, các bước trước đã làm sẵn cho bạn.'],
    ['Mở trong Phối nhạc', 'Mở beat mẫu của bài để xem từng nhạc cụ và sửa thử.'],
  ] }],
  tips: [SAVE],
};

export const NHAC_CU: Guide = {
  id: 'nhac-cu',
  intro: 'Khóa Piano và Guitar cho người chưa từng chơi, đi từng bước, bấm nghe được ngay.',
  steps: ['Chọn khóa rồi học theo thứ tự bài.', 'Bấm vào sơ đồ hợp âm, nốt trên khuông nhạc và phím đàn để nghe tiếng.', 'Làm bài kiểm tra cuối bài, đúng từ 70% là đạt.'],
  tips: ['Không cần có đàn thật để đọc bài. Nhưng có đàn (kể cả đàn điện rẻ hoặc guitar cũ) thì tiến bộ nhanh hơn nhiều.', 'Khóa Piano dùng được cho cả đàn điện và organ.', SAVE],
};

export const KIEN_THUC: Guide = {
  id: 'kien-thuc',
  intro: 'Tra cứu các dòng nhạc theo từng nước và các loại giọng hát.',
  steps: ['Chọn Dòng nhạc hoặc Loại giọng.', 'Ở Dòng nhạc: chọn nước, hoặc gõ tìm tên dòng nhạc, nghệ sĩ, bài hát. Không cần gõ dấu.', 'Bấm vào một dòng để xem nghe ra sao, ai hát, bài nào nên nghe thử.'],
  groups: [{ title: 'Bản đồ giọng', items: [
    ['Bấm một loại giọng', 'Xem chi tiết và thấy vùng đó sáng trên đàn. Bấm phím để nghe nốt.'],
    ['Thanh nhạt', 'Quãng thường gặp của loại giọng đó.'],
    ['Thanh đậm', 'Vùng hát thoải mái.'],
    ['Nốt C4', 'Đô giữa đàn piano. Số càng lớn càng cao.'],
  ] }],
};

export const SFX: Guide = {
  id: 'sfx',
  intro: 'Tạo tiếng hiệu ứng cho game rồi tải file WAV dùng ngay.',
  steps: ['Bấm một kiểu tiếng. Bấm nhiều lần để ra biến thể khác nhau.', 'Chỉnh thêm bằng các thanh trượt bên dưới.', 'Đặt tên rồi bấm Tải WAV, hoặc Lưu vào thư viện để dùng sau.'],
  groups: [{ title: 'Các phần', items: [
    ['Biến tấu nhẹ', 'Đổi một chút từ tiếng đang có, giữ nguyên kiểu.'],
    ['Chép, dán thông số', 'Gửi đoạn chữ cho bạn bè, họ dán vào là ra đúng tiếng đó.'],
    ['Chuỗi combo', 'Các tiếng cao dần theo gam ngũ cung. Ăn liền nhiều lần thì phát lần lượt combo-1, combo-2...'],
    ['Nhạc ngắn', 'Dùng cho lúc qua màn, được sao hay thua. Tiếng ngắn, trong (chuông, mộc cầm, sin) nghe hợp nhất.'],
    ['Con số cạnh thanh trượt', 'Bấm vào để đưa về mặc định.'],
  ] }],
  tips: ['Mọi thứ chạy trên trình duyệt, không cần cài gì thêm.'],
};
