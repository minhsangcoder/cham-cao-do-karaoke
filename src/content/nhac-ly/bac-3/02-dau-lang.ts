// Bậc 3, bài 2: dấu lặng.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'dau-lang', title: 'Dấu lặng: im cũng phải đếm', minutes: 7,
  summary: 'Mỗi hình nốt có một dấu lặng dài tương ứng. Lặng là chỗ lấy hơi và tạo nhịp.',
  blocks: [
    van(`Âm nhạc gồm cả tiếng và **khoảng im**. Khoảng im cũng có độ dài chính xác, được ghi bằng **dấu lặng**. Mỗi hình nốt có một dấu lặng dài bằng nó.`, 'Im lặng có độ dài'),
    nhac([['Lặng tròn: 4 phách', { v: 'r:1=1–2–3–4 |', time: '4/4', click: true }], ['Lặng trắng: 2 phách', { v: 'B4:2 r:2=im |', time: '4/4', click: true }], ['Lặng đen: 1 phách', { v: 'B4 r=im B4 r=im |', time: '4/4', click: true }], ['Lặng đơn: nửa phách', { v: 'B4:8 r:8 B4:8 r:8 B4:8 r:8 B4:8 r:8 |', time: '4/4', click: true }], ['Lặng kép: một phần tư phách', { v: 'B4:16 r:16 B4:16 r:16 B4 B4:2 |', time: '4/4', click: true }]], 'Tiếng gõ phách vẫn chạy đều trong lúc im.'),
    nho('Lặng tròn **treo** dưới dòng 4 (nặng 4 phách nên rơi xuống). Lặng trắng **ngồi** trên dòng 3 (nhẹ hơn nên nổi lên). Lặng đơn có 1 chấm móc, lặng kép có 2, giống số móc của nốt.'),
    hinh('Lặng giống khoảng trống giữa các từ khi nói. "Tôi, yêu em" và "Tôi yêu, em" khác nhau chỉ vì chỗ nghỉ.'),
    van(`Với người hát, dấu lặng làm hai việc:

- **Chỗ lấy hơi.** Nhìn trước dấu lặng để biết khi nào được thở.
- **Tạo nhịp.** Ngắt đúng lúc làm câu hát gọn và có lực. Ngân lố qua dấu lặng khiến câu hát bị nhão.`, 'Dấu lặng với người hát'),
    nhac([['Không có dấu lặng', { v: 'E4 E4 F4 G4 | G4 F4 E4 D4 |', time: '4/4', click: true, bpm: 100 }], ['Thêm dấu lặng', { v: 'E4:8 r:8 E4:8 r:8 F4 G4 | G4:8 r:8 F4 E4 r |', time: '4/4', click: true, bpm: 100 }]], 'Cùng giai điệu, thêm vài chỗ nghỉ là nghe khác hẳn.'),
    nham('Gặp dấu lặng thì **ngừng tiếng nhưng không ngừng đếm**. Lỗi hay gặp nhất là bỏ qua dấu lặng rồi vào câu sau sớm hơn nhạc.'),
    van(`Một ô nhịp im hoàn toàn được ghi bằng lặng tròn, dù ô đó là 3/4 hay 4/4. Nên lặng tròn còn có nghĩa là "nghỉ cả ô".`, 'Nghỉ cả ô nhịp'),
    lam('Bấm nghe dòng lặng đen, vỗ tay vào chỗ có nốt, xòe hai tay ra ở chỗ lặng. Làm động tác cho dấu lặng giúp bạn không vỗ sớm.'),
  ],
  brief: [
    bang(['Dấu lặng', 'Bằng', 'Nhận ra'], [['Lặng tròn', '4 phách, hoặc nghỉ cả ô', 'treo dưới dòng 4'], ['Lặng trắng', '2 phách', 'ngồi trên dòng 3'], ['Lặng đen', '1 phách', 'nét ngoằn ngoèo'], ['Lặng đơn', '1/2 phách', '1 móc'], ['Lặng kép', '1/4 phách', '2 móc']]),
    nhac([['Nghe', { v: 'B4 r B4:8 r:8 r | B4:2 r:2 | r:1 |', time: '4/4', click: true }]]),
  ],
  quiz: [
    chon('Đây là dấu lặng gì?', ['Lặng đen (1 phách)', 'Lặng trắng (2 phách)', 'Lặng đơn (nửa phách)', 'Lặng tròn (4 phách)'], 'Nét ngoằn ngoèo là lặng đen.', { score: { v: 'r:4' } }),
    chon('Đây là dấu lặng gì?', ['Lặng trắng (2 phách)', 'Lặng tròn (4 phách)', 'Lặng đen (1 phách)', 'Lặng kép'], 'Khối chữ nhật ngồi trên dòng 3 là lặng trắng.', { score: { v: 'r:2' } }),
    chon('Đây là dấu lặng gì?', ['Lặng tròn', 'Lặng trắng', 'Lặng đen', 'Lặng đơn'], 'Khối chữ nhật treo dưới dòng 4 là lặng tròn.', { score: { v: 'r:1' } }),
    chon('Lúc gặp dấu lặng, người hát làm gì?', ['Ngừng tiếng, vẫn đếm phách', 'Ngân tiếp nốt trước', 'Vào luôn nốt sau', 'Dừng đếm cho tới khi muốn hát tiếp'], 'Phách vẫn chạy, dấu lặng phải được đếm đủ.'),
    chon('Dấu lặng đơn dài bằng nốt nào?', ['Nốt móc đơn', 'Nốt đen', 'Nốt trắng', 'Nốt móc kép'], 'Mỗi dấu lặng cùng tên với hình nốt dài bằng nó.'),
    chon('Ô nhịp 4/4 này còn thiếu gì để đủ 4 phách?', ['Một lặng đen', 'Một lặng trắng', 'Một lặng đơn', 'Đã đủ'], 'Trắng 2 + đen 1 = 3 phách, còn thiếu 1.', { score: { v: 'G4:2 A4:4', time: '4/4' } }),
  ],
};
export default lesson;
