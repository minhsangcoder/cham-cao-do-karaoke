// Làm beat bài 8: viết giai điệu, hook và câu đáp cho beat.
import { bam, chon } from '../nhac-cu/tao';
import type { Clip, Lesson } from './types';

const nen: Clip['voices'] = [['drum', 'trong-dance', 'pop', { vol: 56 }], ['bass', 'bass', 'pop', { vol: 58 }], ['chord', 'pad', 'giu', { vol: 52, rev: 35 }]];
const c = { bpm: 96, prog: 'Am F C G', minor: true, bars: 4 };
const lesson: Lesson = {
  id: 'giai-dieu', title: 'Giai điệu và hook', summary: 'Viết câu nhạc dễ nhớ bằng thang năm âm, lặp và đổi, hỏi và đáp.', minutes: 15,
  blocks: [
    { type: 'text', md: `**Hook** là câu nhạc người ta ngân nga sau khi tắt nhạc. Hook hay thường **ngắn, ít nốt và lặp lại**. Bạn không cần viết phức tạp, bạn cần viết thứ nhớ được.

**Bắt đầu từ thang năm âm**

Trong 7 nốt của tông, bỏ đi hai nốt dễ chói thì còn **năm nốt đi đâu cũng thuận**. Dân ca Việt, nhạc pop châu Á và cả blues đều dựa trên thang này.` },
    { type: 'piano', from: 57, to: 81, highlight: [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81], caption: 'Thang năm âm La thứ: La, Đô, Rê, Mi, Son. Đô trưởng năm âm cũng là năm nốt này, chỉ khác nốt làm nhà.' },
    { type: 'text', md: `**Công thức viết hook trong 5 bước**

- **Chọn 3 đến 5 nốt** trong thang năm âm.
- **Nghĩ nhịp trước, nốt sau.** Gõ tay một nhịp ngắn thấy vui, ví dụ "tá, ta tá, ta-ta". Rồi mới gắn nốt vào.
- **Viết một câu 1 hoặc 2 ô nhịp.**
- **Lặp lại, đổi phần đuôi.** Câu một và câu hai giống nhau, câu ba khác đi, câu bốn quay về. Kiểu này gọi là **A A B A**.
- **Chừa khoảng nghỉ.** Chỗ im cũng là một phần của giai điệu.` },
    { type: 'clips', items: [{ label: 'Câu bay bổng', ...c, voices: [...nen, ['lead', 'piano', 'bay', { vol: 78, rev: 25 }]] }, { label: 'Câu nhún', ...c, voices: [...nen, ['lead', 'pluck', 'nhun', { vol: 74, rev: 25, echo: 20 }]] }, { label: 'Rơi từng nốt', ...c, voices: [...nen, ['lead', 'chuong-fm', 'roi', { vol: 72, rev: 30 }]] }, { label: 'Âm hưởng dân ca', ...c, voices: [...nen, ['lead', 'sao', 'dan-ca', { vol: 70, rev: 40 }]] }], caption: 'Bốn câu khác nhau trên cùng một nền.' },
    { type: 'text', md: `**Nốt nào thì hợp với hợp âm nào**

- Nốt **dài** hoặc nằm **đúng phách** nên là nốt thuộc hợp âm đang vang. Trong bảng nốt của Phối nhạc đó là các hàng **cam nhạt**.
- Nốt **ngắn** đi lướt giữa hai nốt hợp âm thì tự do, tai không kịp thấy chói.
- Kết câu ở **nốt gốc** thì nghe xong, kết ở **quãng ba hoặc quãng năm** thì nghe còn tiếp.

**Hình dáng của giai điệu**

Vẽ giai điệu thành một đường. Đường tốt có lên có xuống, và **chỉ có một đỉnh cao nhất** trong cả câu, thường ở khoảng hai phần ba. Đi từng bước gần là chính, thỉnh thoảng nhảy xa một lần để gây chú ý, nhảy lên xong thì bước xuống lại.` },
    { type: 'text', md: `**Hỏi và đáp**

Khi có người hát, giai điệu nhạc cụ **không được hát cùng lúc với lời**. Nó chờ ca sĩ hết câu rồi mới chen vào vài nốt. Cách này gọi là hỏi đáp (call and response). Trong Phối nhạc, kiểu **Câu đáp thưa** chỉ chơi ở nửa sau mỗi hai ô nhịp để chừa nửa đầu cho lời.` },
    { type: 'clips', items: [{ label: 'Chơi liên tục (dành cho đoạn không lời)', ...c, voices: [...nen, ['lead', 'violin', 'bay', { vol: 66, rev: 40 }]] }, { label: 'Câu đáp (dành cho đoạn có lời)', ...c, voices: [...nen, ['lead', 'violin', 'dap', { vol: 66, rev: 40 }]] }] },
    { type: 'text', md: `**Khi bí**

- Hát hoặc huýt sáo theo nền rồi ghi âm. Giọng của bạn viết giai điệu hay hơn con chuột.
- Dùng mục **Hát theo nốt** hoặc **Phân tích bài hát** của web để biết mình vừa hát nốt gì.
- Lấy một câu của mình, giữ nhịp đổi nốt, hoặc giữ nốt đổi nhịp.
- Đổi nhạc cụ. Câu dở trên piano có khi hay trên sáo.
- Đừng chép giai điệu của bài khác, dù chỉ vài nốt đặc trưng. Bài 14 nói về bản quyền.` },
  ],
  quiz: [
    chon('Hook hay thường thế nào?', ['Ngắn, ít nốt, lặp lại', 'Dài và nhiều nốt', 'Không bao giờ lặp', 'Luôn thật cao'], 'Nhớ được là quan trọng nhất.'),
    chon('Nốt dài nên chọn thế nào?', ['Nốt thuộc hợp âm đang vang', 'Nốt bất kỳ', 'Nốt cao nhất', 'Nốt ngoài tông'], 'Nốt dài chói thì ai cũng nghe ra.'),
    bam('Bấm một nốt thuộc thang năm âm La thứ.', [9, 0, 2, 4, 7], 'La, Đô, Rê, Mi, Son.'),
    chon('A A B A nghĩa là gì?', ['Câu, lặp lại, câu khác, quay về', 'Bốn câu khác hẳn nhau', 'Bốn câu y hệt nhau', 'Tên hợp âm'], 'Lặp để nhớ, đổi để không chán.'),
    chon('Lúc ca sĩ đang hát, giai điệu nhạc cụ nên làm gì?', ['Im hoặc chơi rất thưa, chờ hết câu rồi đáp', 'Chơi to hơn', 'Chơi y hệt giọng hát', 'Đổi tông'], 'Hai giai điệu cùng lúc thì người nghe không biết nghe ai.'),
  ],
};
export default lesson;
