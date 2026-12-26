// Đổi âm thanh mono 22050 Hz thành thứ hai mô hình AI đọc được: phổ mel cho dò phách (Beat This!) và phổ theo nốt nhạc cho dò hợp âm (BTC).
// Hai công thức phải giống hệt lúc mô hình được dạy, đổi số nào ở đây là kết quả sai theo.
import { fft } from '../spectrum.ts';

export const SR = 22050;
type Prog = (p: number) => void;

/** FFT hai khung số thực cùng lúc: khung một để ở re, khung hai ở im, xong tách bằng phép đối xứng. Nhanh gấp đôi. */
function pair(re: Float32Array, im: Float32Array, k: number): [ar: number, ai: number, br: number, bi: number] {
  const n = re.length, j = (n - k) % n;
  return [(re[k] + re[j]) / 2, (im[k] - im[j]) / 2, (im[k] + im[j]) / 2, (re[j] - re[k]) / 2];
}

/* ---- Phổ mel cho Beat This!: 50 khung mỗi giây, 128 dải ---- */
export const FPS = 50, MELS = 128;
const M_FFT = 1024, M_HOP = 441;

/** Bộ lọc mel kiểu Slaney, 30 tới 11000 Hz: mỗi dải là một tam giác trên các vạch tần số. */
function melBank(): Float32Array[] {
  const toMel = (f: number) => (f < 1000 ? f * 3 / 200 : 15 + Math.log(f / 1000) * 27 / Math.log(6.4)), toHz = (m: number) => (m < 15 ? m * 200 / 3 : 1000 * Math.exp((m - 15) * Math.log(6.4) / 27));
  const lo = toMel(30), hi = toMel(11000), at = Array.from({ length: MELS + 2 }, (_, i) => toHz(lo + (hi - lo) * i / (MELS + 1)));
  return Array.from({ length: MELS }, (_, m) => Float32Array.from({ length: M_FFT / 2 + 1 }, (_, k) => {
    const f = k * SR / M_FFT; return Math.max(0, Math.min((f - at[m]) / (at[m + 1] - at[m]), (at[m + 2] - f) / (at[m + 2] - at[m + 1])));
  }));
}

/** Trả về các khung nối liền nhau, mỗi khung 128 số. */
export function logMel(x: Float32Array, onProg?: Prog): Float32Array {
  const frames = Math.floor(x.length / M_HOP) + 1, out = new Float32Array(frames * MELS), half = M_FFT / 2;
  const bank = melBank().map(w => { let a = w.findIndex(v => v > 0), b = w.length; if (a < 0) a = b = 0; while (b > a && !w[b - 1]) b--; return { a, w: w.slice(a, b) }; });
  const win = Float32Array.from({ length: M_FFT }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / M_FFT)), re = new Float32Array(M_FFT), im = new Float32Array(M_FFT), ma = new Float32Array(half + 1), mb = new Float32Array(half + 1);
  const L = x.length, get = (i: number) => x[i < 0 ? -i : i >= L ? 2 * L - 2 - i : i] ?? 0; // hai đầu bài soi gương
  const put = (f: number, mag: Float32Array) => bank.forEach(({ a, w }, m) => { let s = 0; for (let i = 0; i < w.length; i++) s += w[i] * mag[a + i]; out[f * MELS + m] = Math.log1p(1000 * s); });
  for (let f = 0; f < frames; f += 2) {
    const o = f * M_HOP - half;
    for (let i = 0; i < M_FFT; i++) { re[i] = get(o + i) * win[i]; im[i] = get(o + M_HOP + i) * win[i]; }
    fft(re, im);
    for (let k = 0; k <= half; k++) { const [a, b, c, d] = pair(re, im, k); ma[k] = Math.hypot(a, b) / 32; mb[k] = Math.hypot(c, d) / 32; } // 32 = căn bậc hai của 1024
    put(f, ma); if (f + 1 < frames) put(f + 1, mb);
    if (f % 500 === 0) onProg?.(f / frames);
  }
  return out;
}

