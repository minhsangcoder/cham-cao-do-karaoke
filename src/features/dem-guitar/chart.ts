// Bản đệm của một bài: phách, phách đầu ô nhịp và hợp âm ở từng phách. Các phép sửa đều trả về bản mới. Thuần tính toán.
import { STRUMS } from '../../content/dem-guitar/dieu.ts';
import { readable, shiftName } from './shapes.ts';

export interface Chart {
  dur: number; bpm: number; meter: 3 | 4; key: string;
  beats: number[];      // giây của từng phách, cách nhau có thể không đều
  names: string[];      // hợp âm vang ở từng phách
  starts: number[];     // số thứ tự các phách đầu ô nhịp
  triplet: boolean;     // mỗi phách nghe như chia ba
}
/** Một ô nhịp. ch: [phách thứ mấy trong ô, hợp âm], phần tử đầu luôn ở phách 0. end: giây hết ô. */
export interface Bar { from: number; beats: number[]; end: number; ch: [number, string][] }
export interface Heard { dur: number; key: string; bpm: number; beats: number[]; chords: { t0: number; t1: number; name: string }[]; downbeats?: number[]; meter?: number; triplet: boolean }

const median = (v: number[]) => [...v].sort((a, b) => a - b)[v.length >> 1] ?? 0.6;
const bpmOf = (beats: number[]) => Math.round(60 / median(beats.slice(1).map((t, i) => t - beats[i])));
const every = (n: number, meter: number, phase: number) => { const out: number[] = []; for (let i = phase; i < n; i += meter) out.push(i); return out; };

/** Phách nào hay đổi hợp âm nhất thì coi là phách đầu ô. */
export function guessPhase(names: string[], meter: number): number {
  const sum = new Array<number>(meter).fill(0); names.forEach((n, i) => { if (i && n !== names[i - 1]) sum[i % meter]++; });
  return sum.indexOf(Math.max(...sum));
}

export function chartOf(h: Heard): Chart {
  const beats = h.beats.filter(t => t >= 0 && t < h.dur - 0.1), end = (i: number) => beats[i + 1] ?? h.dur, names: string[] = [];
  for (let i = 0; i < beats.length; i++) {
    const a = beats[i], b = end(i); let best = '', most = 0; // hợp âm chiếm nhiều thời gian nhất của phách
    for (const c of h.chords) { const o = Math.min(b, c.t1) - Math.max(a, c.t0); if (o > most && readable(c.name)) { most = o; best = c.name; } }
    names.push(shiftName(best || names[i - 1] || ''));
  }
  const first = names.find(Boolean) ?? 'C'; names.forEach((n, i) => { if (!n) names[i] = names[i - 1] || first; });
  const meter = h.meter === 3 ? 3 : 4, down = h.downbeats;
  let starts = every(beats.length, meter, guessPhase(names, meter));
  if (down && down.length > 1) { const near = new Set(down.map(t => beats.reduce((k, x, i) => (Math.abs(x - t) < Math.abs(beats[k] - t) ? i : k), 0))); starts = [...near].sort((a, b) => a - b); }
  return { dur: h.dur, bpm: beats.length > 1 ? bpmOf(beats) : Math.round(h.bpm), meter, key: h.key, beats, names, starts, triplet: h.triplet };
}

export function barsOf(c: Chart): Bar[] {
  const at = c.starts[0] ? [0, ...c.starts] : c.starts; // phần lấy đà trước ô đầu tiên cũng hiện thành một ô ngắn
  return at.flatMap((from, i) => {
    const to = Math.min(at[i + 1] ?? from + c.meter, c.beats.length); if (to <= from) return [];
    const beats = c.beats.slice(from, to), names = c.names.slice(from, to), half = beats.length === 4 ? 2 : beats.length, ch: [number, string][] = [];
    for (let k = 0; k < beats.length; k += half) { const n = most(names.slice(k, k + half)); if (!ch.length || ch[ch.length - 1][1] !== n) ch.push([k, n]); } // mỗi nửa ô giữ một hợp âm cho dễ đệm
    return [{ from, beats, end: c.beats[to] ?? Math.min(c.dur, beats[beats.length - 1] + 60 / c.bpm), ch }];
  });
}
function most(v: string[]) { const n = new Map<string, number>(); for (const x of v) n.set(x, (n.get(x) ?? 0) + 1); return [...n.entries()].sort((a, b) => b[1] - a[1])[0][0]; }

/** Sửa hợp âm của một ô nhịp. text: một tên, hoặc hai tên cách nhau bằng dấu cách (mỗi tên nửa ô). null nếu có tên không đọc được. */
export function setBar(c: Chart, b: Bar, text: string): Chart | null {
  const w = text.trim().split(/[\s,–-]+/).filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1)); if (!w.length || w.length > 2 || !w.every(readable)) return null;
  const n = b.beats.length, names = [...c.names]; for (let k = 0; k < n; k++) names[b.from + k] = shiftName(w[w.length > 1 && k >= n / 2 ? 1 : 0]);
  return { ...c, names };
}
/** Dời phách đầu ô sang phách kế tiếp. */
export const slide = (c: Chart): Chart => ({ ...c, starts: every(c.beats.length, c.meter, ((c.starts[0] ?? 0) + 1) % c.meter) });
export const setMeter = (c: Chart, meter: 3 | 4): Chart => ({ ...c, meter, starts: every(c.beats.length, meter, guessPhase(c.names, meter)) });
/** Đếm nhanh gấp đôi (mỗi phách tách làm hai) hoặc chậm bằng nửa (bỏ một phách lấy một phách). */
export function setPace(c: Chart, twice: boolean): Chart {
  if (!twice && c.beats.length < 8) return c;
  const odd = (c.starts[0] ?? 0) % 2, beats: number[] = [], names: string[] = [];
  c.beats.forEach((t, i) => {
    if (twice) { const n = c.beats[i + 1] ?? t + 60 / c.bpm; beats.push(t, (t + n) / 2); names.push(c.names[i], c.names[i]); }
    else if (i % 2 === odd) { beats.push(t); names.push(c.names[i]); }
  });
  return { ...c, beats, names, bpm: bpmOf(beats), starts: every(beats.length, c.meter, guessPhase(names, c.meter)) };
}

/** Điệu nên đệm: hợp loại nhịp, cách chia phách và tốc độ của bài. */
export function suggest(c: Chart): string {
  const ok = STRUMS.filter(s => s.meter === c.meter && s.range[1] > 0 && (c.meter === 3 || (s.div === 3) === c.triplet));
  const off = (s: typeof ok[number]) => Math.max(0, s.range[0] - c.bpm, c.bpm - s.range[1]);
  return ok.sort((a, b) => off(a) - off(b))[0]?.id ?? 'pop';
}
/** Thời lượng từng hợp âm trong bài, để tính capo và chọn thế bấm cần học. */
export const usage = (bars: Bar[]) => bars.flatMap(b => b.ch.map(([k, name], i) => ({ name, dur: (b.beats[b.ch[i + 1]?.[0]] ?? b.end) - b.beats[k] })));
