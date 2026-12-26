// Nghe từng nhát quạt từ micro: nhận âm thanh theo từng khúc, báo giây dây đàn được gảy. Thuần tính toán, chạy được trong Node.
// Dải dưới 4 kHz để nghe đàn, dải trên 6 kHz để nghe tiếng gõ nhịp lọt từ loa. Hai dải tách nhau nên tiếng gõ không bị tính là nhát quạt.
import { fft } from '../../lib/spectrum.ts';

const N = 1024, HOP = 256, BANDS = 26, LAG = 3;
const LOW = 80, HIGH = 4000, TICK = [6000, 10500];
const WIN = 11;          // khung: hai nhát phải cách nhau ít nhất chừng này (khoảng 60 ms)
// Ngưỡng bắt nhát: độ bật tối thiểu, và gấp mấy lần mức nền ngay trước đó. Chọn bằng cách thử với tiếng guitar thật.
const RISE = 0.11, OVER = 1.4;
const QUIET = 0.0004;    // dưới mức này coi như phòng im lặng

/** t: giây trong tín hiệu; s: độ mạnh. */
export interface Onset { t: number; s: number }

export class OnsetEar {
  readonly found: Onset[] = [];
  /** Độ bật của dải cao theo từng khung, dùng để đo độ trễ từ tiếng gõ nhịp. */
  readonly tick: number[] = [];
  /** Mức to của khung gần nhất (0..1). */
  level = 0;
  private sr: number; private start = -1; private left = new Float32Array(0);
  private win = new Float32Array(N); private re = new Float32Array(N); private im = new Float32Array(N);
  private band: Int16Array; private max = new Float32Array(BANDS); private size = new Float32Array(BANDS);
  private hist: Float32Array[] = []; private flux: number[] = []; private loud: number[] = []; private tk: number[] = [];
  private top = 0.004; private last = -99;

  constructor(sr: number) {
    this.sr = sr;
    for (let i = 0; i < N; i++) this.win[i] = (1 - Math.cos(2 * Math.PI * i / N)) / N;
    this.band = new Int16Array(N / 2).fill(-1);
    for (let k = 1; k < N / 2; k++) {
      const f = k * sr / N;
      if (f >= LOW && f <= HIGH) { const b = Math.min(BANDS - 1, Math.floor(Math.log(f / LOW) / Math.log(HIGH / LOW) * BANDS)); this.band[k] = b; this.size[b]++; }
      else if (f >= TICK[0] && f <= TICK[1]) this.band[k] = -2;
    }
  }
  /** Giây (trong tín hiệu) ứng với khung thứ i: tiếng bật rơi vào khoảng 3/4 cửa sổ thì khung đó tăng mạnh nhất. */
  timeOf(i: number) { return (this.start + i * HOP + N * 0.29) / this.sr; }

  /** Đưa thêm âm thanh vào. at: số thứ tự mẫu đầu tiên của khúc này. */
  push(x: Float32Array, at: number) {
    if (this.start < 0) this.start = at;
    const buf = new Float32Array(this.left.length + x.length); buf.set(this.left); buf.set(x, this.left.length);
    let o = 0; for (; o + N <= buf.length; o += HOP) this.frame(buf, o);
    this.left = buf.slice(o);
  }

  private frame(x: Float32Array, o: number) {
    const { re, im, band } = this; let e = 0;
    for (let i = 0; i < N; i++) { re[i] = x[o + i] * this.win[i]; im[i] = 0; e += x[o + i] ** 2; }
    this.level = Math.sqrt(e / N);
    fft(re, im);
    const b = new Float32Array(BANDS); let hi = 0;
    for (let k = 1; k < N / 2; k++) { const v = band[k]; if (v === -1) continue; const m = Math.hypot(re[k], im[k]); if (v === -2) hi += m; else b[v] += m; }
    let peak = 0; for (let i = 0; i < BANDS; i++) { b[i] /= Math.sqrt(this.size[i] || 1); peak = Math.max(peak, b[i]); }
    this.top = Math.max(this.top * 0.9996, peak, 0.004); // tự chỉnh theo tiếng đàn to hay nhỏ
    // Mỗi dải so với mức to nhất của chính nó: dải cao tắt nhanh sau mỗi nhát nên là chỗ thấy rõ dây vừa được gảy lại
    for (let i = 0; i < BANDS; i++) { const m = this.max[i] = Math.max(this.max[i] * 0.9994, b[i], this.top * 0.01); b[i] = Math.log1p(b[i] / (m * 0.05)); }
    const n = this.flux.length, old = this.hist[0]; let fl = 0;
    if (this.hist.length >= LAG) for (let i = 0; i < BANDS; i++) fl += Math.max(0, b[i] - Math.max(old[i], old[i - 1] ?? 0, old[i + 1] ?? 0)); // so cả hai dải bên cạnh để dây rung ngân không bị nhầm là nhát mới
    this.hist.push(b); if (this.hist.length > LAG) this.hist.shift();
    this.flux.push(fl / BANDS); this.loud.push(peak);
    this.tk.push(hi); this.tick.push(Math.max(0, hi - (this.tk[n - 2] ?? hi)));
    this.pick(n - WIN);
  }

  /** Khung i là đỉnh cao nhất trong vùng quanh nó và vượt hẳn mức nền thì tính là một nhát. */
  private pick(i: number) {
    if (i < 1) return;
    const f = this.flux, v = f[i]; if (v < RISE || this.loud[Math.min(i + 2, this.loud.length - 1)] < QUIET) return;
    for (let k = Math.max(0, i - WIN); k <= i + WIN && k < f.length; k++) if (f[k] > v || (f[k] === v && k < i)) return;
    let sum = 0, n = 0; for (let k = Math.max(0, i - 60); k < i - 4; k++) { sum += f[k]; n++; }
    if (v < OVER * (n ? sum / n : 0) || i - this.last < WIN) return;
    this.last = i; this.found.push({ t: this.timeOf(i), s: v });
  }
}

/** Độ trễ đo từ tiếng gõ nhịp lọt vào micro. clicks: giây đã hẹn phát từng tiếng gõ. null: đeo tai nghe, hoặc không nghe đủ rõ. */
export function clickDelay(ear: OnsetEar, clicks: number[]): number | null {
  const got: number[] = [], t0 = ear.timeOf(0), dt = ear.timeOf(1) - t0;
  const mid = [...ear.tick].sort((a, b) => a - b)[Math.floor(ear.tick.length * 0.8)] || 1e-9;
  for (const c of clicks) {
    let best = 0, at = 0; const gap = clicks.length > 1 ? clicks[1] - clicks[0] : 0.6;
    for (let i = Math.max(0, Math.floor((c - 0.01 - t0) / dt)); i <= (c + Math.min(0.45, gap * 0.9) - t0) / dt && i < ear.tick.length; i++) if (ear.tick[i] > best) { best = ear.tick[i]; at = ear.timeOf(i); }
    if (best > mid * 6 && best > 1e-5) got.push(at - c);
  }
  if (got.length < 3) return null;
  got.sort((a, b) => a - b); const m = got[got.length >> 1];
  return got.filter(v => Math.abs(v - m) < 0.015).length >= Math.max(3, clicks.length * 0.6) ? m : null;
}
