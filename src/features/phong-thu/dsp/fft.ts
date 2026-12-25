// Biến đổi Fourier nhanh cho tín hiệu thực, dùng lại bảng sin/cos nên nhanh khi chạy hàng chục nghìn khung.

class ComplexFFT {
  readonly n: number;
  private cos: Float64Array; private sin: Float64Array; private rev: Uint32Array;
  constructor(n: number) {
    this.n = n;
    this.cos = new Float64Array(n / 2); this.sin = new Float64Array(n / 2); this.rev = new Uint32Array(n);
    for (let i = 0; i < n / 2; i++) { this.cos[i] = Math.cos(2 * Math.PI * i / n); this.sin[i] = Math.sin(2 * Math.PI * i / n); }
    const bits = Math.log2(n);
    for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) if (i & (1 << b)) r |= 1 << (bits - 1 - b); this.rev[i] = r; }
  }
  run(re: Float64Array, im: Float64Array) {
    const { n, cos, sin, rev } = this;
    for (let i = 0; i < n; i++) { const j = rev[i]; if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let i = 0; i < n; i += 2) { // tầng đầu không cần nhân
      const a = re[i + 1], b = im[i + 1];
      re[i + 1] = re[i] - a; im[i + 1] = im[i] - b; re[i] += a; im[i] += b;
    }
    for (let len = 4; len <= n; len <<= 1) {
      const h = len >> 1, st = n / len;
      for (let i = 0; i < n; i += len) for (let k = 0, w = 0; k < h; k++, w += st) {
        const p = i + k, q = p + h, c = cos[w], s = -sin[w];
        const tr = re[q] * c - im[q] * s, ti = re[q] * s + im[q] * c;
        re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti;
      }
    }
  }
}

/** FFT tín hiệu thực dài n (lũy thừa của 2). Phổ có n/2 + 1 vạch trong `re`, `im`. */
export class RealFFT {
  readonly n: number; readonly bins: number;
  re: Float64Array; im: Float64Array;
  private half: ComplexFFT; private zr: Float64Array; private zi: Float64Array; private c: Float64Array; private s: Float64Array;
  constructor(n: number) {
    this.n = n; this.bins = n / 2 + 1; this.half = new ComplexFFT(n / 2);
    this.re = new Float64Array(this.bins); this.im = new Float64Array(this.bins);
    this.zr = new Float64Array(n / 2); this.zi = new Float64Array(n / 2);
    this.c = new Float64Array(n / 2 + 1); this.s = new Float64Array(n / 2 + 1);
    for (let k = 0; k <= n / 2; k++) { this.c[k] = Math.cos(2 * Math.PI * k / n); this.s[k] = Math.sin(2 * Math.PI * k / n); }
  }
  /** x[off .. off+n) nhân cửa sổ win (nếu có) rồi biến đổi vào this.re, this.im. Ngoài mảng coi như 0. */
  forward(x: ArrayLike<number>, off = 0, win?: ArrayLike<number>) {
    const { n, zr, zi, re, im, c, s } = this, h = n / 2, L = x.length;
    for (let i = 0; i < h; i++) {
      const a = off + 2 * i, b = a + 1;
      zr[i] = a >= 0 && a < L ? x[a] * (win ? win[2 * i] : 1) : 0;
      zi[i] = b >= 0 && b < L ? x[b] * (win ? win[2 * i + 1] : 1) : 0;
    }
    this.half.run(zr, zi);
    for (let k = 0; k <= h; k++) {
      const p = k % h, q = (h - k) % h;
      const er = 0.5 * (zr[p] + zr[q]), ei = 0.5 * (zi[p] - zi[q]), or = 0.5 * (zi[p] + zi[q]), oi = -0.5 * (zr[p] - zr[q]);
      re[k] = er + or * c[k] + oi * s[k]; im[k] = ei + oi * c[k] - or * s[k];
    }
  }
  /** Biến đổi ngược this.re, this.im thành n mẫu trong `out`. */
  inverse(out: Float64Array) {
    const { n, zr, zi, re, im, c, s } = this, h = n / 2;
    for (let k = 0; k < h; k++) {
      const q = h - k;
      const er = 0.5 * (re[k] + re[q]), ei = 0.5 * (im[k] - im[q]), dr = 0.5 * (re[k] - re[q]), di = 0.5 * (im[k] + im[q]);
      const or = dr * c[k] - di * s[k], oi = dr * s[k] + di * c[k];
      zr[k] = er - oi; zi[k] = -(ei + or); // liên hợp để dùng lại FFT thuận
    }
    this.half.run(zr, zi);
    for (let i = 0; i < h; i++) { out[2 * i] = zr[i] / h; out[2 * i + 1] = -zi[i] / h; }
  }
}

export const hann = (n: number) => Float64Array.from({ length: n }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n));
