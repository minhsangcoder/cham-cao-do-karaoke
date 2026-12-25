// Không gian quanh giọng: vang (mạng 8 đường trễ), nhại, và hát đôi. Vào mono, cộng thêm vào hai kênh ra. Xử lý từng khối cho nhanh.
import { Biquad, coef } from '../../../lib/dsp/biquad.ts';

const ring = (n: number) => { let k = 1; while (k < n + 4) k *= 2; return new Float32Array(k); };
const LENS = [1433, 1601, 1867, 2053, 2251, 2399, 2687, 2939]; // độ dài 8 đường trễ ở 48 kHz, lệch nhau để đuôi vang không bị "kim loại"
const DIFF = [142, 379, 107, 277];
const TAU = 2 * Math.PI;

export class Reverb {
  private pre: Float32Array; private ap: Float32Array[]; private apLen: number[]; private lines: Float32Array[]; private len: number[]; private z = new Float64Array(8); private g = new Float64Array(8); private s = new Float64Array(8);
  private damp = 0.4; private preN = 0; private ph = 0; private w = 0; private sr: number; private hp: Biquad; private lpL = new Biquad(); private lpR = new Biquad(); private a = new Float64Array(64); private b = new Float64Array(64);
  constructor(sr: number) {
    this.sr = sr; const k = sr / 48000;
    this.pre = ring(sr * 0.13); this.apLen = DIFF.map(v => Math.round(v * k)); this.ap = this.apLen.map(ring);
    this.len = LENS.map(v => Math.round(v * k)); this.lines = this.len.map(v => ring(v + 40)); this.hp = new Biquad(coef('hp', 260, sr)); this.set(1.2, 20, 0.5);
  }
  set(t60: number, preMs: number, damp: number) {
    this.preN = Math.round(preMs / 1000 * this.sr); this.damp = 0.12 + 0.55 * damp;
    for (let i = 0; i < 8; i++) this.g[i] = Math.pow(10, -3 * this.len[i] / this.sr / Math.max(0.15, t60));
    this.lpL.c = this.lpR.c = coef('lp', 11500 - 6500 * damp, this.sr);
  }
  /** x bị ghi đè. Cộng vang (độ lớn mix) vào l, r. */
  block(x: Float64Array, l: Float64Array, r: Float64Array, n: number, mix: number) {
    const { pre, ap, apLen, lines, len, z, g, s, a, b } = this, d = this.damp, pm = pre.length - 1; let w = this.w; this.hp.block(x, n);
    this.ph = (this.ph + 0.55 * n / this.sr) % 1; const m2 = 7 + 7 * Math.sin(TAU * this.ph), m5 = 7 + 7 * Math.sin(TAU * (this.ph + 0.4)); // hai đường rung rất nhẹ cho đuôi vang mượt
    for (let j = 0; j < n; j++) {
      w = (w + 1) | 0; pre[w & pm] = x[j]; let v = pre[(w - this.preN) & pm];
      for (let i = 0; i < 4; i++) { const p = ap[i], k = p.length - 1, o = p[(w - apLen[i]) & k], u = v - 0.62 * o; p[w & k] = u; v = o + 0.62 * u; }
      let sum = 0;
      for (let i = 0; i < 8; i++) {
        const p = lines[i], k = p.length - 1; let o: number;
        if (i === 2 || i === 5) { const e = len[i] + (i === 2 ? m2 : m5), q = e | 0, f = e - q; o = p[(w - q) & k]; o += f * (p[(w - q - 1) & k] - o); } else o = p[(w - len[i]) & k];
        z[i] = o + d * (z[i] - o); sum += s[i] = z[i] * g[i];
      }
      sum *= 0.25; const e = v * 0.35; // ma trận Householder: mỗi đường nhận lại tổng của cả 8 đường
      for (let i = 0; i < 8; i++) { const p = lines[i]; p[w & (p.length - 1)] = s[i] - sum + (i & 1 ? e : -e); }
      a[j] = s[0] + s[2] - s[4] + s[6]; b[j] = s[1] - s[3] + s[5] + s[7];
    }
    this.w = w; this.lpL.block(a, n); this.lpR.block(b, n);
    for (let j = 0; j < n; j++) { l[j] += mix * a[j]; r[j] += mix * b[j]; }
  }
}

/** Tiếng nhại qua lại hai tai. Đang hát thì tự nhỏ đi, hết câu mới nổi lên. */
export class Echo {
  private a: Float32Array; private b: Float32Array; private w = 0; private n = 0; private to = 1; private fb = 0; private hp: Biquad; private lp: Biquad; private sr: number;
  constructor(sr: number) { this.sr = sr; this.a = ring(sr * 1.6); this.b = ring(sr * 1.6); this.hp = new Biquad(coef('hp', 320, sr)); this.lp = new Biquad(coef('lp', 4200, sr)); }
  set(time: number, fb: number) { this.to = Math.min(1.5, Math.max(0.03, time)) * this.sr; this.fb = Math.min(0.75, fb); if (!this.n) this.n = this.to; }
  /** send: nhận thêm tiếng nhại để đưa vào vang. */
  block(x: Float64Array, env: Float64Array, l: Float64Array, r: Float64Array, send: Float64Array, n: number, mix: number) {
    const { a, b, to, fb } = this, m = a.length - 1; let { w } = this, d = this.n;
    for (let j = 0; j < n; j++) {
      d += (to - d) * 0.0004; const q = d | 0, f = d - q; let u = a[(w - q) & m], v = b[(w - q) & m]; u += f * (a[(w - q - 1) & m] - u); v += f * (b[(w - q - 1) & m] - v);
      w = (w + 1) | 0; a[w & m] = this.lp.run(this.hp.run(x[j] + fb * v)); b[w & m] = u;
      const g = mix / (1 + 5 * env[j]); l[j] += g * u; r[j] += g * v; send[j] += 0.3 * mix * (u + v);
    }
    this.w = w; this.n = d;
  }
}

/** Hát đôi: hai bản sao trễ nhẹ, cao độ trôi vài cent, đặt hai bên. */
export class Doubler {
  private d: Float32Array; private w = 0; private p = 0; private q = 0.37; private sr: number; private hp: Biquad; private t = new Float64Array(64);
  constructor(sr: number) { this.sr = sr; this.d = ring(sr * 0.06); this.hp = new Biquad(coef('hp', 180, sr)); }
  block(x: Float64Array, l: Float64Array, r: Float64Array, n: number, mix: number) {
    const { d, t } = this, m = d.length - 1, k = this.sr / 1000; let { w } = this; for (let j = 0; j < n; j++) t[j] = x[j]; this.hp.block(t, n);
    const at = (p: number, base: number, dep: number) => k * (base + dep * Math.sin(TAU * p)), p1 = this.p + 0.31 * n / this.sr, q1 = this.q + 0.43 * n / this.sr;
    const a0 = at(this.p, 17, 1.9), a1 = (at(p1, 17, 1.9) - a0) / n, b0 = at(this.q, 24, 1.7), b1 = (at(q1, 24, 1.7) - b0) / n;
    for (let j = 0; j < n; j++) {
      w = (w + 1) | 0; d[w & m] = t[j]; const e = a0 + a1 * j, i = e | 0, f = e - i, g = b0 + b1 * j, h = g | 0, c = g - h, u = d[(w - i) & m], v = d[(w - h) & m];
      l[j] += mix * (u + f * (d[(w - i - 1) & m] - u)); r[j] += mix * (v + c * (d[(w - h - 1) & m] - v));
    }
    this.w = w; this.p = p1 % 1; this.q = q1 % 1;
  }
}
