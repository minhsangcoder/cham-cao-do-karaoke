// Cài đặt một buổi luyện thanh và các giá trị suy ra từ đó (mẫu, nốt bắt đầu, số lượt, tốc độ...).
import { lyricFor, SYLLABLES, VOCALISES, type Vocalise } from '../../content/vocalises';
import { maxReps } from './score';

export interface VocalSettings {
  vid: string;          // id mẫu luyện thanh
  syl: string;          // id âm để hát, rỗng = âm mặc định của mẫu
  root: number;         // nốt bắt đầu người dùng chọn (MIDI)
  reps: number;         // số lượt
  speed: number;        // hệ số tốc độ
  descend: boolean;     // lên xong thì đi xuống lại
  adapt: boolean;       // tự điều chỉnh hướng theo nốt trượt
  streak: number;       // số nốt trượt liên tiếp để đổi hướng
  accompany: boolean;   // đàn hát cùng
  anyOct: boolean;      // chấp nhận khác quãng tám
  tol: number;          // độ khắt khe (cent)
}

export const defaultSettings = (lo: number): VocalSettings => ({
  vid: VOCALISES[0].id, syl: '', root: lo, reps: 5, speed: 1, descend: false, adapt: false, streak: 2, accompany: true, anyOct: true, tol: 50,
});

/** Mọi thứ một buổi luyện cần, đã tính sẵn từ cài đặt và tầm giọng. */
export interface VocalConfig extends VocalSettings {
  v: Vocalise; lo: number; hi: number; lyrics: string[]; sylId: string; maxR: number; nReps: number; bpm: number;
}

export function derive(s: VocalSettings, range: string): VocalConfig {
  const v = VOCALISES.find(x => x.id === s.vid)!;
  const [lo, hi] = range.split(',').map(Number);
  const root = Math.min(Math.max(s.root, lo), Math.max(lo, hi - 7));
  const syl = SYLLABLES.find(x => x.id === (s.syl || v.syllable)) ?? SYLLABLES[0];
  const maxR = maxReps(v, root, hi);
  return { ...s, root, v, lo, hi, lyrics: lyricFor(v, syl), sylId: syl.id, maxR, nReps: Math.min(s.reps, maxR), bpm: Math.round(v.bpm * s.speed) };
}
