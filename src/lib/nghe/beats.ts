// Từ điểm AI chấm cho từng khung (chỗ này có phải phách không, có phải phách đầu ô không) dựng ra dãy phách liền mạch của cả bài.
// Không ép bài theo một tốc độ đều: khoảng cách giữa hai phách được đổi dần, nên bài hát tự do hay trôi nhịp vẫn bám được.
import type { Tempo } from '../tempo.ts';
import { FPS } from './features.ts';

const sig = (v: number) => 1 / (1 + Math.exp(-v)), clamp = (p: number) => Math.min(1 - 1e-4, Math.max(1e-4, p));
const MIN = Math.round(FPS * 60 / 210), MAX = Math.round(FPS * 60 / 50); // khoảng cách hai phách, tính bằng khung: 210 tới 50 BPM
const TURN = 300; // đổi tốc độ đột ngột thì bị trừ nặng
const ODD = 6; // phách đi khác tốc độ chung của bài quá 5% thì trừ, để đoạn mở đầu thưa tiếng không bị đếm sang tốc độ khác

/** Dãy phách khớp điểm AI nhất (quy hoạch động): phách nên rơi vào khung điểm cao, giữa hai phách nên là khung điểm thấp. usual: khoảng cách hay gặp nhất, nếu đã biết. */
function beatFrames(beat: Float32Array, usual = 0): number[] {
  const n = beat.length, P = MAX - MIN + 1, on = new Float64Array(n), sum = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) { const p = clamp(sig(beat[i])); on[i] = Math.log(p / (1 - p)); sum[i + 1] = sum[i] + Math.log(1 - p); }
  const best = new Float32Array(n * P).fill(-1e9), from = new Int16Array(n * P), turn = Array.from({ length: P }, (_, a) => Float64Array.from({ length: P }, (_, b) => -TURN * Math.log((a + MIN) / (b + MIN)) ** 2));
  const odd = Float64Array.from({ length: P }, (_, p) => (usual ? -ODD * Math.min(1, Math.max(0, Math.abs(Math.log((p + MIN) / usual)) - 0.05) / 0.05) : 0));
  let end = -1, top = -Infinity;
  for (let t = 0; t < n; t++) for (let p = 0; p < P; p++) {
    const s = t - p - MIN; let v: number, q0 = -1;
    if (s < 0) v = sum[t] - 0.02 * p; // phách đầu tiên của bài
    else { v = -1e9; const row = s * P; for (let q = Math.max(0, p - 12); q <= Math.min(P - 1, p + 12); q++) { const w = best[row + q] + turn[p][q]; if (w > v) { v = w; q0 = q; } } v += sum[t] - sum[s + 1]; }
    v += on[t] + sum[t + 1] - sum[t] + odd[p]; best[t * P + p] = v; from[t * P + p] = q0;
    if (t + MAX >= n) { const w = v + sum[n] - sum[t + 1]; if (w > top) { top = w; end = t * P + p; } }
  }
  const out: number[] = [];
  for (let k = end; k >= 0;) { const t = Math.floor(k / P), p = k % P, q = from[k]; out.push(t); if (q < 0) break; k = (t - p - MIN) * P + q; }
  return out.reverse();
}

/** Bỏ các phách bịa ra ở đoạn im lặng đầu và cuối bài. */
function trim(f: number[], beat: Float32Array): number[] {
  const real = f.map(t => sig(Math.max(beat[t], beat[t - 1] ?? -9, beat[t + 1] ?? -9)) > 0.3), a = real.indexOf(true), b = real.lastIndexOf(true);
  return a < 0 ? [] : f.slice(a, b + 1);
}

const METERS: [m: number, handicap: number][] = [[4, 0], [3, 4], [2, 8]], SLIP = 30; // nhịp ít gặp thì phải khớp hơn hẳn mới nhận. Lệch vòng đếm giữa chừng (ô nhịp lẻ) thì bị trừ
/** Phách nào là phách đầu ô: thử nhịp 4, 3, 2 cho cả bài, lấy cái khớp hơn. Trả về vị trí trong danh sách phách. */
function firstBeats(down: number[]): { meter: number; first: number[] } {
  let win = { meter: 4, first: [] as number[], s: -Infinity };
  for (const [m, less] of METERS) {
    let s = new Array<number>(m).fill(0); const back: number[][] = [];
    for (const d of down) {
      const p = clamp(d), prev = s, b: number[] = [], jump = prev.indexOf(Math.max(...prev));
      s = prev.map((_, k) => { const a = (k + m - 1) % m, slip = k === 0 && prev[jump] - SLIP > prev[a]; b.push(slip ? jump : a); return (slip ? prev[jump] - SLIP : prev[a]) + Math.log(k ? 1 - p : p); });
      back.push(b);
    }
    let k = s.indexOf(Math.max(...s)); const score = s[k] - less, first: number[] = [];
    for (let i = down.length - 1; i >= 0; i--) { if (k === 0) first.unshift(i); k = back[i][k]; }
    if (score > win.s) win = { meter: m, first, s: score };
  }
  return win;
}

/** Vị trí đỉnh mịn hơn một khung (20 ms), nội suy từ hai khung bên cạnh. */
function fine(t: number, beat: Float32Array): number {
  let k = t; for (const d of [-1, 1]) if (beat[t + d] > beat[k]) k = t + d;
  const a = beat[k - 1], b = beat[k], c = beat[k + 1], den = a - 2 * b + c;
  return (k + (den < 0 ? Math.max(-0.5, Math.min(0.5, 0.5 * (a - c) / den)) : 0)) / FPS;
}

/** Trả về null nếu AI không nghe ra phách nào rõ (tiếng nói, tiếng ồn, nhạc không có nhịp). */
export function decodeBeats(beat: Float32Array, down: Float32Array): Tempo | null {
  const mid = (l: number[]) => { const g = l.slice(1).map((b, i) => b - l[i]).sort((a, b) => a - b); return g[g.length >> 1]; };
  const f = trim(beatFrames(beat, mid(beatFrames(beat)) || 0), beat); if (f.length < 8) return null;
  const near = (x: Float32Array, t: number) => sig(Math.max(x[t], x[t - 1] ?? -9, x[t + 1] ?? -9)), sure = f.reduce((s, t) => s + near(beat, t), 0) / f.length;
  if (sure < 0.25) return null;
  let beats = f.map(t => fine(t, beat)), { meter, first } = firstBeats(f.map(t => near(down, t)));
  if (meter === 2) { beats = beats.flatMap((b, i) => (i + 1 < beats.length ? [b, (b + beats[i + 1]) / 2] : [b])); first = first.map(i => i * 2); meter = 4; } // cứ hai phách một ô nghĩa là AI đếm chậm một nửa, chèn thêm phách giữa
  const gaps = beats.slice(1).map((b, i) => b - beats[i]).sort((a, b) => a - b), usual = gaps.filter(g => Math.abs(g / mid(beats) - 1) < 0.06);
  return { bpm: Math.round(60 * usual.length / usual.reduce((a, b) => a + b, 0)), beats, downbeats: first.map(i => beats[i]), meter, confidence: sure };
}
