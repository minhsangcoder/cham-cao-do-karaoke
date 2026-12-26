// Tự cân âm sắc: xem giọng thu thiếu hay thừa dải nào so với một giọng đã mix quen tai, rồi bù một nửa bằng EQ.
import { RealFFT, hann } from '../../../lib/dsp/fft.ts';
import { HOP } from './pitch.ts';

/** Số dB nên thêm cho 4 dải EQ của bàn mix. */
export interface Tone { body: number; mud: number; pres: number; air: number }

const BANDS: [keyof Tone, number, number, number, number][] = [ // dải, từ Hz, đến Hz, mức quen tai so với 700–1800 Hz (dB), bù tối đa
  ['body', 140, 260, 1, 3], ['mud', 300, 520, 5, 4], ['pres', 2600, 5200, -6, 4], ['air', 8500, 15000, -14, 4],
];

/** sing: khung nào (HOP giây) đang hát. */
export function toneOf(x: Float32Array, sr: number, sing: (frame: number) => boolean): Tone {
  const N = 4096, F = new RealFFT(N), w = hann(N), p = new Float64Array(F.bins);
  for (let o = 0; o + N < x.length; o += N) { if (!sing(Math.round((o + N / 2) / sr / HOP))) continue; F.forward(x, o, w); for (let k = 0; k < F.bins; k++) p[k] += F.re[k] ** 2 + F.im[k] ** 2; }
  const band = (a: number, b: number) => { let s = 1e-12; for (let k = Math.ceil(a * N / sr); k <= b * N / sr; k++) s += p[k]; return 10 * Math.log10(s); };
  const ref = band(700, 1800), out: Tone = { body: 0, mud: 0, pres: 0, air: 0 };
  for (const [key, a, b, want, max] of BANDS) out[key] = Math.round(10 * Math.max(-max, Math.min(max, 0.5 * (want - (band(a, b) - ref))))) / 10;
  return out;
}
