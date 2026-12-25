// Hợp âm: đọc và viết tên, tính các nốt, xếp thế bấm sao cho tay chuyển ít nhất giữa hai hợp âm.
import type { Chord } from './song.ts';

const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], FLATS: Record<string, number> = { Db: 1, Eb: 3, Gb: 6, Ab: 8, Bb: 10 };
export const mod = (n: number) => ((n % 12) + 12) % 12;

/** Các nốt của từng loại hợp âm (nửa cung từ gốc) và cách đọc. */
export const QUALITY: Record<string, { notes: number[]; name: string }> = {
  '': { notes: [0, 4, 7], name: 'Trưởng' }, m: { notes: [0, 3, 7], name: 'Thứ' }, '7': { notes: [0, 4, 7, 10], name: 'Bảy' }, maj7: { notes: [0, 4, 7, 11], name: 'Trưởng bảy' }, m7: { notes: [0, 3, 7, 10], name: 'Thứ bảy' },
  sus2: { notes: [0, 2, 7], name: 'Treo 2' }, sus4: { notes: [0, 5, 7], name: 'Treo 4' }, add9: { notes: [0, 4, 7, 14], name: 'Thêm 9' }, '6': { notes: [0, 4, 7, 9], name: 'Sáu' },
  maj9: { notes: [0, 4, 7, 11, 14], name: 'Trưởng chín' }, m9: { notes: [0, 3, 7, 10, 14], name: 'Thứ chín' }, '9': { notes: [0, 4, 7, 10, 14], name: 'Chín' },
  dim: { notes: [0, 3, 6], name: 'Giảm' }, m7b5: { notes: [0, 3, 6, 10], name: 'Nửa giảm' }, aug: { notes: [0, 4, 8], name: 'Tăng' }, '5': { notes: [0, 7], name: 'Quãng năm' },
};

const pitch = (s: string) => FLATS[s] ?? NAMES.indexOf(s);
/** Đọc "Am7", "F#m", "G/B" thành hợp âm tính từ chủ âm `key`. Không hiểu thì trả null. */
export function parseChord(text: string, key = 0): Chord | null {
  const m = /^([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?$/.exec(text.trim()); if (!m || !(m[2] in QUALITY)) return null;
  const r = pitch(m[1]), b = m[3] ? pitch(m[3]) : null; if (r < 0 || b === -1) return null;
  return { r: mod(r - key), q: m[2], ...(b == null ? {} : { b: mod(b - key) }) };
}
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
/** Tên 12 nốt hợp với tông: tông có dấu giáng (Fa trưởng, Rê thứ...) thì viết Bb, tông khác viết A#. */
export const namesIn = (key: number, minor: boolean) => ([1, 3, 5, 8, 10].includes(mod(key + (minor ? 3 : 0))) ? FLAT : NAMES);
export const chordName = (c: Chord, key: number, minor: boolean) => { const n = namesIn(key, minor); return n[mod(c.r + key)] + c.q + (c.b == null ? '' : '/' + n[mod(c.b + key)]); };

const ROMAN = ['I', '♭II', 'II', '♭III', 'III', 'IV', '♯IV', 'V', '♭VI', 'VI', '♭VII', 'VII'];
/** Bậc La Mã: chữ thường là hợp âm thứ hoặc giảm. */
export function roman(c: Chord, minor: boolean) {
  const n = minor && [3, 8, 10].includes(c.r) ? { 3: 'III', 8: 'VI', 10: 'VII' }[c.r as 3 | 8 | 10] : ROMAN[c.r]; const low = QUALITY[c.q].notes.includes(3);
  return (low ? n.toLowerCase() : n) + (c.q === 'dim' || c.q === 'm7b5' ? '°' : '');
}

/** Bảy hợp âm có sẵn trong tông (đi đâu cũng thuận tai). */
export const inKey = (minor: boolean): Chord[] => (minor
  ? [[0, 'm'], [3, ''], [5, 'm'], [7, 'm'], [7, ''], [8, ''], [10, '']] : [[0, ''], [2, 'm'], [4, 'm'], [5, ''], [7, ''], [9, 'm'], [11, 'dim']]).map(([r, q]) => ({ r: r as number, q: q as string }));

/** Tên nốt (0..11) của hợp âm trong tông `key`. */
export const tones = (c: Chord, key: number) => QUALITY[c.q].notes.map(n => mod(n + c.r + key));
export const bassOf = (c: Chord, key: number) => mod((c.b ?? c.r) + key);
/** Nốt gần `m` nhất có tên thuộc `pcs`. */
export function nearest(m: number, pcs: number[]) { for (let d = 0; d < 7; d++) for (const x of [m - d, m + d]) if (pcs.includes(mod(x))) return x; return m; }

/** Xếp hợp âm quanh nốt `mid`, chọn thế đảo gần thế trước nhất để nghe liền mạch. */
export function voicing(c: Chord, key: number, mid = 62, prev: number[] | null = null): number[] {
  const pcs = [...new Set(tones(c, key))].slice(0, 5), use = pcs.length > 4 ? pcs.slice(1) : pcs; // hợp âm 5 nốt: để nốt gốc cho bass
  let best: number[] = [], low = Infinity;
  for (let inv = 0; inv < use.length; inv++) for (const oct of [-12, 0, 12]) {
    const out: number[] = []; let last = mid - 7 + oct;
    for (let i = 0; i < use.length; i++) { let n = last + (i ? 1 : 0); while (mod(n) !== use[(inv + i) % use.length]) n++; out.push(n); last = n; }
    const mean = out.reduce((a, b) => a + b, 0) / out.length, move = prev ? out.reduce((a, n) => a + Math.min(...prev.map(p => Math.abs(p - n))), 0) + Math.abs(out.at(-1)! - prev.at(-1)!) : 0;
    const cost = Math.abs(mean - mid) * 1.2 + move + (out.some((n, i) => i && n - out[i - 1] === 1) ? 1.5 : 0); if (cost < low) { low = cost; best = out; }
  }
  return best;
}

/** Thế quạt guitar: nốt trầm rồi xếp dần lên, 5 đến 6 nốt như bấm trên cần đàn. */
export function strumNotes(c: Chord, key: number): number[] {
  const pcs = tones(c, key), root = bassOf(c, key); let low = 40; while (mod(low) !== root) low++;
  const out = [low]; let n = low + 5; while (out.length < 6 && n <= 71) { if (pcs.includes(mod(n))) { out.push(n); n += 3; } else n++; }
  return out;
}
