// Tự làm beat bài 13: bảng gỡ rối, từ điển nhỏ và lịch luyện 14 ngày.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'go-roi', title: 'Gỡ rối và luyện tiếp', summary: 'Nghe sai thì sửa ở đâu, từ điển các từ hay gặp, và lịch luyện 14 ngày.', minutes: 10,
  blocks: [
    { type: 'text', md: `Bài này để **tra cứu**. Đánh dấu lại, lúc làm beat bị kẹt thì mở ra.

**Tìm ra lớp nào sai trước**

Bấm nút **S** cạnh từng nhạc cụ để nghe riêng. Nghe riêng thấy ổn hết thì bật dần từng cái, tới lúc nghe khó chịu là biết hai lớp nào đang đụng nhau. Đừng sửa khi chưa biết lớp nào sai.` },
    { type: 'table', head: ['Nghe thấy', 'Thường là do', 'Sửa'], rows: [
      ['Chỏi, đục như bấm nhầm phím', 'Đổi hợp âm nhưng quên đặt lại nốt', 'Mở bảng nốt, dời nốt dài về hàng cam'],
      ['Phần trầm lùng bùng', 'Bass và trống cái không cùng ô lưới, hoặc bass có vang', 'Cho bass rơi trúng trống cái, kéo Vang của bass về 0'],
      ['Cứng như máy', 'Mọi tiếng gõ mạnh bằng nhau', 'Đổi một nửa số chập sang Nhẹ, thêm chút Đung đưa'],
      ['Rối, mệt tai', 'Quá nhiều lớp cùng chơi', 'Tắt bớt từng nhạc cụ, cái nào tắt mà không tiếc thì bỏ'],
      ['File của bạn chạy lệch với trống', 'Đầu file còn im lặng, hoặc khai sai số ô nhịp', 'Xem lại bài Đưa file của bạn vào beat'],
      ['Mỏng, trống trải', 'Thiếu bass hoặc thiếu lớp nền', 'Thêm bass, hoặc thêm Pad ấm giữ hợp âm thật nhỏ'],
      ['Chán sau 30 giây', 'Mọi đoạn giống nhau', 'Bớt nhạc cụ ở Lời, thêm dồn trống, tách riêng điệp khúc cuối'],
      ['Điệp khúc không bùng lên', 'Lời đã quá đầy', 'Bớt ở Lời chứ đừng thêm ở Điệp khúc'],
      ['Nghe hay trên tai nghe, dở trên điện thoại', 'Bass quá trầm, đàn quá to', 'Đổi tiếng bass sáng hơn, hạ đàn'],
      ['Thêm nốt mà không nghe thấy', 'Nhạc cụ đang tắt ở đoạn này, hoặc nút S của nhạc cụ khác đang bật', 'Nhìn công tắc bên trái, tắt hết các nút S'],
      ['Sửa một đoạn mà đoạn khác cũng đổi', 'Hai đoạn đang dùng chung một bản', 'Bấm Tách riêng trước khi sửa'],
    ] },
    { type: 'text', md: `**Từ điển nhỏ**

Những từ này gặp ở mọi video dạy làm beat.` },
    { type: 'table', head: ['Từ', 'Nghĩa'], rows: [
      ['Beat, bản phối', 'Phần nhạc không có giọng hát'], ['Loop', 'Vòng lặp, một đoạn ngắn phát đi phát lại'], ['Kick, snare, hi-hat', 'Trống cái, trống lẫy, chập'], ['808', 'Bass trầm ngân dài, lấy tên từ máy trống Roland TR-808'],
      ['Bar', 'Ô nhịp, bốn phách'], ['Step', 'Ô lưới, 1/16'], ['Velocity', 'Độ mạnh của một nốt'], ['Quantize', 'Kéo nốt vào đúng ô lưới'], ['Swing', 'Đung đưa, làm trễ các ô chẵn'],
      ['Chord, progression', 'Hợp âm, vòng hợp âm'], ['Root', 'Nốt gốc'], ['Hook', 'Câu nhạc dễ nhớ nhất bài'], ['Fill', 'Câu dồn trống'], ['Drop', 'Lúc nhạc bùng lên sau một quãng nén lại'],
      ['Arrangement', 'Sắp xếp các đoạn'], ['Mix, master', 'Cân các lớp, rồi đưa cả bài về độ to chuẩn'], ['Sample, loop, one-shot', 'File âm thanh đưa vào beat: vòng lặp, hoặc một tiếng'], ['Stem', 'File riêng của từng nhạc cụ'],
    ] },
    { type: 'text', md: `**Lịch luyện 14 ngày, mỗi ngày 20 phút**

- **Ngày 1 đến 3:** mỗi ngày một nhịp trống 4 ô nhịp trên trang trống, không thêm gì khác.
- **Ngày 4 đến 6:** trống, đàn và bass. Mỗi ngày một vòng hợp âm khác, lấy ở **Đổi cả vòng hợp âm**.
- **Ngày 7:** nghỉ, chỉ nghe. Chọn một bài bạn thích, đếm xem có mấy lớp, đoạn nào bớt cái gì.
- **Ngày 8 đến 10:** thêm giai điệu cho ba vòng lặp đã làm. Mỗi cái viết hai câu khác nhau, giữ câu hay hơn.
- **Ngày 11 đến 12:** chọn vòng lặp hay nhất, dựng thành bài có mở đầu, lời, điệp khúc.
- **Ngày 13:** cân tiếng, nghe trên ba thiết bị khác nhau.
- **Ngày 14:** đặt tên, tải về, gửi cho một người bạn. Rồi mở trang trống mới.

**Làm xong quan trọng hơn làm hay.** Beat đầu tiên của ai cũng dở. Beat thứ mười thì không.

**Học tiếp**

- Khóa **Làm beat** giải thích sâu hơn: vì sao hợp âm này buồn, công thức của từng thể loại, mix, bản quyền.
- Mục **Phân tích bài hát** cho biết BPM, tông, hợp âm của bài bạn thích. Lấy số liệu đó làm lại trên trang trống là cách học rất nhanh.
- Mục **Phòng thu** để thu giọng lên beat.` },
    { type: 'practice', step: 'them-trong', text: 'Làm lại beat đầu tay một lần nữa, lần này thử không nhìn khung nét đứt.' },
  ],
  quiz: [
    chon('Nghe thấy sai mà không biết ở đâu thì làm gì trước?', ['Bấm S nghe riêng từng nhạc cụ', 'Xóa cả bài', 'Thêm vang', 'Đổi BPM'], 'Tìm ra lớp sai rồi mới sửa.'),
    chon('Điệp khúc không bùng lên thì sửa thế nào?', ['Bớt nhạc cụ ở Lời', 'Thêm thật nhiều nhạc cụ ở điệp khúc', 'Tăng BPM', 'Bỏ trống'], 'Tương phản tạo ra cảm giác to.'),
    chon('Quantize nghĩa là gì?', ['Kéo nốt vào đúng ô lưới', 'Tăng âm lượng', 'Đổi tông', 'Xuất file'], 'Lúc ghi Chơi tay, web tự làm việc này.'),
    chon('Sửa một đoạn mà đoạn khác cũng đổi theo là vì sao?', ['Hai đoạn dùng chung một bản', 'Web bị lỗi', 'Vì cùng tông', 'Vì cùng BPM'], 'Bấm Tách riêng rồi sửa.'),
    chon('Stem là gì?', ['File riêng của từng nhạc cụ', 'Một loại trống', 'Tên hợp âm', 'Đoạn mở đầu'], 'Tải ở nút Từng nhạc cụ (ZIP).'),
  ],
};
export default lesson;
