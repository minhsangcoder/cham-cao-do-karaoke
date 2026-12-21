// Thế bấm các hợp âm guitar dùng trong khóa (dây 6 → dây 1, null = không gảy). Ngón: 1 trỏ, 2 giữa, 3 áp út, 4 út.
import type { Chord } from '../types';

const _ = null;
export const HOP_AM = {
  Em: { name: 'Em', frets: [0, 2, 2, 0, 0, 0], fingers: [_, 2, 3, _, _, _] },
  E: { name: 'E', frets: [0, 2, 2, 1, 0, 0], fingers: [_, 2, 3, 1, _, _] },
  Am: { name: 'Am', frets: [_, 0, 2, 2, 1, 0], fingers: [_, _, 2, 3, 1, _] },
  A: { name: 'A', frets: [_, 0, 2, 2, 2, 0], fingers: [_, _, 1, 2, 3, _] },
  C: { name: 'C', frets: [_, 3, 2, 0, 1, 0], fingers: [_, 3, 2, _, 1, _] },
  G: { name: 'G', frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, _, _, _, 3] },
  D: { name: 'D', frets: [_, _, 0, 2, 3, 2], fingers: [_, _, _, 1, 3, 2] },
  Dm: { name: 'Dm', frets: [_, _, 0, 2, 3, 1], fingers: [_, _, _, 2, 3, 1] },
  E7: { name: 'E7', frets: [0, 2, 0, 1, 0, 0], fingers: [_, 2, _, 1, _, _] },
  A7: { name: 'A7', frets: [_, 0, 2, 0, 2, 0], fingers: [_, _, 2, _, 3, _] },
  G7: { name: 'G7', frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, _, _, _, 1] },
  B7: { name: 'B7', frets: [_, 2, 1, 2, 0, 2], fingers: [_, 2, 1, 3, _, 4] },
  Fmaj7: { name: 'Fmaj7 (F dễ)', frets: [_, _, 3, 2, 1, 0], fingers: [_, _, 3, 2, 1, _] },
  F: { name: 'F (chặn)', frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: 1 },
  Bm: { name: 'Bm (chặn)', frets: [_, 2, 4, 4, 3, 2], fingers: [_, 1, 3, 4, 2, 1], barre: 2 },
} satisfies Record<string, Chord>;
