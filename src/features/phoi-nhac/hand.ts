// Các phép dành cho người tự làm beat: mở trang trống, thêm nhạc cụ và đoạn chưa có nốt, lặp ô nhịp, đặt cả hợp âm một lần. Thuần tính toán.
import { PLAYS } from '../../content/phoi-nhac/kieu.ts';
import { INSTRUMENTS } from '../../content/phoi-nhac/nhac-cu.ts';
import { newTrack, readProg } from './build.ts';
import { mod, nearest, tones } from './chords.ts';
import { newId, type Chord, type Kind, type Lane, type Note, type Part, type Song } from './song.ts';

const empty = (on: boolean): Lane => ({ on, seed: 0, notes: [] });

/** Trang trống: một đoạn 4 ô nhịp, có vòng hợp âm để dò nốt, chưa có nhạc cụ nào. */
export function blankSong(c: { bpm?: number; minor?: boolean; spb?: 16 | 12; name?: string } = {}): Song {
  const minor = c.minor ?? true, id = newId();
  return {
    v: 1, id: newId(), name: c.name ?? 'Beat của tôi', style: 'vpop', hand: true, bpm: c.bpm ?? 90, swing: 0, key: minor ? 9 : 0, minor, spb: c.spb ?? 16, vinyl: 0,
    tracks: [], parts: [{ id, kind: 'chorus', bars: 4, lv: 2, chords: readProg(minor ? 'Am F C G' : 'C G Am F', minor), tr: {} }], order: [id],
  };
}

/** Thêm một nhạc cụ chưa có trong bài. own: để trống nốt cho người dùng tự đặt, không thì chơi theo kiểu có sẵn. */
export function addTrack(s: Song, part: string, kind: Kind, own: boolean, id = newId()): Song {
  const used = new Set(s.tracks.map(t => t.inst)), fit = INSTRUMENTS.filter(i => i.kinds.includes(kind)), inst = fit.find(i => !i.pro && !used.has(i.id)) ?? fit[0], play = PLAYS[kind].find(p => p.spb === s.spb)!.id;
  const lane = (p: Part): Lane => (own ? empty(p.id === part) : { on: p.id === part, seed: 0 });
  return { ...s, tracks: [...s.tracks, newTrack(id, kind, inst.id, play)], parts: s.parts.map(p => ({ ...p, tr: { ...p.tr, [id]: lane(p) } })) };
}

/** Thêm một đoạn trống ngay sau vị trí `at`, giữ hợp âm của đoạn đó. */
export function addPart(s: Song, at: number): Song {
  const p = s.parts.find(x => x.id === s.order[at]); if (!p) return s; const id = newId();
  return { ...s, parts: [...s.parts, { ...p, id, tr: Object.fromEntries(s.tracks.map(t => [t.id, s.hand && t.clip?.mode !== 'lap' ? empty(true) : { on: false, seed: 0 }])) }], order: s.order.toSpliced(at + 1, 0, id) };
}

/** Lấy nốt trong `len` bước đầu, lặp cho tới hết đoạn. */
export function loopNotes(notes: Note[], len: number, total: number): Note[] {
  const src = notes.filter(n => n[0] < len).map((n): Note => { const c = [...n] as Note; c[1] = Math.min(c[1], len - c[0]); return c; });
  return Array.from({ length: Math.ceil(total / len) }, (_, r) => src.map((n): Note => { const c = [...n] as Note; c[0] += r * len; return c; })).flat().filter(n => n[0] < total);
}

/** Các nốt của hợp âm, xếp từ nốt gần `m` nhất đi lên. */
export function stack(c: Chord, key: number, m: number): number[] {
  const pcs = [...new Set(tones(c, key))], out = [nearest(m, pcs)]; for (let n = out[0] + 1; out.length < pcs.length; n++) if (pcs.includes(mod(n))) out.push(n); return out;
}

/** Các nốt trong tông từ nốt chủ gần `from` đi lên, chơi nốt nào cũng thuận tai. */
export function scaleFrom(s: Pick<Song, 'key' | 'minor'>, from: number, count: number): number[] {
  const steps = s.minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11], root = nearest(from, [s.key]); return Array.from({ length: count }, (_, i) => root + steps[i % 7] + 12 * Math.floor(i / 7));
}
