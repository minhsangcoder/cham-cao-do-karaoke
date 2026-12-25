// Đặt hợp âm cho giai điệu đã hát: đoán tông, phách đầu ô nhịp và mỗi ô một hợp âm, cả ba cùng lúc vì cái này giúp cái kia.
import type { Chord } from '../song.ts';
import { mod } from '../chords.ts';

/** Nốt tính theo phách: [phách bắt đầu, phách kết thúc, nốt MIDI, độ to]. */
export type BeatNote = [a: number, b: number, m: number, v: number];
/** tonic là chủ âm (0 là Đô). shift: phách nào (0..3) là phách đầu ô nhịp. bars: hợp âm từng ô, tính theo bậc của tông trưởng cùng hóa biểu. */
export interface Harmony { major: number; minor: boolean; shift: number; bars: number[]; score: number }

const MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], SCALE = [0, 2, 4, 5, 7, 9, 11];
/** Sáu hợp âm hay dùng nhất trong tông: Đô, Rê thứ, Mi thứ, Fa, Sol, La thứ (viết theo Đô trưởng). */
const ROOT = [0, 2, 4, 5, 7, 9], TRI = [[0, 4, 7], [2, 5, 9], [4, 7, 11], [5, 9, 0], [7, 11, 2], [9, 0, 4]], LIKE = [0.10, -0.04, -0.06, 0.08, 0.08, 0.10];
/** Hợp âm hàng ngang đi sang hợp âm cột dọc thuận tới đâu trong nhạc pop. */
const GO = [
  [0.02, 0.02, 0.02, 0.06, 0.08, 0.08], [0.02, 0, 0.04, 0.02, 0.09, 0.03], [0, 0, -0.03, 0.08, 0, 0.09],
  [0.07, 0.03, 0.03, 0, 0.1, 0.03], [0.09, -0.02, 0.05, 0.04, 0, 0.1], [0.02, 0.04, 0.04, 0.1, 0.07, 0]];

/** Mỗi ô nhịp hợp với từng hợp âm bao nhiêu. Nốt dài, to và rơi đúng phách mạnh thì nặng hơn; nốt lướt ngắn thì nhẹ. */
function taste(notes: BeatNote[], major: number, shift: number, bars: number): number[][] {
  const w = Array.from({ length: bars }, () => new Float64Array(12)), tot = new Float64Array(bars);
  for (const [a0, b0, m, v] of notes) {
    const a = a0 - shift, b = Math.min(b0 - shift, a + 6), len = b - a, beat = Math.round(a * 2) / 2, strong = beat % 4 === 0 ? 1.5 : beat % 2 === 0 ? 1.25 : beat % 1 === 0 ? 1.1 : 0.85, k = strong * (0.5 + 0.5 * v) * (len < 0.4 ? 0.6 : 1);
    for (let i = Math.max(0, Math.floor(a / 4)); i < Math.min(bars, Math.ceil(b / 4)); i++) { const o = (Math.min(b, i * 4 + 4) - Math.max(a, i * 4)) * k; if (o > 0) { w[i][mod(m - major)] += o; tot[i] += o; } }
  }
  return w.map((x, i) => TRI.map((t, c) => { if (tot[i] < 0.3) return LIKE[c]; let s = 0; for (let p = 0; p < 12; p++) s += x[p] / tot[i] * (t[0] === p ? 1 : t.includes(p) ? 0.92 : SCALE.includes(p) ? -0.25 : -0.5); return s * Math.min(1, 0.4 + tot[i] / 3) + LIKE[c]; }));
}

/** Đường hợp âm hay nhất khi mỗi ô được chọn tự do. */
function free(e: number[][]): { bars: number[]; score: number } {
  let s = [...e[0]]; const back: number[][] = [];
  for (let i = 1; i < e.length; i++) { const b: number[] = [], n = e[i].map((x, c) => { let m = -1e9, k = 0; s.forEach((p, q) => { const v = p + 2 * GO[q][c] - (q === c ? 0.05 : 0); if (v > m) { m = v; k = q; } }); b.push(k); return m + x; }); back.push(b); s = n; }
  let c = s.indexOf(Math.max(...s)); const bars = [c]; for (let i = back.length - 1; i >= 0; i--) bars.unshift(c = back[i][c]); return { bars, score: Math.max(...s) };
}
/** Vòng 4 hợp âm lặp suốt một quãng, như phần lớn bài pop. */
function loop(e: number[][]): { bars: number[]; score: number } {
  const sum = [0, 1, 2, 3].map(j => TRI.map((_, c) => e.reduce((s, x, i) => s + (i % 4 === j ? x[c] : 0), 0))), turns = e.length / 4; let best = -1e9, at = [0, 0, 0, 0];
  for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) for (let c = 0; c < 6; c++) for (let d = 0; d < 6; d++) { const s = sum[0][a] + sum[1][b] + sum[2][c] + sum[3][d] + 2 * turns * (GO[a][b] + GO[b][c] + GO[c][d] + GO[d][a]) - (new Set([a, b, c, d]).size < 3 ? 0.35 * turns : 0); if (s > best) { best = s; at = [a, b, c, d]; } }
  return { bars: e.map((_, i) => at[i % 4]), score: best };
}

