// Dò tốc độ của một file dài: ước lượng trước (lib/tempo.ts), rồi dò thật mịn vì chỉ lệch 0,3 BPM là một phút sau đã trật nhịp.
import { spectra } from '../../../lib/spectrum.ts';
import { detectTempo } from '../../../lib/tempo.ts';

/** onset: đường bật tiếng, hop: giây mỗi khung. first: giây của phách đầu tiên. */
export function fineTempo(onset: Float32Array, hop: number): { bpm: number; first: number } {
  const rough = detectTempo(onset, hop).bpm; let best = -1, bpm = rough, first = 0;
  for (let b = rough - 1.5; b <= rough + 1.5; b += 0.02) { const L = 60 / b / hop; for (let ph = 0; ph < L; ph++) { let s = 0, k = 0; for (let t = ph; t < onset.length - 1; t += L, k++) { const i = t | 0, f = t - i; s += onset[i] * (1 - f) + onset[i + 1] * f; } if (s / k > best) { best = s / k; bpm = b; first = ph * hop; } } }
  return { bpm: Math.round(bpm * 100) / 100, first };
}
/** Nghe nhiều nhất hai phút đầu của phần giữ lại. */
export async function findTempo(b: AudioBuffer, from: number, to: number) {
  const SR = 22050, sec = Math.min(120, to - from), c = new OfflineAudioContext(1, Math.ceil(sec * SR), SR), src = c.createBufferSource(); src.buffer = b; src.connect(c.destination); src.start(0, from, sec);
  const sp = await spectra((await c.startRendering()).getChannelData(0), SR), r = fineTempo(sp.onset, sp.onsetHop); return { bpm: r.bpm, first: r.first + 512 / SR }; // mỗi khung nghe 1024 mẫu, tính giờ theo giữa khung
}
