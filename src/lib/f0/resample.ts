// Đổi tần số lấy mẫu về 16 kHz cho AI dò cao độ, có lọc trước để tiếng cao không dội xuống thành nốt giả.
import { RATE } from './rate.ts';

const SIDE = 12, PHASES = 64; // số nhịp sóng sinc mỗi bên, số vị trí lẻ tính sẵn
const tables = new Map<number, { taps: number; h: Float32Array }>();

function table(sr: number) {
  const old = tables.get(sr); if (old) return old;
  const cut = Math.min(1, RATE / sr) * 0.94, half = Math.ceil(SIDE / cut), taps = 2 * half, h = new Float32Array((PHASES + 1) * taps);
  for (let p = 0; p <= PHASES; p++) {
    let sum = 0;
    for (let i = 0; i < taps; i++) { const t = i - half + 1 - p / PHASES, w = Math.abs(t) < half ? 0.5 + 0.5 * Math.cos(Math.PI * t / half) : 0, a = Math.PI * cut * t; sum += h[p * taps + i] = (Math.abs(a) < 1e-9 ? 1 : Math.sin(a) / a) * w; }
    for (let i = 0; i < taps; i++) h[p * taps + i] /= sum;
  }
  const t = { taps, h }; tables.set(sr, t); return t;
}

export function to16k(x: Float32Array, sr: number): Float32Array {
  if (sr === RATE) return x;
  const { taps, h } = table(sr), step = sr / RATE, out = new Float32Array(Math.floor(x.length / step));
  for (let i = 0; i < out.length; i++) {
    const at = i * step, k = Math.floor(at), row = Math.round((at - k) * PHASES) * taps, from = k - taps / 2 + 1; let s = 0;
    for (let j = Math.max(0, -from), end = Math.min(taps, x.length - from); j < end; j++) s += x[from + j] * h[row + j];
    out[i] = s;
  }
  return out;
}
