// Việc nhỏ với âm thanh trên trang: đọc file, đổi tần số lấy mẫu, gộp mono, hình sóng thu gọn, chọn đoạn mẫu, ghi WAV.
import { decodeAudio } from '../../lib/decode';
import type { Take } from '../../lib/takes';
import { HOP } from './dsp/pitch.ts';
import type { VNote } from './dsp/segment.ts';

export const SR = 48000; // mọi thứ trong Phòng thu chạy ở 48 kHz, chuẩn của video

export const channels = (b: AudioBuffer): [Float32Array, Float32Array] => [b.getChannelData(0), b.getChannelData(b.numberOfChannels > 1 ? 1 : 0)];
export function mono(b: AudioBuffer): Float32Array {
  if (b.numberOfChannels === 1) return b.getChannelData(0).slice();
  const [l, r] = channels(b), o = new Float32Array(l.length); for (let i = 0; i < o.length; i++) o[i] = 0.5 * (l[i] + r[i]); return o;
}
export function toBuffer(...chs: Float32Array[]): AudioBuffer {
  const b = new AudioBuffer({ length: Math.max(1, chs[0].length), numberOfChannels: chs.length, sampleRate: SR }); chs.forEach((c, i) => b.copyToChannel(c as Float32Array<ArrayBuffer>, i)); return b;
}
export async function resample(x: Float32Array, sr: number, to = SR): Promise<Float32Array> {
  if (sr === to || !x.length) return x;
  const c = new OfflineAudioContext(1, Math.ceil(x.length * to / sr), to), s = c.createBufferSource(), b = c.createBuffer(1, x.length, sr);
  b.copyToChannel(x as Float32Array<ArrayBuffer>, 0); s.buffer = b; s.connect(c.destination); s.start(); return (await c.startRendering()).getChannelData(0);
}
export const readFile = (f: File, onStep: (t: string) => void) => decodeAudio(f, SR, 2, onStep);

/** File có hình hay không. File .webm chỉ có tiếng cũng mang nhãn video nên phải mở ra xem. */
export function hasPicture(f: File): Promise<boolean> {
  if (!f.type.startsWith('video/')) return Promise.resolve(false); if (f.type !== 'video/webm') return Promise.resolve(true);
  return new Promise(ok => { const v = document.createElement('video'), url = URL.createObjectURL(f), end = (r: boolean) => { URL.revokeObjectURL(url); ok(r); }; v.preload = 'metadata'; v.onloadedmetadata = () => end(v.videoWidth > 0); v.onerror = () => end(false); v.src = url; });
}

/** Đỉnh sóng của n đoạn đều nhau, để vẽ hình sóng cả bài. */
export function peaks(x: Float32Array, n = 1600): Float32Array {
  const o = new Float32Array(n), k = x.length / n; let top = 1e-6;
  for (let i = 0; i < n; i++) { let p = 0; for (let j = Math.floor(i * k); j < Math.floor((i + 1) * k); j += 3) { const a = Math.abs(x[j]); if (a > p) p = a; } o[i] = p; if (p > top) top = p; }
  for (let i = 0; i < n; i++) o[i] /= top; return o;
}

/** Tối đa 6 đoạn 3 giây hát nhiều nhất, rải đều cả bài (số mẫu bắt đầu trong giọng), để cân độ to cho nhanh mà vẫn đúng. */
export function pickWindows(notes: VNote[], len: number, max = 6): number[] {
  const W = 3 * SR, slots = Math.max(1, Math.floor(len / W)), n = Math.min(max, slots), sung = new Float32Array(slots);
  for (const v of notes) sung[Math.min(slots - 1, Math.floor(v.a * HOP / 3))] += v.weight;
  return Array.from({ length: n }, (_, i) => { let b = Math.floor(i * slots / n); for (let k = b; k < Math.floor((i + 1) * slots / n); k++) if (sung[k] > sung[b]) b = k; return b * W; });
}

/** Đoạn [from, from + n) của x, thiếu thì thêm im lặng. */
export function slice(x: Float32Array, from: number, n: number): Float32Array {
  const o = new Float32Array(n), a = Math.max(0, from); if (a < x.length && from + n > a) o.set(x.subarray(a, Math.min(x.length, from + n)), a - from); return o;
}

const FROM: Record<string, string> = { 'phong-thu': 'Phòng thu', 'luyen-thanh': 'Luyện thanh', 'hat-theo-not': 'Hát theo nốt', giong: 'Giọng của bạn', 'song-ca': 'Song ca' };
/** Bản ghi trong kho thành một file có tên dễ hiểu. */
export const takeFile = (t: Take) => new File([t.blob], `${FROM[t.from] ?? 'Bản ghi'} ${new Date(t.t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' })}`, { type: t.blob.type });
