// Nghe hợp âm đang bấm: gom độ mạnh 12 nốt theo thời gian, rồi so với hợp âm cần bấm và các hợp âm khác. Thuần tính toán.
import { fft } from '../../lib/spectrum.ts';
import { notesOf, shapeOf } from './shapes.ts';

const N = 8192, HOP = 4096;
interface Frame { t: number; c: Float32Array; e: number }

export class ChordEar {
  readonly frames: Frame[] = [];
  private sr: number; private start = -1; private left = new Float32Array(0); private win = new Float32Array(N);
  private pc = new Int8Array(N / 2).fill(-1); private w = new Float32Array(N / 2); private lo: number; private hi: number; private tx = 0; private ty = 0;
  constructor(sr: number) {
    this.sr = sr; for (let i = 0; i < N; i++) this.win[i] = (1 - Math.cos(2 * Math.PI * i / N)) / N;
    for (let k = 1; k < N / 2; k++) { const fq = k * sr / N; if (fq < 100 || fq > 1100) continue; const m = 69 + 12 * Math.log2(fq / 440), r = Math.round(m); this.pc[k] = ((r % 12) + 12) % 12; this.w[k] = Math.max(0, 1 - 1.6 * Math.abs(m - r)); }
    this.lo = Math.ceil(180 * N / sr); this.hi = Math.floor(1100 * N / sr);
  }
  push(x: Float32Array, at: number) {
    if (this.start < 0) this.start = at;
    const buf = new Float32Array(this.left.length + x.length); buf.set(this.left); buf.set(x, this.left.length);
    let o = 0; for (; o + N <= buf.length; o += HOP) { this.frame(buf, o); this.start += HOP; }
    this.left = buf.slice(o);
  }
  private frame(x: Float32Array, o: number) {
    const re = new Float32Array(N), im = new Float32Array(N), mag = new Float32Array(N / 2), c = new Float32Array(12); let e = 0;
    for (let i = 0; i < N; i++) { re[i] = x[o + i] * this.win[i]; e += x[o + i] ** 2; }
    fft(re, im); let top = 0;
    for (let k = 1; k <= this.hi + 1; k++) { mag[k] = Math.hypot(re[k], im[k]); if (this.pc[k] >= 0) c[this.pc[k]] += mag[k] * this.w[k]; if (k >= this.lo) top = Math.max(top, mag[k]); }
    for (let k = this.lo; k <= this.hi; k++) { // đỉnh phổ lệch khỏi phím đàn bao nhiêu, để biết đàn lên dây chuẩn chưa
      const a = mag[k - 1], v = mag[k], z = mag[k + 1]; if (v < top * 0.25 || v <= a || v < z) continue;
      const la = Math.log(a + 1e-12), lv = Math.log(v), lz = Math.log(z + 1e-12), den = la - 2 * lv + lz, kk = k + (den < 0 ? 0.5 * (la - lz) / den : 0), m = 69 + 12 * Math.log2(kk * this.sr / N / 440), d = 2 * Math.PI * (m - Math.round(m));
      this.tx += v * Math.cos(d); this.ty += v * Math.sin(d);
    }
    this.frames.push({ t: (this.start + N / 2) / this.sr, c, e: Math.sqrt(e / N) });
  }
  /** Đàn lệch bao nhiêu cent so với đàn chuẩn. */
  tuning() { return Math.round(Math.atan2(this.ty, this.tx) / (2 * Math.PI) * 100); }
  /** Trung bình 12 nốt trong khoảng [a, b] giây, null nếu quá nhỏ tiếng. */
  mean(a: number, b: number): number[] | null {
    const fs = this.frames.filter(x => x.t >= a && x.t <= b); if (!fs.length) return null;
    const out = new Array<number>(12).fill(0); let e = 0; for (const x of fs) { e += x.e; for (let k = 0; k < 12; k++) out[k] += x.c[k]; }
    return e / fs.length < 0.0015 ? null : unit(out.map(Math.sqrt));
  }
}
const unit = (v: number[]) => { const n = Math.sqrt(v.reduce((s, x) => s + x * x, 0)) || 1; return v.map(x => x / n); };

/** Độ mạnh 12 nốt mà một thế bấm sẽ tạo ra, tính cả âm bồi của từng dây. */
function template(notes: number[]): number[] {
  const v = new Array<number>(12).fill(0);
  for (const m of notes) for (let h = 1; h <= 5; h++) v[((Math.round(m + 12 * Math.log2(h)) % 12) + 12) % 12] += 0.5 ** (h - 1);
  return unit(v.map(Math.sqrt));
}
const dot = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);
const ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const RIVALS = ROOTS.flatMap(r => ['', 'm'].map(q => { const n = notesOf(shapeOf(r + q)!); return { name: r + q, pcs: new Set(n.map(m => m % 12)), v: template(n) }; }));

export type ChordMark = 'ok' | 'unsure' | 'wrong' | 'none';
/** heard: hợp âm nghe giống hơn, chỉ có khi sai. gap: khớp hơn (+) hay kém (-) hợp âm giống thứ nhì. */
export interface ChordHit { mark: ChordMark; heard?: string; gap: number }

/** notes: các nốt cần vang (đã tính capo). */
export function judgeChord(c: number[] | null, notes: number[]): ChordHit {
  if (!c) return { mark: 'none', gap: 0 };
  const pcs = new Set(notes.map(m => m % 12)), mine = dot(c, template(notes)); let best = 0, name = '';
  for (const r of RIVALS) { if ([...r.pcs].every(p => pcs.has(p))) continue; const s = dot(c, r.v); if (s > best) { best = s; name = r.name; } }
  const gap = mine - best;
  return gap > -0.012 ? { mark: 'ok', gap } : gap > -0.05 ? { mark: 'unsure', gap } : { mark: 'wrong', heard: name, gap };
}
