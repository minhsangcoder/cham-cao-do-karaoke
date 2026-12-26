// Dò cao độ giọng hát cho phần đóng tune: YIN mỗi 10 ms, giữ vài ứng viên rồi chọn đường đi mượt nhất (Viterbi) để khỏi nhảy quãng tám.
import type { Guide } from '../../../lib/f0/rate.ts';
import { guideAt, refine } from '../../../lib/f0/refine.ts';
import { coef, filter } from '../../../lib/dsp/biquad.ts';

export const HOP = 0.01; // giây mỗi khung
/** midi: cao độ (số MIDI có phần lẻ, NaN khi không có giọng); level: độ to từng khung (dB). */
export interface Track { midi: Float32Array; level: Float32Array }

const LO = 65, HI = 1100, CAND = 6;

/** Hạ tần số lấy mẫu k lần có lọc trước. */
export function decimate(x: Float32Array, k: number, sr: number): Float32Array {
  const c = coef('lp', sr / k * 0.42, sr, 0.54), d = coef('lp', sr / k * 0.42, sr, 1.31), y = filter(x, c, d), o = new Float32Array(Math.floor(x.length / k));
  for (let i = 0; i < o.length; i++) o[i] = y[i * k];
  return o;
}

const pct = (a: number[], p: number) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, Math.floor(b.length * p))] : 0; };

/** Như trackPitch nhưng AI (lib/f0) đã chọn sẵn nốt, YIN chỉ đo lại quanh nốt đó cho đúng từng cent. */
function guided(g: Guide, x: Float32Array, fs: number, level: Float32Array, gate: number): Track {
  const midi = new Float32Array(level.length).fill(NaN);
  for (let f = 0; f < midi.length; f++) { const m = level[f] < gate ? NaN : guideAt(g, f * HOP); if (!isNaN(m)) midi[f] = refine(x, fs, Math.round(f * HOP * fs), m); }
  dropBlips(midi); return { midi, level };
}

/** guide: kết quả nghe của AI, không có thì tự dò bằng YIN. */
export function trackPitch(voice: Float32Array, sr: number, onProg?: (p: number) => void, guide?: Guide | null): Track {
  const k = Math.round(sr / 12000), fs = sr / k, x = decimate(filter(voice, coef('hp', 75, sr)), k, sr);
  const hop = fs * HOP, n = Math.floor(x.length / hop), W = Math.round(fs * 0.026), maxT = Math.floor(fs / LO), minT = Math.floor(fs / HI);
  const midi = new Float32Array(n).fill(NaN), level = new Float32Array(n).fill(-120);
  for (let f = 0; f < n; f++) {
    const c = Math.round(f * hop), a = Math.max(0, c - (W >> 1)), b = Math.min(x.length, c + (W >> 1)); let e = 0;
    for (let i = a; i < b; i++) e += x[i] * x[i];
    level[f] = 10 * Math.log10(e / Math.max(1, b - a) + 1e-12);
  }
  const heard = Array.from(level).filter(v => v > -85), loud = pct(heard, 0.95), floor = pct(heard, 0.1);
  const gate = Math.max(loud - 38, Math.min(floor + 5, loud - 14));
  if (guide) return guided(guide, x, fs, level, gate);

  const cT = new Float32Array(n * CAND), cC = new Float32Array(n * CAND).fill(9), num = new Uint8Array(n), d = new Float64Array(maxT + 2);
  for (let f = 0; f < n; f++) {
    if (f % 500 === 0) onProg?.(f / n);
    if (level[f] < gate) continue;
    // khung đặt giữa: so x[o..o+W) với bản trễ t, trung tâm của cả hai nằm ở giây f*HOP
    const c = Math.round(f * hop); let run = 0; d[0] = 1;
    for (let t = 1; t <= maxT + 1; t++) {
      const o = c - ((W + t) >> 1); let s = 0;
      if (o < 0 || o + W + t >= x.length) { d[t] = 1; continue; }
      for (let j = 0; j < W; j++) { const v = x[o + j] - x[o + j + t]; s += v * v; }
      run += s; d[t] = run > 0 ? s * t / run : 1;
    }
    let m = 0;
    for (let t = minT; t <= maxT; t++) if (d[t] < 0.6 && d[t] <= d[t - 1] && d[t] < d[t + 1]) {
      const den = d[t - 1] - 2 * d[t] + d[t + 1], tt = t + (den ? 0.5 * (d[t - 1] - d[t + 1]) / den : 0);
      const cost = d[t] + 0.03 * Math.log2(t / minT); // hơi ưu tiên chu kỳ ngắn, tránh tụt quãng tám
      let at = m; if (m === CAND) { at = 0; for (let i = 1; i < CAND; i++) if (cC[f * CAND + i] > cC[f * CAND + at]) at = i; if (cC[f * CAND + at] <= cost) continue; } else m++;
      cT[f * CAND + at] = 69 + 12 * Math.log2(fs / tt / 440); cC[f * CAND + at] = cost;
    }
    num[f] = m;
  }
  // Viterbi: trạng thái CAND là "không có giọng"
  const S = CAND + 1, back = new Int8Array(n * S); let prev = new Float64Array(S).fill(0), cur = new Float64Array(S);
  const UV = 0.32, SW = 0.35;
  for (let f = 0; f < n; f++) {
    cur.fill(1e9);
    for (let s = 0; s < S; s++) {
      const uv = s === CAND; if (!uv && s >= num[f]) continue;
      const local = uv ? (level[f] < gate ? 0 : UV) : cC[f * CAND + s];
      let best = 1e9, bi = CAND;
      for (let p = 0; p < S; p++) {
        if (f > 0 && p < CAND && p >= num[f - 1]) continue;
        const jump = uv || p === CAND || f === 0 ? (uv === (p === CAND) ? 0 : SW) : Math.min(1.6, 0.16 * Math.abs(cT[f * CAND + s] - cT[(f - 1) * CAND + p]));
        const c = prev[p] + jump; if (c < best) { best = c; bi = p; }
      }
      cur[s] = best + local; back[f * S + s] = bi;
    }
    [prev, cur] = [cur, prev];
  }
  let s = 0; for (let i = 1; i < S; i++) if (prev[i] < prev[s]) s = i;
  for (let f = n - 1; f >= 0; f--) { if (s < CAND) midi[f] = cT[f * CAND + s]; s = back[f * S + s]; }
  dropBlips(midi);
  return { midi, level };
}

/** Bỏ đoạn có giọng ngắn hơn 50 ms và lấp lỗ 1–2 khung giữa cùng một nốt. */
function dropBlips(m: Float32Array) {
  for (let i = 0; i < m.length; i++) if (isNaN(m[i])) {
    let j = i; while (j < m.length && isNaN(m[j])) j++;
    if (i > 0 && j < m.length && j - i <= 2 && Math.abs(m[j] - m[i - 1]) < 1.5) for (let k = i; k < j; k++) m[k] = m[i - 1] + (m[j] - m[i - 1]) * (k - i + 1) / (j - i + 1);
    i = j;
  }
  for (let i = 0; i < m.length; i++) if (!isNaN(m[i])) { let j = i; while (j < m.length && !isNaN(m[j])) j++; if (j - i < 5) m.fill(NaN, i, j); i = j; }
}
