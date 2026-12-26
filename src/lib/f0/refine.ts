// Ghép AI với phép đo YIN: AI cho biết có giọng không và đang ở nốt nào, YIN đo lại quanh nốt đó để đúng tới từng cent.
import { RATE, STEP, type Guide } from './rate.ts';

const NEAR = 0.8;   // nửa cung: chỉ đo lại trong khoảng này quanh nốt AI báo
const WEAK = 0.45;  // sóng lặp lại kém hơn mức này (ồn quá) thì tin AI

/** Đo lại cao độ ở mẫu `at` của x quanh nốt `guess` (số MIDI). */
export function refine(x: Float32Array, sr: number, at: number, guess: number): number {
  const T0 = sr / (440 * 2 ** ((guess - 69) / 12)), lo = Math.max(2, Math.floor(T0 * 2 ** (-NEAR / 12)) - 1), hi = Math.ceil(T0 * 2 ** (NEAR / 12)) + 1;
  const W = Math.round(Math.max(sr * 0.024, T0 * 2)), d = new Float64Array(hi - lo + 1); let best = -1;
  for (let t = lo; t <= hi; t++) { // hai bản sóng lệch nhau t mẫu, đặt cân quanh `at`; chia cho năng lượng nên ra 0 (giống hệt) tới 1
    const o = at - ((W + t) >> 1); if (o < 0 || o + W + t >= x.length) return guess;
    let s = 0, e = 1e-12; for (let j = o; j < o + W; j++) { const a = x[j], b = x[j + t], v = a - b; s += v * v; e += a * a + b * b; }
    d[t - lo] = s / e; if (t > lo && t < hi && (best < 0 || d[t - lo] < d[best])) best = t - lo;
  }
  if (best < 1 || d[best] > WEAK || d[best] > d[best - 1] || d[best] > d[best + 1]) return guess;
  const a = d[best - 1], b = d[best], c = d[best + 1], den = a - 2 * b + c, m = 69 + 12 * Math.log2(sr / (lo + best + (den > 0 ? 0.5 * (a - c) / den : 0)) / 440);
  return Math.abs(m - guess) <= NEAR ? m : guess;
}

/** Nốt AI nghe được ở giây t, NaN nếu lúc đó không có giọng. */
export function guideAt(g: Guide, t: number): number {
  const p = t * RATE / STEP, k = Math.round(p); if (k < 0 || k >= g.midi.length || g.sure[k] < 0.5) return NaN;
  const q = p > k ? k + 1 : k - 1, w = Math.abs(p - k);
  return q >= 0 && q < g.midi.length && g.sure[q] >= 0.5 && Math.abs(g.midi[q] - g.midi[k]) < 1 ? g.midi[k] * (1 - w) + g.midi[q] * w : g.midi[k];
}