const KEEP = 0.16; // mỗi ô được cộng chừng này khi cả quãng dùng một vòng 4 hợp âm, vì nghe thành bài hơn là đổi lung tung
/** Hợp âm cho cả bài. Bài nhiều quãng thì mỗi quãng (8 ô) tự chọn vòng lặp hay chọn tự do. */
function dress(e: number[][]): { bars: number[]; score: number } {
  const bars: number[] = []; let score = 0;
  const whole = loop(e); for (let i = 0; i < e.length; i += 8) { const x = e.slice(i, e.length - i < 12 ? e.length : i + 8), f = free(x), l = loop(x); l.score += KEEP * x.length; const w = l.score > f.score || x.length < 4 ? l : f; bars.push(...w.bars); score += w.score; if (x.length > 8) break; }
  return whole.score + KEEP * 1.5 * e.length > score ? { bars: whole.bars, score: whole.score + KEEP * 1.5 * e.length } : { bars, score };
}

function corr(a: number[], b: number[]) { const ma = a.reduce((x, y) => x + y) / 12, mb = b.reduce((x, y) => x + y) / 12; let s = 0, p = 0, q = 0; a.forEach((v, i) => { s += (v - ma) * (b[i] - mb); p += (v - ma) ** 2; q += (b[i] - mb) ** 2; }); return p && q ? s / Math.sqrt(p * q) : 0; }

/** Mức hợp của 12 hóa biểu, từ các nốt đã hát (chưa phân biệt trưởng hay thứ). */
export function scaleFit(notes: BeatNote[]): number[] {
  const w = new Array(12).fill(0); for (const [a, b, m, v] of notes) w[mod(m)] += Math.min(3, b - a) * (0.4 + 0.6 * v); const tot = w.reduce((x, y) => x + y, 0) || 1;
  return Array.from({ length: 12 }, (_, k) => { const inside = SCALE.reduce((s, d) => s + w[(k + d) % 12], 0) / tot, maj = corr(w, MAJ.map((_, i) => MAJ[mod(i - k)])), min = corr(w, MAJ.map((_, i) => MAJ[mod(i - k - 9)] * 0.6 + [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17][mod(i - k - 9)] * 0.4)); return inside * 2 + 0.5 * Math.max(maj, min); });
}

/** Chọn hóa biểu, phách đầu ô nhịp và hợp âm. Truyền key hoặc shift khi người dùng đã tự chọn. from: phách sớm nhất có thể là đầu bài. */
export function harmonize(notes: BeatNote[], fixed: { major?: number; minor?: boolean; shift?: number } = {}): Harmony {
  const fits = scaleFit(notes), top = Math.max(...fits), keys = fixed.major != null ? [fixed.major] : fits.map((f, k) => ({ f, k })).filter(x => x.f > top - 0.25).map(x => x.k);
  const last = notes.reduce((m, n) => Math.max(m, n[0]), 0); let best: Harmony | null = null;
  for (const major of keys) for (const shift of fixed.shift != null ? [fixed.shift] : [0, 1, 2, 3]) {
    const bars = Math.max(4, Math.floor((last - shift + 0.25) / 4) + 1), e = taste(notes, major, shift, bars), d = dress(e);
    // phách đầu ô hay có tiếng ngân dài rơi vào
    let press = 0, all = 0; for (const [a, b, , v] of notes) { const p = Math.min(2, b - a) * (0.5 + v), q = mod4(a - shift); all += p; if (q < 0.2 || q > 3.8) press += p; else if (Math.abs(q - 2) < 0.2) press += 0.35 * p; }
    const score = d.score / bars + (fits[major] - top) * 1.2 + 0.9 * press / (all || 1);
    if (!best || score > best.score) best = { major, shift, bars: d.bars, score, minor: fixed.minor ?? sad(d.bars, notes, major) };
  }
  return best!;
}
const mod4 = (v: number) => ((v % 4) + 4) % 4;
/** Trưởng hay thứ: hợp âm đứng đầu và cuối vòng, và nốt kết câu nghiêng về Đô hay La. */
function sad(bars: number[], notes: BeatNote[], major: number) {
  let s = 0; bars.forEach((c, i) => { const k = (i === bars.length - 1 ? 2 : 1) * (i % 4 === 0 ? 1.5 : 1); if (c === 5) s += k; if (c === 0) s -= k; }); const n = notes.at(-1); if (n) s += mod(n[2] - major) === 9 ? 2 : mod(n[2] - major) === 0 ? -2 : 0; return s > 0;
}

/** Đổi bậc trong tông trưởng thành hợp âm của mục Phối nhạc (tính từ chủ âm của bài). */
export const toChord = (c: number, minor: boolean): Chord => ({ r: mod(ROOT[c] - (minor ? 9 : 0)), q: TRI[c][1] - ROOT[c] === 3 || c === 5 ? 'm' : '' });
