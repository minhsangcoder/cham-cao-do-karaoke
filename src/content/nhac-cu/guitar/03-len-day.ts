// Guitar bài 3: lên dây chuẩn E A D G B E bằng app và bằng tai (cách ngăn 5), nghe nốt mẫu từng dây.
import type { Lesson } from '../types';
import { DAY, chon, nghe } from '../tao';

const lesson: Lesson = {
  id: 'len-day',
  title: 'Lên dây đàn',
  summary: 'Lên dây chuẩn bằng app, bằng nốt mẫu trên web và bằng tai theo cách ngăn 5.',
  minutes: 12,
  blocks: [
    { type: 'text', md: `Đàn lệch dây thì bạn bấm đúng mấy cũng nghe sai. Dây đàn chùng dần theo thời gian và nhiệt độ, nên **lên dây trước mỗi buổi tập** là thói quen bắt buộc. Lúc đầu mất 5 phút, quen tay chỉ còn 30 giây.

**Lên dây chuẩn** (standard tuning) từ dây 6 đến dây 1: **Mi – La – Rê – Son – Si – Mi** (E A D G B E).

**Khóa đàn làm gì?** Vặn khóa để **căng dây thì nốt cao lên**, **chùng dây thì nốt thấp xuống**. Mỗi khóa nối với một dây: đi theo dây từ lược đàn lên đầu đàn để biết khóa nào của dây nào, tránh vặn nhầm khóa làm đứt dây.` },
    { type: 'text', md: `**Cách 1: Dùng app lên dây (dễ nhất, nên dùng)**

- Mở app tuner, đặt điện thoại gần đàn, phòng yên tĩnh.
- Gảy **một dây**, để dây ngân. App hiện tên nốt và kim chỉ.
- Kim lệch **trái** (hoặc báo ♭): nốt đang thấp, vặn **căng** từ từ. Kim lệch **phải** (♯): nốt cao, vặn **chùng**.
- Mẹo: luôn **lên từ dưới lên**. Nếu nốt đang cao, chùng xuống thấp hơn một chút rồi mới căng lên đúng. Dây sẽ giữ tông lâu hơn.
- Vặn **từng chút một**, gảy lại sau mỗi lần vặn. Vặn mạnh quá dễ đứt dây (nhất là dây 1).
- Lên xong cả 6 dây thì kiểm tra lại một lượt, vì dây này căng có thể làm dây khác lệch nhẹ.

**Cách 2: Nghe nốt mẫu ngay trên web.** Bấm nút từng dây dưới đây, gảy dây tương ứng trên đàn và vặn đến khi hai tiếng **hòa vào nhau** (không còn tiếng "ong ong" rung đập).` },
    { type: 'listen', items: ['Dây 6 · Mi', 'Dây 5 · La', 'Dây 4 · Rê', 'Dây 3 · Son', 'Dây 2 · Si', 'Dây 1 · Mi'].map((label, i) => ({ label, seq: [DAY[i], DAY[i], DAY[i]], gap: 1.2 })),
      caption: 'Mỗi nút phát nốt 3 lần. Âm thanh tổng hợp nên hơi khác tiếng đàn thật, hãy so độ cao chứ không so âm sắc.' },
    { type: 'text', md: `**Cách 3: Lên dây bằng tai theo "ngăn 5"** (khi không có app, chỉ cần dây 6 đúng):

- Bấm **dây 6 ngăn 5** (nốt La): nghe phải giống **dây 5 buông**. Vặn dây 5 cho khớp.
- Bấm **dây 5 ngăn 5** (nốt Rê): khớp với **dây 4 buông**.
- Bấm **dây 4 ngăn 5** (nốt Son): khớp với **dây 3 buông**.
- Bấm **dây 3 ngăn 4** (nốt Si, **chú ý: ngăn 4, không phải ngăn 5**): khớp với **dây 2 buông**.
- Bấm **dây 2 ngăn 5** (nốt Mi): khớp với **dây 1 buông**.

Ngoại lệ ngăn 4 ở cặp dây 3 và 2 vì khoảng cách giữa Son và Si chỉ là 4 nửa cung, các cặp khác là 5 nửa cung.` },
    { type: 'listen', items: [
      { label: 'Dây 6 ngăn 5 rồi dây 5 buông', seq: [45, 45], gap: 1 },
      { label: 'Dây 3 ngăn 4 rồi dây 2 buông', seq: [59, 59], gap: 1 },
      { label: 'Hai nốt lệch nhau (nghe rung)', seq: [[59, 59.3]], gap: 1 },
    ], caption: 'Khi hai nốt gần đúng nhưng chưa khớp, bạn sẽ nghe tiếng rung "ong ong". Vặn đến khi tiếng rung chậm dần rồi mất hẳn.' },
    { type: 'text', md: `**Capo** là cái kẹp kẹp ngang cần đàn ở một ngăn, làm **tất cả dây cao lên** cùng lúc. Kẹp ở ngăn 2 thì mọi hợp âm cao lên một cung. Capo giúp bạn đổi tông bài hát cho vừa giọng mà vẫn bấm thế hợp âm quen thuộc. Lên dây **trước khi** kẹp capo.` },
  ],
  quiz: [
    chon('Muốn nốt của dây cao lên thì vặn khóa thế nào?', ['Vặn căng dây', 'Vặn chùng dây', 'Vặn khóa của dây bên cạnh', 'Bấm mạnh hơn'], 'Dây càng căng thì nốt càng cao.'),
    chon('Lên dây bằng tai: dây 6 bấm ngăn 5 phải bằng dây nào buông?', ['Dây 5', 'Dây 4', 'Dây 1', 'Dây 3'], 'Dây 6 ngăn 5 là La, bằng dây 5 buông.'),
    chon('Cặp dây nào phải bấm ngăn 4 thay vì ngăn 5?', ['Dây 3 bấm ngăn 4 bằng dây 2 buông', 'Dây 6 ngăn 4 bằng dây 5', 'Dây 2 ngăn 4 bằng dây 1', 'Không có ngoại lệ'], 'Son lên Si chỉ cách 4 nửa cung nên dây 3 bấm ngăn 4.'),
    chon('App báo kim lệch về ♯ (nốt cao) thì làm gì?', ['Vặn chùng xuống thấp hơn một chút rồi căng lên đúng', 'Vặn căng thêm', 'Bỏ qua', 'Thay dây mới'], 'Nốt cao thì chùng xuống. Lên từ dưới lên để dây giữ tông lâu.'),
    chon('Capo dùng để làm gì?', ['Nâng cao độ mọi dây để đổi tông mà giữ thế bấm', 'Giữ đàn khỏi rơi', 'Làm dây mềm hơn', 'Thay cho phím gảy'], 'Capo kẹp ngang cần đàn, làm cả 6 dây cao lên.'),
    nghe('Nghe nốt mẫu này. Đây là dây buông nào?', ['Dây 5 (La)', 'Dây 4 (Rê)', 'Dây 6 (Mi)', 'Dây 3 (Son)'], 'La 2, dây 5 buông.', [45, 45], 1),
  ],
};
export default lesson;
