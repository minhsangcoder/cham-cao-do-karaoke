// Kéo một file cho khớp tốc độ bài và đổi cao độ, thuần tính toán. Hai kênh cắt nối ở cùng chỗ nên không lệch trái phải.
import { cutPlan, lay, speed } from '../giong-hat/warp.ts';

export interface FitAsk { sr: number; total: number; semi: number; loop: boolean } // total: dài mấy mẫu sau khi kéo; loop: đuôi nối liền với đầu

export function fitClip(chs: Float32Array[], { sr, total, semi, loop }: FitAsk): Float32Array[] {
  const len = chs[0].length, fade = (x: Float32Array) => { const n = Math.min(x.length, Math.round(sr * 0.006)); if (!loop) for (let i = 0; i < n; i++) x[x.length - 1 - i] *= i / n; return x; };
  if (!semi && Math.abs(len - total) < 3) return chs.map(x => fade(Float32Array.from({ length: total }, (_, i) => x[i] ?? 0)));
  // Đệm hai đầu để tiếng đầu tiên không bị vuốt mất và chỗ lặp nối liền
  const pad = Math.round(sr * 0.15), lead = Math.round(sr * 0.032), r = 2 ** (semi / 12), pull = len / total, wide = chs.map(x => speed(Float32Array.from({ length: len + pad * 2 }, (_, i) => { const k = i - pad; return loop ? x[((k % len) + len) % len] : x[k] ?? 0; }), r));
  const mid = wide.length > 1 ? wide[0].map((v, i) => v + wide[1][i]) : wide[0], plan = cutPlan(mid, sr, total + lead, t => Math.max(0, pad / sr + (t - lead / sr) * pull) / r);
  return wide.map(x => fade(lay(x, sr, total + lead, plan).slice(lead)));
}
