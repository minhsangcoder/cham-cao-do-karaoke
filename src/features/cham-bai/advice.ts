// Lời nhận xét cho trang Chấm bài hát. Chỉ là chữ, không có giao diện.
import type { Analysis, PhraseRow } from '../../lib/pitchCore.js';
import { fmt } from '../../lib/time';

export interface HistItem { name: string; date: string; lech: number; even: number; low: string; high: string }

export function lechText(c: number) {
  const a = Math.abs(c), dir = c < 0 ? 'thấp' : 'cao';
  if (a <= 15) return 'Đúng tông';
  return (a <= 35 ? 'Hơi ' + dir : dir[0].toUpperCase() + dir.slice(1)) + ' hơn beat ' + a + ' cent';
}

/** Nhận xét ngắn cho một câu. */
export function rowNote(r: PhraseRow, all: Analysis) {
  const n: string[] = [], d = r.cents - all.lech;
  if (Math.abs(r.cents) <= 15) n.push('đúng tông');
  else if (Math.abs(d) >= 25) n.push(d < 0 ? 'tụt thấp hơn phần còn lại' : 'cao hơn phần còn lại');
  if (r.even < 65) n.push('nốt chênh vênh'); else if (r.even >= 85) n.push('giữ nốt rất đều');
  if (r.fit != null && r.fit < 40) n.push('có thể sai nốt');
  return n.join(', ');
}

/** Lời khuyên cho cả bài. */
export function adviceFor(res: Analysis) {
  const advice: string[] = [];
  if (res.lech <= -35) advice.push('Bạn hát thấp hơn beat. Nếu thấy tông gốc cao, hạ beat 1 tông (-1). Nếu không, đeo tai nghe để nghe beat rõ hơn rồi bám theo.');
  if (res.lech >= 35) advice.push('Bạn hát cao hơn beat. Thử nâng beat 1 tông (+1), hoặc nghe kỹ nốt đầu câu trước khi vào.');
  if (res.even < 70) advice.push('Nốt còn chênh vênh. Tập giữ hơi đều ở cuối câu, luyện thêm ở mục Hát theo nốt.');
  const worst = res.rows.filter(x => x.len >= 1).slice().sort((a, b) => (a.even - b.even) || (Math.abs(b.cents - res.lech) - Math.abs(a.cents - res.lech))).slice(0, 2);
  if (worst.length) advice.push('Câu nên tập lại: ' + worst.map(x => fmt(x.t) + (res.mixed ? '' : ' trên karaoke')).join(' và ') + '.');
  if (Math.abs(res.lech) <= 15 && res.even >= 75) advice.push('Bài này hợp giọng bạn: đúng tông và giữ nốt khá vững.');
  return advice;
}

/** Bài hợp giọng nhất trong lịch sử: lệch ít, giữ nốt đều. */
export const bestOf = (hist: HistItem[]) =>
  hist.length > 1 ? hist.slice().sort((a, b) => (Math.abs(a.lech) - a.even / 4) - (Math.abs(b.lech) - b.even / 4))[0] : null;

/** Kết quả dạng chữ để chép ra ngoài. */
export function resultText(res: Analysis & { name: string }) {
  return [`${res.name}: ${lechText(res.lech)}; giữ nốt đều ${res.even}%; tầm ${res.low}–${res.high}`, 'Giờ karaoke | Lệch (cent) | Giữ nốt đều | Hợp hợp âm | Tầm | Nhận xét',
    ...res.rows.map(x => `${fmt(x.t)} | ${x.cents} | ${x.even}% | ${x.fit ?? '-'}% | ${x.lo}-${x.hi} | ${rowNote(x, res)}`)].join('\n');
}
