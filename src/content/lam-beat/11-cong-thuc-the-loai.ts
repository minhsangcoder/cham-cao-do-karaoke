// Làm beat bài 11: công thức bắt đầu cho từng thể loại, mỗi thể loại có beat mẫu để mở ra mổ xẻ.
import { chon } from '../nhac-cu/tao';
import type { Lesson } from './types';

const lesson: Lesson = {
  id: 'cong-thuc-the-loai', title: 'Công thức cho từng thể loại', summary: 'Tốc độ, trống, bass, hợp âm và nhạc cụ của 10 thể loại, kèm beat mẫu để mở ra xem.', minutes: 18,
  blocks: [
    { type: 'text', md: `Công thức là **điểm bắt đầu**, không phải khuôn. Làm đúng công thức vài lần cho quen tay, rồi phá một thứ để ra màu riêng của bạn. Mỗi phần dưới có một beat mẫu mở được trong Phối nhạc.

**Ballad**

- **Tốc độ** 60 đến 84. **Trống** chỉ gõ vành ở lời, snare đầy ở điệp khúc.
- **Hợp âm** đổi mỗi ô, hay dùng bass đi xuống từng bậc (C, G/B, Am).
- **Nhạc cụ** piano làm chủ, dàn dây vào từ đoạn chuẩn bị, violin đáp lời.
- **Bí quyết**: cả bài là một đường đi lên. Lời 1 càng trống, điệp khúc cuối càng lớn.` },
    { type: 'open', beat: 'mua-dau-ha', text: 'Beat mẫu Ballad: Mưa đầu hạ' },
    { type: 'text', md: `**V-pop, pop hiện đại**

- **Tốc độ** 88 đến 120. **Trống** kick đảo phách, thêm clap chồng lên snare.
- **Bass** điện tử khóa với kick, nhún nhẹ theo trống cái.
- **Nhạc cụ** một tiếng pluck có nhịp riêng làm dấu ấn, pad lấp phía sau.
- **Bí quyết**: đoạn chuẩn bị bỏ bass, điệp khúc trả lại.` },
    { type: 'open', beat: 'pho-len-den', text: 'Beat mẫu V-pop: Phố lên đèn' },
    { type: 'text', md: `**Lo-fi**

- **Tốc độ** 68 đến 90, **đung đưa** 40 đến 60.
- **Trống** mềm, hơi lệch, không crash. **Hợp âm** bảy và chín trên piano điện.
- **Mix** tối, ít tiếng cao, có tiếng đĩa than.
- **Bí quyết**: đừng thêm nhiều. Bốn nhạc cụ là đủ.` },
    { type: 'open', beat: 'hai-gio-sang', text: 'Beat mẫu Lo-fi: Hai giờ sáng' },
    { type: 'text', md: `**R&B**

- **Tốc độ** 62 đến 96, **đung đưa** 20 đến 40. **Trống** kick lệch, chập có rền nhẹ.
- **Bass** trầm tròn, có chỗ nghỉ. **Hợp âm** chín, đổi chậm.
- **Bí quyết**: khoảng trống giữa các tiếng quan trọng bằng chính các tiếng đó.` },
    { type: 'open', beat: 'khong-tra-loi', text: 'Beat mẫu R&B: Không trả lời' },
    { type: 'text', md: `**Trap**

- **Tốc độ** 126 đến 160, vỗ tay ở phách ba. **Chập** chạy móc đơn và rền.
- **Bass** 808 đúng tông, dài. **Giai điệu** 3 đến 5 nốt, tối, lặp lại.
- **Bí quyết**: chỉ một giai điệu, một 808, một bộ trống. Người rap là nhạc cụ chính.

**Drill**

- **Tốc độ** 136 đến 150. **Snare** ở phách ba của ô thứ nhất và phách bốn của ô thứ hai, chính cái lệch này tạo ra drill.
- **808** trượt giữa các nốt. **Chập** nhịp ba nốt một cụm.` },
    { type: 'grid', bpm: 142, kit: 'trong-808', rows: [['hat', 'x..x..x.x..x..x.x..x..x.x..x.3x.'], ['snare', '........X...................X...'], ['kick', 'X.....x....x....X..x......x.....']], caption: 'Khung trống drill hai ô nhịp. Chú ý snare thứ hai trễ hơn chỗ bạn đoán.' },
    { type: 'open', beat: 'so-khong', text: 'Beat mẫu Trap: Số không' },
    { type: 'open', beat: 'hem-cut', text: 'Beat mẫu Drill: Hẻm cụt' },
    { type: 'text', md: `**Boom bap**

- **Tốc độ** 80 đến 98, **đung đưa** 30 đến 50. **Trống** to và mộc, snare rất rõ, có ghost note.
- **Bass** đứng, vài nốt. **Hợp âm** piano hoặc sample jazz cũ.
- **Bí quyết**: trống to hơn mọi thứ, còn lại để tối.` },
    { type: 'open', beat: 'bang-cu', text: 'Beat mẫu Boom bap: Băng cũ' },
    { type: 'text', md: `**House, EDM**

- **Tốc độ** 118 đến 130. **Kick** cả bốn phách, chập mở giữa phách.
- **Bass** đánh ngoài phách, mọi thứ nhún theo kick.
- **Cấu trúc** dồn rồi bùng: tám ô trước chỗ bùng thì bỏ kick, thêm snare rền.` },
    { type: 'open', beat: 'nhay-tiep-di', text: 'Beat mẫu House: Nhảy tiếp đi' },
    { type: 'text', md: `**Bolero**

- **Tốc độ** thong thả, tiếng gõ trầm bổng của conga hoặc bongo làm nhịp thay snare.
- **Bass** gốc và quãng năm. **Hợp âm** giọng thứ, hay dùng bậc 5 trưởng.
- **Nhạc cụ** guitar thùng rải, phong cầm hoặc sáo đáp lời.

**Âm hưởng dân gian**

- **Giai điệu** thang năm âm, luyến láy. **Nhạc cụ** sáo, đàn gảy kiểu đàn tranh.
- Đặt chúng lên trống hiện đại là ra màu "dân gian đương đại".` },
    { type: 'open', beat: 'ben-song-chieu', text: 'Beat mẫu Bolero: Bến sông chiều' },
    { type: 'open', beat: 'trang-ve-lang', text: 'Beat mẫu Dân gian mới: Trăng về làng' },
    { type: 'text', md: `**Cách mổ xẻ một beat bạn thích**

- Đếm BPM và tìm tông (mục Phân tích bài hát làm giúp).
- Kẻ bảng: cột là các đoạn, hàng là các nhạc cụ. Nghe và tích vào ô có tiếng.
- Ghi lại mẫu trống của điệp khúc lên lưới 16 bước.
- Làm một beat **cùng khung nhưng khác hợp âm, khác giai điệu, khác tiếng**. Học khung thì được, chép giai điệu thì không.` },
  ],
  quiz: [
    chon('Đặc điểm nhận ra drill trên hàng snare?', ['Snare ở ô thứ hai rơi vào phách bốn', 'Snare ở mọi phách', 'Không có snare', 'Snare ở phách hai và bốn'], 'Phách ba ở ô đầu, phách bốn ở ô sau.'),
    chon('Lo-fi cần swing thế nào?', ['Khoảng 40 đến 60', '0', 'Âm', 'Càng nhỏ càng tốt'], 'Đung đưa làm nên cảm giác lười biếng dễ chịu.'),
    chon('House có bass đánh ở đâu?', ['Ngoài phách, sau kick', 'Cùng lúc với kick', 'Chỉ đầu bài', 'Không có bass'], 'Kick đánh, bass trả lời.'),
    chon('Beat để rap nên có mấy giai điệu chính?', ['Một', 'Bốn', 'Càng nhiều càng hay', 'Sáu'], 'Người rap là nhạc cụ chính.'),
    chon('Khi học từ beat người khác, phần nào không được chép?', ['Giai điệu', 'BPM', 'Số ô nhịp', 'Ý tưởng bỏ bass ở đoạn chuẩn bị'], 'Giai điệu là phần sáng tạo được bảo hộ.'),
  ],
};
export default lesson;
