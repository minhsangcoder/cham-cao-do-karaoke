// Đổi đoạn nghe và lưới trống trong bài học thành bài một đoạn của Phối nhạc, để dùng chung máy phát. Thuần tính toán, có kiểm tra ở test/beat.test.mjs.
import type { Clip } from '../../content/lam-beat/types.ts';
import { HIT } from '../phoi-nhac/arrange.ts';
import { newTrack, readProg } from '../phoi-nhac/build.ts';
import { LANES, type LaneId, type Note, type Part, type Song } from '../phoi-nhac/song.ts';

const wrap = (id: string, part: Omit<Part, 'id' | 'kind'>, rest: Pick<Song, 'bpm' | 'swing' | 'minor' | 'spb' | 'vinyl' | 'tracks'>): Song =>
  ({ v: 1, id, name: id, style: 'vpop', key: rest.minor ? 9 : 0, order: ['doan'], parts: [{ id: 'doan', kind: 'verse', ...part }], ...rest });

export function clipSong(id: string, c: Clip): Song {
  const minor = !!c.minor, bars = c.bars ?? c.prog.split(/\s+/).length, tracks = c.voices.map(([kind, inst, play, mix], i) => newTrack('t' + i, kind, inst, play, mix));
  return wrap(id, { bars, lv: c.lv ?? 2, chords: readProg(c.prog, minor, bars), tr: Object.fromEntries(tracks.map(t => [t.id, { on: true, seed: 0 }])) },
    { bpm: c.bpm, swing: c.swing ?? 0, minor, spb: c.spb ?? 16, vinyl: c.vinyl ?? 0, tracks });
}

export type Rows = [LaneId, string][];
/** Các hàng của lưới thành nốt trống. Số 2, 3, 4 là rền mấy tiếng trong một ô. */
export function gridNotes(rows: Rows): Note[] {
  return rows.flatMap(([lane, line]) => [...line].flatMap((ch, t): Note[] => {
    const n = +ch || 1, v = HIT[ch]; return v ? Array.from({ length: n }, (_, k) => [t + k / n, 1, LANES.indexOf(lane), n > 1 ? v * (0.8 + 0.3 * k / n) : v]) : [];
  })).sort((a, b) => a[0] - b[0]);
}
export function gridSong(id: string, g: { bpm: number; kit: string; swing?: number }, rows: Rows): Song {
  const bars = rows[0][1].length / 16;
  return wrap(id, { bars, lv: 2, chords: readProg('C', false, bars), tr: { t0: { on: true, seed: 0, notes: gridNotes(rows) } } },
    { bpm: g.bpm, swing: g.swing ?? 0, minor: false, spb: 16, vinyl: 0, tracks: [newTrack('t0', 'drum', g.kit, 'pop', { vol: 72, rev: 6 })] });
}
