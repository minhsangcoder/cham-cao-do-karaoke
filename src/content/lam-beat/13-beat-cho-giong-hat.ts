// Làm beat bài 13: làm beat cho giọng hát, chọn tông, chừa chỗ, xuất file và giao beat.
import { chon } from '../nhac-cu/tao';
import type { Lesson } from './types';

const n = { bpm: 92, prog: 'C G Am F', bars: 4 };
const lesson: Lesson = {
  id: 'beat-cho-giong-hat', title: 'Beat cho giọng hát và xuất file', summary: 'Chọn tông vừa giọng, chừa chỗ cho lời, xuất file đúng chuẩn, và thu giọng lên beat.', minutes: 13,
  blocks: [
    { type: 'text', md: `Beat để người ta hát lên khác với bản nhạc để nghe một mình. Beat hay cho ca sĩ thường **nghe hơi thiếu khi chưa có giọng**. Phần thiếu đó chính là chỗ dành cho lời.

**Chọn tông theo giọng, không theo thói quen**

- Tìm nốt **cao nhất** của điệp khúc. Nốt đó nên nằm trong vùng người hát lên được mà còn thoải mái, không phải nốt cao nhất họ từng với tới.
- Kiểm tra nốt **thấp nhất** của lời, thấp quá thì nghe không ra chữ.
- Mục **Giọng của bạn** đo quãng và gợi ý tông. Trong Phối nhạc, đổi tông là mọi nhạc cụ tự đi theo.
- Người hát khác nhau thì xuất vài bản lệch nhau 1 đến 3 nửa cung để họ chọn.

**Chừa chỗ cho lời**

- Giai điệu nhạc cụ **nghỉ lúc hát**, chỉ đáp ở cuối câu.
- Giảm những thứ dày ở vùng 1 đến 4 kHz: guitar quạt mạnh, lead, dàn kèn.
- Lời càng nhiều chữ (rap) thì nhạc càng thưa.` },
    { type: 'clips', items: [
      { label: 'Khó hát lên', ...n, voices: [['drum', 'trong-that', 'pop', { vol: 60 }], ['bass', 'bass', 'pop', { vol: 60 }], ['chord', 'guitar-thep', 'quat-nhanh', { vol: 70 }], ['chord', 'ken', 'phach', { vol: 60 }], ['lead', 'sax', 'bay', { vol: 74 }]] },
      { label: 'Dễ hát lên', ...n, voices: [['drum', 'trong-that', 'pop', { vol: 60 }], ['bass', 'bass', 'pop', { vol: 60 }], ['chord', 'piano', 'phach', { vol: 56, rev: 20 }], ['chord', 'pad', 'giu', { vol: 50, rev: 35 }], ['lead', 'guitar-dien', 'dap', { vol: 60, rev: 30, pan: 30 }]] },
    ], caption: 'Thử ngân nga một câu lên từng bản. Bản sau có chỗ cho bạn.' },
    { type: 'text', md: `**Master là gì**

Master là bước cuối: đưa cả bài về độ to chuẩn, chặn đỉnh để không vỡ, kiểm tra trên nhiều loa. Độ to đo bằng **LUFS**. Nhiều nền tảng nghe nhạc tự chỉnh về quanh **-14 LUFS**, nên làm to hơn nữa thường chỉ bị vặn nhỏ lại và mất độ nảy. Phối nhạc tự đưa file về -14 LUFS, đỉnh -1 dB.

**Chọn định dạng**` },
    { type: 'table', head: ['Định dạng', 'Dùng khi', 'Ghi chú'], rows: [['WAV', 'Thu giọng, gửi người mix, lưu trữ', 'Không mất chất lượng, file nặng'], ['M4A, MP3', 'Gửi nghe thử, đăng lên mạng', 'Nhẹ, mất chút chi tiết'], ['Từng nhạc cụ (stems)', 'Người khác mix, làm lại', 'Mỗi nhạc cụ một file WAV cùng độ dài'], ['MIDI', 'Mở tiếp trong FL Studio, Ableton, Logic', 'Chỉ có nốt, phải chọn lại tiếng']] },
    { type: 'text', md: `**Giao beat cho người hát**

Ghi rõ trong tên file: tên beat, BPM, tông. Ví dụ **pho-len-den 102bpm Am.wav**. Kèm một dòng giấy phép: được dùng làm gì, có cần ghi tên bạn không. Bài 14 nói kỹ.

**Thu giọng lên beat**

- Dựng xong beat trong Phối nhạc, bấm **Hát lên beat này**. Web chuyển beat sang **Phòng thu**.
- **Đeo tai nghe** khi thu, để tiếng beat không lọt vào micro.
- Thu xong, Phòng thu lọc ồn, chỉnh cao độ, trộn giọng với nhạc và xuất bài hoàn chỉnh.
- Nghe thấy giọng chìm thì hạ beat xuống trước khi tăng giọng.` },
  ],
  quiz: [
    chon('Beat hay cho ca sĩ khi chưa có giọng nghe thế nào?', ['Hơi thiếu một chút', 'Kín hết mọi chỗ', 'Rất to', 'Không có trống'], 'Chỗ thiếu là chỗ của lời.'),
    chon('Chọn tông nên dựa vào đâu?', ['Nốt cao nhất của điệp khúc có thoải mái không', 'Hợp âm dễ bấm', 'Luôn là Đô trưởng', 'BPM'], 'Nốt cao phải lên được mà vẫn thoải mái.'),
    chon('Muốn mở beat tiếp trong FL Studio và sửa nốt thì xuất gì?', ['MIDI', 'M4A', 'Ảnh', 'MP3'], 'MIDI chứa nốt, không chứa tiếng.'),
    chon('Vì sao không nên master to hơn nhiều so với -14 LUFS?', ['Nhiều nền tảng sẽ vặn nhỏ lại, còn mất độ nảy', 'Vì bị khóa tài khoản', 'Vì đổi tông', 'Vì file nặng hơn'], 'To quá thì phải nén nhiều, nghe bẹp.'),
    chon('Vì sao phải đeo tai nghe khi thu giọng?', ['Để tiếng beat không lọt vào micro', 'Để hát to hơn', 'Để beat nhanh hơn', 'Không cần đeo'], 'Tiếng nhạc lẫn vào giọng thì rất khó lọc.'),
  ],
};
export default lesson;
