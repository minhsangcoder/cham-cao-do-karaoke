// Chuẩn bị bản ca sĩ cho Song ca: lấy giọng ca sĩ (AI tách hoặc file acapella), đo cao độ và đoán tông, chỉ trong đoạn sẽ hát.
import { PitchCore } from '../../lib/pitchCore.js';
import { decodeFile } from '../../lib/audio';
import { HOP, SR } from '../../lib/compare';
import { detectKeys, type Key } from '../../lib/key';
import { aiVocals, type Step } from '../../lib/separate';

export type Src = 'ai' | 'acapella';

export interface Prepared {
  singer: Float32Array;  // đường cao độ ca sĩ (số MIDI, NaN là không hát), khung 0 ứng với giây `start` của file
  start: number;         // giây bắt đầu đoạn hát trên file
  end: number;           // giây kết thúc đoạn hát
  key: Key | null;       // tông đoán từ giọng ca sĩ
  url: string;           // object URL của file để phát
}

/** Đoán tông từ một đường cao độ: đếm số khung rơi vào từng nốt Đô..Si. Ít quá thì trả về null. */
export function keyOfTrack(track: ArrayLike<number>, upTo = track.length): Key | null {
  const w = new Array(12).fill(0); let n = 0;
  for (let i = 0; i < upTo; i++) { const v = track[i]; if (!isNaN(v)) { w[((Math.round(v) % 12) + 12) % 12]++; n++; } }
  return n * HOP < 4 ? null : detectKeys(w)[0]; // cần ít nhất khoảng 4 giây có giọng
}

export async function prepare(src: Src, file: File, from: number | null, to: number | null, step: Step): Promise<Prepared> {
  let voice: Float32Array, start = Math.max(0, from ?? 0);
  if (src === 'ai') {
    const r = await aiVocals(file, from, to, step); voice = r.voice; start = r.offset;
  } else {
    step('Đọc giọng ca sĩ', 0);
    const all = await decodeFile(file, SR, t => step(t, 0));
    voice = all.slice(Math.floor(start * SR), to == null ? all.length : Math.ceil(to * SR));
  }
  if (voice.length < SR * 2) throw new Error('Đoạn hát quá ngắn. Kiểm tra lại giây bắt đầu và kết thúc.');
  step('Đo cao độ giọng ca sĩ', 0);
  const singer = (await PitchCore.pitchTrack(voice, (p: number) => step('Đo cao độ giọng ca sĩ', p))).midi as Float32Array;
  step('Xong', 1);
  return { singer, start, end: start + voice.length / SR, key: keyOfTrack(singer), url: URL.createObjectURL(file) };
}
