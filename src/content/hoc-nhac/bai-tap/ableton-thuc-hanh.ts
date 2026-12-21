// Bài tập phần "Dạy dùng Ableton" (mục 23–25) và "Thực hành và hát theo" (mục 26–30) của Sổ tay.
import type { Question } from '../../nhac-ly/types';
import { bam, chon } from './tao';

export const ABLETON_THUC_HANH: Record<string, Question[]> = {
  ableton: [
    chon('Phím Tab trong Ableton làm gì?', ['Đổi giữa Session View và Arrangement View', 'Play / Stop', 'Nhân đôi clip', 'Thêm track'], 'Session để thử ý tưởng; Arrangement để xếp bài hoàn chỉnh.'),
    chon('Session View dùng để làm gì?', ['Thử ý tưởng, ghép loop, biểu diễn live', 'Xuất file bài hoàn chỉnh', 'Vẽ automation theo thời gian', 'Chỉ để mix'], 'Lưới clip theo cột track, chơi theo hàng (scene).'),
    chon('Cmd/Ctrl+Shift+T làm gì?', ['Thêm MIDI track', 'Thêm audio track', 'Xuất audio', 'Gom nhóm track'], 'Cmd/Ctrl+T thêm audio track.'),
    chon('Bản Ableton nào không có chuyển audio sang MIDI?', ['Intro', 'Standard', 'Suite', 'Cả ba đều có'], 'Intro tối đa 16 track, không có Convert Audio to MIDI.'),
    chon('MIDI effect nào chồng thành hợp âm từ 1 nốt?', ['Chord', 'Arpeggiator', 'Scale', 'Note Length'], 'Arpeggiator rải nốt, Scale khóa âm giai.'),
  ],
  abletonanh: [
    chon('Cmd/Ctrl+Shift+M làm gì?', ['Tạo MIDI clip trống ở ô đang chọn', 'Tạo MIDI track', 'Tắt tiếng track', 'Mở Mixer'], 'Sau đó nhấp đúp clip để mở MIDI Note Editor.'),
    chon('Trong Drum Rack, mỗi pad là gì?', ['Một tiếng (kick, snare, hat…), kéo sample khác vào để thay', 'Một track riêng', 'Một hợp âm', 'Một hiệu ứng'], 'Kéo một bộ trống (kit) từ Browser → Drums vào track MIDI.'),
    chon('Sends A/B trên mỗi track dùng để làm gì?', ['Gửi một phần tín hiệu sang Return (reverb, delay dùng chung)', 'Đổi tempo', 'Pan trái phải', 'Ghi âm'], 'Nhiều track dùng chung một “căn phòng”, mix gắn kết hơn.'),
    chon('Muốn hiện làn automation và vẽ đường thì nhấn phím nào?', ['A để hiện, B để vẽ', 'Tab rồi Space', 'M rồi F9', 'Cmd+J'], 'Automation làm bài “sống”: filter mở dần, pitch bend, âm lượng theo đoạn.'),
    chon('Trước khi master, đồng hồ Master nên có đỉnh khoảng bao nhiêu?', ['−12 đến −6 dB', '0 dB', '+3 dB', '−40 dB'], 'Theo bài 9 của JMC.'),
  ],
  video: [
    chon('Thư viện có bao nhiêu video của JMC?', ['8 bài (không có bài 6)', '9 bài', '6 bài', '12 bài'], '8 bài JMC tiếng Việt và 1 bài Cymatics tiếng Anh.'),
    chon('Bài 7 của JMC dạy gì?', ['Mixing: EQ, sidechain, compressor', 'Beat bằng Drum Rack', 'Mastering', 'Delay và reverb'], 'Bài 8 là delay, reverb; bài 9 là mastering.'),
    chon('Mẹo nút Fold ở bài 4 giúp gì?', ['Chỉ hiện các nốt trong gam để viết đúng gam dù chưa học nhạc lí', 'Gập các track lại', 'Tắt tiếng clip', 'Đổi tông cả bài'], 'Vẽ đủ các nốt mẫu của gam rồi bật Fold.'),
  ],
  hattheo: [
    chon('Mỗi bài trong Phòng hát có 3 vòng nào?', ['Nghe → Hát theo → Tự hát', 'Hát → Thu → Xuất', 'Chậm → Nhanh → Rất nhanh', 'Nam → Nữ → Trẻ em'], 'Vòng cuối chỉ còn piano để bạn tự hát.'),
    chon('Kim đo cao độ trong vùng xanh nghĩa là lệch dưới khoảng bao nhiêu?', ['20 cent', '1 cung', '100 cent', '5 Hz'], 'Kim không cần đứng yên tuyệt đối.'),
    chon('Nam hát thấp hơn giọng mẫu nữ đúng 1 quãng 8 thì sao?', ['Vẫn là đúng nốt', 'Sai nốt', 'Sai nhịp', 'Phải đổi tông'], 'Đồng hồ chỉ so tên nốt, không bắt hát đúng quãng 8.'),
    bam('Bài tập nghe: bấm Nghe, rồi bấm đúng nốt vừa nghe trên đàn.', [4], 'Đó là nốt Mi.', [64]),
    bam('Bài tập nghe: bấm Nghe, rồi bấm đúng nốt vừa nghe trên đàn.', [7], 'Đó là nốt Son.', [67]),
  ],
  apdung: [
    chon('“Em à, 3 giờ sáng” ở giọng nào, tempo bao nhiêu?', ['Si thứ (Bm), 72 BPM', 'Đô trưởng, 120 BPM', 'La thứ, 90 BPM', 'Rê trưởng, 72 BPM'], 'Âm giai B C♯ D E F♯ G A.'),
    chon('Vòng Bm – G – D – A viết bằng số La Mã là gì?', ['i – VI – III – VII', 'i – iv – v – i', 'I – V – vi – IV', 'ii – V – I – vi'], 'Đổi điểm bắt đầu sang D thì thành I – V – vi – IV của Rê trưởng.'),
    chon('Gam Si thứ có mấy dấu thăng?', ['2 (Đô♯ và Fa♯)', '1 (Fa♯)', '3', 'Không có'], 'Si thứ song song với Rê trưởng, cùng 2 dấu thăng.'),
    chon('Ở pre-chorus, Em – F♯ dẫn về Bm. F♯ là gì?', ['Hợp âm V mượn từ thứ hòa âm', 'Hợp âm chủ', 'Hợp âm sai', 'Hợp âm IV'], 'iv – V kéo về i mạnh hơn.'),
    bam('Bài tập: bấm nốt gốc của hợp âm VI trong giọng Si thứ.', [7], 'Bậc 6 của Si thứ là Son: hợp âm G.'),
  ],
  luyentai: [
    chon('Nghe quãng này. Đây là quãng gì?', ['Quãng 5 đúng', 'Quãng 4 đúng', 'Quãng 3 trưởng', 'Quãng 6 trưởng'], 'Đô – Son, 7 nửa cung.', [60, 67]),
    chon('Nghe quãng này. Đây là quãng gì?', ['Quãng 3 thứ', 'Quãng 3 trưởng', 'Quãng 2 trưởng', 'Quãng 4 đúng'], 'Rê – Fa, 3 nửa cung.', [62, 65]),
    chon('Nghe hợp âm này. Đây là loại gì?', ['Thứ', 'Trưởng', 'Tăng', 'Sus4'], 'La – Đô – Mi: La thứ.', [[57, 60, 64]]),
    chon('Nghe hợp âm này. Đây là loại gì?', ['Giảm', 'Trưởng', 'Thứ', 'Tăng'], 'Đô – Mi♭ – Son♭: nghe căng, bất ổn.', [[60, 63, 66]]),
    bam('Bài tập nghe: bấm Nghe, rồi bấm đúng nốt vừa nghe.', [9], 'Đó là nốt La.', [69]),
  ],
  thuatngu: [
    chon('MIDI là gì?', ['Dữ liệu nốt (cao độ, độ dài, velocity), không phải âm thanh', 'Một file âm thanh', 'Một loại micro', 'Một định dạng video'], 'MIDI cần nhạc cụ ảo để phát ra tiếng.'),
    chon('Headroom là gì?', ['Khoảng trống từ đỉnh tín hiệu tới 0 dBFS', 'Phần đầu bài', 'Âm lượng tai nghe', 'Phòng thu'], 'Chừa headroom để không bị clip.'),
    chon('Một cent bằng bao nhiêu?', ['1/100 nửa cung', '1/10 cung', '1 Hz', '1 dB'], 'Lệch dưới 10–15 cent thì tai thường khó nhận ra.'),
    chon('Stem là gì?', ['File audio của một nhóm track xuất riêng', 'Nốt đầu tiên', 'Một loại synth', 'Cây micro'], 'Xuất stems để làm bản beat, karaoke, remix.'),
    chon('LFO là gì?', ['Dao động chậm để tự động thay đổi thông số (wobble, tremolo)', 'Bộ lọc tần số thấp', 'Một loại compressor', 'Đồng hồ đo độ to'], 'Ví dụ wobble bass trong dubstep.'),
  ],
  nguon: [
    chon('Bản dịch tiếng Việt “77 mẹo EQ”, “Mixing Handlist”, “Bí thuật Mastering” là của ai?', ['Bảo Kun', 'JMC', 'Cymatics', 'VCPMC'], 'Xem mục Nguồn tham khảo.'),
    chon('Hợp âm bài Việt trong sổ tay lấy theo nguồn nào là chính?', ['Hợp Âm Chuẩn', 'Spotify', 'YouTube Audio Library', 'Freesound'], 'See tình lấy theo Hooktheory.'),
  ],
};
