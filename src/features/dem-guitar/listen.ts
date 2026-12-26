// Nghe một bài để lấy nhịp, tông và hợp âm. Mọi lời gọi sang phần phân tích nằm ở file này, để sau đổi cách nghe chỉ sửa một chỗ.
import { decodeFile } from '../../lib/audio';
import { detectKeys } from '../../lib/key';
import { spectra } from '../../lib/spectrum';
import { detectTempo, type Tempo } from '../../lib/tempo';
import { detectChords } from '../phan-tich/chords';
import type { Heard } from './chart';

const SR = 22050;
export type Step = (text: string, p: number) => void;

/** Trả về kết quả nghe và tiếng của bài (mono) để cất lại nếu file là video. */
export async function listen(file: File, step: Step): Promise<{ heard: Heard; x: Float32Array }> {
  step('Đọc âm thanh', 0);
  const x = await decodeFile(file, SR, t => step(t, 0)), dur = x.length / SR;
  if (dur < 10) throw new Error('File quá ngắn, cần ít nhất 10 giây.');
  if (dur > 12 * 60) throw new Error('File quá dài, hãy dùng file dưới 12 phút.');
  const sp = await spectra(x, SR, p => step('Nghe nhịp và hợp âm', p));
  const tempo: Tempo & { downbeats?: number[]; meter?: number } = detectTempo(sp.onset, sp.onsetHop);
  if (tempo.beats.length < 8) throw new Error('Không nghe ra nhịp trong file này. Thử bài khác có nhạc đệm rõ.');
  const sum = new Array<number>(12).fill(0); for (const c of sp.chroma) for (let k = 0; k < 12; k++) sum[k] += c[k];
  const key = detectKeys(sum)[0], chords = detectChords(sp.chroma, sp.bass, sp.chromaHop, tempo.beats, key, dur);
  if (!chords.length) throw new Error('Không nghe ra hợp âm trong file này.');
  return { x, heard: { dur, key: key.name, bpm: tempo.bpm, beats: tempo.beats, chords, downbeats: tempo.downbeats, meter: tempo.meter, triplet: isTriplet(sp.onset, sp.onsetHop, tempo.beats) } };
}

/** Giữa hai phách, tiếng nhạc rơi vào chỗ chia ba nhiều hơn chỗ chia đôi thì bài thuộc loại chia ba (slow rock, swing). */
function isTriplet(onset: Float32Array, hop: number, beats: number[]): boolean {
  const at = (t: number) => { const i = Math.round(t / hop); return Math.max(onset[i - 1] ?? 0, onset[i] ?? 0, onset[i + 1] ?? 0); };
  let third = 0, half = 0;
  for (let i = 0; i + 1 < beats.length; i++) { const a = beats[i], d = beats[i + 1] - a; third += at(a + d * 2 / 3); half += Math.max(at(a + d / 2), at(a + d * 3 / 4)); }
  return third > half * 1.15;
}
