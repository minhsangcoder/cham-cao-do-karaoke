// Nhiều tiếng nối nhau từ một tiếng gốc: chuỗi combo cao dần và nhạc ngắn (qua màn, thua...).
// Tiếng gốc đóng vai "nhạc cụ": đổi cao độ của nó để chơi từng nốt rồi trộn lại.
import { PARAMS, clamp, type SfxParams } from './params';
import { renderSfx } from './synth';

const FREQ = PARAMS.find(s => s.key === 'freq')!;
const PENTATONIC = [0, 2, 4, 7, 9];   // gam ngũ cung: nốt nào đi với nhau cũng thuận tai

/** Nâng tiếng lên (hoặc hạ xuống) một số nửa cung. */
export function transpose(p: SfxParams, semitones: number): SfxParams {
  return { ...p, freq: clamp(p.freq * Math.pow(2, semitones / 12), FREQ) };
}

/** Bậc thứ i của chuỗi combo, tính bằng nửa cung: 0, 2, 4, 7, 9, 12, 14... */
export const comboStep = (i: number) => 12 * Math.floor(i / 5) + PENTATONIC[i % 5];

/** n tiếng combo, mỗi tiếng cao hơn tiếng trước một bậc ngũ cung. */
export function renderCombo(p: SfxParams, n: number, sr: number): Float32Array[] {
  return Array.from({ length: n }, (_, i) => renderSfx(transpose(p, comboStep(i)), sr));
}

/** Một nốt trong nhạc ngắn: [nửa cung so với tiếng gốc, lúc bắt đầu (phách), độ dài giữ (lần so với gốc)]. */
type Note = [semitones: number, beat: number, hold?: number];
export interface Jingle { id: string; label: string; beat: number; notes: Note[] }

export const JINGLES: Jingle[] = [
  { id: 'qua-man', label: 'Qua màn', beat: 0.12, notes: [[0, 0], [4, 1], [7, 2], [12, 3, 4]] },
  { id: 'sao', label: 'Được sao / điểm cao', beat: 0.08, notes: [[0, 0], [4, 1], [7, 2], [12, 3], [16, 4], [19, 5, 4]] },
  { id: 'hoan-hao', label: 'Hoàn hảo', beat: 0.1, notes: [[0, 0], [7, 1], [12, 2], [7, 3], [12, 4], [16, 5, 5]] },
  { id: 'mo-khoa', label: 'Mở khóa màn mới', beat: 0.14, notes: [[0, 0], [12, 1, 3]] },
  { id: 'thua', label: 'Thua màn', beat: 0.18, notes: [[7, 0], [6, 1], [5, 2], [4, 3, 5]] },
];

/** Trộn các nốt thành một tiếng. Nếu chồng lên nhau quá to thì giảm cả bài cho khỏi rè. */
export function renderJingle(p: SfxParams, j: Jingle, sr: number): Float32Array {
  const parts = j.notes.map(([semi, beat, hold = 1]) => ({
    at: Math.round(beat * j.beat * sr),
    x: renderSfx({ ...transpose(p, semi), hold: p.hold * hold + (hold > 1 ? 0.05 * hold : 0) }, sr),
  }));
  const out = new Float32Array(Math.max(...parts.map(q => q.at + q.x.length)));
  for (const { at, x } of parts) for (let i = 0; i < x.length; i++) out[at + i] += x[i];
  let peak = 0; for (const v of out) peak = Math.max(peak, Math.abs(v));
  if (peak > 1) for (let i = 0; i < out.length; i++) out[i] /= peak;
  return out;
}
