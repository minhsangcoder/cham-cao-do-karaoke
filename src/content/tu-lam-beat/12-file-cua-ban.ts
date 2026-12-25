// Tự làm beat bài 12: đưa file âm thanh của mình vào beat, làm vòng lặp hoặc đặt từng tiếng, và lấy file ở đâu cho hợp lệ.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'file-cua-ban', title: 'Đưa file của bạn vào beat', summary: 'Vòng lặp tải về, tiếng tự thu, đàn tự chơi: đưa vào thành một lớp và cho khớp nhịp.', minutes: 12,
  blocks: [
    { type: 'text', md: `Tới giờ mọi tiếng trong beat đều lấy từ nhạc cụ có sẵn. Bài này chỉ cách đưa **âm thanh của riêng bạn** vào: tiếng gõ bàn, câu guitar tự đàn, câu hát, hoặc vòng lặp tải trên mạng.

Người làm beat gọi những file đó là **sample**. Có hai loại, và cách dùng khác hẳn nhau.` },
    { type: 'table', head: ['Loại', 'Là gì', 'Chọn cách dùng'], rows: [
      ['Loop (vòng lặp)', 'Một câu nhạc dài vài ô nhịp, phát nối đuôi được. Ví dụ 4 ô trống, 2 ô guitar', 'Lặp theo nhịp'],
      ['One-shot (một tiếng)', 'Chỉ một tiếng ngắn. Ví dụ một tiếng vỗ tay, một tiếng búng tay', 'Đặt từng tiếng'],
      ['Bản thu dài', 'Đàn hoặc hát từ đầu tới cuối bài', 'Lặp theo nhịp, web cho chạy suốt các đoạn'],
    ] },
    { type: 'text', md: `**Bước 1: thêm file**

1. Mở beat của bạn trong Phối nhạc.
2. Ở thẻ **Nhạc cụ**, bấm **Thêm nhạc cụ**, rồi **+ File của bạn**.
3. Chọn file âm thanh hoặc video trên máy. Video thì web chỉ lấy phần tiếng. Đã từng ghi âm ở mục khác thì chọn trong **Lấy từ bản đã ghi**.

Web tự đoán đây là vòng lặp hay một tiếng: ngắn dưới 1,5 giây là một tiếng, dài hơn là vòng lặp. Đoán sai thì đổi bằng nút **Lặp theo nhịp / Đặt từng tiếng**.

File chỉ nằm trên máy bạn, không gửi đi đâu.

**Bước 2: cắt đầu đuôi**

Nhìn hình sóng. Phần cam được giữ, phần xám bị bỏ.

- Kéo **Bắt đầu từ** tới sát chỗ sóng bật lên. Thừa một chút im lặng ở đầu là cả vòng lặp bị trễ nhịp. Đây là lỗi hay gặp nhất.
- Kéo **Kết thúc ở** tới chỗ hết câu.
- Bấm **Nghe file** để nghe riêng phần đã giữ.

Kéo chuột khó chính xác thì bấm vào thanh trượt rồi dùng phím mũi tên, mỗi lần nhích một phần trăm giây.

**Bước 3a: vòng lặp thì cho khớp tốc độ**

Beat của bạn 90 BPM mà vòng lặp thu ở 100 BPM thì hai cái chạy lệch nhau ngay từ ô thứ hai. **Kéo cho khớp tốc độ bài** sửa việc này: vòng lặp chậm lại còn 90 mà cao độ không đổi.

Web cần biết vòng lặp **dài mấy ô nhịp**. Đếm thử: nghe file và đếm 1 2 3 4, mỗi lần đếm hết 4 là một ô.` },
    { type: 'table', head: ['Nghe thấy', 'Nghĩa là', 'Sửa'], rows: [
      ['Nhanh gấp đôi, líu ríu', 'Khai số ô quá ít', 'Bấm + cho số ô gấp đôi'],
      ['Chậm lề mề', 'Khai số ô quá nhiều', 'Bấm − cho còn một nửa'],
      ['Khớp lúc đầu rồi lệch dần', 'Tốc độ gốc hơi sai, hoặc cắt đuôi chưa đúng', 'Sửa Kết thúc ở, hoặc gõ đúng Tốc độ gốc'],
      ['Lúc nào cũng trễ một chút', 'Còn im lặng ở đầu file', 'Kéo Bắt đầu từ vào sát tiếng đầu tiên'],
      ['Trống nghe nhòe, lắp', 'Kéo quá xa tốc độ gốc', 'Đổi BPM của beat về gần tốc độ gốc của file'],
    ] },
    { type: 'text', md: `Tên file thường ghi sẵn tốc độ, ví dụ \`guitar_90bpm.wav\`. Web đọc được số đó. File dài không ghi tốc độ thì bấm **Dò tốc độ**, web nghe và tìm giúp. Bản thu tự do, nhanh chậm theo cảm xúc, thì không có một tốc độ đúng nào cả. Khi đó tắt **Kéo cho khớp** và chỉnh BPM của beat theo bản thu.

Kéo trong khoảng **10 phần trăm** thì hầu như không nghe ra. Kéo quá 25 phần trăm là tiếng bắt đầu hỏng.

**Bước 3b: một tiếng thì đặt lên bảng nốt**

Bảng nốt hiện ra, có hàng tên **Gốc**. Đặt nốt ở hàng Gốc là phát đúng tiếng thật của file. Đặt cao hơn thì tiếng cao và ngắn lại, đặt thấp hơn thì trầm và dài ra.

- **Ngân hết tiếng** bật: mỗi lần chạm là phát trọn tiếng, hợp với trống và tiếng gõ.
- Tắt: nốt dài bao nhiêu kêu bấy nhiêu, hợp với tiếng đàn hay giọng hát.
- Bấm **Chơi tay** để gõ trực tiếp, phím A là tiếng gốc.

Thử ngay: thu một tiếng **vỗ tay**, đặt vào phách 2 và 4 (ô lưới 5 và 13), chồng lên trống lẫy. Beat lập tức có chất riêng, vì không ai khác có tiếng vỗ tay của bạn.

**Bước 4: cho hợp tông**

Trống và tiếng gõ thì không cần. Nhưng câu đàn, câu hát có tông riêng. Tên file có thể ghi, ví dụ \`Am\` là La thứ. Khác tông với beat thì có hai cách:

- Đổi **Tông** của beat ở thanh phát cho giống file. Cách này giữ tiếng file đẹp nhất.
- Kéo **Cao độ** của file. Lên xuống 1 đến 3 nửa cung thì ổn, nhiều hơn thì tiếng bị méo.

Cùng tông mà vẫn chỏi thì thường do **hợp âm khác nhau**. Đổi hợp âm trong thẻ Hợp âm cho khớp với file, hoặc tắt lớp đàn, để file làm phần hợp âm luôn.

**Bước 5: chừa chỗ**

Vòng lặp tải về thường đã rất đầy. Thêm vào mà không bớt gì thì beat rối ngay. Có vòng lặp trống rồi thì giảm trống tự gõ, chỉ giữ trống cái. Có vòng lặp guitar rồi thì tắt piano. Bấm **S** nghe riêng từng cặp để kiểm tra.

**Lấy file ở đâu cho hợp lệ**

Cách an toàn nhất là **tự thu**: gõ bàn, lắc chùm chìa khóa, đàn vài câu. Tiếng của bạn thì không ai kiện được. Muốn tải về thì xem các trang dưới đây, và luôn đọc giấy phép của **từng file**.` },
    { type: 'links', items: [
      { name: 'Freesound', url: 'https://freesound.org/help/faq/', note: 'Kho tiếng ngắn, cần tài khoản để tải. Mỗi file một giấy phép: CC0 dùng thoải mái, Attribution phải ghi tên tác giả, Attribution NonCommercial thì không được kiếm tiền.' },
      { name: 'Looperman', url: 'https://www.looperman.com/help/faq/loops', note: 'Kho vòng lặp người dùng đăng. Dùng trong bài của bạn được, kể cả kiếm tiền, không bắt ghi tên. Không được đăng lại nguyên vòng lặp. Trang này không đảm bảo người đăng thật sự là chủ của file.' },
      { name: 'Pixabay', url: 'https://pixabay.com/service/faq/', note: 'Có tiếng hiệu ứng và nhạc, dùng được cho việc kiếm tiền, không cần ghi tên. Không được bán hay đăng lại nguyên file.' },
    ] },
    { type: 'text', md: `**Không dùng**: đoạn cắt từ bài hát có sẵn, bản karaoke, nhạc phim, tiếng tách bằng AI từ bài của người khác. Cắt ngắn mấy cũng vẫn phải xin phép. Khóa **Làm beat** có hẳn một bài về bản quyền.

Giữ thói quen: tải file nào thì **chụp lại trang giấy phép** và ghi tên file. Một năm sau có người hỏi thì bạn có bằng chứng.

**Trước khi nghỉ**

- File nằm trong bộ nhớ trình duyệt của máy này. Xóa dữ liệu duyệt web là mất, nên giữ bản gốc.
- Tải beat về dạng M4A hoặc WAV là đã có cả file của bạn bên trong. Dạng MIDI thì không, vì MIDI chỉ chứa nốt.` },
    { type: 'practice', step: 'tai-ve', text: 'Mở beat đầu tay đã làm xong, thu một tiếng vỗ tay bằng điện thoại rồi đặt vào phách 2 và 4.' },
  ],
  quiz: [
    chon('Tiếng búng tay dài nửa giây thì dùng cách nào?', ['Đặt từng tiếng', 'Lặp theo nhịp', 'Dò tốc độ', 'Đổi tông cả bài'], 'Một tiếng ngắn thì đặt lên bảng nốt, muốn kêu ở đâu thì chạm ở đó.'),
    chon('Vòng lặp lúc nào cũng trễ hơn trống một chút là vì sao?', ['Đầu file còn im lặng', 'File quá to', 'Beat sai tông', 'File là WAV'], 'Kéo Bắt đầu từ vào sát chỗ sóng bật lên.'),
    chon('Vòng lặp nghe nhanh gấp đôi thì sửa thế nào?', ['Tăng số ô nhịp gấp đôi', 'Giảm số ô nhịp còn một nửa', 'Kéo cao độ xuống', 'Tắt vang'], 'Khai 2 ô mà thật ra dài 4 ô thì web phải ép cho chạy nhanh gấp đôi.'),
    chon('File ghi giấy phép Attribution NonCommercial thì sao?', ['Phải ghi tên tác giả và không được kiếm tiền', 'Dùng thoải mái', 'Chỉ cần trả tiền một lần', 'Không được nghe'], 'NonCommercial nghĩa là không dùng để kiếm tiền.'),
    chon('Cách lấy tiếng an toàn nhất về bản quyền?', ['Tự thu', 'Cắt 3 giây từ bài đang nổi', 'Lấy từ video karaoke', 'Nhờ AI tách từ bài hát'], 'Tiếng bạn tự tạo ra thì là của bạn.'),
  ],
};
export default lesson;
