// Gợi ý tông hợp giọng: dời bài lên/xuống bao nhiêu nửa cung để giai điệu nằm gọn trong quãng giọng của bạn.
import { NAMES, SOL } from './audio';

export interface Range { low: number; high: number }
export interface KeyFit {
  shift: number;      // số nửa cung nên dời (+ là nâng tông)
  fits: boolean;      // sau khi dời, cả bài nằm trong quãng của bạn (chừa 1 nửa cung mỗi đầu)
  tight: boolean;     // bài rộng hơn quãng của bạn, dời kiểu gì cũng có nốt khó
}

/** Quãng đo được là giới hạn; vùng thoải mái coi như chừa 2 nửa cung ở dưới, 3 ở trên. */
export function fitShift(song: Range, you: Range, songCenter = (song.low + song.high) / 2): KeyFit {
  const lo = you.low + 1, hi = you.high - 1, center = (you.low + 2 + you.high - 3) / 2;
  let best = 0, bc = Infinity;
  for (let s = -12; s <= 12; s++) {
    const over = Math.max(0, song.high + s - hi), under = Math.max(0, lo - (song.low + s));
    const c = 3 * (over + under) + 0.5 * Math.abs(songCenter + s - center) + 0.1 * Math.abs(s);
    if (c < bc) { bc = c; best = s; }
  }
  return { shift: best, fits: song.high + best <= hi && song.low + best >= lo, tight: song.high - song.low > hi - lo };
}

/** Tên tông sau khi dời: ví dụ "Fa thứ (Fm)". */
export function shiftedKey(tonic: number, minor: boolean, shift: number) {
  const t = (((tonic + shift) % 12) + 12) % 12;
  return `${SOL[t]} ${minor ? 'thứ' : 'trưởng'} (${NAMES[t]}${minor ? 'm' : ''})`;
}

/** Câu mô tả cách dời: "nâng 2 nửa cung", "giữ nguyên tông". */
export const shiftText = (s: number) => (s === 0 ? 'giữ nguyên tông' : `${s > 0 ? 'nâng' : 'hạ'} ${Math.abs(s)} nửa cung`);
