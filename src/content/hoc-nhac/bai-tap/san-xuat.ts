// Bài tập phần "Mix, master và phát hành" của Sổ tay (mục 16–22).
import type { Question } from '../../nhac-ly/types';
import { chon } from './tao';

export const SAN_XUAT: Record<string, Question[]> = {
  nhaccu: [
    chon('Giọng nữ cao (Soprano) có quãng xấp xỉ bao nhiêu?', ['C4 – C6', 'E2 – E4', 'C3 – C5', 'F3 – F5'], 'Bass E2–E4, Tenor C3–C5, Alto F3–F5, Soprano C4–C6.'),
    chon('Giọng nam cao (Tenor) có quãng xấp xỉ bao nhiêu?', ['C3 – C5', 'C4 – C6', 'A3 – A5', 'E2 – E4'], 'Tenor khoảng C3 đến C5.'),
    chon('Chọn tông cho ca sĩ thế nào?', ['Verse ở vùng giữa, nốt cao nhất chorus chạm gần đỉnh mà không căng', 'Nốt cao nhất bài vượt quá giọng một chút', 'Hát cả bài ở nốt thấp nhất', 'Tông nào cũng như nhau'], 'Tìm nốt thấp và cao nhất người hát thoải mái rồi chọn tông.'),
  ],
  eq: [
    chon('Vùng 250–500 Hz quá nhiều thì nghe thế nào?', ['Đục, bùn (muddy), “trong hộp”', 'Chói, gắt', 'Xì', 'Thiếu lực'], 'Low-mid là vùng hay phải cắt bớt.'),
    chon('Tai người nhạy nhất ở vùng nào?', ['2–4 kHz', '20–60 Hz', '60–250 Hz', '15–20 kHz'], 'Upper-mid quá nhiều nghe gắt, mệt tai.'),
    chon('High-pass (low-cut) nên dùng cho track nào?', ['Gần như mọi track trừ kick và bass', 'Chỉ kick và bass', 'Chỉ master', 'Không bao giờ dùng'], 'Bỏ phần trầm thừa để nhường chỗ cho kick và bass.'),
    chon('Nguyên tắc EQ nào đúng?', ['Cắt hẹp, tăng rộng; cắt trước, tăng sau', 'Tăng hẹp, cắt rộng', 'Luôn tăng thật nhiều', 'Chỉ EQ khi solo track'], 'Q cao = vùng hẹp, dùng khi cắt tần số xấu.'),
    chon('Tiếng xì “s”, “x” của giọng hát thường ở khoảng nào?', ['5–8 kHz', '60–100 Hz', '250–500 Hz', '1–2 kHz'], 'Dùng de-esser cho vùng này.'),
    chon('Kỹ thuật “boost and sweep” là gì?', ['Tăng một bell hẹp, quét tìm tần số xấu rồi cắt nó xuống', 'Tăng toàn bộ treble', 'Cắt hết phần bass', 'Bật/tắt EQ liên tục'], 'Tìm chỗ chói bằng cách tăng mạnh rồi quét, sau đó cắt.'),
  ],
  comp: [
    chon('Ratio 4:1 nghĩa là gì?', ['Vượt ngưỡng 4 dB thì chỉ ra 1 dB', 'Nén 4 lần mỗi giây', 'Tăng âm lượng 4 dB', 'Attack 4 ms'], 'Ratio từ 10:1 trở lên gần như limiter.'),
    chon('Attack chậm (10–30 ms) có tác dụng gì?', ['Giữ cú đánh đầu (transient), trống “punch” hơn', 'Làm âm mềm và tròn', 'Tắt tiếng nhỏ', 'Tăng tiếng xì'], 'Attack nhanh thì làm mềm, tròn.'),
    chon('Gain reduction bao nhiêu thường là đủ?', ['2–6 dB', '20–30 dB', '0 dB', '50 dB'], 'Nén quá nhiều làm âm bẹp.'),
    chon('Sidechain bass theo kick để làm gì?', ['Bass bị nén mỗi lần kick đánh, nhường chỗ và tạo hiệu ứng “bơm”', 'Kick to hơn bass', 'Bass vang lâu hơn', 'Đổi tông bass theo kick'], 'Trong Ableton: Compressor trên bass, Sidechain, Audio From = Kick.'),
    chon('Compressor kiểu Opto nổi tiếng nhất là gì?', ['Teletronix LA-2A', 'UREI 1176', 'dbx 160', 'Fairchild 670'], 'Opto chậm, mượt, hợp giọng hát và bass. 1176 là FET.'),
    chon('Ratio 20:1 hoặc ∞:1 gần như là thiết bị gì?', ['Limiter', 'De-esser', 'Gate', 'Reverb'], 'Limiter chặn đỉnh tuyệt đối, đặt cuối chuỗi master.'),
  ],
  stereo: [
    chon('Những âm nào nên đặt ở giữa (mono)?', ['Kick, sub-bass, bass, snare, giọng chính', 'Guitar đôi và bè', 'Hi-hat và FX', 'Reverb'], 'Năng lượng lớn nhất phải ở giữa.'),
    chon('Dưới khoảng tần số nào nên gần như mono?', ['120–150 Hz', '2–4 kHz', '8–10 kHz', '15 kHz'], 'Càng thấp càng hẹp; Utility có nút Bass Mono.'),
    chon('Pre-delay 20–60 ms trên reverb giọng có tác dụng gì?', ['Giữ giọng rõ, đứng trước reverb', 'Làm giọng xa hơn', 'Tăng tiếng xì', 'Làm reverb ngắn lại'], 'Pre-delay là độ trễ trước khi bắt đầu vang.'),
    chon('Hiệu ứng Haas là gì?', ['Trễ một kênh 10–30 ms để nghe rộng, có thể mất tiếng khi nghe mono', 'Pan hẳn sang trái', 'Nén hai kênh', 'Đổi pha tín hiệu'], 'Luôn kiểm tra mono khi dùng Haas.'),
    chon('Muốn một nhạc cụ nghe “xa” thì làm gì?', ['Nhỏ hơn, nhiều reverb hơn, ít treble hơn', 'To hơn, khô, sáng', 'Pan ra giữa', 'Tăng bass'], 'Gần = to, khô, sáng.'),
  ],
  mix: [
    chon('Gain staging: mỗi track nên có đỉnh khoảng bao nhiêu?', ['−10 đến −6 dBFS', '0 dBFS', '+3 dBFS', '−40 dBFS'], 'Chừa headroom cho mastering.'),
    chon('Bước nào chiếm khoảng 70% chất lượng mix?', ['Cân âm lượng và pan thô bằng fader', 'Thêm reverb', 'Mua plugin đắt', 'Master'], 'Chưa dùng plugin cho đến khi cân âm lượng xong.'),
    chon('Bốn hiệu ứng chiếm 80% việc mix là gì?', ['EQ, compressor, delay, reverb', 'Chorus, flanger, phaser, distortion', 'Limiter, gate, autotune, vocoder', 'Saturator, OTT, bitcrusher, sampler'], 'Thành thạo 4 thứ này trước khi mua thêm plugin.'),
    chon('Nên mix ở âm lượng nào?', ['Nhỏ, khoảng mức nói chuyện', 'Càng to càng tốt', 'To tối đa trên tai nghe', 'Tắt tiếng, chỉ nhìn đồng hồ'], 'Mix to làm tai mỏi và đánh giá sai.'),
    chon('So sánh A/B một plugin đúng cách là gì?', ['Bật/tắt ở cùng âm lượng', 'Bật lên to hơn để nghe rõ', 'Nghe một lần rồi giữ', 'Chỉ nhìn đồ thị'], 'Tai luôn thích bản to hơn nên phải cân âm lượng trước khi so.'),
  ],
  master: [
    chon('Spotify chuẩn hóa độ to bài về mức nào (mặc định)?', ['−14 LUFS integrated', '−6 LUFS', '0 dBFS', '−23 LUFS'], 'YouTube khoảng −14, Apple Music khoảng −16.'),
    chon('True peak nên ở mức nào?', ['≤ −1 dBTP', '+1 dBTP', '0 dBTP chính xác', 'Không quan trọng'], 'Vượt 0 dB dễ méo khi chuyển sang MP3/AAC.'),
    chon('Integrated LUFS là gì?', ['Độ to trung bình của cả bài', 'Độ to 400 ms', 'Đỉnh cao nhất', 'Độ to 3 giây'], 'Short-term = 3 giây, Momentary = 400 ms.'),
    chon('Bạn master bài to −8 LUFS rồi đưa lên Spotify. Điều gì xảy ra?', ['Spotify giảm bài xuống khoảng −14 LUFS', 'Bài to hơn mọi bài khác', 'Spotify từ chối bài', 'Spotify tăng bài lên'], 'Bài quá nén sẽ nghe bẹp hơn bài có độ động tốt ở cùng độ to.'),
    chon('Thiết bị nào luôn đặt cuối chuỗi master?', ['Limiter (ceiling −1 dBTP)', 'Reverb', 'EQ', 'Gate'], 'Chuỗi cơ bản: EQ nhẹ, glue compressor, saturation, stereo, limiter.'),
    chon('Bản master đo được true peak +0,88 dBTP. Sửa thế nào?', ['Bật True Peak hoặc đặt ceiling −1 dB trên limiter rồi bounce lại', 'Tăng limiter thêm', 'Thêm reverb', 'Không cần sửa'], 'Độ to giảm rất ít mà file an toàn trên mọi nền tảng.'),
  ],
  phathanh: [
    chon('Xuất file bản cuối thế nào?', ['WAV 24-bit, đúng sample rate của project, tắt Normalize', 'MP3 128 kbps', 'WAV 8-bit', 'Bật Normalize cho to'], 'Export Audio/Video: Cmd/Ctrl+Shift+R.'),
    chon('Sao lưu 3-2-1 nghĩa là gì?', ['3 bản, trên 2 loại thiết bị, 1 bản ngoài nhà (cloud)', '3 thư mục trên 1 ổ', '2 bản trên 1 USB', '1 bản duy nhất'], 'Dùng File → Collect All and Save trước khi sao lưu.'),
    chon('Mã ISRC dùng cho gì?', ['Định danh từng bản ghi', 'Định danh cả album', 'Mã số thuế', 'Mã ảnh bìa'], 'UPC dùng cho single/album. Nhà phân phối thường cấp miễn phí.'),
    chon('Pitch bài cho biên tập viên Spotify trước ít nhất bao lâu?', ['7 ngày trước ngày phát hành', 'Sau khi phát hành', '1 giờ trước', '1 năm trước'], 'Đặt ngày phát hành trước 2–4 tuần cho thoải mái.'),
    chon('Ảnh bìa cần thế nào?', ['Vuông 1:1, thường 3000 × 3000 px, không chèn logo nền tảng hay URL', 'Ngang 16:9', 'Có số điện thoại để liên hệ', 'Dưới 300 px'], 'Bạn phải có quyền dùng ảnh và font.'),
  ],
};