/* ---- Phổ theo nốt cho BTC: 6 quãng tám từ C1, 24 vạch mỗi quãng tám, từng khối 10 giây 108 khung ---- */
export const BINS = 144, FRAMES = 108, BLOCK = 10;
const C_FFT = 32768, C_HOP = 2048;
interface Kernel { a: number; re: Float32Array; im: Float32Array }
let kernels: Kernel[] | null = null;

/** Mỗi vạch là một sóng dài đúng số chu kỳ như nhau, đổi sẵn sang miền tần số rồi chỉ giữ phần đáng kể. */
function cqtKernels(): Kernel[] {
  const r = 2 ** (1 / 24), Q = (r * r + 1) / (r * r - 1), re = new Float32Array(C_FFT), im = new Float32Array(C_FFT);
  return Array.from({ length: BINS }, (_, b) => {
    const f = 32.70319566257483 * 2 ** (b / 24), len = Q * SR / f, n0 = Math.floor(-len / 2), n1 = Math.floor(len / 2), n = n1 - n0;
    re.fill(0); im.fill(0); let sum = 0;
    for (let i = 0; i < n; i++) sum += 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n);
    const g = Math.sqrt(len) / sum / C_FFT;
    for (let i = 0; i < n; i++) { const t = n0 + i, w = (0.5 - 0.5 * Math.cos(2 * Math.PI * i / n)) * g, k = C_FFT / 2 + t; re[k] = w * Math.cos(2 * Math.PI * f * t / SR); im[k] = w * Math.sin(2 * Math.PI * f * t / SR); }
    fft(re, im);
    let top = 0; const half = C_FFT / 2; for (let k = 0; k < half; k++) top = Math.max(top, Math.hypot(re[k], im[k]));
    let a = 0, z = half; while (Math.hypot(re[a], im[a]) < top * 0.002) a++; while (Math.hypot(re[z - 1], im[z - 1]) < top * 0.002) z--;
    return { a, re: re.slice(a, z), im: im.slice(a, z) };
  });
}

/** Mỗi khối 10 giây một mảng 108 x 144 số, đã lấy log. */
export function logCqt(x: Float32Array, onProg?: Prog): Float32Array[] {
  const ks = kernels ??= cqtKernels(), step = BLOCK * SR, blocks = Math.max(1, Math.ceil(x.length / step)), re = new Float32Array(C_FFT), im = new Float32Array(C_FFT), out: Float32Array[] = [];
  for (let b = 0; b < blocks; b++) {
    const y = new Float32Array(FRAMES * BINS);
    for (let f = 0; f < FRAMES; f += 2) {
      const o = b * step + f * C_HOP - C_FFT / 2;
      for (let i = 0; i < C_FFT; i++) { re[i] = x[o + i] || 0; im[i] = x[o + C_HOP + i] || 0; }
      fft(re, im);
      ks.forEach((k, q) => {
        let ar = 0, ai = 0, br = 0, bi = 0;
        for (let i = 0; i < k.re.length; i++) { const [p, s, u, v] = pair(re, im, k.a + i), kr = k.re[i], ki = k.im[i]; ar += p * kr + s * ki; ai += s * kr - p * ki; br += u * kr + v * ki; bi += v * kr - u * ki; }
        y[f * BINS + q] = Math.log(Math.hypot(ar, ai) + 1e-6); y[(f + 1) * BINS + q] = Math.log(Math.hypot(br, bi) + 1e-6);
      });
    }
    out.push(y); onProg?.((b + 1) / blocks);
  }
  return out;
}

/** Nốt trầm đang vang trong từng khung (12 số một khung, cộng lại bằng 1), đọc từ hai quãng tám thấp nhất của phổ trên. Dùng để biết gốc hợp âm. */
export function bassOf(cqt: Float32Array[]): Float32Array {
  const out = new Float32Array(cqt.length * FRAMES * 12);
  cqt.forEach((y, b) => {
    for (let f = 0; f < FRAMES; f++) {
      const o = (b * FRAMES + f) * 12; let sum = 1e-3;
      for (let q = 0; q < 40; q += 2) { const v = Math.exp(y[f * BINS + q]); out[o + (q / 2) % 12] += v; sum += v; }
      for (let i = 0; i < 12; i++) out[o + i] /= sum;
    }
  });
  return out;
}
