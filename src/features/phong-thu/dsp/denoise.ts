// Giảm ồn nền (quạt, máy lạnh, xì micro): học tiếng ồn ở những chỗ không hát, rồi hạ đúng phần đó ở mọi tần số.
// Cách tính độ hạ theo Ephraim–Malah (log-MMSE) nên ít bị tiếng "lục bục" như cách trừ phổ thường.
import { RealFFT, hann } from '../../../lib/dsp/fft.ts';
import { HOP } from './pitch.ts';

const N = 2048, STEP = N / 4;

/** Tích phân mũ E1, dùng trong công thức độ hạ. */
function e1(x: number) {
  if (x < 1) return -Math.log(Math.max(x, 1e-10)) - 0.57721566 + x * (0.99999193 + x * (-0.24991055 + x * (0.05519968 + x * (-0.00976004 + x * 0.00107857))));
  return Math.exp(-x) / x * (x * x + 2.334733 * x + 0.250621) / (x * x + 3.330657 * x + 1.681534);
}

/** Phổ công suất của tiếng ồn, học từ các khung `quiet` (khung HOP giây). Không đủ chỗ yên thì lấy mức thấp nhất từng tần số. */
export function noiseProfile(x: Float32Array, sr: number, quiet: Uint8Array): Float64Array {
  const F = new RealFFT(N), w = hann(N), n = Math.floor((x.length - N) / STEP), sum = new Float64Array(F.bins); let c = 0;
  const calm = (o: number) => { const a = Math.floor(o / sr / HOP), b = Math.ceil((o + N) / sr / HOP); for (let f = a; f <= b; f++) if (!quiet[Math.min(f, quiet.length - 1)]) return false; return true; };
  const logs: Float64Array[] = [];
  for (let i = 0; i < n && logs.length < 1500; i++) if (calm(i * STEP)) {
    F.forward(x, i * STEP, w); const p = new Float64Array(F.bins); for (let k = 0; k < F.bins; k++) p[k] = F.re[k] ** 2 + F.im[k] ** 2; logs.push(p);
  }
  if (logs.length >= 20) {
    // bỏ 25% khung to nhất (tiếng thở, tiếng động lẻ) rồi lấy trung bình
    const tot = logs.map(p => p.reduce((a, b) => a + b, 0)), lim = [...tot].sort((a, b) => a - b)[Math.floor(tot.length * 0.75)];
    logs.forEach((p, i) => { if (tot[i] <= lim) { c++; for (let k = 0; k < F.bins; k++) sum[k] += p[k]; } });
    return sum.map(v => v / c);
  }
  const every = Math.max(1, Math.floor(n / 600)), all: Float64Array[] = [];
  for (let i = 0; i < n; i += every) { F.forward(x, i * STEP, w); const p = new Float64Array(F.bins); let t = 0; for (let k = 0; k < F.bins; k++) { p[k] = F.re[k] ** 2 + F.im[k] ** 2; t += p[k]; } if (t > 1e-7) all.push(p); }
  if (all.length < 5) return sum;
  for (let k = 0; k < F.bins; k++) sum[k] = 2.4 * all.map(p => p[k]).sort((a, b) => a - b)[Math.floor(all.length * 0.08)];
  return sum;
}

/** amount 0–100. Trả bản đã lọc cùng độ dài. */
export function denoise(x: Float32Array, noise: Float64Array, amount: number, onProg?: (p: number) => void): Float32Array {
  if (amount <= 0) return x.slice();
  const F = new RealFFT(N), w = hann(N), out = new Float32Array(x.length), buf = new Float64Array(N), B = F.bins;
  const floor = Math.pow(10, -(4 + 0.26 * amount) / 20), over = 0.8 + 0.014 * amount, al = 0.975;
  const prev = new Float64Array(B), G = new Float64Array(B), S = new Float64Array(B), frames = Math.ceil((x.length + N) / STEP);
  for (let i = 0; i < frames; i++) {
    const o = i * STEP - N + STEP; F.forward(x, o, w);
    for (let k = 0; k < B; k++) {
      const p = F.re[k] ** 2 + F.im[k] ** 2, nz = noise[k] * over + 1e-14, g = Math.min(p / nz, 1e4), xi = Math.max(al * prev[k] / nz + (1 - al) * Math.max(g - 1, 0), 0.003);
      const v = xi * g / (1 + xi); G[k] = Math.min(1, xi / (1 + xi) * Math.exp(0.5 * e1(v))); prev[k] = G[k] * G[k] * p;
    }
    for (let k = 0; k < B; k++) { // chỗ toàn ồn thì làm mượt theo tần số để không còn tiếng lấm tấm
      const g = G[k], R = g > 0.7 ? 0 : g > 0.35 ? 1 : 3; let s = 0, c = 0;
      for (let j = Math.max(0, k - R); j <= Math.min(B - 1, k + R); j++) { s += G[j]; c++; }
      S[k] = floor + (1 - floor) * s / c;
    }
    for (let k = 0; k < B; k++) { F.re[k] *= S[k]; F.im[k] *= S[k]; }
    F.inverse(buf);
    for (let j = Math.max(0, -o); j < N && o + j < x.length; j++) out[o + j] += buf[j] * w[j] / 1.5;
    if (i % 300 === 0) onProg?.(i / frames);
  }
  return out;
}
