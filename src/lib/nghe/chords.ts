// Từ điểm AI chấm cho từng khung (170 loại hợp âm) chọn ra hợp âm theo từng phách, có xét tông của bài và chỗ hay đổi hợp âm trong ô nhịp.
import { NAMES } from '../audio.ts';
import { detectKeys, type Key } from '../key.ts';
import type { Tempo } from '../tempo.ts';
import { BLOCK, FRAMES } from './features.ts';

/** q: loại hợp âm ('' là trưởng, 'm', '7', 'maj7'...). notes: các nốt 0..11, gốc đứng đầu. */
export interface Chord { t0: number; t1: number; root: number; minor: boolean; name: string; notes: number[]; q?: string }

const CLASSES = 170, NONE = 169;
/** 14 loại hợp âm theo đúng thứ tự mô hình trả về: ký hiệu và các nốt tính từ gốc. */
const KINDS: [q: string, notes: number[]][] = [
  ['m', [0, 3, 7]], ['', [0, 4, 7]], ['dim', [0, 3, 6]], ['aug', [0, 4, 8]], ['m6', [0, 3, 7, 9]], ['6', [0, 4, 7, 9]], ['m7', [0, 3, 7, 10]], ['mMaj7', [0, 3, 7, 11]],
  ['maj7', [0, 4, 7, 11]], ['7', [0, 4, 7, 10]], ['dim7', [0, 3, 6, 9]], ['m7b5', [0, 3, 6, 10]], ['sus2', [0, 2, 7]], ['sus4', [0, 5, 7]]];
const notesOf = (c: number) => KINDS[c % 14][1].map(n => (Math.floor(c / 14) + n) % 12);

/** Điểm (log xác suất) trung bình của từng hợp âm trong mỗi khoảng giữa hai mốc. */
function perStep(logits: Float32Array[], grid: number[]): Float64Array[] {
  const unit = BLOCK / FRAMES, rows = logits.length * FRAMES, log = (r: number) => {
    const b = logits[Math.floor(r / FRAMES)], o = (r % FRAMES) * CLASSES, v = b.subarray(o, o + CLASSES); let top = -Infinity, s = 0;
    for (const x of v) top = Math.max(top, x); for (const x of v) s += Math.exp(x - top); const z = top + Math.log(s); return Float64Array.from(v, x => Math.max(-9, x - z));
  };
  return grid.slice(0, -1).map((t0, i) => {
    const a = Math.min(rows - 1, Math.max(0, Math.round(t0 / unit))), b = Math.min(rows, Math.max(a + 1, Math.round(grid[i + 1] / unit))), s = new Float64Array(CLASSES);
    for (let r = a; r < b; r++) log(r).forEach((v, c) => { s[c] += v / (b - a); });
    return s;
  });
}

/** Phần của từng nốt trong tiếng trầm ở mỗi khoảng. */
function bassSteps(bass: Float32Array, grid: number[]): Float64Array[] {
  const unit = BLOCK / FRAMES, rows = bass.length / 12;
  return grid.slice(0, -1).map((t0, i) => { const a = Math.min(rows - 1, Math.round(t0 / unit)), b = Math.min(rows, Math.max(a + 1, Math.round(grid[i + 1] / unit))), s = new Float64Array(12); for (let r = a; r < b; r++) for (let n = 0; n < 12; n++) s[n] += bass[r * 12 + n] / (b - a); return s; });
}

/** Đoán tông từ các hợp âm AI nghe được: nốt của hợp âm nào chắc hơn thì nặng hơn, gốc hợp âm nặng gấp rưỡi. */
function keysFrom(e: Float64Array[]): Key[] {
  const w = new Array<number>(12).fill(0);
  for (const s of e) s.forEach((v, c) => { if (c < 168 && v > -5) { const p = Math.exp(v); notesOf(c).forEach((n, i) => { w[n] += p * (i ? 1 : 1.5); }); } });
  return detectKeys(w);
}

/** Hợp âm hợp với tông tới đâu. Trong tông thì không trừ; vay mượn hay gặp (bậc V trưởng ở tông thứ, hợp âm 7 dẫn về một bậc trong tông) trừ nhẹ. */
function outside(c: number, k: Key): number {
  if (c >= 168) return 0;
  const n = notesOf(c), out = n.filter(x => !k.scale.includes(x)).length; if (!out) return 0;
  const deg = (Math.floor(c / 14) - k.tonic + 12) % 12, q = KINDS[c % 14][0];
  if (k.minor && deg === 7 && (q === '' || q === '7')) return 0.15;
  if (q === '7' && k.scale.includes((n[0] + 5) % 12)) return 0.4;
  return 0.35 + 0.25 * out;
}

