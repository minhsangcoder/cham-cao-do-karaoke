// Tự làm beat bài 5: hợp âm là gì, chọn vòng hợp âm, đặt bốn hợp âm lên bảng.
import type { Lesson } from '../lam-beat/types';
import { chon } from '../nhac-cu/tao';

const lesson: Lesson = {
  id: 'hop-am', title: 'Đặt hợp âm', summary: 'Hợp âm là gì, vòng bốn hợp âm dùng được cho hàng nghìn bài, và cách đặt cả hợp âm bằng một lần bấm.', minutes: 14,
  blocks: [
    { type: 'text', md: `**Hợp âm** là ba nốt trở lên vang cùng lúc. Một nốt đơn chưa vui chưa buồn, ba nốt chồng lên nhau thì có cảm xúc ngay. Bấm nghe thử:` },
    { type: 'listen', items: [{ label: 'Một nốt La', seq: [57] }, { label: 'Am (La thứ), buồn', seq: [[57, 60, 64]] }, { label: 'C (Đô trưởng), sáng', seq: [[60, 64, 67]] }] },
    { type: 'text', md: `**Đọc tên hợp âm**

Tên nốt viết bằng chữ cái. Có chữ **m** nhỏ phía sau là hợp âm **thứ** (buồn), không có là hợp âm **trưởng** (sáng).` },
    { type: 'table', head: ['Chữ', 'Nốt', 'Trong beat này'], rows: [['A', 'La', 'Am: La, Đô, Mi'], ['F', 'Fa', 'F: Fa, La, Đô'], ['C', 'Đô', 'C: Đô, Mi, Sol'], ['G', 'Sol', 'G: Sol, Si, Rê'], ['D, E, B', 'Rê, Mi, Si', 'Chưa dùng tới']], play: [[[57, 60, 64]], [[57, 60, 65]], [[55, 60, 64]], [[55, 59, 62]], [62, 64, 71]] },
    { type: 'text', md: `**Vòng hợp âm**

Vài hợp âm nối nhau rồi lặp lại gọi là **vòng hợp âm**. Trang trống mở sẵn vòng **Am F C G**, mỗi hợp âm một ô nhịp. Bốn hợp âm này đứng sau rất nhiều bài nhạc trẻ. Bạn thấy chúng ở thẻ đoạn, mỗi ô một tên.

Muốn vòng khác: bấm vào một ô hợp âm rồi chọn trong bảy hợp âm hiện ra. Bảy cái đó đều hợp với tông của bài nên chọn cái nào cũng không chỏi. Hoặc mở **Đổi cả vòng hợp âm** để lấy vòng có sẵn. Với khóa này cứ giữ Am F C G.

**Rất quan trọng:** bốn ô hợp âm ở thẻ đoạn chỉ là **bản đồ**. Nó tô hàng cam trên bảng nốt chứ chưa phát ra tiếng. Phải thêm một nhạc cụ chơi hợp âm thì mới nghe được.` },
    { type: 'practice', step: 'them-dan', text: 'Thêm một nhạc cụ chơi hợp âm (mặc định là Piano).' },
    { type: 'text', md: `**Đặt cả hợp âm bằng một lần bấm**

Phía trên bảng nốt của đàn có hai hàng nút:

- Độ dài: chọn **Cả ô**, vì mỗi hợp âm vang hết một ô nhịp.
- Cách đặt: chọn **Cả hợp âm**. Khi đó bấm một chỗ, web đặt đủ các nốt của hợp âm đang vang ở ô đó, nốt bạn bấm là nốt thấp nhất.

Rồi bấm vào ô đầu tiên của ô nhịp 1, 2, 3, 4. Bốn lần bấm là xong.` },
    { type: 'board', song: 'hop-am', kind: 'chord', caption: 'Bốn hợp âm, mỗi hợp âm ba nốt, mỗi nốt dài một ô nhịp. Bấm Nghe cả beat để nghe cùng trống.' },
    { type: 'practice', step: 'hop-am', text: 'Đặt bốn hợp âm. Đang theo hướng dẫn thì cứ bấm vào khung nét đứt, web tự lấy đúng độ dài.' },
    { type: 'text', md: `**Vì sao các hợp âm nằm gần nhau?**

Nhìn hình trên: từ Am sang F chỉ có một nốt nhích lên, hai nốt kia đứng yên. Nếu bấm hợp âm nào cũng bắt đầu từ nốt gốc thì cả khối nhảy lên nhảy xuống, nghe giật cục. Quy tắc dễ nhớ: **hợp âm sau đặt càng gần hợp âm trước càng mượt**.

Tự đặt mà thấy khối hợp âm nhảy xa thì bấm Hoàn tác rồi bấm vào hàng cam khác, gần hợp âm trước hơn.` },
    { type: 'text', md: `**Đổi cách đánh**

Giữ cả ô là cách đơn giản nhất. Khi đã quen, thử ba kiểu sau (chọn độ dài trước rồi đặt **Cả hợp âm** ở các ô lưới ghi bên dưới):` },
    { type: 'table', head: ['Kiểu', 'Độ dài', 'Đặt ở ô lưới', 'Nghe như'], rows: [['Giữ', 'Cả ô', '1', 'Trầm, rộng'], ['Đập phách', '1/4', '1, 5, 9, 13', 'Ballad piano'], ['Lệch', '1/4 rồi 1/2', '1 và 7', 'Pop, R&B, muốn nhún'], ['Ngắt', '1/16', '3, 7, 11, 15', 'Reggae, nhạc nhảy']] },
    { type: 'clips', items: [
      { label: 'Giữ', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 60 }], ['chord', 'piano', 'giu', { vol: 62 }]] },
      { label: 'Đập phách', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 60 }], ['chord', 'piano', 'phach', { vol: 62 }]] },
      { label: 'Lệch', bpm: 90, prog: 'Am F C G', minor: true, voices: [['drum', 'trong-that', 'pop', { vol: 60 }], ['chord', 'piano', 'lech', { vol: 62 }]] },
    ], caption: 'Cùng hợp âm, cùng trống, chỉ khác cách đánh.' },
    { type: 'text', md: `**Đổi hợp âm sau khi đã đặt nốt**

Nốt do bạn đặt thì web **không tự dời**. Nếu bạn đổi Am thành Dm ở thẻ đoạn, hàng cam đổi chỗ nhưng nốt cũ vẫn nằm đó, nghe sẽ chỏi. Cách sửa: bấm một nốt của hợp âm cũ, bấm **Xóa cả hợp âm**, rồi đặt lại vào hàng cam mới. Bass cũng vậy.` },
  ],
  quiz: [
    chon('Chữ m nhỏ trong Am nghĩa là gì?', ['Hợp âm thứ, nghe buồn', 'Hợp âm to', 'Nốt Mi', 'Chơi mạnh'], 'Không có m là hợp âm trưởng, nghe sáng.'),
    chon('Bốn ô Am F C G ở thẻ đoạn đã phát ra tiếng chưa?', ['Chưa, phải có nhạc cụ chơi hợp âm và nốt trên bảng', 'Rồi', 'Chỉ phát tiếng Am', 'Chỉ phát khi chọn Cả bài'], 'Chúng là bản đồ để tô hàng cam.'),
    chon('Muốn đặt đủ nốt của hợp âm bằng một lần bấm thì chọn gì?', ['Cả hợp âm', 'Từng nốt', 'Phóng to', 'Lặp nốt'], 'Nốt bạn bấm sẽ là nốt thấp nhất.'),
    chon('Các hợp âm nối nhau mượt khi nào?', ['Khi nằm gần nhau trên bảng', 'Khi nhảy thật xa', 'Khi đều rất cao', 'Khi rất ngắn'], 'Nốt nào giữ được thì giữ, nốt khác nhích một chút.'),
    chon('Đổi hợp âm ở thẻ đoạn sau khi đã đặt nốt thì sao?', ['Nốt cũ vẫn nằm yên, phải tự đặt lại', 'Nốt tự chạy theo', 'Bài bị xóa', 'Trống đổi theo'], 'Nốt bạn đặt tay thì web không tự sửa.'),
  ],
};
export default lesson;
