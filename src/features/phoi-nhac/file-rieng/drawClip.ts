// Vẽ hình sóng của file riêng: hình nhỏ ở hàng nhạc cụ và hình to để cắt đầu đuôi. Nét màu cố định vì canvas luôn nền tối.
import { fitCanvas } from '../../../lib/canvas';
import { partSteps, stepSec, type Part, type Song } from '../song';
import type { Piece } from './clip';

const N = 3000, cache = new WeakMap<AudioBuffer, Float32Array>();
/** Đỉnh sóng thu gọn còn N cột, đã kéo cho cột cao nhất bằng 1. */
function peaks(b: AudioBuffer): Float32Array {
  const old = cache.get(b); if (old) return old; const x = b.getChannelData(0), out = new Float32Array(N), step = x.length / N; let top = 1e-4;
  for (let i = 0; i < N; i++) { const a = Math.floor(i * step), e = Math.max(a + 1, Math.floor((i + 1) * step)), hop = Math.max(1, Math.floor((e - a) / 64)); for (let j = a; j < e; j += hop) out[i] = Math.max(out[i], Math.abs(x[j] ?? 0)); top = Math.max(top, out[i]); }
  for (let i = 0; i < N; i++) out[i] /= top; cache.set(b, out); return out;
}
const at = (p: Float32Array, a: number, e: number) => { let m = 0; for (let i = Math.max(0, Math.floor(a * N)); i < Math.min(N, Math.max(Math.floor(a * N) + 1, e * N)); i++) m = Math.max(m, p[i]); return m; };

export function drawLoop(cv: HTMLCanvasElement, s: Song, p: Part, list: Piece[], b: AudioBuffer | null, head: number) {
  const { g, W, H } = fitCanvas(cv), k = W / partSteps(s, p), r = stepSec(s); g.fillStyle = '#2c2c2c'; for (let i = 1; i < p.bars; i++) g.fillRect(i * s.spb * k, 0, 1, H);
  if (b) { const pk = peaks(b); g.fillStyle = '#ff6b4a'; for (const q of list) { g.fillStyle = '#ff6b4a'; for (let x = q.t * k; x < (q.t + q.d) * k; x += 2) { const v = (d: number) => (q.skip + (x + d) / k - q.t) * r / b.duration, h = at(pk, v(0), v(2)) * (H - 6); if (h > 0) g.fillRect(x, (H - h) / 2, 1.4, Math.max(1, h)); } if (q.t > 0) { g.fillStyle = '#8a8a8a'; g.fillRect(q.t * k, 0, 1, H); } } }
  if (head >= 0) { g.fillStyle = '#fff'; g.fillRect(head * k, 0, 1.5, H); }
}
/** Cả file, phần bị cắt bỏ thì mờ đi. */
export function drawTrim(cv: HTMLCanvasElement, b: AudioBuffer | null, from: number, to: number, head: number) {
  const { g, W, H } = fitCanvas(cv); if (!b) return; const pk = peaks(b);
  for (let x = 0; x < W; x += 3) { const t = x / W * b.duration, h = at(pk, x / W, (x + 3) / W) * (H - 10); g.fillStyle = t >= from && t <= to ? '#ff6b4a' : '#4a4a4a'; g.fillRect(x, (H - h) / 2, 2, Math.max(1, h)); }
  g.fillStyle = '#fff'; for (const t of [from, to]) g.fillRect(Math.min(W - 2, t / b.duration * W), 0, 2, H); if (head >= 0) g.fillRect(head / b.duration * W, 0, 1, H);
}
