// Phần hợp âm dùng riêng ở Phân tích bài hát: vòng hợp âm lặp nhiều và cách xếp nốt để đàn thử. Phần dò hợp âm nằm ở lib/nghe.
import type { Chord } from '../../lib/nghe/chords';
import { chordName } from '../../lib/nghe/simple';

export type { Chord } from '../../lib/nghe/chords';
export { chordName, detectChords } from '../../lib/nghe/simple';

/** Tên hợp âm ba nốt: bỏ phần thêm (7, maj7, 6...) vì cùng một vòng hợp âm, lần sau người chơi hay thêm bớt nốt. */
export const triadName = (c: Chord) => (c.q == null || /^(dim|aug|sus)/.test(c.q) ? c.name : chordName(c.root, c.minor));

/** Vòng hợp âm hay gặp nhất (chuỗi 4 hợp âm liên tiếp lặp lại nhiều nhất). */
export function mainProgression(chords: Chord[]): string[] {
  const names = chords.map(c => triadName(c)).filter((n, i, l) => n !== l[i - 1]), count = new Map<string, number>();
  for (let i = 0; i + 4 <= names.length; i++) {
    const seq = names.slice(i, i + 4); if (new Set(seq).size < 3) continue;
    const k = seq.join(' – '); count.set(k, (count.get(k) || 0) + 1);
  }
  const top = [...count.entries()].sort((a, b) => b[1] - a[1])[0];
  return top && top[1] >= 2 ? top[0].split(' – ') : [];
}

/** Nốt MIDI để đàn hợp âm: gốc ở quãng tám 3, hai nốt kia xếp lên trên. */
export function voicing(c: Chord) {
  const root = 48 + c.root;
  return c.notes.map(n => { let m = 48 + n; while (m < root) m += 12; return m; });
}
