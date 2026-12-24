// Đo độ to theo chuẩn phát sóng ITU-R BS.1770 (đơn vị LUFS, thứ TikTok, YouTube, Spotify dùng) và đỉnh thật giữa các mẫu.
import { Biquad, type Coef } from './biquad.ts';

/** Bộ lọc K: kệ cao +4 dB rồi cắt trầm, tính lại hệ số cho mọi tần số lấy mẫu. */
export function kFilter(sr: number): [Coef, Coef] {
  const K = Math.tan(Math.PI * 1681.974450955533 / sr), Q = 0.7071752369554196, Vh = Math.pow(10, 3.999843853973347 / 20), Vb = Math.pow(Vh, 0.4996667741545416), a0 = 1 + K / Q + K * K;
  const K2 = Math.tan(Math.PI * 38.13547087602444 / sr), Q2 = 0.5003270373238773, d = 1 + K2 / Q2 + K2 * K2;
  return [
    [(Vh + Vb * K / Q + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q + K * K) / a0, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0],
    [1, -2, 1, 2 * (K2 * K2 - 1) / d, (1 - K2 / Q2 + K2 * K2) / d],
  ];
}

/** Gom năng lượng từng ô 100 ms; đưa vào bao nhiêu đoạn cũng được rồi hỏi lufs(). */
export class LoudnessMeter {
  private f: Biquad[][]; private step: number; private acc = 0; private n = 0;
  private cells: number[] = [];
  constructor(sr: number, ch: number) { const k = kFilter(sr); this.f = Array.from({ length: ch }, () => k.map(c => new Biquad(c))); this.step = Math.round(sr / 10); }
  push(chs: ArrayLike<number>[], from = 0, to = chs[0].length) {
    for (let i = from; i < to; i++) {
      for (let c = 0; c < chs.length; c++) { const f = this.f[c], v = f[1].run(f[0].run(chs[c][i])); this.acc += v * v; }
      if (++this.n === this.step) { this.cells.push(this.acc / this.step); this.acc = 0; this.n = 0; }
    }
  }
  /** Độ to tích hợp có hai lần chặn cửa (bỏ chỗ im và chỗ quá nhỏ). null nếu im lặng. */
  lufs(): number | null {
    const c = this.cells, b: number[] = [];
    for (let i = 0; i + 4 <= c.length; i++) b.push((c[i] + c[i + 1] + c[i + 2] + c[i + 3]) / 4);
    if (!b.length && c.length) b.push(c.reduce((x, y) => x + y, 0) / c.length);
    const L = (e: number) => -0.691 + 10 * Math.log10(Math.max(e, 1e-15)), mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
    const loud = b.filter(e => L(e) > -70); if (!loud.length) return null;
    const gate = L(mean(loud)) - 10, kept = loud.filter(e => L(e) > gate);
    return kept.length ? L(mean(kept)) : null;
  }
}

export function lufs(chs: Float32Array[], sr: number) { const m = new LoudnessMeter(sr, chs.length); m.push(chs); return m.lufs(); }

/** Hệ số nội suy 4 lần (3 pha giữa hai mẫu, 12 điểm) để tìm đỉnh thật. */
export const TP_TAPS = 12;
export const TP = Array.from({ length: 3 }, (_, p) => {
  const h = Float64Array.from({ length: TP_TAPS }, (_, i) => {
    const t = i - (TP_TAPS / 2 - 1) - (p + 1) / 4, w = 0.5 + 0.5 * Math.cos(Math.PI * t / (TP_TAPS / 2));
    return (Math.abs(t) < 1e-9 ? 1 : Math.sin(Math.PI * t) / (Math.PI * t)) * w;
  });
  const s = h.reduce((a, b) => a + b, 0); return h.map(v => v / s);
});

/** Đỉnh thật (dBTP) của cả bản. */
export function truePeak(chs: Float32Array[]) {
  let top = 0;
  for (const x of chs) for (let i = 0; i < x.length; i++) {
    const a = Math.abs(x[i]); if (a > top) top = a;
    if (a < top * 0.6) continue; // chỉ nội suy quanh chỗ to
    for (const h of TP) { let s = 0; for (let k = 0; k < TP_TAPS; k++) { const j = i + k - (TP_TAPS / 2 - 1); if (j >= 0 && j < x.length) s += h[k] * x[j]; } if (Math.abs(s) > top) top = Math.abs(s); }
  }
  return 20 * Math.log10(Math.max(top, 1e-9));
}
