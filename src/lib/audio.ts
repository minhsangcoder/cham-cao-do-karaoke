// Âm thanh dùng chung: tiếng đàn (piano thật, chưa tải xong thì tiếng tổng hợp) và đo cao độ thời gian thực từ micro.
import { decodeAudio } from './decode';
import { playPiano } from './piano';

export const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const SOL = ['Đô', 'Đô#', 'Rê', 'Rê#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
export const pc = (m: number) => ((m % 12) + 12) % 12;
export const noteName = (m: number) => NAMES[pc(m)] + (Math.floor(m / 12) - 1);
export const solName = (m: number) => SOL[pc(m)];
export const isBlack = (m: number) => [1, 3, 6, 8, 10].includes(pc(m));
export const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

let ctx: AudioContext | null = null;
let wave: PeriodicWave | null = null;
export function audioCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** Đường âm riêng, ngắt được để dừng các nốt đã hẹn giờ. */
export function newBus(): GainNode {
  const c = audioCtx(), g = c.createGain(); g.connect(c.destination); return g;
}

/** Phát một nốt đàn (số MIDI, 60 = Đô giữa C4). when: giây trễ so với bây giờ. */
export function playNote(m: number, when = 0, dur = 1.6, dest?: AudioNode, vol = 0.4) {
  const c = audioCtx(), t = c.currentTime + when;
  if (playPiano(c, m, t, dur, vol, dest ?? c.destination)) return;
  if (!wave) {
    const amp = [0, 1, 0.55, 0.32, 0.22, 0.13, 0.08, 0.05, 0.03];
    wave = c.createPeriodicWave(new Float32Array(amp.length), new Float32Array(amp));
  }
  const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
  o.setPeriodicWave(wave); o.frequency.value = hz(m);
  f.type = 'lowpass';
  f.frequency.setValueAtTime(hz(m) * 8, t); f.frequency.exponentialRampToValueAtTime(hz(m) * 2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(vol * 0.28, t + Math.min(0.35, dur * 0.5)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(dest ?? c.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

/** Phát nhiều nốt: mỗi phần tử là một nốt hoặc một hợp âm (mảng nốt), cách nhau gap giây. */
export function playSeq(seq: (number | number[])[], gap = 0.55) {
  seq.forEach((x, i) => (Array.isArray(x) ? x : [x]).forEach(m => playNote(m, i * gap, Array.isArray(x) ? 2 : 1.2)));
}

/** YIN trên một khung âm thanh. Trả về số MIDI (có phần lẻ) hoặc null nếu không có giọng. */
export function yin(buf: Float32Array, sr: number): number | null {
  const W = 1024, maxT = Math.min(buf.length - W - 1, Math.floor(sr / 75)), minT = Math.floor(sr / 1100);
  let e = 0;
  for (let j = 0; j < W; j++) e += buf[j] * buf[j];
  if (Math.sqrt(e / W) < 0.012) return null;
  const d = new Float32Array(maxT + 1); let run = 0; d[0] = 1;
  for (let t = 1; t <= maxT; t++) {
    let s = 0;
    for (let j = 0; j < W; j++) { const v = buf[j] - buf[j + t]; s += v * v; }
    run += s; d[t] = run ? s * t / run : 1;
  }
  let best = -1;
  for (let t = minT; t < maxT; t++) if (d[t] < 0.12) { while (t + 1 < maxT && d[t + 1] < d[t]) t++; best = t; break; }
  if (best < 0) return null;
  const a = d[best - 1], b = d[best], c = d[best + 1], den = a - 2 * b + c;
  return 69 + 12 * Math.log2(sr / (best + (den ? 0.5 * (a - c) / den : 0)) / 440);
}

/** Đọc file video/âm thanh thành mảng mono ở tần số sr. */
export async function decodeFile(file: File, sr: number, onStep?: (t: string) => void): Promise<Float32Array> {
  const ab = await decodeAudio(file, sr, 1, onStep);
  const out = new Float32Array(ab.length);
  for (let c = 0; c < ab.numberOfChannels; c++) { const d = ab.getChannelData(c); for (let i = 0; i < ab.length; i++) out[i] += d[i] / ab.numberOfChannels; }
  return out;
}

/** Đọc file thành hai kênh trái/phải ở tần số lấy mẫu sr (dùng cho tách giọng, cần 44100 Hz stereo). */
export async function decodeStereo(file: File, sr: number, onStep?: (t: string) => void): Promise<[Float32Array, Float32Array]> {
  const ab = await decodeAudio(file, sr, 2, onStep);
  const l = ab.getChannelData(0).slice(), r = ab.numberOfChannels > 1 ? ab.getChannelData(1).slice() : l.slice();
  return [l, r];
}

/** Hạ mẫu đơn giản theo hệ số nguyên (lọc trung bình) để đưa 44100 về 22050 Hz. */
export function downsample(x: Float32Array, k: number): Float32Array {
  const o = new Float32Array(Math.floor(x.length / k));
  for (let i = 0; i < o.length; i++) { let s = 0; for (let j = 0; j < k; j++) s += x[i * k + j]; o[i] = s / k; }
  return o;
}

/** Ghi mảng mono thành file WAV 16-bit để nghe lại. */
export function toWav(x: Float32Array, sr: number): Blob {
  const n = x.length, b = new DataView(new ArrayBuffer(44 + n * 2));
  const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) b.setUint8(o + i, s.charCodeAt(i)); };
  let peak = 0; for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(x[i]));
  const g = peak > 0 ? 0.9 / peak : 1;
  w(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, sr, true); b.setUint32(28, sr * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(x[i] * g * 32767))), true);
  return new Blob([b.buffer], { type: 'audio/wav' });
}
