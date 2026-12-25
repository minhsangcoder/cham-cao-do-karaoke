// Làm beat bài 10: cấu trúc bài, đường năng lượng, chuyển đoạn.
import { chon } from '../nhac-cu/tao';
import type { Lesson } from './types';

const c = { bpm: 100, bars: 4, minor: true };
const lesson: Lesson = {
  id: 'cau-truc', title: 'Từ một đoạn thành cả bài', summary: 'Mở đầu, lời, điệp khúc dài bao nhiêu, năng lượng lên xuống ra sao, và cách chuyển đoạn cho đã.', minutes: 14,
  blocks: [
    { type: 'text', md: `Rất nhiều người dừng ở một loop 8 ô nhịp nghe rất hay rồi không biết làm gì tiếp. Bí quyết: **loop đầy đủ đó là điệp khúc**. Các đoạn khác là điệp khúc **bớt đi**.

**Các đoạn của bài**

- **Mở đầu (intro)**: 4 hoặc 8 ô. Giới thiệu không khí, thường chỉ một hai nhạc cụ.
- **Lời (verse)**: 8 hoặc 16 ô. Kể chuyện, nhạc thưa để nghe rõ chữ.
- **Chuẩn bị (pre-chorus)**: 4 hoặc 8 ô. Căng dần, kéo người nghe tới điệp khúc.
- **Điệp khúc (chorus, hook)**: 8 hoặc 16 ô. Đầy nhất, nhớ nhất.
- **Cầu nối (bridge)**: 4 hoặc 8 ô. Đổi hẳn không khí trước điệp khúc cuối.
- **Kết (outro)**: 4 đến 8 ô. Rút dần.

Hầu hết đoạn dài **4, 8 hoặc 16 ô nhịp**. Tai người quen với số này nên lệch đi sẽ thấy hụt.` },
    { type: 'table', head: ['Kiểu bài', 'Thứ tự'], rows: [['Pop, ballad', 'Mở đầu, Lời 1, Chuẩn bị, Điệp khúc, Lời 2, Chuẩn bị, Điệp khúc, Cầu nối, Điệp khúc cuối, Kết'], ['Rap', 'Mở đầu 4 đến 8, Hook 8, Lời 16, Hook 8, Lời 16, Hook 8, Kết'], ['Video ngắn', 'Mở đầu 2 đến 4, Điệp khúc 8, Kết'], ['EDM', 'Mở đầu, Lời, Dồn (build), Bùng (drop), Lắng (break), Dồn, Bùng, Kết']] },
    { type: 'text', md: `**Tính độ dài bài**

Một ô nhịp 4/4 dài 240 chia cho BPM (giây). Ở 100 BPM là 2,4 giây, nên 8 ô là khoảng 19 giây. Bài 76 ô ở 100 BPM dài khoảng 3 phút.

**Đường năng lượng**

Cho mỗi đoạn một điểm từ 1 đến 10. Bài hay có đường **lên xuống**, không đi ngang. Ví dụ: 2, 4, 6, 8, 5, 6, 8, 3, 10, 2. Chú ý lời 2 cao hơn lời 1 một chút, và **ngay trước điệp khúc cuối là chỗ thấp**. Thấp trước thì cao sau mới thấy cao.

Trong Phối nhạc, mỗi đoạn có ba mức **Nhẹ, Vừa, Căng** để vẽ đường này.` },
    { type: 'clips', items: [
      { label: 'Lời (3 nhạc cụ)', ...c, prog: 'Am F C G', lv: 1, voices: [['drum', 'trong-dance', 'pop', { vol: 62 }], ['bass', 'bass-tong-hop', 'pop', { vol: 58 }], ['chord', 'pluck', 'nhay', { vol: 58, rev: 25 }]] },
      { label: 'Chuẩn bị (căng dần)', ...c, prog: 'Dm Em F G', lv: 2, voices: [['drum', 'trong-dance', 'pop', { vol: 60 }], ['chord', 'pluck', 'nhay', { vol: 58, rev: 25 }], ['chord', 'pad', 'giu', { vol: 58, rev: 35 }]] },
      { label: 'Điệp khúc (đầy)', ...c, prog: 'F G Em Am', lv: 3, voices: [['drum', 'trong-dance', 'pop', { vol: 64 }], ['bass', 'bass-tong-hop', 'pop', { vol: 60 }], ['chord', 'piano', 'lech', { vol: 58 }], ['chord', 'pad', 'giu', { vol: 56, rev: 35 }], ['lead', 'lead', 'nhun', { vol: 60, rev: 25, echo: 20 }]] },
    ], caption: 'Bấm lần lượt. Đoạn chuẩn bị bỏ bass để điệp khúc vào nghe nặng hẳn.' },
    { type: 'text', md: `**Bảy cách chuyển đoạn**

- **Câu dồn trống** ở phách cuối.
- **Im bặt** nửa ô hoặc một ô trước điệp khúc. Mạnh nhất, rẻ nhất.
- **Bỏ bass** ở đoạn chuẩn bị, trả lại ở điệp khúc.
- **Crash** ở phách đầu đoạn mới.
- **Tiếng dâng (riser)**: tiếng ồn hoặc nốt cao dần. Tạo được ở mục Tạo SFX của web.
- **Đổi hợp âm cuối** thành bậc 5 để kéo sang.
- **Đổi nhạc cụ chính**: lời dùng guitar, điệp khúc sang piano.

**Mỗi lần quay lại phải khác một chút**

Lời 2 giống lời 1 y hệt thì người nghe tua. Thêm một thứ nhỏ: shaker, tiếng bè, câu đáp. Hoặc bớt một thứ: hai ô đầu bỏ trống. Trong Phối nhạc, dùng **Tách riêng** một đoạn để sửa lần lặp lại mà không đụng bản đầu.` },
    { type: 'text', md: `**Bớt là một cách phối**

Bài tập: mở điệp khúc của bạn, tắt lần lượt từng nhạc cụ. Tắt cái nào mà **không thấy mất gì** thì bỏ hẳn. Beat chuyên nghiệp thường ít nhạc cụ hơn bạn tưởng, khoảng 5 đến 8 lớp ở chỗ đầy nhất.` },
    { type: 'open', beat: 'mua-dau-ha', text: 'Mở beat ballad cả bài, bấm Cả bài để nghe nhạc cụ vào dần từng đoạn.' },
  ],
  quiz: [
    chon('Loop đầy đủ bạn làm đầu tiên nên dùng làm gì?', ['Điệp khúc', 'Mở đầu', 'Kết', 'Cầu nối'], 'Các đoạn khác là bản bớt đi.'),
    chon('Ở 120 BPM, 8 ô nhịp 4/4 dài bao lâu?', ['16 giây', '8 giây', '32 giây', '24 giây'], '240 chia 120 là 2 giây mỗi ô, nhân 8.'),
    chon('Muốn điệp khúc cuối bùng nổ thì ngay trước đó nên làm gì?', ['Hạ năng lượng xuống thấp', 'Tăng dần to hết cỡ', 'Đổi BPM', 'Thêm thật nhiều nhạc cụ'], 'Có tương phản mới thấy cao.'),
    chon('Cách chuyển đoạn nào rẻ mà mạnh nhất?', ['Im bặt ngay trước điệp khúc', 'Thêm bass', 'Tăng vang cả bài', 'Lặp lại đoạn cũ'], 'Khoảng lặng làm tai chờ đợi.'),
    chon('Lời 2 nên thế nào so với lời 1?', ['Gần giống, thêm hoặc bớt một thứ nhỏ', 'Y hệt', 'Khác hẳn tông và tốc độ', 'Bỏ hẳn'], 'Quen nhưng vẫn có cái mới.'),
  ],
};
export default lesson;
