// Làm beat bài 9: chọn tiếng nhạc cụ và chia vùng tần số để các tiếng không giẫm lên nhau.
import { chon } from '../nhac-cu/tao';
import type { Clip, Lesson } from './types';

const c = { bpm: 92, prog: 'Am F C G', minor: true, bars: 4 };
const d: Clip['voices'][0] = ['drum', 'trong-that', 'pop', { vol: 60 }], b: Clip['voices'][0] = ['bass', 'bass', 'pop', { vol: 62 }];
const lesson: Lesson = {
  id: 'chon-tieng', title: 'Chọn tiếng và chia vùng tần số', summary: 'Vì sao beat bị đục, mỗi nhạc cụ ở vùng nào, và cách chọn bộ tiếng ăn nhau ngay từ đầu.', minutes: 12,
  blocks: [
    { type: 'text', md: `Chọn đúng tiếng là đã mix được một nửa. Hai nhạc cụ hay nhưng **cùng nằm một chỗ** thì vẫn đục. Hãy tưởng tượng bản phối là một căn phòng: mỗi nhạc cụ cần một góc riêng.

**Bản đồ tần số**

Tần số đo bằng Hz. Số nhỏ là trầm, số lớn là cao.` },
    { type: 'table', head: ['Vùng', 'Khoảng', 'Ai ở đó', 'Nhiều quá thì', 'Ít quá thì'], rows: [
      ['Rất trầm', '20 đến 60 Hz', '808, kick sâu', 'Rung, ù', 'Thiếu lực'],
      ['Trầm', '60 đến 250 Hz', 'Bass, thân kick', 'Ù, nặng', 'Mỏng'],
      ['Trung trầm', '250 đến 500 Hz', 'Piano, guitar, thân giọng', 'Đục như trong hộp', 'Rỗng'],
      ['Trung', '500 Hz đến 2 kHz', 'Giọng hát, snare, đa số nhạc cụ', 'Như nghe qua điện thoại', 'Xa, lõm'],
      ['Trung cao', '2 đến 6 kHz', 'Độ rõ của lời, tiếng gảy', 'Chói, mệt tai', 'Mờ, không rõ lời'],
      ['Cao', '6 đến 20 kHz', 'Chập, hơi thở, độ sáng', 'Xì, gắt', 'Tối, bí'],
    ] },
    { type: 'text', md: `**Mỗi vùng một nhân vật chính**

Trước khi thêm nhạc cụ mới, hỏi: *nó sẽ ở vùng nào, vùng đó đã có ai chưa?* Có rồi thì chọn một trong ba:

- Đổi nhạc cụ khác quãng, ví dụ thay guitar bằng chuông.
- Cho nó chơi cao lên hoặc thấp xuống một quãng tám.
- Cho nó chơi lúc cái kia nghỉ.` },
    { type: 'clips', items: [
      { label: 'Chen nhau', ...c, voices: [d, b, ['chord', 'piano', 'phach', { vol: 64 }], ['chord', 'guitar-go', 'giu', { vol: 64 }], ['chord', 'organ', 'phach', { vol: 62 }]] },
      { label: 'Chia chỗ', ...c, voices: [d, b, ['chord', 'piano', 'giu', { vol: 62, rev: 20 }], ['chord', 'guitar-go', 'rai', { vol: 56, pan: 40, rev: 20 }], ['lead', 'chuong', 'chuong', { vol: 58, pan: -40, rev: 40 }]] },
    ], caption: 'Cả hai đều có năm nhạc cụ. Bản sau thoáng vì mỗi tiếng khác quãng, khác nhịp, khác bên.' },
    { type: 'text', md: `**Tính cách của tiếng**

- **Gõ và gảy** (piano, guitar, chuông, pluck): có đầu tiếng rõ rồi tắt dần. Hợp làm nhịp.
- **Kéo dài** (pad, dàn dây, organ): đều đều không tắt. Hợp làm nền.
- **Hơi và dây kéo** (sáo, sax, violin): giống giọng người. Hợp hát thay giai điệu, nhưng dễ tranh với ca sĩ.

Một beat cân bằng thường có **một tiếng gõ gảy, một tiếng kéo dài, một tiếng làm giai điệu**.

**Chọn bộ tiếng cùng thế giới**

Trống chổi, bass đứng và piano đứng chung một căn phòng. Trống 808, bass 808 và chuông FM cũng vậy. Trộn hai thế giới được, nhưng nên có **một thứ lạ duy nhất** làm điểm nhấn, ví dụ đàn tranh trên nền trap.` },
    { type: 'clips', items: [
      { label: 'Mộc', bpm: 88, prog: 'G D Em C', voices: [['drum', 'trong-choi', 'moc', { vol: 58 }], ['bass', 'bass-dung', 'nhun', { vol: 66 }], ['chord', 'guitar-thep', 'quat', { vol: 64 }], ['lead', 'sao', 'dap', { vol: 58, rev: 40 }]] },
      { label: 'Điện tử', bpm: 88, prog: 'G D Em C', voices: [['drum', 'trong-dance', 'pop', { vol: 62 }], ['bass', 'bass-tong-hop', 'pop', { vol: 60 }], ['chord', 'pluck', 'nhay', { vol: 58, rev: 25, echo: 20 }], ['lead', 'lead', 'dap', { vol: 56, rev: 30 }]] },
      { label: 'Một điểm lạ', bpm: 140, prog: 'Am Am F E', minor: true, voices: [['drum', 'trong-808', 'trap', { vol: 64 }], ['bass', 'bass-808', '808', { vol: 74 }], ['lead', 'dan-tranh', 'dan-ca', { vol: 70, rev: 35, echo: 15 }]] },
    ] },
    { type: 'text', md: `**Mẹo nghe**

- Nghe **nhỏ tiếng**. Thứ gì còn nghe được khi vặn rất nhỏ là thứ đang nổi nhất. Nếu đó không phải giai điệu hoặc trống thì cần chỉnh.
- Đừng chọn tiếng lúc nghe riêng (solo). Tiếng nghe một mình thật dày thường quá béo khi ghép vào cả bài.
- Bí tiếng thì kéo thanh **Tối, sáng** trước khi đổi nhạc cụ.` },
  ],
  quiz: [
    chon('Beat nghe đục như trong hộp thường do dồn nhiều ở vùng nào?', ['250 đến 500 Hz', '20 đến 60 Hz', '6 đến 20 kHz', 'Không vùng nào'], 'Vùng trung trầm là chỗ piano, guitar, giọng đều muốn chiếm.'),
    chon('Hai nhạc cụ chen nhau thì cách nào tốt?', ['Dời một cái sang quãng tám khác', 'Tăng cả hai to lên', 'Thêm nhạc cụ thứ ba', 'Tăng vang cả hai'], 'Khác quãng, khác nhịp hoặc khác bên.'),
    chon('Tiếng nào hợp làm nền kéo dài?', ['Pad', 'Pluck', 'Chuông', 'Trống lẫy'], 'Pad không tắt dần nên lấp được phía sau.'),
    chon('Vì sao không nên chọn tiếng lúc nghe riêng?', ['Tiếng dày khi nghe riêng thường quá béo trong cả bài', 'Vì nghe riêng bị nhỏ', 'Vì sai tông', 'Vì tốn máy'], 'Người nghe chỉ nghe cả bài, không ai nghe solo.'),
    chon('Độ rõ của lời hát nằm chủ yếu ở vùng nào?', ['2 đến 6 kHz', '20 đến 60 Hz', '60 đến 250 Hz', 'Trên 16 kHz'], 'Nhạc cụ quá nhiều ở vùng này sẽ che lời.'),
  ],
};
export default lesson;
