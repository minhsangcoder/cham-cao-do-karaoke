// Đóng tune: chọn nốt đích cho từng nốt hát rồi vẽ đường cao độ mới, từ kéo nhẹ tự nhiên đến kiểu auto-tune rõ.
import { HOP, type Track } from './pitch.ts';
import type { VNote } from './segment.ts';

/** strength: kéo tâm nốt về đích bao nhiêu (0–1); flat: làm phẳng dao động trong nốt (0–1); speed: phản ứng nhanh chậm (ms, 0 là tức thì). */
export interface TuneShape { strength: number; flat: number; speed: number }

/** Một thanh "Độ mạnh" 0–100 đổi ra cả ba thông số. */
export function shapeOf(amount: number): TuneShape {
  const a = Math.max(0, Math.min(100, amount));
  return { strength: Math.min(1, a / 60), flat: a < 40 ? a / 200 : 0.2 + 0.8 * (a - 40) / 60, speed: Math.round(90 * (1 - a / 100)) };
}

/** Các nốt nhạc nền đang vang theo thời gian, để ưu tiên nốt hợp hợp âm. at: giây bắt đầu giọng trên nhạc nền. */
export interface Harmony { chroma: Float32Array[]; hop: number; at: number }

function support(h: Harmony | null, n: VNote): number[] {
  const acc = new Array<number>(12).fill(0); if (!h) return acc;
  const a = Math.floor((n.a * HOP + h.at) / h.hop), b = Math.max(a + 1, Math.floor((n.b * HOP + h.at) / h.hop));
  for (let i = Math.max(0, a); i < Math.min(h.chroma.length, b); i++) for (let k = 0; k < 12; k++) acc[k] += h.chroma[i][k];
  const top = Math.max(...acc) || 1; return acc.map(v => v / top);
}

const mod = (v: number) => ((v % 12) + 12) % 12;

/** Nốt đích gần nhất. Nốt ngoài tông bị phạt, trừ khi hát rất sát nốt đó hoặc nhạc nền đang vang nốt đó. */
function nearest(m: number, scale: boolean[], sup: number[]): { note: number; dist: number } {
  let best = Math.round(m), bc = Infinity;
  for (let s = Math.floor(m) - 1; s <= Math.ceil(m) + 1; s++) {
    const p = mod(s), c = Math.abs(m - s) + (scale[p] ? 0 : 0.6 - 0.45 * sup[p]) - 0.12 * sup[p];
    if (c < bc) { bc = c; best = s; }
  }
  return { note: best, dist: best - m };
}

/** Cả bài hát thấp hay cao hơn nhạc bao nhiêu nửa cung (dương: phải nâng giọng lên). Chỉ xét trong ±1,2 nửa cung. */
export function globalShift(notes: VNote[], scale: boolean[], h: Harmony | null): number {
  if (notes.length < 4) return 0;
  const sup = notes.map(n => support(h, n)); let best = 0, top = -Infinity;
  for (let i = -24; i <= 24; i++) {
    const s = i / 20; let v = 0;
    notes.forEach((n, k) => {
      const m = n.center + s;
      for (let q = Math.floor(m); q <= Math.floor(m) + 1; q++) { const p = mod(q), d = m - q; v += n.weight * ((scale[p] ? 1 : 0) + 0.8 * sup[k][p]) * Math.exp(-d * d / 0.08); }
    });
    v *= 1 - 0.08 * Math.abs(s); // ngang nhau thì tin là lệch ít
    if (v > top) { top = v; best = s; }
  }
  return best;
}

/** Nốt đích (số MIDI) cho từng nốt hát. Bù cả phần lệch chung lẫn phần trôi tông dần theo từng câu. */
export function pickTargets(notes: VNote[], scale: boolean[], shift: number, h: Harmony | null): number[] {
  const sup = notes.map(n => support(h, n)), first = notes.map((n, i) => nearest(n.center + shift, scale, sup[i]));
  return notes.map((n, i) => {
    let s = 0, w = 0.4;
    for (let k = Math.max(0, i - 12); k <= Math.min(notes.length - 1, i + 12); k++) {
      const dt = (notes[k].a - n.a) * HOP, g = Math.exp(-dt * dt / 18) * notes[k].weight; s += g * first[k].dist; w += g;
    }
    return nearest(n.center + shift + Math.max(-0.4, Math.min(0.4, 0.8 * s / w)), scale, sup[i]).note;
  });
}

function gauss(src: Float64Array, a: number, b: number, sigma: number): Float64Array {
  const out = src.slice(a, b); if (sigma < 0.3) return out;
  const R = Math.ceil(sigma * 2.6), k = Float64Array.from({ length: R + 1 }, (_, i) => Math.exp(-0.5 * (i / sigma) ** 2));
  for (let f = a; f < b; f++) {
    let s = 0, w = 0;
    for (let d = -R; d <= R; d++) { const g = f + d; if (g < a || g >= b) continue; const q = k[Math.abs(d)]; s += q * src[g]; w += q; }
    out[f - a] = s / w;
  }
  return out;
}

/** Đường cao độ mới (số MIDI, NaN chỗ không có giọng). target null: giữ nguyên nốt đó.
 * shift: phần cả bài lệch khỏi nhạc, luôn bù đủ kể cả khi chỉ kéo nhẹ, vì lệch cả bài thì nghe phô chứ không phải nghe tự nhiên. */
export function retune({ midi }: Track, notes: VNote[], target: (number | null)[], sh: TuneShape, shift = 0): Float32Array {
  const n = midi.length, corr = new Float64Array(n), dev = new Float64Array(n), out = new Float32Array(n).fill(NaN);
  const sd = sh.speed / 1000 / HOP * 0.7, st = (3 + sh.speed * 0.4) / 1000 / HOP;
  notes.forEach((v, i) => {
    const t = target[i]; if (t == null) return;
    for (let f = v.a; f < v.b; f++) dev[f] = midi[f] - v.center;
    const slow = gauss(dev, v.a, v.b, sd), all = Math.min(1, sh.strength * 5) * shift, c = all + sh.strength * (t - v.center - all);
    for (let f = v.a; f < v.b; f++) corr[f] = c - sh.flat * slow[f - v.a];
  });
  for (let i = 0; i < n;) { // làm mượt chỗ nối giữa hai nốt liền giọng
    if (isNaN(midi[i])) { i++; continue; }
    let j = i; while (j < n && !isNaN(midi[j])) j++;
    const g = gauss(corr, i, j, st);
    for (let f = i; f < j; f++) out[f] = midi[f] + g[f - i];
    i = j;
  }
  return out;
}

/** Lệch trung bình khỏi nốt đích (cent, có trọng số theo độ dài nốt). */
export function meanError(line: Float32Array, notes: VNote[], target: (number | null)[]): number {
  let s = 0, w = 0;
  notes.forEach((v, i) => {
    const t = target[i]; if (t == null) return;
    const cut = v.b - v.a > 14 ? 3 : 0, m: number[] = []; for (let f = v.a + cut; f < v.b - cut; f++) m.push(line[f]);
    m.sort((x, y) => x - y); s += v.weight * Math.abs(m[m.length >> 1] - t) * 100; w += v.weight;
  });
  return w ? Math.round(s / w) : 0;
}
