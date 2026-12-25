// Beat nào hợp giọng: lấy quãng đã đo ở Giọng của bạn, chưa đo thì lấy từ các lần Chấm bài hát trên máy này.
import { KEYS, load, loadList } from '../../../lib/storage.ts';
import { mod } from '../chords.ts';

export interface MyVoice { low: number; high: number; from: 'do' | 'cham' }
const PC = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const midi = (s?: string) => { const m = /([A-G]#?)(\d)/.exec(s ?? ''); return m ? PC.indexOf(m[1]) + (+m[2] + 1) * 12 : null; };
const median = (x: number[]) => [...x].sort((a, b) => a - b)[x.length >> 1];

export function myVoice(): MyVoice | null {
  const r = load(KEYS.range, { low: 0, high: 0 }); if (r.low && r.high - r.low >= 7) return { low: r.low, high: r.high, from: 'do' };
  const sung = loadList<{ low?: string; high?: string }>(KEYS.history).slice(0, 8).flatMap(h => { const a = midi(h.low), b = midi(h.high); return a != null && b != null && b - a >= 5 ? [[a, b]] : []; });
  return sung.length ? { low: median(sung.map(x => x[0])), high: median(sung.map(x => x[1])), from: 'cham' } : null;
}
/** Giữa vùng hát thoải mái. Quãng đo được là giới hạn nên chừa phía trên nhiều hơn, còn quãng trong bài đã hát thì lấy thẳng ở giữa. */
export const centerOf = (v: MyVoice) => Math.round((v.low + v.high - (v.from === 'do' ? 1 : 0)) / 2);
/** Giai điệu hay đi từ khoảng 5 nửa cung dưới chủ âm tới 10 nửa cung trên, nên giữa bài cao hơn chủ âm chừng 2,5. */
export const bestKey = (v: MyVoice) => mod(centerOf(v) - 2);
/** Từ tông `key` phải dời mấy nửa cung thì vừa giọng, theo đường gần nhất. */
export const shiftFor = (v: MyVoice, key: number) => mod(bestKey(v) - key + 6) - 6;
export const fitsVoice = (v: MyVoice, key: number) => Math.abs(shiftFor(v, key)) <= 2;
