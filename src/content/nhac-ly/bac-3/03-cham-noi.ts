// Bậc 3, bài 3: các ký hiệu làm nốt dài thêm (chấm dôi, dấu nối, mắt ngỗng), dấu luyến và chùm ba.
import type { Lesson } from '../types';
import { bang, chon, hinh, lam, nhac, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'cham-noi', title: 'Chấm dôi, dấu nối và chùm ba', minutes: 12,
  summary: 'Làm nốt dài thêm, chia phách làm ba, và phân biệt dấu nối với dấu luyến.',
  blocks: [
    van(`Các hình nốt chỉ cho 4, 2, 1, 1/2, 1/4 phách. Muốn ngân 3 phách hay 1 phách rưỡi thì sao? Có hai cách: thêm chấm, hoặc nối hai nốt lại.`, 'Khi độ dài không tròn'),
    van(`Một chấm nhỏ **bên phải** đầu nốt làm nốt dài thêm **một nửa của chính nó**.`, 'Dấu chấm dôi'),
    bang(['Nốt', 'Gốc', 'Thêm một nửa', 'Tổng'], [['Trắng chấm dôi', 2, 1, '3 phách'], ['Đen chấm dôi', 1, '1/2', '1 phách rưỡi'], ['Móc đơn chấm dôi', '1/2', '1/4', '3/4 phách'], ['Tròn chấm dôi', 4, 2, '6 phách']]),
    nhac([['Đen chấm dôi đi với móc đơn', { v: 'G4:4. A4:8 G4:4. A4:8 |', time: '4/4', click: true, bpm: 80 }], ['Móc đơn chấm dôi đi với móc kép', { v: 'G4:8. A4:16 G4:8. A4:16 G4:8. A4:16 G4 |', time: '4/4', click: true, bpm: 80 }]], 'Hai cặp này gặp rất nhiều: "dài, ngắn, dài, ngắn", nghe như nhún.'),
    hinh('Chấm dôi như gọi "thêm nửa phần nữa": tô phở to thì nửa phần cũng to, tô nhỏ thì nửa phần nhỏ. Phần thêm luôn tính theo nốt đứng trước.'),
    van(`Dấu nối là đường cong nối hai nốt **cùng độ cao**. Chỉ hát **một lần** ở nốt đầu rồi ngân suốt cả hai. Độ dài là tổng hai nốt.

Dấu nối cần thiết khi nốt phải ngân **qua vạch nhịp** sang ô sau, chấm dôi không làm được việc này.`, 'Dấu nối'),
    nhac([['Có dấu nối', { v: 'E4:4 G4:4 C5:2~ | C5:2 r:2 |', time: '4/4', click: true }], ['Bỏ dấu nối', { v: 'E4:4 G4:4 C5:2 | C5:2 r:2 |', time: '4/4', click: true }]], 'Có dấu nối: Đô chỉ vang lên một lần và ngân 4 phách. Bỏ đi thì Đô vang hai lần.'),
    van(`Dấu luyến cũng là đường cong, nhưng nối các nốt **khác độ cao**. Nghĩa là hát hoặc chơi **liền hơi**, không ngắt. Trong bài hát, nó thường cho biết **một chữ hát qua nhiều nốt**.`, 'Dấu luyến'),
    nhac([['Luyến: một chữ, hai nốt', { v: 'G4:4{=mưa A4:4} B4:2=rơi | G4:4{=buồn E4:4} D4:2=ơi |', time: '4/4', bpm: 80 }]]),
    nham('Hai đường cong nhìn giống nhau. Nhìn **độ cao hai đầu**: cùng dòng hoặc cùng khe là **dấu nối** (cộng độ dài), khác chỗ là **dấu luyến** (hát liền).'),
    van(`Bình thường một phách chia làm 2 hoặc 4. **Chùm ba** chia một phách thành **3 phần bằng nhau**, ghi số 3 phía trên hoặc dưới. Ba nốt móc đơn trong chùm ba dài bằng hai nốt móc đơn thường, tức 1 phách.`, 'Chùm ba (liên ba)'),
    nhac([['Chia 2 rồi chia 3', { v: 'G4:8=1 G4:8=và G4:8=2 G4:8=và (3 G4:8=1 G4:8=và G4:8=a ) (3 G4:8=2 G4:8=và G4:8=a ) |', time: '4/4', click: true, bpm: 72 }]], 'Phách không đổi, chỉ số nốt trong mỗi phách tăng từ 2 lên 3. Nhiều bài ballad và bolero đệm bằng chùm ba.'),
    van(`Dấu **miễn nhịp**, hay gọi là **mắt ngỗng**, nằm trên một nốt hoặc dấu lặng. Nốt đó được ngân dài tùy ý, thường ở cuối câu hoặc cuối bài. Khi hát với ban nhạc, mọi người nhìn nhau để vào lại cùng lúc.`, 'Mắt ngỗng'),
    nhac([['Nghe', { v: 'G4 A4 B4 D5 | C5:1^ |.', time: '4/4', bpm: 96 }]]),
    nho('**Chấm** là thêm nửa. **Nối** là cộng lại. **Luyến** là hát liền. **Số 3** là chia ba.'),
    lam('Gõ chân đều, đọc "ta-ta" cho hai phách rồi "ta-ta-ta" cho hai phách. Chân không được đổi tốc độ.'),
  ],
  brief: [
    bang(['Ký hiệu', 'Tác dụng'], [['Chấm dôi', 'dài thêm 1/2 giá trị nốt. Hai chấm: thêm 1/2 rồi thêm 1/4'], ['Dấu nối', 'hai nốt cùng cao độ, cộng độ dài, đánh một lần'], ['Dấu luyến', 'các nốt khác cao độ, hát liền hơi'], ['Chùm ba', '3 nốt trong thời gian của 2'], ['Mắt ngỗng', 'ngân tùy ý']]),
    nhac([['Chấm dôi', { v: 'G4:4. A4:8 G4:2 |', time: '4/4' }], ['Nối', { v: 'C5:1~ | C5:2 r:2 |', time: '4/4' }], ['Luyến', { v: 'G4:4{ A4:4} B4:2 |', time: '4/4' }], ['Chùm ba', { v: '(3 G4:8 A4:8 B4:8 ) (3 G4:8 A4:8 B4:8 ) C5:2^ |', time: '4/4' }]]),
  ],
  quiz: [
    chon('Nốt này ngân mấy phách (nốt đen = 1 phách)?', ['3 phách', '2 phách rưỡi', '2 phách', '4 phách'], 'Trắng 2 phách, chấm dôi thêm một nửa là 1.', { score: { v: 'A4:2.' } }),
    chon('Nốt đen chấm dôi dài bằng mấy nốt móc đơn?', ['3', '2', '4', '1'], 'Đen là 2 móc đơn, thêm một nửa là 1 móc đơn nữa.'),
    chon('Đường cong này là dấu gì?', ['Dấu nối: đánh một lần, ngân cả hai', 'Dấu luyến: hát liền hai nốt khác nhau', 'Chấm dôi', 'Nhắc lại'], 'Hai nốt cùng độ cao nên là dấu nối.', { score: { v: 'A4:2~ A4:2' } }),
    chon('Đường cong này là dấu gì?', ['Dấu luyến', 'Dấu nối', 'Mắt ngỗng', 'Chùm ba'], 'Hai nốt khác độ cao nên là dấu luyến, hát liền hơi.', { score: { v: 'G4:2{ B4:2}' } }),
    chon('Chùm ba móc đơn dài tổng cộng bao lâu?', ['Bằng 1 nốt đen', 'Bằng 3 nốt móc đơn thường', 'Bằng 1 nốt trắng', 'Tùy ý'], 'Ba nốt chen vào thời gian của hai móc đơn, tức một nốt đen.', { score: { v: '(3 G4:8 A4:8 B4:8 )' } }),
    chon('Nốt trắng nối với nốt đen (cùng độ cao) thì ngân mấy phách?', ['3', '2', '1', '4'], '2 + 1 = 3, giống hệt nốt trắng chấm dôi.', { score: { v: 'B4:2~ B4:4' } }),
    chon('Nghe đoạn này. Hai phách cuối chia thế nào?', ['Mỗi phách 3 nốt', 'Mỗi phách 2 nốt', 'Mỗi phách 4 nốt'], 'Hai phách đầu là nốt đen, hai phách cuối là chùm ba.', { play: [60, [], [], 60, [], [], 67, 67, 67, 67, 67, 67], gap: 0.25 }),
  ],
};
export default lesson;
