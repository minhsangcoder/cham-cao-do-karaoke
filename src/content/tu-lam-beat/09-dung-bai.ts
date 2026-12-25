// Tự làm beat bài 9: từ một vòng lặp thành cả bài bằng cách chép đoạn và bớt nhạc cụ.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'dung-bai', title: 'Từ một vòng lặp thành cả bài', summary: 'Chép đoạn, bớt nhạc cụ, xếp thứ tự. Chỗ nhiều người bỏ cuộc nhất, làm trong 10 phút.', minutes: 13,
  blocks: [
    { type: 'text', md: `Đa số người mới dừng ở một vòng lặp 4 ô nhịp thật hay, rồi không biết làm gì tiếp. Bí quyết là: **bạn đã làm xong phần khó nhất rồi**. Vòng lặp đó là **điệp khúc**, đoạn đầy nhất. Các đoạn khác chỉ là điệp khúc **bớt đi** vài nhạc cụ.

**Các đoạn hay gặp**` },
    { type: 'table', head: ['Đoạn', 'Nhiệm vụ', 'Để lại nhạc cụ nào'], rows: [
      ['Mở đầu', 'Kéo người nghe vào', 'Chỉ đàn, hoặc đàn và giai điệu'], ['Lời', 'Nhường chỗ cho người hát', 'Trống, bass, đàn'], ['Chuẩn bị', 'Tạo hồi hộp trước điệp khúc', 'Bỏ bass hoặc bỏ trống cái'],
      ['Điệp khúc', 'Đầy và to nhất', 'Tất cả'], ['Cầu nối', 'Đổi không khí một lần', 'Vài nhạc cụ, hợp âm khác'], ['Kết', 'Hạ xuống', 'Chỉ đàn'],
    ] },
    { type: 'text', md: `**Bảng Sắp xếp bài**

Kéo xuống dưới thẻ Nhạc cụ. Mỗi **cột** là một đoạn theo thứ tự phát, mỗi **hàng** là một nhạc cụ. Ô cam là có chơi. Bấm ô để bật tắt. Nhìn bảng này là thấy cả bài đầy vơi ra sao.` },
    { type: 'image', src: 'tu-lam-beat/sap-xep.webp', w: 860, h: 320, alt: 'Bảng Sắp xếp bài với ba đoạn Mở đầu, Lời, Điệp khúc', caption: 'Bài đi từ vắng tới đầy: mở đầu chỉ có đàn, lời thêm trống và bass, điệp khúc đủ cả.' },
    { type: 'text', md: `**Bước 1: chép điệp khúc thành Lời**

Bấm **Chép thành đoạn mới**. Một cột mới hiện ra giống hệt. Lên thẻ đoạn phía trên, đổi ô chọn từ **Điệp khúc** sang **Lời**. Bản chép này độc lập, sửa nó không ảnh hưởng điệp khúc.` },
    { type: 'practice', step: 'chep-doan', text: 'Chép ra đoạn Lời.' },
    { type: 'text', md: `**Bước 2: bớt nhạc cụ ở Lời**

Ở cột Lời, tắt ô của nhạc cụ giai điệu. Người nghe chưa được nghe câu nhạc hay nhất, nên khi điệp khúc vào nó mới đáng giá.` },
    { type: 'practice', step: 'bot-loi', text: 'Tắt giai điệu ở đoạn Lời.' },
    { type: 'text', md: `**Bước 3: làm Mở đầu**

Chép thêm một đoạn nữa, đổi thành **Mở đầu**, tắt trống và bass. Còn lại tiếng đàn một mình, bốn ô nhịp.` },
    { type: 'practice', step: 'mo-dau', text: 'Làm đoạn Mở đầu.' },
    { type: 'text', md: `**Bước 4: xếp thứ tự**

Bấm tên đoạn, rồi dùng hai mũi tên ở góc thẻ đoạn để dời lên trước hay ra sau. Xếp thành Mở đầu, Lời, Điệp khúc. Bấm **Cả bài** ở thanh phát rồi nghe từ đầu tới cuối.` },
    { type: 'practice', step: 'xep-thu-tu', text: 'Xếp ba đoạn cho đúng thứ tự.' },
    { type: 'text', md: `**Kéo dài thành bài thật**

Ba đoạn 4 ô nhịp ở 90 BPM mới dài khoảng nửa phút. Một bài hát thường 2 đến 4 phút. Cách kéo dài:

- Ở thẻ đoạn, bấm dấu cộng cạnh số **ô nhịp** để Lời và Điệp khúc dài 8 ô. Nốt bạn đặt tự lặp theo.
- Bấm **Lặp thêm** để cho một đoạn phát lại lần nữa ở phía sau. Các lần lặp **dùng chung** một bản, sửa một lần là đổi hết. Muốn sửa riêng một lần thì bấm **Tách riêng**.
- Dùng khung có sẵn: Mở đầu, Lời, Điệp khúc, Lời, Điệp khúc, Cầu nối, Điệp khúc, Kết.` },
    { type: 'table', head: ['Khung', 'Số ô nhịp', 'Dài ở 90 BPM'], rows: [['Ngắn cho TikTok: Lời, Điệp khúc', '8 + 8', 'khoảng 43 giây'], ['Bản vừa: Mở đầu, Lời, Điệp khúc, Lời, Điệp khúc, Kết', '4 + 8 + 8 + 8 + 8 + 4', 'khoảng 1 phút 47'], ['Bản đủ: thêm Cầu nối và một Điệp khúc', 'thêm 4 + 8', 'khoảng 2 phút 19']] },
    { type: 'text', md: `**Năm cách làm chỗ chuyển đoạn đỡ đột ngột**

- Đặt câu dồn trống ở ô nhịp cuối trước khi sang đoạn mới.
- Đặt một tiếng **Chập crash** ở ô lưới đầu tiên của điệp khúc (chọn ở ô **Thêm tiếng**).
- Bỏ trống cái ở ô nhịp cuối của Lời. Hụt một nhịp rồi điệp khúc ập vào.
- Để im lặng hoàn toàn hai ô lưới cuối trước điệp khúc.
- Cho giai điệu vào sớm một phách trước điệp khúc.

**Lần điệp khúc cuối phải khác**

Tách riêng lần cuối rồi thêm đúng một thứ: một nhạc cụ mới, chập dày hơn, hoặc giai điệu cao lên. Người nghe sẽ thấy bài đang đi lên chứ không quay vòng.` },
  ],
  quiz: [
    chon('Nên làm đoạn nào trước?', ['Điệp khúc', 'Mở đầu', 'Kết', 'Cầu nối'], 'Có đoạn đầy nhất rồi thì bớt dần ra các đoạn khác.'),
    chon('Chép thành đoạn mới khác Lặp thêm ở chỗ nào?', ['Bản chép độc lập, lặp thì dùng chung một bản', 'Giống hệt nhau', 'Lặp thêm thì xóa đoạn cũ', 'Chép thì chỉ chép trống'], 'Muốn sửa riêng thì chép, hoặc lặp rồi Tách riêng.'),
    chon('Vì sao tắt giai điệu ở đoạn Lời?', ['Để nhường chỗ cho giọng và điệp khúc vào nổi hơn', 'Vì hết nốt', 'Để bài ngắn lại', 'Vì giai điệu sai'], 'Vắng trước thì đầy sau mới thấy.'),
    chon('Trong bảng Sắp xếp bài, mỗi cột là gì?', ['Một đoạn của bài', 'Một nhạc cụ', 'Một nốt', 'Một phách'], 'Hàng là nhạc cụ, cột là đoạn.'),
    chon('Điệp khúc cuối nên thế nào?', ['Thêm một thứ mới so với lần trước', 'Giống hệt', 'Nhỏ nhất bài', 'Chỉ còn trống'], 'Cho người nghe thấy bài đang đi lên.'),
  ],
};
export default lesson;