/** Tông trưởng và tông thứ cùng hóa biểu dùng chung bảy nốt nên dễ lẫn. Phân xử bằng hợp âm: cái nào vang lâu hơn, và đứng đầu, đứng cuối bài. */
function home(keys: Key[], chords: Chord[]): Key[] {
  const a = keys[0], b = keys.find(k => k.minor !== a.minor && k.scale.every(n => a.scale.includes(n))); if (!b || !chords.length) return keys;
  const all = chords.reduce((s, c) => s + c.t1 - c.t0, 0), is = (c: Chord, k: Key) => c.root === k.tonic && c.minor === k.minor;
  const five = (k: Key) => chords.reduce((s, c) => s + (k.minor && c.root === (k.tonic + 7) % 12 && !c.minor ? c.t1 - c.t0 : 0), 0) / all; // bậc V trưởng chỉ có ở tông thứ
  const of = (k: Key) => chords.reduce((s, c) => s + (is(c, k) ? c.t1 - c.t0 : 0), 0) / all + (is(chords[0], k) ? 0.08 : 0) + (is(chords.at(-1)!, k) ? 0.12 : 0) + five(k);
  return of(b) > of(a) ? [b, ...keys.filter(k => k !== b)] : keys;
}

export interface Tuned { change: number; weak: number; key: number; bass: number }
export const TUNED: Tuned = { change: 1.6, weak: 2, key: 1, bass: 5 };

/** Đường hợp âm hay nhất cả bài. `end`: độ dài bài (giây). */
export function decodeChords(logits: Float32Array[], bass: Float32Array | null, tempo: Pick<Tempo, 'beats' | 'downbeats' | 'meter'>, end: number, k: Tuned = TUNED): { chords: Chord[]; keys: Key[] } {
  const inner = tempo.beats.length > 4 ? tempo.beats.filter(b => b > 0.1 && b < end - 0.1) : Array.from({ length: Math.ceil(end / 0.5) - 1 }, (_, i) => (i + 1) * 0.5);
  const grid = [0, ...inner, end], e = perStep(logits, grid), found = keysFrom(e), key = found[0], off = Float64Array.from({ length: CLASSES }, (_, c) => k.key * outside(c, key));
  if (bass) bassSteps(bass, grid).forEach((b, i) => { for (let c = 0; c < 168; c++) e[i][c] += k.bass * b[Math.floor(c / 14)]; }); // tiếng trầm thường là gốc hợp âm
  // Đổi hợp âm ở phách đầu ô thì tự nhiên, ở giữa ô thì được, ở phách yếu thì hiếm
  const downs = tempo.downbeats ?? [], half = tempo.meter === 3 ? 0 : 2, first = new Set(downs.map(d => grid.indexOf(d)).filter(i => i >= 0)); let pos = -1;
  const cost = grid.map((_, i) => { if (first.has(i)) pos = 0; else if (pos >= 0) pos++; return k.change + (pos <= 0 ? 0 : pos === half ? k.weak / 2 : k.weak); });
  let s = Float64Array.from({ length: CLASSES }, (_, c) => e[0][c] - off[c]); const back: Int16Array[] = [];
  for (let i = 1; i < e.length; i++) {
    let m = 0; for (let c = 1; c < CLASSES; c++) if (s[c] > s[m]) m = c;
    const b = new Int16Array(CLASSES), jump = s[m] - cost[i];
    s = Float64Array.from(s, (v, c) => { const move = jump > v; b[c] = move ? m : c; return (move ? jump : v) + e[i][c] - off[c]; }); back.push(b);
  }
  let c = s.indexOf(Math.max(...s)); const path = [c]; for (let i = back.length - 1; i >= 0; i--) path.unshift(c = back[i][c]);
  const chords: Chord[] = [];
  path.forEach((v, i) => {
    if (v >= 168) { if (v === NONE || !chords.length) return; v = -1; } // X: nghe có hòa âm nhưng không gọi được tên, giữ hợp âm trước
    const last = chords.at(-1), t0 = grid[i], t1 = grid[i + 1]; if (v < 0) { if (last && last.t1 === t0) last.t1 = t1; return; }
    const root = Math.floor(v / 14), [q] = KINDS[v % 14], name = NAMES[root] + q;
    if (last && last.name === name && last.t1 === t0) last.t1 = t1;
    else chords.push({ t0, t1, root, minor: KINDS[v % 14][1][1] === 3, name, notes: notesOf(v), q });
  });
  return { chords, keys: home(found, chords) };
}
