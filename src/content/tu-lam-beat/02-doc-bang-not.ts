// Tự làm beat bài 2: đọc bảng nốt, đếm phách, ô nhịp, tốc độ, và cách bấm.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'doc-bang-not', title: 'Đọc bảng nốt', summary: 'Phách, ô nhịp, ô lưới là gì, và cách đặt, dời, xóa một nốt.', minutes: 12,
  blocks: [
    { type: 'text', md: `Mọi phần mềm làm nhạc đều dùng chung một kiểu bảng. Đọc được bảng này là bạn làm được beat, không cần biết đọc khuông nhạc.

**Hai chiều của bảng**

- **Trái sang phải là thời gian.** Nốt bên trái vang trước, bên phải vang sau. Vạch trắng chạy qua bảng cho biết đang phát tới đâu.
- **Dưới lên trên là cao độ.** Càng lên cao tiếng càng cao. Riêng trống thì mỗi hàng là một tiếng khác nhau: trống cái, trống lẫy, chập.` },
    { type: 'board', song: 'hat', kind: 'drum', bars: 1, caption: 'Một ô nhịp trống. Bấm nghe và nhìn ô sáng lên theo.' },
    { type: 'text', md: `**Đếm phách**

Bật một bài bất kỳ, chân bạn sẽ tự gõ đều đều. Mỗi cái gõ là một **phách**. Đếm "một, hai, ba, bốn" rồi lại "một". Mỗi vòng bốn phách gọi là một **ô nhịp**.

Trên bảng:

- Vạch đậm nhất là đầu một ô nhịp. Số 1, 2, 3, 4 ở hàng trên cùng là số ô nhịp.
- Vạch vừa là đầu mỗi phách.
- Giữa hai vạch vừa có bốn ô nhỏ. Vậy một phách là 4 ô lưới, một ô nhịp là **16 ô lưới**.` },
    { type: 'table', head: ['Đếm miệng', 'Ô lưới thứ mấy', 'Gọi là'], rows: [
      ['một', 1, 'Phách 1'], ['hai', 5, 'Phách 2'], ['ba', 9, 'Phách 3'], ['bốn', 13, 'Phách 4'], ['và (giữa hai phách)', '3, 7, 11, 15', 'Nửa phách'],
    ] },
    { type: 'text', md: `Đếm to theo đoạn dưới: "một và hai và ba và bốn và". Trống cái rơi vào "một", tiếng chập rơi vào mọi chữ bạn đếm.` },
    { type: 'grid', bpm: 80, kit: 'trong-that', rows: [['hat', 'X.o.x.o.x.o.x.o.'], ['kick', 'X...............']], caption: 'Bấm được: thử thêm một tiếng trống cái ở ô 9 (phách 3) rồi nghe.' },
    { type: 'text', md: `**Tốc độ (BPM)**

BPM là số phách trong một phút. 60 là mỗi giây một phách, bằng kim giây đồng hồ. Beat trong khóa này là **90 BPM**, tốc độ đi bộ thong thả. Bấm dấu cộng, dấu trừ cạnh chữ BPM ở thanh phát để đổi, đổi lúc nào cũng được mà nốt không bị xô.

**Cách bấm trên bảng**` },
    { type: 'table', head: ['Muốn làm gì', 'Trống', 'Nhạc cụ khác'], rows: [
      ['Thêm nốt', 'Bấm ô trống', 'Bấm ô trống'],
      ['Bỏ nốt', 'Bấm lại ô đó', 'Bấm nốt, rồi bấm thùng rác'],
      ['Nốt dài hay ngắn', 'Không cần, trống tự tắt', 'Chọn 1/16, 1/8, 1/4, 1/2, Cả ô trước khi đặt. Hoặc bấm nốt rồi bấm Dài thêm, Ngắn bớt'],
      ['Dời nốt', 'Bỏ rồi bấm ô khác', 'Trên máy tính thì kéo bằng chuột, hoặc bấm nốt rồi dùng phím mũi tên'],
      ['Gõ mạnh hay nhẹ', 'Chọn Mạnh, Vừa, Nhẹ trước khi bấm', 'Bấm nốt rồi bấm Mạnh hơn, Nhẹ hơn'],
      ['Ô nhỏ khó bấm', 'Bấm Phóng to', 'Bấm Phóng to'],
    ] },
    { type: 'text', md: `**Các độ dài nốt**

Nghe như phân số, thật ra chỉ là "chiếm mấy ô lưới". 1/16 là một ô, 1/8 là hai ô, 1/4 là bốn ô (đúng một phách), 1/2 là tám ô (hai phách), Cả ô là hết ô nhịp.

**Hàng cam nhạt**

Ở bảng nốt của đàn, bass, giai điệu có những hàng nền cam nhạt. Đó là các nốt **thuộc hợp âm đang vang**. Đặt nốt vào hàng cam thì luôn thuận tai. Đây là phao cứu sinh cho người chưa biết nhạc lý, cả khóa mình sẽ bám vào nó.` },
    { type: 'board', song: 'cau-hoi', kind: 'lead', bars: 2, caption: 'Các nốt dài đều nằm trên hàng cam. Nốt ngắn lướt qua thì đứng ngoài hàng cam cũng được.' },
    { type: 'text', md: `**Trên điện thoại**

Bảng dài hơn màn hình. Vuốt ngang để xem ô nhịp sau, vuốt dọc ở ngoài bảng để cuộn trang.` },
  ],
  quiz: [
    chon('Trên bảng nốt, đi từ trái sang phải là gì?', ['Thời gian', 'Độ to', 'Cao độ', 'Loại nhạc cụ'], 'Bên trái vang trước.'),
    chon('Một ô nhịp có bao nhiêu ô lưới?', ['16', '4', '8', '32'], 'Bốn phách, mỗi phách 4 ô.'),
    chon('Phách 3 nằm ở ô lưới thứ mấy?', ['9', '3', '5', '13'], 'Phách 1 là ô 1, phách 2 là ô 5, phách 3 là ô 9, phách 4 là ô 13.'),
    chon('Muốn một nốt ngân đúng một phách thì chọn độ dài nào?', ['1/4', '1/16', 'Cả ô', '1/2'], '1/4 dài 4 ô lưới, bằng một phách.'),
    chon('Hàng cam nhạt cho biết điều gì?', ['Nốt thuộc hợp âm đang vang, đặt vào là thuận tai', 'Nốt bị cấm', 'Nốt đã đặt', 'Nốt cao nhất'], 'Nhờ nó bạn chọn được nốt đẹp mà chưa cần học nhạc lý.'),
  ],
};
export default lesson;
