// Lời nhận xét cho trang So với ca sĩ. Chỉ là chữ, không có giao diện.
import { fmt } from '../../lib/time';
import type { CompareResult } from './compare';

export function timingText(ms: number | null) {
  if (ms == null) return '–';
  if (Math.abs(ms) <= 60) return 'đúng nhịp';
  return (ms > 0 ? 'trễ ' : 'sớm ') + Math.abs(ms) + ' ms';
}

/** off: giây bắt đầu của đoạn đã tách trên bản ca sĩ, để đổi giờ về bản gốc. */
export function adviceFor(r: CompareResult, off: number) {
  const advice: string[] = [];
  if (r.shift !== 0) advice.push(`Bạn hát ${r.shift > 0 ? 'cao' : 'thấp'} hơn ca sĩ ${Math.abs(r.shift)} nửa cung (${Math.abs(r.shift) / 2} tông). Nếu bạn cố ý hạ/nâng tông thì bỏ qua; điểm từng nốt đã tính theo tông bạn chọn.`);
  if (r.octave !== 0) advice.push(`Bạn hát ${r.octave < 0 ? 'thấp' : 'cao'} hơn ca sĩ ${Math.abs(r.octave)} quãng tám, chuyện bình thường khi ${r.octave < 0 ? 'nam hát bài của nữ' : 'nữ hát bài của nam'}.`);
  if (r.meanCents != null && Math.abs(r.meanCents) > 25) advice.push(`Nhìn chung bạn hát ${r.meanCents < 0 ? 'non (thấp)' : 'phô (cao)'} hơn ca sĩ khoảng ${Math.abs(r.meanCents)} cent.`);
  if (r.lateShare > 0.3) advice.push('Bạn hay vào nốt trễ. Nghe kỹ phách trước câu và lấy hơi sớm hơn một chút.');
  if (r.earlyShare > 0.3) advice.push('Bạn hay vào nốt sớm, thử đợi đúng phách.');
  const worst = r.phrases.filter(p => p.notes >= 3).slice().sort((a, b) => a.hit / a.notes - b.hit / b.notes).slice(0, 2);
  if (worst.length && worst[0].hit / worst[0].notes < 0.7) advice.push('Câu nên tập lại: ' + worst.map(p => fmt(p.t0 + off)).join(' và ') + ' trên bản ca sĩ.');
  return advice;
}
