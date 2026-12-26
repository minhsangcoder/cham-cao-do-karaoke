// Phần tính quanh mô hình tách giọng Mel-Band RoFormer: cắt bài thành đoạn 8 giây, đổi ra phổ, chạy mô hình, rồi ghép lại không để lộ chỗ nối.
import { RealFFT } from '../dsp/fft.ts';

const SR = 44100, N = 2048, HOP = 441, BINS = N / 2 + 1, FRAMES = 801;
const SEG = 8 * SR, STEP = 6 * SR, FADE = SEG - STEP; // hai đoạn cạnh nhau chồng 2 giây, trộn chéo
/** Kích thước mô hình cần: trái (thực, ảo) rồi phải (thực, ảo). */
export const SHAPE = [1, 4, BINS, FRAMES] as const;
export type Run = (spec: Float32Array) => Promise<Float32Array>;

const win = Float64Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N)), F = new RealFFT(N);
const mirror = (i: number, n: number) => { if (n < 2) return 0; const p = 2 * n - 2, k = ((i % p) + p) % p; return k < n ? k : p - k; };

/** Phổ của một đoạn 8 giây, ghi vào `out` từ kênh `ch`. */
function toSpec(x: Float32Array, out: Float32Array, ch: number) {
  const y = new Float32Array(SEG + N), a = ch * BINS * FRAMES, b = a + BINS * FRAMES;
  for (let i = 0; i < y.length; i++) y[i] = x[mirror(i - N / 2, SEG)];
  for (let f = 0; f < FRAMES; f++) { F.forward(y, f * HOP, win); for (let k = 0; k < BINS; k++) { out[a + k * FRAMES + f] = F.re[k]; out[b + k * FRAMES + f] = F.im[k]; } }
}
function fromSpec(s: Float32Array, ch: number): Float32Array {
  const y = new Float64Array(SEG + N), sum = new Float64Array(SEG + N), t = new Float64Array(N), a = ch * BINS * FRAMES, b = a + BINS * FRAMES;
  for (let f = 0; f < FRAMES; f++) {
    for (let k = 0; k < BINS; k++) { F.re[k] = s[a + k * FRAMES + f]; F.im[k] = s[b + k * FRAMES + f]; }
    F.inverse(t); const o = f * HOP; for (let i = 0; i < N; i++) { y[o + i] += t[i] * win[i]; sum[o + i] += win[i] * win[i]; }
  }
  return Float32Array.from({ length: SEG }, (_, i) => y[i + N / 2] / Math.max(1e-8, sum[i + N / 2]));
}

/** Lấy giọng hát ra khỏi bài nhạc stereo 44100 Hz. */
export async function vocalsOf(left: Float32Array, right: Float32Array, run: Run, onProg?: (p: number) => void): Promise<[Float32Array, Float32Array]> {
  const n = left.length, out: [Float32Array, Float32Array] = [new Float32Array(n), new Float32Array(n)], sum = new Float32Array(n);
  const starts: number[] = []; for (let s = -FADE / 2; s + FADE / 2 < n; s += STEP) starts.push(s); // đầu và cuối bài soi gương
  for (const [k, s] of starts.entries()) {
    const spec = new Float32Array(4 * BINS * FRAMES), part = new Float32Array(SEG);
    [left, right].forEach((x, c) => { for (let i = 0; i < SEG; i++) part[i] = x[mirror(s + i, n)]; toSpec(part, spec, c * 2); });
    const got = await run(spec);
    [0, 1].forEach(c => {
      const y = fromSpec(got, c * 2);
      for (let i = Math.max(0, -s); i < SEG && s + i < n; i++) { const w = Math.min(1, (i + 1) / FADE, (SEG - i) / FADE); out[c][s + i] += y[i] * w; if (!c) sum[s + i] += w; }
    });
    onProg?.((k + 1) / starts.length);
  }
  for (let i = 0; i < n; i++) { out[0][i] /= sum[i]; out[1][i] /= sum[i]; }
  return out;
}
