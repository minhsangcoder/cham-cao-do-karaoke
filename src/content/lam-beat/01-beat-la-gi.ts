// Làm beat bài 1: beat gồm những lớp nào và quy trình làm một beat.
import { chon } from '../nhac-cu/tao';
import type { Lesson, Voice } from './types';

const T: Voice = ['drum', 'trong-dance', 'pop', { vol: 66 }], B: Voice = ['bass', 'bass-tong-hop', 'pop', { vol: 60 }], P: Voice = ['chord', 'piano', 'lech', { vol: 58, rev: 18 }], D: Voice = ['chord', 'pad', 'giu', { vol: 55, rev: 35 }], L: Voice = ['lead', 'chuong-fm', 'bay', { vol: 58, rev: 35, echo: 20 }];
const c = { bpm: 100, prog: 'Am F C G', minor: true, bars: 4 };

const lesson: Lesson = {
  id: 'beat-la-gi', title: 'Beat là gì, gồm những lớp nào', summary: 'Nghe từng lớp của một beat chồng lên nhau, và biết thứ tự làm việc từ trang trắng tới bài xong.', minutes: 10,
  blocks: [
    { type: 'text', md: `**Beat** là phần nhạc nền để người ta hát hoặc rap lên. Người làm beat gọi là **beatmaker** hoặc **producer**. Bạn không cần chơi giỏi một nhạc cụ nào để làm beat. Bạn cần biết **nghe ra từng lớp**, biết **lớp nào làm việc gì**, và biết **khi nào nên bớt đi**.

Gần như mọi beat, từ ballad tới trap, đều có năm lớp dưới đây.` },
    { type: 'table', head: ['Lớp', 'Nhiệm vụ', 'Nhạc cụ hay dùng'], rows: [
      ['Trống', 'Giữ nhịp, làm người nghe nhún', 'Trống cái, trống lẫy, chập, vỗ tay'],
      ['Bass', 'Nền trầm, nối trống với hợp âm', 'Bass điện, 808, bass điện tử'],
      ['Hợp âm', 'Tạo cảm xúc: vui, buồn, căng', 'Piano, guitar, organ, piano điện'],
      ['Nền', 'Lấp khoảng trống phía sau, làm rộng', 'Pad, dàn dây, hợp xướng'],
      ['Giai điệu', 'Câu nhạc để người ta nhớ', 'Sáo, chuông, guitar, lead'],
    ] },
    { type: 'text', md: `**Nghe từng lớp chồng lên**

Bấm lần lượt từ trái sang phải. Mỗi nút thêm đúng một lớp. Hãy để ý: chỉ trống thì đã có nhịp nhưng chưa có cảm xúc, thêm bass thì bắt đầu ấm, thêm hợp âm thì mới biết bài vui hay buồn.` },
    { type: 'clips', items: [
      { label: '1. Chỉ trống', ...c, voices: [T] }, { label: '2. Thêm bass', ...c, voices: [T, B] }, { label: '3. Thêm hợp âm', ...c, voices: [T, B, P] }, { label: '4. Thêm nền', ...c, voices: [T, B, P, D] }, { label: '5. Thêm giai điệu', ...c, voices: [T, B, P, D, L] },
    ], caption: 'Cùng một vòng hợp âm Am, F, C, G. Bấm nút khác lúc đang nghe để so ngay.' },
    { type: 'text', md: `**Quy trình làm một beat**

Mỗi người một kiểu, nhưng người mới nên đi theo thứ tự này vì bước sau luôn dựa vào bước trước:

- **Chọn cảm xúc và thể loại.** Quyết định trước bài buồn hay vui, để hát hay để rap. Quyết định này kéo theo tốc độ và nhạc cụ.
- **Chọn tốc độ và tông.** Tông thì theo giọng người hát (bài 13 nói kỹ).
- **Tìm vòng hợp âm** 4 hoặc 8 ô nhịp.
- **Dựng trống và bass** cho khớp nhau. Đây là phần khung.
- **Thêm nền và giai điệu.** Lúc này bạn có một đoạn đầy đủ, thường là điệp khúc.
- **Dựng cả bài**: chép đoạn đó ra, bớt nhạc cụ để thành lời, mở đầu, kết.
- **Mix**: cân to nhỏ, trái phải, thêm vang.
- **Nghe lại ở chỗ khác** (tai nghe, loa điện thoại, xe máy), sửa rồi xuất file.` },
    { type: 'text', md: `**Vài từ hay gặp**

- **Loop**: một đoạn ngắn lặp đi lặp lại. Phần lớn beat bắt đầu từ một loop 4 hoặc 8 ô nhịp.
- **Sample**: một mẩu âm thanh có sẵn, từ một tiếng trống tới cả câu nhạc cắt từ bài khác.
- **One-shot**: sample chỉ có một tiếng, ví dụ một tiếng trống cái.
- **MIDI**: bản ghi "nốt nào, lúc nào, mạnh bao nhiêu", chưa có tiếng. Đổi nhạc cụ thì nốt giữ nguyên.
- **DAW**: phần mềm làm nhạc như FL Studio, Ableton Live, Logic, GarageBand. Mục Phối nhạc của web là một DAW rút gọn.
- **Arrangement (phối, sắp xếp)**: nhạc cụ nào chơi ở đoạn nào.` },
    { type: 'open', beat: 'pho-len-den', text: 'Mở một beat V-pop đầy đủ, bấm S ở từng nhạc cụ để nghe riêng từng lớp.' },
  ],
  quiz: [
    chon('Lớp nào nối trống với hợp âm và tạo nền trầm?', ['Bass', 'Chập', 'Pad', 'Giai điệu'], 'Bass vừa đi cùng trống cái về nhịp, vừa chơi nốt gốc của hợp âm.'),
    chon('MIDI lưu cái gì?', ['Nốt nào, lúc nào, mạnh bao nhiêu', 'Âm thanh đã thu', 'Lời bài hát', 'Độ to của cả bài'], 'MIDI chỉ là bản nốt, nên đổi nhạc cụ mà không phải viết lại.'),
    chon('Người mới nên hoàn thiện đoạn nào trước?', ['Điệp khúc, vì đầy đủ nhất', 'Mở đầu, vì nó đứng đầu', 'Kết', 'Đoạn nào cũng phải làm cùng lúc'], 'Có điệp khúc đầy đủ rồi thì chỉ cần bớt nhạc cụ là ra lời và mở đầu.'),
    chon('Loop là gì?', ['Một đoạn ngắn lặp đi lặp lại', 'Một loại trống', 'Tên phần mềm', 'Tiếng vang'], 'Đa số beat bắt đầu từ một loop 4 hoặc 8 ô nhịp.'),
    chon('Lớp nào quyết định bài nghe vui hay buồn rõ nhất?', ['Hợp âm', 'Chập', 'Trống cái', 'Tiếng vỗ tay'], 'Hợp âm trưởng nghe sáng, hợp âm thứ nghe buồn. Trống chỉ cho biết nhanh chậm.'),
  ],
};
export default lesson;
