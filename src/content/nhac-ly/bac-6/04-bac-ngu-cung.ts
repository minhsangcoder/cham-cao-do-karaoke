// Bậc 6, bài 4: tên và vai trò các bậc trong gam, gam ngũ cung.
import type { Lesson } from '../types';
import { bang, chon, dan, hinh, lam, nghe, nham, nho, van } from '../tao';

const lesson: Lesson = {
  id: 'bac-ngu-cung', title: 'Vai trò từng bậc, gam ngũ cung', minutes: 9,
  summary: 'Nốt nào yên, nốt nào muốn đi tiếp. Gam 5 nốt dễ hát, dễ ngẫu hứng.',
  blocks: [
    van(`Trong gam, mỗi bậc có một "tính cách". Có bậc nghe yên, dừng lại được. Có bậc nghe lửng, muốn đi tới nốt khác. Hiểu điều này giúp bạn đoán được giai điệu sắp đi đâu.`, 'Mỗi bậc một tính cách'),
    bang(['Bậc', 'Tên', 'Ở Đô trưởng', 'Cảm giác'], [['I', 'Chủ âm', 'Đô', 'về nhà, yên nhất'], ['II', 'Thượng chủ âm', 'Rê', 'muốn về Đô hoặc lên Mi'], ['III', 'Trung âm', 'Mi', 'yên, quyết định trưởng hay thứ'], ['IV', 'Hạ át âm', 'Fa', 'hơi căng, muốn xuống Mi'], ['V', 'Át âm', 'Sol', 'vững, gọi về chủ âm'], ['VI', 'Thượng át âm', 'La', 'mềm, hơi buồn'], ['VII', 'Cảm âm', 'Si', 'căng nhất, muốn lên Đô']],
      [[[48, 60]], [[48, 62]], [[48, 64]], [[48, 65]], [[48, 67]], [[48, 69]], [[48, 71]]]),
    nghe([['Cảm âm về chủ âm', [67, 69, 71, [60, 64, 67, 72]], 0.6], ['Dừng ở cảm âm', [67, 69, 71], 0.6]], 'Nghe nút thứ hai rồi dừng: tai bạn tự hát nốt Đô còn thiếu.'),
    nho('Ba bậc **I, III, V** là ba nốt yên, ghép lại chính là hợp âm chủ. Các bậc còn lại là nốt đi qua, hút về ba nốt đó.'),
    hinh('Chủ âm là nhà. Át âm là ngã tư đầu ngõ, tới đó là biết sắp về. Cảm âm là lúc tay đã đặt lên nắm cửa.'),
    van(`Bỏ hai bậc tạo ra nửa cung (bậc 4 và 7) khỏi gam trưởng, còn 5 nốt. Đó là **ngũ cung trưởng**. Vì không còn nửa cung nào, các nốt ghép kiểu gì cũng khá êm.

- **Ngũ cung trưởng** (1 2 3 5 6): Đô Rê Mi Sol La.
- **Ngũ cung thứ** (1 ♭3 4 5 ♭7): La Đô Rê Mi Sol. Cùng 5 nốt trên, chỉ khác chủ âm.`, 'Gam ngũ cung'),
    dan(60, 72, [60, 62, 64, 67, 69, 72], 'Ngũ cung Đô trưởng. Bấm ngẫu nhiên các phím sáng, thứ tự nào cũng ra giai điệu nghe được.'),
    nghe([['Ngũ cung trưởng', [60, 62, 64, 67, 69, 72], 0.4], ['Ngũ cung thứ', [57, 60, 62, 64, 67, 69], 0.4], ['Thử một câu', [64, 67, 69, 67, 64, 62, 60, 62, 64, 60], 0.35]]),
    van(`Ngũ cung có mặt khắp nơi: dân ca Việt Nam, nhạc Trung Hoa, Nhật Bản, blues, rock, và rất nhiều câu hook trong nhạc pop. Dân ca Việt có nhiều loại thang 5 âm với cách sắp xếp khác nhau, không chỉ hai loại ở trên, và còn luyến láy ở những độ cao nằm giữa hai phím đàn.`, 'Gặp ở đâu?'),
    nham('Bỏ bậc 4 và 7 không có nghĩa hai bậc đó là nốt sai. Chúng tạo độ căng. Chỉ là khi mới tập ngẫu hứng thì tránh chúng cho dễ.'),
    lam('Mở một beat ở giọng La thứ hoặc Đô trưởng, chỉ dùng 5 nốt Đô Rê Mi Sol La để ngân nga tự do. Đây là cách tập viết giai điệu nhanh nhất.'),
  ],
  brief: [
    bang(['Bậc', 'Tên', 'Vai trò'], [['I', 'chủ âm', 'nhà'], ['II', 'thượng chủ âm', 'về I'], ['III', 'trung âm', 'định màu trưởng, thứ'], ['IV', 'hạ át âm', 'rời nhà, hút về III'], ['V', 'át âm', 'kéo về I'], ['VI', 'thượng át âm', 'chủ âm của giọng thứ song song'], ['VII', 'cảm âm', 'cách I nửa cung, hút lên I']]),
    van('- Nốt yên: I, III, V.\n- **Ngũ cung trưởng**: 1 2 3 5 6. **Ngũ cung thứ**: 1 ♭3 4 5 ♭7. C trưởng và A thứ dùng chung 5 nốt C D E G A.'),
    nghe([['Ngũ cung trưởng', [60, 62, 64, 67, 69, 72], 0.4], ['Ngũ cung thứ', [57, 60, 62, 64, 67, 69], 0.4]]),
  ],
  quiz: [
    chon('Bậc nào có lực hút về chủ âm mạnh nhất?', ['Bậc VII, cảm âm', 'Bậc III', 'Bậc VI', 'Bậc I'], 'Cảm âm chỉ cách chủ âm nửa cung.'),
    chon('Át âm của giọng Đô trưởng là nốt nào?', ['Sol', 'Fa', 'La', 'Mi'], 'Át âm là bậc V.'),
    chon('Ngũ cung trưởng gồm những bậc nào?', ['1 2 3 5 6', '1 2 3 4 5', '1 3 5 6 7', '1 2 4 5 7'], 'Bỏ bậc 4 và 7.'),
    chon('Ngũ cung Đô trưởng dùng chung nốt với ngũ cung nào?', ['La thứ', 'Đô thứ', 'Rê thứ', 'Mi trưởng'], 'Hai giọng song song: đều là Đô Rê Mi Sol La.'),
    chon('Ba bậc nào nghe yên nhất?', ['I, III, V', 'II, IV, VII', 'I, II, III', 'V, VI, VII'], 'Đó là ba nốt của hợp âm chủ.'),
    chon('Nghe câu này (giọng Đô trưởng). Nốt cuối là bậc yên hay bậc lửng?', ['Lửng', 'Yên'], 'Câu dừng ở Fa, bậc IV, muốn xuống Mi.', { play: [60, 64, 67, 69, 67, 65], gap: 0.45 }),
  ],
  more: [['/hoc-nhac/sang-tac/giaidieu', 'Sổ tay: giai điệu, hook và bassline'], ['/phoi-nhac', 'Phối nhạc: mở một beat để ngân thử']],
};
export default lesson;
