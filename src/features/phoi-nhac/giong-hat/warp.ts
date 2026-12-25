// Kéo giọng hát cho khớp beat: chỗ hát nhanh thì giãn, chỗ hát chậm thì ép, giữ nguyên cao độ; và chỉnh cao độ cho đúng tông của đàn.
import { songParts, type Song } from '../song.ts';
import { timeOf } from './beat.ts';
import type { Sing } from './derive.ts';

/** Đọc x nhanh hơn r lần (nội suy bậc ba): cao độ lên r lần, ngắn lại r lần. */
export function speed(x: Float32Array, r: number): Float32Array {
  if (Math.abs(r - 1) < 1e-4) return x; const n = Math.floor((x.length - 3) / r), o = new Float32Array(Math.max(0, n));
  for (let i = 0; i < n; i++) { const p = i * r + 1, k = Math.floor(p), f = p - k, a = x[k - 1], b = x[k], c = x[k + 1], d = x[k + 2]; o[i] = b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); }
  return o;
}

const hopOf = (sr: number) => Math.round(sr * 0.016);
/** Chép x sang thời gian mới. where(giây ra) = giây trong x. Chỉ nối lại khi lệch quá 9 ms, còn lại chép nguyên nên tiếng không bị rè. */
export const stretch = (x: Float32Array, sr: number, total: number, where: (t: number) => number) => lay(x, sr, total, cutPlan(x, sr, total, where));

/** Mỗi khung 16 ms của bản mới lấy từ mẫu thứ mấy của x. Tiếng hai kênh thì dùng chung một bản này để không lệch trái phải. */
export function cutPlan(x: Float32Array, sr: number, total: number, where: (t: number) => number): number[] {
  const H = hopOf(sr), W = H * 2, R = Math.round(sr * 0.008), plan: number[] = []; let at = -1e9;
  for (let o = 0; o < total; o += H) {
    const want = Math.round(where(o / sr) * sr); let pos = at + H;
    if (Math.abs(want - pos) > R * 1.1) {
      const next = pos; pos = want;
      if (next >= 0 && next + W < x.length && Math.abs(want - next) < sr) { // tìm chỗ sóng giống đoạn đang chép nhất để nối cho liền
        let best = -Infinity; for (let d = -R; d <= R; d += 4) { const p = want + d; if (p < 0 || p + W >= x.length) continue; let s = 0, e = 1e-6; for (let i = 0; i < W; i += 4) { s += x[p + i] * x[next + i]; e += x[p + i] * x[p + i]; } const c = s / Math.sqrt(e); if (c > best) { best = c; pos = p; } }
      }
    }
    at = pos; plan.push(pos);
  }
  return plan;
}
export function lay(x: Float32Array, sr: number, total: number, plan: number[]): Float32Array {
  const H = hopOf(sr), W = H * 2, out = new Float32Array(total + W), win = Float32Array.from({ length: W }, (_, i) => 0.5 - 0.5 * Math.cos(Math.PI * 2 * (i + 0.5) / W));
  plan.forEach((pos, k) => { if (pos >= 0 && pos + W < x.length) for (let i = 0, o = k * H; i < W; i++) out[o + i] += x[pos + i] * win[i]; });
  return out.subarray(0, total);
}

/** Đổi tông thì giọng đi theo bao nhiêu nửa cung (đường gần nhất). */
export const keyMove = (s: Song, g: Sing) => ((s.key - g.key + 18) % 12) - 6;

/** Giọng đã khớp với bài `s`, dài bằng cả bài. Đoạn bị dời, bỏ hay lặp thì giọng đi theo lần đầu tiên của đoạn đó. */
export function fitVoice(x: Float32Array, sr: number, s: Song, g: Sing): Float32Array {
  const r = 2 ** ((keyMove(s, g) - g.heard.cents / 100) / 12), y = speed(x, r), beat = 60 / s.bpm, end = g.home.at(-1)!, n = Math.ceil((end[1] + end[2]) * beat * sr), [a, b] = [g.span[0] - 0.35, g.span[1] + 0.6];
  const line = stretch(y, sr, n, t => timeOf(g.pins, t / beat + g.zero) / r), edge = Math.round(sr * 0.02);
  // im trước khi vào hát và sau khi hát xong
  const cut = (t: number) => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (timeOf(g.pins, m / sr / beat + g.zero) < t) lo = m + 1; else hi = m; } return lo; }, i0 = cut(a), i1 = cut(b); line.fill(0, 0, i0); line.fill(0, i1); for (let i = 0; i < edge; i++) { if (i0 + i < n) line[i0 + i] *= i / edge; if (i1 - i > 0 && i1 - i < n) line[i1 - i] *= i / edge; }
  const parts = songParts(s), out = new Float32Array(Math.ceil(parts.reduce((t, p) => t + p.bars * 4, 0) * beat * sr)), seen = new Set<string>(); let at = 0, prev = -1;
  parts.forEach(p => {
    const h = g.home.find(q => q[0] === p.id && !seen.has(p.id)); const o = Math.round(at * beat * sr); at += p.bars * 4; if (!h) { prev = -1; return; } seen.add(p.id);
    const from = Math.round(h[1] * beat * sr), len = Math.min(Math.round(Math.min(h[2], p.bars * 4) * beat * sr), out.length - o, n - from), piece = line.subarray(from, from + len); out.set(piece, o);
    const joined = prev === h[1]; if (!joined) for (let i = 0; i < edge && i < len; i++) out[o + i] *= i / edge; // chỗ cắt thì vuốt cho khỏi lụp bụp
    prev = p.bars * 4 >= h[2] ? h[1] + h[2] : -1; const nx = parts[parts.indexOf(p) + 1], cont = nx && prev >= 0 && g.home.some(q => q[0] === nx.id && q[1] === prev && !seen.has(nx.id)); if (!cont) for (let i = 0; i < edge && i < len; i++) out[o + len - 1 - i] *= i / edge;
  });
  return out;
}

/** Độ to để giọng nổi ngang giữa dàn nhạc: lấy mức to của những chỗ đang hát. */
export function levelOf(x: Float32Array, sr: number): number {
  const n = Math.round(sr * 0.05), v: number[] = []; for (let i = 0; i + n < x.length; i += n) { let e = 0; for (let j = 0; j < n; j += 4) e += x[i + j] ** 2; v.push(Math.sqrt(e / (n / 4))); } v.sort((a, b) => a - b); const top = v[Math.floor(v.length * 0.93)] ?? 0; return top > 1e-4 ? Math.min(30, 0.24 / top) : 1;
}
