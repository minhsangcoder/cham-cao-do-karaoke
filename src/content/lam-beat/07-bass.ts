// Làm beat bài 7: bass và 808, cách khóa bass với trống cái.
import { chon } from '../nhac-cu/tao';
import type { Clip, Lesson } from './types';

const T: Clip['voices'][0] = ['drum', 'trong-that', 'pop', { vol: 64 }];
const lesson: Lesson = {
  id: 'bass', title: 'Bass và 808', summary: 'Bass chơi nốt gì, đánh lúc nào, khóa với kick ra sao, và cách dùng 808 trượt.', minutes: 13,
  blocks: [
    { type: 'text', md: `Bass là lớp người nghe **ít để ý nhất** nhưng thiếu là biết ngay. Nó quyết định hợp âm nghe là gì, và cùng trống cái tạo ra lực đẩy của bài.

**Bass chơi nốt gì**

- **Nốt gốc** của hợp âm: luôn đúng. Hợp âm Am thì bass chơi La. Người mới cứ chơi nốt gốc là đủ hay.
- **Quãng năm** và **quãng tám**: hai nốt an toàn tiếp theo, làm bass bớt đứng yên.
- **Nốt dẫn**: nốt cách nốt gốc sắp tới nửa cung hoặc một cung, đánh ngay trước khi đổi hợp âm. Nghe như bước chân sang nhà bên.

**Bass đánh lúc nào**

Nhìn vào trống cái. **Bass và kick đánh cùng chỗ** thì hai cái dính vào nhau, nghe chắc nịch. Đây là quy tắc quan trọng nhất của bài này.` },
    { type: 'clips', items: [
      { label: 'Giữ dài', bpm: 100, prog: 'Am F C G', minor: true, voices: [T, ['bass', 'bass', 'giu', { vol: 76 }]] }, { label: 'Khóa với kick', bpm: 100, prog: 'Am F C G', minor: true, voices: [T, ['bass', 'bass', 'pop', { vol: 76 }]] }, { label: 'Đi bộ', bpm: 100, prog: 'Am F C G', minor: true, voices: [T, ['bass', 'bass-dung', 'di-bo', { vol: 76 }]] }, { label: 'Funk', bpm: 100, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'funk', { vol: 62 }], ['bass', 'bass', 'funk', { vol: 76 }]] },
    ], caption: 'Cùng hợp âm. Đeo tai nghe để nghe rõ bass.' },
    { type: 'table', head: ['Thể loại', 'Bass hay chơi'], rows: [['Ballad', 'Gốc ở phách một và ba, nốt dẫn cuối ô'], ['Pop', 'Theo kick, đảo phách nhẹ'], ['House', 'Ngoài phách: kick đánh, bass trả lời'], ['Boom bap, jazz', 'Đi bộ, hoặc vài nốt có nghỉ'], ['Bolero, chachacha', 'Gốc và quãng năm thay nhau'], ['Trap, drill', '808 dài, trượt']] },
    { type: 'text', md: `**808 là gì**

Tên gọi đến từ chiếc trống máy Roland TR-808. Tiếng kick của nó ngân dài và có cao độ, nên người ta chỉnh cao độ theo hợp âm và dùng làm **bass luôn**. Trong trap, 808 vừa là kick vừa là bass.

- **808 phải đúng tông.** Đây là lỗi hay gặp nhất: 808 sai nốt làm cả beat nghe đục và lệch.
- **Mỗi lúc một nốt.** Nốt sau vào thì nốt trước phải tắt, nếu không vùng trầm bị ùn.
- **Trượt (slide, glide)**: cho nốt kéo dần tới nốt sau. Drill sống nhờ cách này. Trong Phối nhạc chọn kiểu **808 trượt**.` },
    { type: 'clips', items: [
      { label: '808 trap', bpm: 140, prog: 'Am Am F E', minor: true, voices: [['drum', 'trong-808', 'trap', { vol: 66 }], ['bass', 'bass-808', '808', { vol: 76 }]] }, { label: '808 trượt (drill)', bpm: 142, prog: 'Am Am F E', minor: true, voices: [['drum', 'trong-808', 'drill', { vol: 66 }], ['bass', 'bass-808', 'drill', { vol: 76 }]] },
    ] },
    { type: 'text', md: `**Kick và bass giành chỗ nhau**

Cả hai đều ở vùng trầm, nên cộng lại dễ thành tiếng ù. Có ba cách:

- **Chọn người giữ đáy.** Kick ngắn và gọn thì bass được trầm sâu. Kick sâu và dài thì bass chơi cao hơn hoặc ngắn hơn.
- **Cho bass thụt xuống khi kick đánh** (sidechain). Trong Phối nhạc là thanh **Nhún theo trống cái**: 20 đến 40 để dọn chỗ, 60 trở lên để nghe rõ kiểu nhún của house.
- **Không cho nhạc cụ khác xuống vùng trầm.** Piano tay trái đánh thấp cùng lúc với bass là nguyên nhân ù phổ biến.

**Kiểm tra bằng tai nghe và loa điện thoại**

Loa điện thoại gần như không phát được dưới khoảng 200 Hz. Nếu bass biến mất trên điện thoại, đổi sang tiếng bass có nhiều bồi âm hơn (Bass điện tử, Bass 808 có chút rè) để tai đoán ra nốt trầm.` },
  ],
  quiz: [
    chon('Bass nên đánh cùng chỗ với tiếng nào?', ['Trống cái', 'Chập', 'Snare', 'Shaker'], 'Bass khóa với kick thì nền chắc.'),
    chon('Hợp âm F thì bass an toàn nhất chơi nốt gì?', ['Fa', 'Đô', 'La', 'Si'], 'Nốt gốc luôn đúng.'),
    chon('Vì sao 808 phải chỉnh đúng nốt?', ['Vì nó ngân dài và có cao độ như bass', 'Vì nó quá to', 'Vì nó là tiếng vỗ tay', 'Không cần chỉnh'], '808 trong trap làm luôn nhiệm vụ của bass.'),
    chon('Sidechain bass theo kick để làm gì?', ['Bass nhường chỗ lúc kick đánh', 'Bass to hơn kick', 'Bass đổi tông', 'Bass có vang'], 'Hai tiếng trầm không vang chồng lên nhau.'),
    chon('Nốt dẫn nằm ở đâu?', ['Ngay trước khi đổi hợp âm', 'Đầu bài', 'Giữa điệp khúc', 'Chỉ ở cuối bài'], 'Nó dắt tai sang nốt gốc của hợp âm sau.'),
  ],
};
export default lesson;
