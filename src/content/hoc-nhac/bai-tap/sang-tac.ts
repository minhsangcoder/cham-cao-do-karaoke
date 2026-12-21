// Bài tập phần "Sáng tác" của Sổ tay (mục 11–15).
import type { Question } from '../../nhac-ly/types';
import { chon } from './tao';

export const SANG_TAC: Record<string, Question[]> = {
  giaidieu: [
    chon('Nốt ở phách mạnh (phách 1 và 3) nên là nốt gì?', ['Nốt thuộc hợp âm đang chơi (1, 3, 5)', 'Nốt lướt ngoài hợp âm', 'Nốt cao nhất bài', 'Dấu lặng'], 'Nốt hợp âm ở phách mạnh, nốt lướt ở phách yếu.'),
    chon('Công thức lặp lại và biến tấu motif hay dùng là gì?', ['A A A′ B', 'A B C D', 'A B A B', 'Không bao giờ lặp'], 'Lặp motif, lần 3 đổi đuôi, lần 4 khác hẳn.'),
    chon('Nốt cao nhất bài nên nằm ở đâu?', ['Ở chorus, trên chữ “đắt” nhất', 'Ở intro', 'Ở verse 1', 'Ở outro'], 'Chorus chứa điểm cao trào của bài.'),
    chon('Chữ có dấu huyền, nặng nên đặt lên nốt thế nào?', ['Nốt đi xuống hoặc thấp', 'Nốt nhảy lên cao', 'Nốt cao nhất bài', 'Không ảnh hưởng gì'], 'Giai điệu phải thuận dấu: đặt “mà” lên nốt nhảy cao dễ nghe thành “má”.'),
    chon('Sub-bass nên chơi thế nào?', ['Mono, mỗi lúc một nốt', 'Stereo rộng, chơi hợp âm', 'Pan hẳn sang trái', 'Chơi nhiều nốt cùng lúc cho dày'], 'Sub-bass đơn âm và mono để chắc và rõ.'),
  ],
  trong: [
    chon('“Four-on-the-floor” trong house/EDM là gì?', ['Kick đánh ở mọi phách', 'Snare ở mọi phách', 'Bốn nhạc cụ cùng chơi', 'Hi-hat 4 lần mỗi ô'], 'Kick mỗi phách, snare/clap phách 2 và 4.'),
    chon('Snare trong trap thường ở đâu?', ['Phách 3 (cảm giác half-time)', 'Phách 2 và 4', 'Mọi phách', 'Không có snare'], 'Trap: snare ở phách 3, hi-hat 1/16 có cuộn 1/32.'),
    chon('Mỗi ô nhịp 4/4 trong máy trống chia 16 bước. Mỗi bước là nốt gì?', ['Móc kép (1/16)', 'Nốt đen', 'Móc đơn', 'Nốt trắng'], '16 bước × 1/16 = 1 ô nhịp.'),
    chon('Cách nào giúp trống nghe “người” hơn?', ['Đổi velocity hi-hat, thêm swing 10–20%, ghost note snare', 'Mọi nốt cùng velocity', 'Quantize 100% tất cả', 'Bỏ hết hi-hat'], 'Kèm fill nhẹ ở ô nhịp thứ 4 hoặc thứ 8.'),
  ],
  cautruc: [
    chon('Đoạn nào dâng lên, tạo chờ đợi ngay trước chorus?', ['Pre-chorus', 'Verse', 'Outro', 'Intro'], 'Pre-chorus 4–8 ô, dẫn vào hook.'),
    chon('Build-up trong EDM thường có gì?', ['Snare roll, riser, filter mở dần, pitch lên', 'Tắt hết nhạc 16 ô', 'Chỉ còn giọng hát', 'Kick + bass đầy đủ'], 'Kick + bass + lead đầy đủ là drop.'),
    chon('Các đoạn trong bài thường dài bội số của bao nhiêu ô nhịp?', ['4 hoặc 8', '3', '5', '7'], 'Người nghe cảm được chu kỳ 4/8 ô; phá chu kỳ phải có chủ đích.'),
    chon('Cách chuyển đoạn nào sau đây đúng?', ['Crash ở phách 1 của đoạn mới', 'Crash ở phách 4 của đoạn cũ', 'Tăng BPM đột ngột', 'Đổi sang tông xa'], 'Thêm fill trống, reverse cymbal, riser, ngắt 1 phách trước drop.'),
  ],
  demo: [
    chon('Ở 120 BPM, 1 phút nhạc 4/4 có bao nhiêu ô nhịp?', ['30', '18', '35', '60'], '1 ô = 240 ÷ 120 = 2 giây, nên 60 giây = 30 ô.'),
    chon('Một ô nhịp 4/4 dài bao nhiêu giây?', ['240 ÷ BPM', '60 ÷ BPM', 'BPM ÷ 4', '4 × BPM'], '4 phách × (60 ÷ BPM) = 240 ÷ BPM.'),
    chon('Kéo dài demo theo kiểu “trừ dần” (subtractive) là gì?', ['Nhân đôi demo cho đủ dài, rồi xóa bớt lớp ở từng đoạn', 'Viết lại toàn bộ từ đầu', 'Tăng tempo cho bài dài hơn', 'Lặp y nguyên 4 lần'], 'Verse giữ 2–3 lớp, chorus giữ tất cả, break gần như trống.'),
    chon('Beat “free download” trên YouTube thường cho phép gì?', ['Chỉ free cho bài không kiếm tiền; phát hành kiếm tiền phải mua lease', 'Dùng thoải mái để kiếm tiền', 'Bán lại beat', 'Không cần ghi tên'], 'Đọc giấy phép và lưu bằng chứng ngay khi tải.'),
    chon('Lỗi nào hay gặp khi kéo dài demo?', ['Lặp y nguyên 3–4 lần khiến người nghe chán', 'Chorus to hơn verse', 'Có fill trống ở cuối đoạn', 'Lưu nhiều phiên bản'], 'Mỗi 4–8 ô nên thay đổi một chi tiết.'),
  ],
  banquyen: [
    chon('Âm thanh có giấy phép CC0 thì sao?', ['Được phát hành kiếm tiền, không cần ghi tên', 'Không được kiếm tiền', 'Phải trả tiền mỗi lần dùng', 'Chỉ dùng để tập'], 'CC0 là phạm vi công cộng, tự do nhất.'),
    chon('Giấy phép CC BY-NC nghĩa là gì?', ['Phải ghi tên, không được dùng thương mại', 'Dùng tự do', 'Được kiếm tiền nếu ghi tên', 'Chỉ dùng trên YouTube'], 'NC = NonCommercial.'),
    chon('“Royalty-free” nghĩa là gì?', ['Không trả tiền theo lượt dùng, nhưng vẫn có bản quyền và điều kiện', 'Hết bản quyền, dùng sao cũng được', 'Chỉ được nghe, không được dùng', 'Miễn phí mãi mãi cho mọi việc'], 'Luôn đọc trang điều khoản trước khi tải.'),
    chon('Có “quy tắc 5 giây” cho phép sample bài người khác không?', ['Không có quy tắc miễn trừ nào', 'Có, dưới 5 giây là được', 'Có, dưới 10 giây là được', 'Chỉ cần ghi tên là được'], 'Sample bản thu của người khác cần xin phép cả chủ bản ghi và tác giả.'),
    chon('Ở Việt Nam, quyền tác giả phát sinh khi nào?', ['Tự động khi tác phẩm được sáng tạo và thể hiện dưới hình thức vật chất', 'Chỉ khi đăng ký tại Cục Bản quyền', 'Khi bài đạt 1 triệu lượt nghe', 'Khi ký hợp đồng với VCPMC'], 'Đăng ký không bắt buộc, nhưng giúp có bằng chứng khi tranh chấp.'),
  ],
};
