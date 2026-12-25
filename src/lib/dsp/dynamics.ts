// Xử lý độ to: nén giọng, giảm chói "s", và chặn đỉnh ở cuối để bản mix to mà không vỡ. Mỗi lớp xử lý từng khối mẫu cho nhanh.
import { Biquad, coef } from './biquad.ts';
import { TP, TP_TAPS } from './loudness.ts';

const LOG = 20 / Math.LN10;
const smooth = (ms: number, sr: number) => 1 - Math.exp(-1 / (sr * ms / 1000));

/** Máy nén gối mềm. */
export class Comp {
  private gr = 0; private env = 0; private thr = -20; private ratio = 2; private knee = 8; private at = 0.1; private rel = 0.01; private rms: number; private g = 1; private c = 0;
  constructor(sr: number, rmsMs = 8) { this.rms = smooth(rmsMs, sr); }
  set(thr: number, ratio: number, at: number, rel: number, sr: number, knee = 8) { this.thr = thr; this.ratio = ratio; this.at = smooth(at / 4, sr); this.rel = smooth(rel / 4, sr); this.knee = knee; }
  /** Nén x (và y nếu là stereo) ngay trong mảng, nhân thêm `gain`. */
  block(x: Float64Array, y: Float64Array | null, n: number, gain: number) {
    const { rms, thr, at, rel } = this, k = this.knee / 2, s = 1 - 1 / this.ratio; let { env, gr, g, c } = this;
    for (let i = 0; i < n; i++) {
      const v = y ? 0.5 * (Math.abs(x[i]) + Math.abs(y[i])) : x[i]; env += (v * v - env) * rms;
      if ((c++ & 3) === 0) { // tính lại độ nén mỗi 4 mẫu là đủ mịn
        const d = 0.5 * LOG * Math.log(env + 1e-12) - thr, want = d <= -k ? 0 : d >= k ? d * s : s * (d + k) * (d + k) / (4 * k);
        gr += (want - gr) * (want > gr ? at : rel); g = gain * Math.exp(-gr / LOG);
      }
      x[i] *= g; if (y) y[i] *= g;
    }
    this.env = env; this.gr = gr; this.g = g; this.c = c & 3;
  }
}

/** Giảm chói: khi dải trên 5 kHz nổi hơn hẳn phần còn lại thì hạ riêng dải đó. */
export class DeEsser {
  private c = [new Biquad(), new Biquad()]; private eh = 0; private ea = 0; private g = 0; private a: number; private up: number; private down: number; private h = new Float64Array(64); private k = new Float64Array(64);
  constructor(sr: number) { this.c.forEach(b => { b.c = coef('hp', 5200, sr); }); this.a = smooth(3, sr); this.up = smooth(1.2, sr); this.down = smooth(45, sr); }
  block(x: Float64Array, n: number, max: number) {
    const { h, k, a, up, down } = this; let { eh, ea, g } = this;
    for (let i = 0; i < n; i++) h[i] = x[i]; this.c[0].block(h, n);
    for (let i = 0; i < n; i++) k[i] = h[i]; this.c[1].block(k, n);
    for (let i = 0; i < n; i++) {
      eh += (k[i] * k[i] - eh) * a; ea += (x[i] * x[i] - ea) * a;
      const r = (eh + 1e-12) / (ea + 1e-10), want = eh < 1e-7 || r < 0.126 ? 0 : Math.min(max, 1.6 * (0.5 * LOG * Math.log(r) + 9));
      g += (want - g) * (want > g ? up : down);
      if (g > 0.05) x[i] -= h[i] * (1 - Math.exp(-g / LOG));
    }
    this.eh = eh; this.ea = ea; this.g = g;
  }
}

/** Chặn đỉnh nhìn trước 4 ms, tính cả đỉnh nằm giữa hai mẫu nên file nén lại (AAC, MP3) không bị rè. */
export class Limiter {
  low = 1; readonly delay: number; // low: hệ số nhỏ nhất từ lần đọc trước
  private bl: Float64Array; private br: Float64Array; private i = 0; private hl = new Float64Array(TP_TAPS * 2); private hr = new Float64Array(TP_TAPS * 2); private hi = 0; private hot = 0;
  private q: Float64Array; private qi: Float64Array; private head = 0; private tail = 0; private n = 0; private win: number; private box: Float64Array; private bi = 0; private sum: number; private hold = 1; private rel: number;
  constructor(sr: number) {
    this.win = Math.round(sr * 0.004); this.delay = this.win + TP_TAPS / 2; this.bl = new Float64Array(this.delay); this.br = new Float64Array(this.delay);
    this.q = new Float64Array(this.win * 2 + 2); this.qi = new Float64Array(this.win * 2 + 2); this.box = new Float64Array(this.win).fill(1); this.sum = this.win; this.rel = smooth(90, sr);
  }
  private peak(h: Float64Array, o: number) {
    let top = 0;
    for (let j = 0; j < 3; j++) { const t = TP[j]; let s = 0; for (let k = 0; k < TP_TAPS; k++) s += t[k] * h[o + k]; if (s < 0) s = -s; if (s > top) top = s; }
    return top;
  }
  block(x: Float64Array, y: Float64Array, n: number, ceil: number) {
    const { q, qi, box, bl, br, hl, hr, win, delay, rel } = this, m = q.length; let { head, tail, i, hi, hot, bi, sum, hold, low } = this, t = this.n;
    for (let j = 0; j < n; j++) {
      const l = x[j], r = y[j]; if (++hi === TP_TAPS) hi = 0; hl[hi] = hl[hi + TP_TAPS] = l; hr[hi] = hr[hi + TP_TAPS] = r; // ghi hai lần để đọc liền mạch
      let p = Math.max(Math.abs(l), Math.abs(r));
      if (p > ceil * 0.55) hot = TP_TAPS; else if (hot > 0) hot--;
      if (hot > 0) p = Math.max(p, this.peak(hl, hi + 1), this.peak(hr, hi + 1));
      const need = p > ceil ? ceil / p : 1;
      while (tail !== head) { const b = tail === 0 ? m - 1 : tail - 1; if (q[b] < need) break; tail = b; } // hàng đợi giữ hệ số nhỏ nhất trong 4 ms tới
      q[tail] = need; qi[tail] = t; if (++tail === m) tail = 0;
      while (qi[head] <= t - win - 1) if (++head === m) head = 0;
      t++; const g0 = q[head]; hold = g0 < hold ? g0 : hold + (g0 - hold) * rel;
      sum += hold - box[bi]; box[bi] = hold; if (++bi === win) bi = 0; // trung bình trượt cho mượt
      const g = Math.min(1, sum / win); if (g < low) low = g;
      x[j] = bl[i] * g; y[j] = br[i] * g; bl[i] = l; br[i] = r; if (++i === delay) i = 0;
    }
    this.head = head; this.tail = tail; this.i = i; this.hi = hi; this.hot = hot; this.bi = bi; this.sum = sum; this.hold = hold; this.low = low; this.n = t;
  }
}
