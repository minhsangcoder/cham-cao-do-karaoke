// Tự căn giọng khớp với beat: bản thu nào cũng lọt một chút tiếng nhạc từ tai nghe hay loa vào micro.
// Làm phẳng phổ hai bên rồi dò xem phần lọt đó khớp với beat ở giây nào, chính xác tới vài phần nghìn giây.
import { coef, filter } from '../../../lib/dsp/biquad.ts';
import { RealFFT } from '../../../lib/dsp/fft.ts';
import { decimate } from './pitch.ts';

const pow2 = (n: number) => { let k = 1; while (k < n) k *= 2; return k; };

/** Tín hiệu có phổ phẳng: mọi tần số nặng như nhau, nên tiếng nhạc lọt rất nhỏ vẫn nhận ra được. */
function whiten(x: Float32Array, N: number): RealFFT {
  const F = new RealFFT(N); F.forward(x);
  for (let i = 0; i < F.bins; i++) { const q = Math.hypot(F.re[i], F.im[i]) + 1e-9; F.re[i] /= q; F.im[i] /= q; }
  return F;
}
const back = (F: RealFFT) => { const o = new Float64Array(F.n); F.inverse(o); return o; };

/** San đều độ to theo thời gian rồi chặn đỉnh, để một tiếng "cạch" lẻ loi không giả làm chỗ khớp. */
function even(x: Float64Array, n: number, fs: number): Float32Array {
  const y = new Float32Array(n), R = Math.round(fs * 0.05); let s = 0;
  for (let i = 0; i < Math.min(R, n); i++) s += x[i] * x[i];
  for (let i = 0; i < n; i++) {
    if (i + R < n) s += x[i + R] * x[i + R]; if (i - R - 1 >= 0) s -= x[i - R - 1] * x[i - R - 1];
    const m = Math.sqrt(Math.max(0, s) / (Math.min(n - 1, i + R) - Math.max(0, i - R) + 1)) + 1e-12; y[i] = Math.max(-2.2, Math.min(2.2, x[i] / m));
  }
  return y;
}

/** Tương quan chéo: phần tử d là độ khớp khi giọng bắt đầu ở mẫu d của beat (chỉ số âm nằm ở cuối mảng). */
function cross(beat: RealFFT, voice: RealFFT): Float64Array {
  for (let i = 0; i < beat.bins; i++) {
    const re = beat.re[i] * voice.re[i] + beat.im[i] * voice.im[i], im = beat.im[i] * voice.re[i] - beat.re[i] * voice.im[i];
    voice.re[i] = re; voice.im[i] = im;
  }
  return back(voice);
}
const sigma = (o: Float64Array) => { let s = 0; for (const v of o) s += v * v; return Math.sqrt(s / o.length) || 1; };

/** votes: bao nhiêu đoạn 10 giây (trong of đoạn) cùng chỉ về một chỗ; score: tổng độ khớp. */
export interface Aligned { at: number; votes: number; of: number; score: number }

/** beat, voice: mono cùng tần số sr. hint: giây giọng bắt đầu trên beat nếu đã biết khoảng chừng. Trả null khi không đủ chắc (giọng thu quá kín). */
export function findOffset(beat: Float32Array, voice: Float32Array, sr: number, hint: number | null): Aligned | null {
  const need = hint == null ? 4 : 3.5; // đã biết khoảng chừng thì ít chỗ để nhầm, nên chấp nhận dấu hiệu yếu hơn
  const k = Math.round(sr / 6000), fs = sr / k, hp = coef('hp', 150, sr);
  const a = decimate(filter(beat, hp), k, sr), b = decimate(filter(voice, hp), k, sr);
  const N = pow2(a.length + b.length), flat = even(back(whiten(a, N)), a.length, fs), dur = Math.floor(10 * fs), tol = Math.ceil(0.0015 * fs);
  // Từng đoạn 10 giây của giọng, đã làm phẳng phổ
  const parts: { s: number; w: Float32Array }[] = [], whole = new Float32Array(b.length);
  for (let s = 0; s + dur * 0.6 < b.length; s += dur) {
    const seg = b.subarray(s, Math.min(b.length, s + dur)); let e = 0; for (const v of seg) e += v * v;
    if (e < 1e-9) continue;
    const w = even(back(whiten(seg, pow2(seg.length * 2))), seg.length, fs); parts.push({ s, w }); whole.set(w, s);
  }
  if (!parts.length) return null;
  // Ứng viên: các đỉnh cao nhất khi so cả bài
  const A = new RealFFT(N), V = new RealFFT(N); A.forward(flat); V.forward(whole);
  const o = cross(A, V), sg = sigma(o), from = hint == null ? -b.length + fs : (hint - 2.5) * fs, to = hint == null ? a.length - fs : (hint + 2.5) * fs;
  const cand: [number, number][] = [];
  for (let d = Math.ceil(from); d < to; d++) { const v = Math.abs(o[(d + N) % N]) / sg; if (v > need) cand.push([v, d]); }
  cand.sort((p, q) => q[0] - p[0]);
  const seen: number[] = []; let best: Aligned | null = null, top = 0;
  for (const [g, d] of cand) {
    if (seen.length >= 40) break;
    if (seen.some(x => Math.abs(x - d) <= tol * 2)) continue; seen.push(d);
    let votes = 0, sum = g, dd = 0, dw = 0;
    for (const p of parts) {
      let pk = 0, pd = 0; const len = Math.sqrt(p.w.length);
      for (let q = -tol; q <= tol; q++) { let c = 0; const i0 = d + q + p.s; for (let i = Math.max(0, -i0); i < p.w.length && i0 + i < a.length; i++) c += flat[i0 + i] * p.w[i]; c = Math.abs(c) / len; if (c > pk) { pk = c; pd = q; } }
      if (pk > need) { votes++; sum += pk; dd += pk * pd; dw += pk; }
    }
    if (votes >= Math.min(2, parts.length) && sum > top && (votes >= 2 || g > 9)) { top = sum; best = { at: (d + (dw ? dd / dw : 0)) / fs, votes, of: parts.length, score: sum }; }
  }
  return best;
}

const CHUNK = 340, SUNG = 80; // giây: một lượt dò gồm nhạc và giọng dài tối đa CHUNK (vừa bộ nhớ điện thoại), giọng thì lấy SUNG giây là đủ

/** Dò cả bài dài bằng nhiều lượt nối nhau. first: giây bắt đầu có tiếng hát trong giọng. */
export function searchOffset(beat: Float32Array, voice: Float32Array, sr: number, first: number, onProg?: (p: number) => void): Aligned | null {
  const skip = Math.max(0, Math.min(first - 1, voice.length / sr - SUNG)), v = voice.subarray(Math.round(skip * sr), Math.round((skip + SUNG) * sr)), dur = v.length / sr, step = CHUNK - 2 * dur; let best: Aligned | null = null;
  const total = beat.length / sr, start = Math.max(-30, -dur + 10); // giọng có thể vào trước nhạc một chút
  for (let s = start; s < total - 5; s += step) {
    const a = Math.max(0, Math.round(s * sr)), r = findOffset(beat.subarray(a, Math.round((s + step + dur) * sr)), v, sr, null);
    if (r && r.votes >= Math.max(Math.min(2, r.of), Math.ceil(r.of * 0.3)) && (!best || r.votes > best.votes || (r.votes === best.votes && r.score > best.score))) best = { ...r, at: r.at + a / sr };
    onProg?.((s + step - start) / (total - start));
  }
  return best && { ...best, at: best.at - skip };
}
