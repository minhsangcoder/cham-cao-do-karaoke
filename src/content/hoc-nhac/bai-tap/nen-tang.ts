// Bài tập phần "Bắt đầu" và "Nhạc lí nền tảng" của Sổ tay (mục 0–5).
import type { Question } from '../../nhac-ly/types';
import { bam, chon } from './tao';

export const NEN_TANG: Record<string, Question[]> = {
  lotrinh: [
    chon('Theo lộ trình, tuần 1–2 nên học gì?', ['Nền tảng: âm thanh, tên nốt, nhịp', 'Mix: EQ và compressor', 'Master và phát hành', 'Ableton: làm beat'], 'Tuần 1–2 là phần nền tảng, mỗi ngày hát gam Đô trưởng 5 phút.'),
    chon('Bài luyện hát mỗi ngày ở tuần đầu là gì?', ['Hát gam Đô trưởng khoảng 5 phút', 'Hát gam Si thứ 1 giờ', 'Hát nốt cao nhất có thể', 'Không cần hát, chỉ đọc'], 'Lộ trình gợi ý hát theo gam Đô trưởng 5 phút mỗi ngày ở mục Hát theo.'),
    chon('Tuần 11–12 làm gì?', ['Master và đi hết checklist phát hành', 'Học tên nốt', 'Viết bassline', 'Học quãng'], 'Hai tuần cuối: video 9, mục Mastering và checklist phát hành.'),
  ],
  amthanh: [
    chon('Tần số đo bằng đơn vị nào?', ['Hertz (Hz)', 'Decibel (dB)', 'BPM', 'LUFS'], 'Tần số là số lần dao động mỗi giây, đo bằng Hz. dB đo âm lượng.'),
    chon('Tai người nghe được khoảng tần số nào?', ['20 Hz đến 20 kHz', '200 Hz đến 2 kHz', '0 đến 100 Hz', '20 kHz đến 200 kHz'], 'Tai người nghe khoảng 20 Hz đến 20.000 Hz.'),
    chon('La 4 (A4) là 440 Hz. La 5 (A5) là bao nhiêu?', ['880 Hz', '660 Hz', '220 Hz', '540 Hz'], 'Lên một quãng tám là nhân đôi tần số: 440 × 2 = 880 Hz.'),
    chon('Nghe hai nốt này. Chúng cách nhau bao xa?', ['Một quãng tám (cùng tên nốt)', 'Nửa cung', 'Quãng 5', 'Hai nốt giống hệt nhau'], 'Đây là La 3 (220 Hz) và La 4 (440 Hz): gấp đôi tần số, cùng tên nốt, cách một quãng tám.', [57, 69], 0.9),
    chon('Dạng sóng nào chỉ có tần số gốc, hay dùng cho sub-bass và 808?', ['Sine', 'Saw', 'Square', 'Triangle'], 'Sine không có bồi âm nên nghe tròn, sạch, hợp với sub-bass.'),
    chon('Dạng sóng nào có đủ mọi bồi âm, nghe sáng và dày (supersaw EDM)?', ['Saw', 'Sine', 'Triangle', 'Square'], 'Saw có mọi bồi âm 2, 3, 4…, dùng cho lead, pad, supersaw.'),
    chon('Khi tín hiệu vượt 0 dBFS thì sao?', ['Đỉnh sóng bị cắt phẳng, nghe rè và méo (clip)', 'Bài to hơn mà không sao', 'Phần mềm tự giảm nhỏ, không ảnh hưởng', 'Chỉ mất tiếng bass'], 'Vượt 0 dBFS là clipping, sinh bồi âm lạ. Luôn chừa headroom.'),
  ],
  notnhac: [
    chon('Nốt G tên Việt là gì?', ['Son (Sol)', 'Fa', 'La', 'Rê'], 'C D E F G A B = Đô Rê Mi Fa Son La Si.'),
    chon('Cặp nốt nào chỉ cách nhau nửa cung?', ['Mi – Fa (E–F)', 'Đô – Rê (C–D)', 'Fa – Son (F–G)', 'La – Si (A–B)'], 'Giữa E–F và B–C không có phím đen nên chỉ cách nửa cung.'),
    chon('Đô♯ (C♯) và Rê♭ (D♭) là gì của nhau?', ['Cùng một phím, chỉ khác cách gọi (trùng âm)', 'Cách nhau một cung', 'Cách nhau một quãng tám', 'Hai phím trắng cạnh nhau'], 'Đây là nốt trùng âm (enharmonic).'),
    chon('Ableton gọi Đô giữa (MIDI 60) là gì?', ['C3', 'C4', 'C5', 'C2'], 'Ableton gọi là C3, còn chuẩn khoa học gọi là C4. Nhìn số MIDI để khỏi nhầm.'),
    bam('Bài tập: bấm nốt Fa trên đàn.', [5], 'Fa là phím trắng ngay bên phải Mi (sau nhóm 2 phím đen).'),
    bam('Bài tập: bấm nốt Rê♭ (cũng là Đô♯).', [1], 'Rê♭ = Đô♯: phím đen giữa Đô và Rê.'),
    chon('Theo Đô di động, ở giọng Son trưởng nốt G được hát là gì?', ['Đô', 'Son', 'Fa', 'La'], 'Đô di động: chủ âm giọng trưởng luôn hát là Đô.'),
  ],
  bangtanso: [
    chon('Kick và 808 nên được chỉnh (tune) theo gì?', ['Nốt chủ của bài', 'Tempo của bài', 'Âm lượng của giọng', 'Không cần chỉnh'], 'Tune kick và 808 theo nốt chủ để bass không lệch tông.'),
    chon('F1 ≈ 43,7 Hz. Vậy F2 khoảng bao nhiêu?', ['87,3 Hz', '21,8 Hz', '130 Hz', '65 Hz'], 'Lên một quãng tám thì gấp đôi tần số: 43,7 × 2 ≈ 87,3 Hz.'),
    chon('Đô giữa (C4) khoảng bao nhiêu Hz?', ['261,6 Hz', '440 Hz', '130,8 Hz', '523 Hz'], 'C4 ≈ 261,6 Hz; 440 Hz là La 4.'),
  ],
  nhip: [
    chon('Ở nhịp 4/4, nốt trắng dài mấy phách?', ['2 phách', '1 phách', '4 phách', 'Nửa phách'], 'Nốt tròn 4, nốt trắng 2, nốt đen 1, móc đơn 1/2.'),
    chon('Nốt đen có chấm dôi dài mấy phách?', ['1,5 phách', '2 phách', '1 phách', '3 phách'], 'Chấm dôi cộng thêm 50% độ dài: 1 + 0,5 = 1,5.'),
    chon('Snare/clap trong pop và EDM thường rơi vào phách nào?', ['Phách 2 và 4 (backbeat)', 'Phách 1 và 3', 'Chỉ phách 1', 'Mọi phách'], 'Backbeat: snare/clap ở phách 2 và 4.'),
    chon('Ở 120 BPM, một phách dài bao nhiêu?', ['500 ms', '120 ms', '250 ms', '1000 ms'], '60.000 ÷ 120 = 500 ms.'),
    chon('Nhịp 6/8 gồm gì?', ['2 nhóm, mỗi nhóm 3 nốt móc đơn', '6 nốt đen', '3 nhóm, mỗi nhóm 2 nốt đen', '8 nốt trắng'], '6/8 là 2 nhóm × 3 móc đơn, cảm giác đung đưa.'),
    chon('Drum & Bass thường ở tempo nào?', ['170–176 BPM', '60–80 BPM', '118–128 BPM', '85–95 BPM'], 'Ballad 60–80, house 118–128, hip-hop 85–95, DnB 170–176.'),
  ],
  khuong: [
    chon('Các dòng kẻ khóa Son, từ dưới lên, là những nốt nào?', ['E G B D F', 'F A C E', 'G B D F A', 'A C E G'], '“Every Good Boy Does Fine”. Các khe là F A C E.'),
    chon('Khóa Fa (Bass) dùng cho gì?', ['Bass và tay trái piano', 'Giai điệu và giọng nữ cao', 'Trống', 'Chỉ dùng cho guitar'], 'Khóa Son cho giai điệu, khóa Fa cho bass và tay trái.'),
    chon('Trong piano roll, velocity là gì?', ['Lực đánh (0–127), ảnh hưởng âm lượng và âm sắc', 'Tốc độ bài (BPM)', 'Độ dài nốt', 'Cao độ nốt'], 'Đừng để mọi nốt cùng velocity, nghe sẽ “máy”.'),
    chon('Trục dọc của piano roll biểu diễn gì?', ['Cao độ (mỗi hàng một nửa cung)', 'Thời gian', 'Âm lượng', 'Pan trái phải'], 'Trục dọc là cao độ, trục ngang là thời gian.'),
    chon('Muốn trống/piano có cảm giác người thật, nên quantize thế nào?', ['Khoảng 50–70% hoặc chơi tay', '100% tuyệt đối', 'Không bao giờ bật lưới', 'Quantize 200%'], 'Quantize 100% hợp EDM; 50–70% giữ cảm giác người chơi.'),
  ],
};
