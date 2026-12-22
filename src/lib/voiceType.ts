// Đoán loại giọng (nam cao, nam trung, nữ trầm...) từ các nốt đã hát hoặc từ quãng giọng đo được.
import { VOICE_TYPES, type VoiceType } from '../content/giong-hat';
import { noteName, solName } from './audio';

export interface VoiceGuess {
  best: VoiceType;
  other: VoiceType | null;   // loại gần nhất bên giới tính còn lại, nếu cũng khá khớp (vì giọng nam và nữ chồng nhau một khoảng)
  sure: boolean;             // false khi dữ liệu quá ít để đoán chắc
  low: number; high: number; // quãng đã dùng để đoán
  tessLow: number; tessHigh: number; // vùng hát nhiều nhất
}

// Nam cao phản không phân biệt được bằng cao độ (trùng nữ trầm), nên không đưa vào để đoán.
const CANDIDATES = VOICE_TYPES.filter(v => v.id !== 'countertenor');
const mid = (v: VoiceType) => (v.comfLow + v.comfHigh) / 2;

/** Phân vị theo thời lượng: q = 0..1. */
function pct(notes: { midi: number; dur: number }[], q: number) {
  const s = [...notes].sort((a, b) => a.midi - b.midi), tot = s.reduce((t, n) => t + n.dur, 0);
  let acc = 0;
  for (const n of s) { acc += n.dur; if (acc >= q * tot) return n.midi; }
  return s[s.length - 1]?.midi ?? 60;
}

export type Gender = 'nam' | 'nu' | null;

function pick(score: (v: VoiceType) => number, gender: Gender = null) {
  const ranked = CANDIDATES.filter(v => !gender || v.gender === gender).map(v => ({ v, s: score(v) })).sort((a, b) => a.s - b.s);
  const best = ranked[0], alt = ranked.find(r => r.v.gender !== best.v.gender);
  return { best: best.v, other: alt && alt.s - best.s <= 4 ? alt.v : null };
}

/** Từ các nốt trong một bài hát (giọng mộc hoặc ca sĩ): dựa vào vùng hát nhiều nhất, phạt nếu nốt vượt quãng của loại giọng. */
export function guessFromNotes(notes: { t0: number; t1: number; midi: number }[], gender: Gender = null): VoiceGuess | null {
  if (notes.length < 8) return null;
  const ns = notes.map(n => ({ midi: n.midi, dur: n.t1 - n.t0 }));
  const low = pct(ns, 0.03), high = pct(ns, 0.97), tessLow = pct(ns, 0.2), tessHigh = pct(ns, 0.8), c = (tessLow + tessHigh) / 2;
  const r = pick(v => Math.abs(c - mid(v)) + 0.6 * Math.max(0, v.low - low) + 0.6 * Math.max(0, high - v.high), gender);
  return { ...r, sure: high - low >= 10 && notes.length >= 20, low, high, tessLow, tessHigh };
}

/** Từ quãng đo được (nốt thấp nhất và cao nhất hát được): so hai đầu quãng với từng loại giọng. */
export function guessFromRange(low: number, high: number): VoiceGuess {
  const r = pick(v => Math.abs(low - v.low) + Math.abs(high - v.high));
  return { ...r, sure: high - low >= 14, low, high, tessLow: low + 2, tessHigh: high - 4 };
}

const nm = (m: number) => `${noteName(m)} (${solName(m)})`;

/** Các câu nhận xét chi tiết về quãng đã hát so với loại giọng đoán được. */
export function voiceTypeLines(g: VoiceGuess, you: string): string[] {
  const v = g.best, out: string[] = [];
  out.push(`${you} hát nhiều nhất ở vùng ${nm(g.tessLow)} đến ${nm(g.tessHigh)}; vùng thoải mái của ${v.name.toLowerCase()} là ${nm(v.comfLow)} đến ${nm(v.comfHigh)}.`);
  if (g.high > v.comfHigh) out.push(`Nốt cao nhất ${nm(g.high)} cao hơn vùng thoải mái ${g.high - v.comfHigh} nửa cung: đoạn này cần kỹ thuật (giọng pha, đủ hơi), hát lâu dễ mệt.`);
  else out.push(`Nốt cao nhất ${nm(g.high)} vẫn nằm trong vùng thoải mái, chưa phải gồng.`);
  if (g.low < v.comfLow) out.push(`Nốt thấp nhất ${nm(g.low)} dưới vùng thoải mái ${v.comfLow - g.low} nửa cung: chỗ này dễ bị nhỏ tiếng, thiếu lực.`);
  if (!g.sure) out.push(`Bài này chỉ dùng quãng ${g.high - g.low} nửa cung nên đoán loại giọng chưa chắc. Đo quãng giọng (thấp nhất đến cao nhất bạn hát được) sẽ chính xác hơn.`);
  return out;
}


/** Các loại giọng có nốt `m` nằm trong quãng thường gặp; comf = nằm trong vùng thoải mái. */
export function typesAt(m: number, gender: Gender = null) {
  return VOICE_TYPES.filter(v => (!gender || v.gender === gender) && m >= v.low && m <= v.high).map(v => ({ v, comf: m >= v.comfLow && m <= v.comfHigh }));
}
