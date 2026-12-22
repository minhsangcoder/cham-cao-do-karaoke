// Cả quy trình So với ca sĩ: lấy giọng bạn, lấy giọng ca sĩ (3 cách), đo cao độ, căn thời gian và chấm từng nốt.
import { PitchCore } from '../../lib/pitchCore.js';
import { decodeFile, toWav } from '../../lib/audio';
import { compare, subtractKaraoke, type CompareResult } from './compare';
import { aiVocals, type Step } from '../../lib/separate';

export type Src = 'ai' | 'acapella' | 'minus';
export const SR = PitchCore.SR; // 22050
export const HOP = Math.round(SR / 2 * PitchCore.HOP) / (SR / 2);

export interface CompareInput { src: Src; orig: File; kar: File | null; mine: File; mineMixed: boolean; start: number | null; tol: number; keyFree: boolean }
export interface CompareOutput { res: CompareResult; singer: Float32Array; user: Float32Array; wav: string | null; offset: number }

const tick = () => new Promise(r => setTimeout(r, 0)); // nhường trình duyệt vẽ lại thanh tiến trình

export async function runCompare(x: CompareInput, step: Step): Promise<CompareOutput> {
  // 1. giọng bạn
  let user: Float32Array;
  if (x.mineMixed) {
    user = (await aiVocals(x.mine, null, null, (t, p) => step('Bản của bạn: ' + t.toLowerCase(), p))).voice;
  } else {
    step('Đọc âm thanh bản bạn hát', 0);
    user = await decodeFile(x.mine, SR, t => step(t, 0));
  }
  const userDur = user.length / SR;
  // 2. giọng ca sĩ
  let singer: Float32Array, offset = 0;
  if (x.src === 'acapella') {
    step('Đọc giọng ca sĩ', 0); singer = await decodeFile(x.orig, SR, t => step(t, 0));
  } else if (x.src === 'minus') {
    step('Đọc bài gốc và karaoke', 0);
    const [o, k] = await Promise.all([decodeFile(x.orig, SR, t => step(t, 0)), decodeFile(x.kar!, SR, t => step(t, 0))]);
    step('Trừ karaoke khỏi bài gốc', 0.5); await tick();
    singer = subtractKaraoke(o, k, SR);
  } else {
    const from = x.start == null ? null : Math.max(0, x.start - 3), to = x.start == null ? null : x.start + userDur + 3;
    const r = await aiVocals(x.orig, from, to, step); singer = r.voice; offset = r.offset;
  }
  // 3. đo cao độ, căn và chấm
  step('Đo cao độ giọng ca sĩ', 0);
  const s = (await PitchCore.pitchTrack(singer, p => step('Đo cao độ giọng ca sĩ', p))).midi;
  step('Đo cao độ giọng bạn', 0);
  const u = (await PitchCore.pitchTrack(user, p => step('Đo cao độ giọng bạn', p))).midi;
  step('Căn thời gian và so từng nốt', 0); await tick();
  const res = compare(s, u, HOP, { tol: x.tol, lag: x.start == null ? null : x.start - offset, keyFree: x.keyFree });
  if (!res.notes.length) throw new Error('Không tìm thấy đoạn trùng nhau giữa hai bản. Thử điền giây bắt đầu hát trên bản ca sĩ.');
  const wav = x.src === 'acapella' ? null : URL.createObjectURL(toWav(singer, SR));
  step('Xong', 1);
  return { res, singer: s, user: u, wav, offset }; // singer, user: đường cao độ (số MIDI theo khung HOP)
}
