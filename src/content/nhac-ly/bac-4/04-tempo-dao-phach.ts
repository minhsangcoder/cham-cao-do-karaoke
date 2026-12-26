// Bậc 4, bài 4: tempo, đảo phách, nghịch phách và các dấu nhắc lại.
import type { Lesson } from '../types';
import { bang, chon, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'tempo-dao-phach', title: 'Tempo, đảo phách và dấu nhắc lại', minutes: 11,
  summary: 'Nhanh chậm đo bằng BPM, nhấn lệch để câu hát cuốn hơn, đọc đúng đường đi của bản nhạc.',
  blocks: [
    van(`**Tempo** là tốc độ của phách, đo bằng **BPM**, số phách mỗi phút. 60 BPM là mỗi giây một phách. 120 BPM nhanh gấp đôi.

Bản nhạc cổ điển hay ghi bằng tiếng Ý. Con số dưới đây chỉ là khoảng thường dùng, mỗi tài liệu lệch nhau một chút.`, 'Tempo'),
    bang(['Chữ', 'Nghĩa', 'Khoảng BPM', 'Cảm giác'], [['Largo', 'rất chậm, rộng', '40 – 60', 'trang nghiêm'], ['Adagio', 'chậm', '60 – 76', 'ballad chậm'], ['Andante', 'thong thả', '76 – 108', 'như đi bộ'], ['Moderato', 'vừa phải', '108 – 120', 'pop vừa'], ['Allegro', 'nhanh', '120 – 168', 'nhạc nhảy'], ['Presto', 'rất nhanh', '168 – 200', 'gấp gáp']]),
    van(`- **rit.** (ritardando): chậm dần, hay gặp ở cuối bài.
- **accel.** (accelerando): nhanh dần.
- **a tempo**: trở về tốc độ cũ.`, 'Đổi tốc độ giữa bài'),
    nham('Cùng một bài có thể đếm 70 hoặc 140 BPM, tùy bạn đếm phách lớn hay phách nhỏ. App dò BPM vì thế đôi khi báo gấp đôi hoặc bằng nửa.'),
    van(`**Đảo phách**: một nốt bắt đầu ở phách nhẹ (hoặc phần nhẹ của phách) rồi **ngân lấn qua** phách mạnh. Trọng âm bị kéo lên sớm, nghe thúc và "chất" hơn.

**Nghịch phách**: phách mạnh là **dấu lặng**, tiếng chỉ vang ở phách nhẹ.`, 'Nhấn lệch'),
    nhac([
      ['Đều, không đảo', { v: 'C4 E4 G4 E4 | C4 E4 G4:2 |', time: '4/4', click: true, bpm: 100 }],
      ['Đảo phách', { v: 'C4:8 E4:4 G4:8~ G4:8 E4:4 C4:8~ | C4:8 E4:4 G4:8~ G4:2 |', time: '4/4', click: true, bpm: 100 }],
      ['Nghịch phách', { v: 'r:8 E4:8 r:8 G4:8 r:8 E4:8 r:8 C4:8 | r:8 E4:8 r:8 G4:8 r:2 |', time: '4/4', click: true, bpm: 100 }],
    ], 'Nghe tiếng gõ đều. Ở câu đảo phách, nốt hát chen vào giữa các tiếng gõ.'),
    nho('**Đảo** là lấn qua phách mạnh. **Nghịch** là bỏ trống phách mạnh.'),
    van(`Nhạc trẻ dùng đảo phách rất nhiều. Đó là lý do hát đúng nốt mà vẫn nghe "đơ": bạn đang dời các chữ về đúng phách thay vì để chúng vào sớm như ca sĩ.`, 'Vì sao người hát nên biết'),
    van(`Bản nhạc không chép lại đoạn hát hai lần mà dùng ký hiệu:

- **Vạch có hai chấm**: quay lại vạch hai chấm trước đó (hoặc đầu bài), chơi thêm một lần.
- **Khung số 1, số 2**: lần đầu chơi khung 1, lần sau bỏ khung 1, chơi khung 2.
- **D.C.** (Da Capo): quay về đầu bài.
- **D.S.** (Dal Segno): quay về chỗ có dấu 𝄋 (segno).
- **Fine**: kết thúc ở đây. **Coda**: nhảy tới đoạn kết.`, 'Dấu nhắc lại'),
    nhac([['Nghe nhắc lại', { v: '|: C4 D4 E4 G4 | E4 D4 C4:2 :|', time: '4/4', bpm: 120 }]], 'Hai ô nhịp, có dấu nhắc lại nên vang lên hai lần. Để ý các nốt sáng lại từ đầu.'),
    lam('Nghe "Đảo phách" ở trên, gõ chân theo tiếng gõ và hát "ta" theo nốt. Nếu chân bị kéo theo giọng thì hạ tốc độ, tập tới khi chân và miệng độc lập nhau.'),
  ],
  brief: [
    van('- **BPM**: số phách mỗi phút. rit. chậm dần, accel. nhanh dần, a tempo về tốc độ cũ.\n- **Đảo phách**: nốt vào ở phần nhẹ, ngân lấn phần mạnh. **Nghịch phách**: phần mạnh là lặng.\n- Hai chấm: nhắc lại. D.C. về đầu, D.S. về dấu segno, Fine kết, Coda đoạn đuôi.'),
    nhac([['Đảo phách', { v: 'C4:8 E4:4 G4:8~ G4:8 E4:4 C4:8 |', time: '4/4', click: true, bpm: 100 }], ['Nghịch phách', { v: 'r:8 E4:8 r:8 G4:8 r:8 E4:8 r:8 C4:8 |', time: '4/4', click: true, bpm: 100 }]]),
  ],
  quiz: [
    chon('60 BPM nghĩa là gì?', ['Mỗi giây một phách', 'Mỗi phút một phách', 'Bài dài 60 giây', 'Mỗi giây 60 phách'], '60 phách trong 60 giây.'),
    chon('Đảo phách là gì?', ['Nốt vào ở phách nhẹ rồi ngân qua phách mạnh', 'Đổi thứ tự các ô nhịp', 'Hát ngược giai điệu', 'Tăng tốc độ đột ngột'], 'Trọng âm bị kéo lên sớm hơn phách mạnh.'),
    chon('Đoạn này dùng kiểu nhấn nào?', ['Nghịch phách', 'Đảo phách', 'Không nhấn lệch', 'Chùm ba'], 'Đầu mỗi phách là dấu lặng, nốt chỉ vang ở nửa sau.', { score: { v: 'r:8 G4:8 r:8 G4:8 r:8 G4:8 r:8 G4:8 |', time: '4/4' } }),
    chon('"rit." cuối bài nghĩa là gì?', ['Chậm dần', 'Nhanh dần', 'To dần', 'Lặp lại'], 'Viết tắt của ritardando, chậm dần.'),
    chon('Vạch đậm có hai chấm báo điều gì?', ['Nhắc lại đoạn vừa chơi', 'Hết bài', 'Đổi nhịp', 'Nghỉ hai phách'], 'Quay lại dấu hai chấm trước đó hoặc đầu bài.'),
    chon('D.C. nghĩa là gì?', ['Quay về đầu bài', 'Quay về dấu segno', 'Nhảy tới đoạn kết', 'Đổi hợp âm'], 'Da Capo: từ đầu. Dal Segno mới là về dấu segno.'),
    chon('App báo bài hát 140 BPM nhưng bạn gõ chân thấy khoảng 70. Vì sao?', ['App đếm phách nhỏ, bạn đếm phách lớn', 'Bạn gõ sai nhịp', 'Bài bị chỉnh tốc độ', 'Bài không có nhịp'], '140 đúng gấp đôi 70, cùng một bài nhưng đếm ở hai cấp khác nhau.'),
  ],
  more: [['/phan-tich', 'Phân tích bài hát: dò BPM và tông'], ['/hoc-nhac/sang-tac/cautruc', 'Sổ tay: cấu trúc bài hát'], ['/hoc-nhac/lam-beat', 'Khóa Làm beat']],
};
export default lesson;
