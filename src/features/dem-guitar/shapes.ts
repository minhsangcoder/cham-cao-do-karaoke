// Thế bấm guitar cho mọi hợp âm: ưu tiên thế có dây buông, không có thì dời thế chặn dạng E hoặc A. Kèm gợi ý kẹp capo.
import { DAY } from '../../content/nhac-cu/tao.ts';
import { HOP_AM } from '../../content/nhac-cu/guitar/hop-am.ts';
import type { Chord } from '../../content/nhac-cu/types.ts';
import { mod, parseChord } from '../phoi-nhac/chords.ts';

type Frets = (number | null)[];
const f = (s: string): Frets => [...s].map(c => (c === 'x' ? null : +c));
/** Các thế có dây buông, ngoài những thế đã có trong khóa Guitar. */
const OPEN: Record<string, [string, string?]> = {
  Am7: ['x02010', 'x-2-1-'], Em7: ['022030', '-12-4-'], Dm7: ['xx0211', 'xx-211'], D7: ['xx0212', 'xx-213'], C7: ['x32310', 'x3241-'], Cmaj7: ['x32000', 'x32---'], Gmaj7: ['320002', '31---2'],
  Dmaj7: ['xx0222', 'xx-123'], Amaj7: ['x02120', 'x-213-'], Dsus4: ['xx0233', 'xx-134'], Dsus2: ['xx0230', 'xx-13-'], Asus4: ['x02230', 'x-124-'], Asus2: ['x02200', 'x-12--'], Esus4: ['022200', '-234--'],
};
/** Thế chặn dời được dọc cần đàn: [thế, ngón]. e: gốc ở dây 6, a: gốc ở dây 5. */
const E_SHAPE: Record<string, [string, string?]> = { '': ['022100', '134211'], m: ['022000', '134111'], '7': ['020100', '131211'], m7: ['020000', '131111'], sus4: ['022200', '123411'], '5': ['022xxx', '134xxx'] };
const A_SHAPE: Record<string, [string, string?]> = { '': ['x02220', 'x12341'], m: ['x02210', 'x13421'], '7': ['x02020', 'x13141'], m7: ['x02010', 'x13121'], maj7: ['x02120', 'x13241'], sus4: ['x02230', 'x12341'], sus2: ['x02200', 'x13411'], dim: ['x0121x', 'x1243x'], m7b5: ['x0101x', 'x1324x'], aug: ['x0322x', 'x1423x'], '5': ['x022xx', 'x134xx'] };
/** Hợp âm màu thì đệm bằng hợp âm gốc của nó, dễ bấm mà vẫn thuận tai. */
const SIMPLE: Record<string, string> = { '6': '', add9: '', '9': '7', maj9: 'maj7', m9: 'm7' };
const MAJOR = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'], MINOR = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];

/** Tên hợp âm sau khi dời `by` nửa cung, bỏ nốt trầm riêng. Tên không đọc được thì giữ nguyên. */
export function shiftName(name: string, by = 0): string {
  const c = parseChord(name); if (!c) return name;
  return (c.q.startsWith('m') && !c.q.startsWith('maj') || c.q === 'dim' ? MINOR : MAJOR)[mod(c.r + by)] + c.q;
}
export const readable = (name: string) => parseChord(name) !== null;

const fingers = (s?: string) => (s ? [...s].map(c => (/\d/.test(c) ? +c : null)) : undefined);
export function shapeOf(name: string): Chord | null {
  const c = parseChord(name); if (!c) return null;
  const q = SIMPLE[c.q] ?? c.q, plain = shiftName(MAJOR[c.r] + q), label = shiftName(name);
  const known = (HOP_AM as Record<string, Chord>)[plain]; if (known) return { ...known, name: label };
  const open = OPEN[plain]; if (open) return { name: label, frets: f(open[0]), fingers: fingers(open[1]) };
  const at6 = mod(c.r - 4), at5 = mod(c.r - 9), e = E_SHAPE[q], a = A_SHAPE[q], useE = e && (!a || at6 <= at5), [s, fg] = (useE ? e : a)!, at = useE ? at6 : at5;
  const frets = f(s).map(x => (x == null ? null : x + at)), full = !s.endsWith('x');
  return { name: label, frets, fingers: at || fg === undefined ? fingers(fg) : undefined, ...(at && full ? { barre: at } : {}) };
}
/** Các nốt vang lên (số MIDI) khi bấm thế này với capo ở ngăn `capo`. */
export const notesOf = (c: Chord, capo = 0) => c.frets.flatMap((x, i) => (x == null ? [] : [DAY[i] + x + capo]));

/** 0: thế dây buông dễ bấm, 1: phải chặn cả cần đàn. */
export function hardness(name: string): number {
  const s = shapeOf(name); if (!s) return 0;
  const n = s.frets.filter(x => x).length;
  return s.barre ? 1 : Math.max(...s.frets.map(x => x ?? 0)) > 4 ? 0.9 : n > 3 ? 0.35 : 0;
}

export interface CapoPick { capo: number; names: string[]; barre: number } // barre: số hợp âm phải chặn
/** Các cách kẹp capo để giữ nguyên tông bài mà dễ bấm nhất, tốt nhất đứng đầu; luôn có cách không kẹp. use: tên hợp âm và thời lượng. */
export function capoPicks(use: { name: string; dur: number }[], max = 7): CapoPick[] {
  const sum = new Map<string, number>(); for (const u of use) if (readable(u.name)) { const k = shiftName(u.name); sum.set(k, (sum.get(k) ?? 0) + u.dur); }
  const all = [...sum.entries()].sort((a, b) => b[1] - a[1]), total = all.reduce((s, x) => s + x[1], 0) || 1;
  const list = Array.from({ length: max + 1 }, (_, capo) => {
    const names = all.map(([n]) => shiftName(n, -capo));
    return { capo, names, barre: names.filter(n => hardness(n) >= 0.9).length, cost: all.reduce((s, [, d], i) => s + d / total * hardness(names[i]), 0) + capo * 0.03 };
  }).sort((a, b) => a.cost - b.cost);
  const top = list.slice(0, 3); if (!top.some(x => !x.capo)) top.push(list.find(x => !x.capo)!);
  return top.map(({ capo, names, barre }) => ({ capo, names, barre }));
}
