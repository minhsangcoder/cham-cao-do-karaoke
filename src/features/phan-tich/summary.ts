// Câu chữ tóm tắt kết quả phân tích: ca sĩ hát có chuẩn đàn không, nhịp nhanh hay chậm, nên hát thế nào.
import { NAMES, SOL } from '../../lib/audio';
import type { AnalyzeOutput } from './runAnalyze';

export function tempoWord(bpm: number) {
  return bpm < 76 ? 'chậm' : bpm < 108 ? 'vừa' : bpm < 132 ? 'khá nhanh' : 'nhanh';
}

/** Lời nhận xét: giọng hát có đúng tông nhạc nền không, ca sĩ hát chuẩn cao độ không (chỉ khi có giọng hát). */
export function tuningText(r: AnalyzeOutput): string[] {
  const m = r.melody; if (!m || r.guide) return [];
  const out: string[] = [];
  if (m.notes.length < 15) out.push('Trang chỉ nghe được ít nốt hát, kết quả về giọng chưa đáng tin. Thử chọn đoạn có hát rõ, dài hơn.');
  const v = r.vsBeat;
  if (v != null) {
    const a = Math.abs(v), semi = Math.round(a / 100);
    if (a <= 25) out.push(`Giọng hát đúng tông với nhạc nền (lệch ${v > 0 ? '+' : ''}${v} cent, tai người khó nghe ra dưới 25 cent).`);
    else if (a < 75) out.push(`Giọng hát ${v > 0 ? 'cao' : 'thấp'} hơn nhạc nền khoảng ${a} cent: hát chưa đúng tông, lệch dưới nửa cung nên nghe hơi chênh.`);
    else out.push(`Giọng hát ${v > 0 ? 'cao' : 'thấp'} hơn nhạc nền khoảng ${a} cent (gần ${semi} nửa cung): hát chưa đúng tông, giống như ${v > 0 ? 'nâng' : 'hạ'} tông mà nhạc nền không đổi theo. Bản thu ghép giọng và nhạc lệch nhau cũng ra kết quả này.`);
  }
  if (Math.abs(r.mixTuning) > 15) out.push(`Cả bản nhạc ${r.mixTuning > 0 ? 'cao' : 'thấp'} hơn đàn chuẩn A440 khoảng ${Math.abs(r.mixTuning)} cent (bản thu đã chỉnh tốc độ/tông hoặc lên dây khác), nên đàn piano theo sẽ nghe hơi chênh dù đúng tên nốt.`);
  if (m.inTune >= 75) out.push(`${m.inTune}% nốt nằm gọn trong phím đàn (±30 cent): ca sĩ giữ nốt rất chuẩn.`);
  else if (m.inTune >= 55) out.push(`${m.inTune}% nốt nằm gọn trong phím đàn: phần lớn chuẩn, còn lại là chỗ luyến láy, nhấn nhá.`);
  else out.push(`Chỉ ${m.inTune}% nốt nằm gọn trong phím đàn: bài luyến láy nhiều (hoặc AI tách giọng chưa sạch), nốt chép ra có thể lệch ở các chỗ đó.`);
  return out;
}

/** Gợi ý cách hát cho bản karaoke (không có giọng thì dựa vào tông và nhịp). */
export function singTips(r: AnalyzeOutput): string[] {
  const k = r.key, tonic = SOL[k.tonic], third = SOL[(k.tonic + (k.minor ? 3 : 4)) % 12], fifth = SOL[(k.tonic + 7) % 12];
  const tips = [
    `Trước khi hát, đàn hợp âm ${NAMES[k.tonic]}${k.minor ? 'm' : ''} (${tonic} – ${third} – ${fifth}) để lấy tông. Câu kết của bài thường dừng ở nốt ${tonic}.`,
    `Giai điệu chủ yếu đi trên 7 nốt: ${k.scale.map(p => SOL[p]).join(', ')}. Nốt nào ngoài nhóm này thì thường chỉ lướt qua.`,
    `Nhịp khoảng ${r.tempo.bpm} BPM (${tempoWord(r.tempo.bpm)}): vỗ tay theo phách trên dải hợp âm để vào câu đúng lúc.`,
  ];
  if (!r.melody) tips.push('Bản karaoke không có giọng hát nên trang không biết chính xác từng nốt phải hát. Muốn có nốt, dùng chế độ "Bản ca sĩ hát" với bản gốc của bài.');
  return tips;
}
