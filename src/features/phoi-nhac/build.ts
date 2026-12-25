// Dựng một bài hoàn chỉnh từ thể loại, tông, tốc độ và vòng hợp âm.
import { styleOf, type BeatStyle } from '../../content/phoi-nhac/the-loai.ts';
import { parseChord } from './chords.ts';
import { newId, type Chord, type Level, type Part, type PartKind, type Song, type Track } from './song.ts';

/** Đọc vòng hợp âm "C G/B Am F" (mỗi từ một ô nhịp, "C~G" là hai hợp âm một ô) thành 2 ô mỗi nhịp, lặp cho đủ `bars`. */
export function readProg(text: string, minor: boolean, bars?: number): (Chord | null)[] {
  const one = text.trim().split(/\s+/).flatMap(w => { const [a, b] = w.split('~'), k = minor ? 9 : 0; return [parseChord(a, k), b ? parseChord(b, k) : null]; });
  return Array.from({ length: (bars ?? one.length / 2) * 2 }, (_, i) => one[i % one.length]);
}

const SHORT: Record<PartKind, string> = { intro: 'i', verse: 'v', pre: 'p', chorus: 'c', bridge: 'b', outro: 'o' };
export const newTrack = (id: string, kind: Track['kind'], inst: string, play: string, mix: Partial<Track> = {}): Track => ({ id, kind, inst, play, vol: 60, pan: 0, rev: 15, echo: 0, tone: 100, duck: 0, ...mix });

export function makePart(st: BeatStyle, id: string, kind: PartKind, bars: number, lv: Level, prog: string, minor: boolean): Part {
  const tr = Object.fromEntries(st.tracks.map(t => [t.id, { on: t.on.includes(SHORT[kind]), seed: 0, ...(t.by?.[kind] ? { play: t.by[kind] } : {}) }]));
  return { id, kind, bars, lv, chords: readProg(prog, minor, bars), tr };
}

export interface Recipe { id?: string; name: string; style: string; bpm?: number; key?: number; minor?: boolean; verse?: string; pre?: string; chorus?: string; short?: boolean }
export function buildSong(r: Recipe): Song {
  const st = styleOf(r.style), minor = r.minor ?? st.minor, own = minor === st.minor, basic = minor ? 'Am F C G' : 'C G Am F';
  const verse = r.verse ?? (own ? st.verse : basic), chorus = r.chorus ?? (own ? st.chorus : basic), pre = r.pre ?? (own ? st.pre : minor ? 'Dm Em F G' : 'F G Em Am');
  const p = (id: string, kind: PartKind, bars: number, lv: Level, prog: string) => makePart(st, id, kind, bars, lv, prog, minor);
  const parts = [p('mo-dau', 'intro', 4, 1, verse), p('loi-1', 'verse', 8, 1, verse), p('loi-2', 'verse', 8, 2, verse), p('chuan-bi', 'pre', 4, 2, pre), p('diep-khuc', 'chorus', 8, 2, chorus), p('cau-noi', 'bridge', 4, 1, pre), p('diep-khuc-cuoi', 'chorus', 8, 3, chorus), p('ket', 'outro', 4, 1, verse)];
  const order = r.short ? ['mo-dau', 'loi-2', 'diep-khuc', 'ket'] : ['mo-dau', 'loi-1', 'chuan-bi', 'diep-khuc', 'loi-2', 'chuan-bi', 'diep-khuc', 'cau-noi', 'diep-khuc-cuoi', 'ket'];
  return {
    v: 1, id: r.id ?? newId(), name: r.name, style: st.id, bpm: r.bpm ?? st.bpm, swing: st.swing, key: r.key ?? (minor ? 9 : 0), minor, spb: st.spb, vinyl: st.vinyl ?? 0,
    tracks: st.tracks.map(t => newTrack(t.id, t.kind, t.inst, t.play, t.mix)), parts: parts.filter(x => order.includes(x.id)), order,
  };
}
