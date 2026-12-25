// Giọng dẫn: tự nghĩ một câu hát hợp hợp âm để đè lên beat nghe thử, không vào file xuất. Thuần tính toán.
import { GUIDE_INST } from '../../../content/phoi-nhac/nhac-cu.ts';
import { chordLine, random } from '../arrange.ts';
import { newTrack } from '../build.ts';
import { mod, tones } from '../chords.ts';
import type { Note, Part, Song } from '../song.ts';

export const GUIDE = 'giong-dan';
/** Mỗi chuỗi là một ô nhịp, x là một tiếng hát. Ô lẻ để trống cuối ô cho người hát lấy hơi. */
const PATS = { 16: [['x.x.x.x.x...x...', '..x.x.x.x..x..x.', 'x...x.x.x...x.x.'], ['x.x.x...x.......', 'x...x.x.x.......', 'x..x..x.........']], 12: [['x..x.xx..x..', 'x.xx..x..x.x'], ['x..x.xx.....', 'x.xx..x.....']] };

/** center: nốt giữa quãng giọng. */
export function guideNotes(s: Song, p: Part, center: number): Note[] {
  const rnd = random(`${GUIDE}|${p.kind}|${s.style}`), line = chordLine(p, s.minor), scale = (s.minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map(x => mod(x + s.key)), mid = center + (p.kind === 'chorus' ? 3 : 0), out: Note[] = []; let at = mid;
  const seek = (want: number, pcs: number[]) => { let best = Math.round(want), low = 99; for (let m = mid - 7; m <= mid + 7; m++) if (pcs.includes(mod(m)) && Math.abs(m - want) < low) { low = Math.abs(m - want); best = m; } return best; };
  for (let b = 0; b < p.bars; b++) {
    const all = PATS[s.spb][b % 2], pat = all[Math.floor(rnd() * all.length)], hits = [...pat].flatMap((x, i) => (x === 'x' ? [i] : []));
    hits.forEach((t, i) => {
      const next = hits[i + 1] ?? (b % 2 ? t + s.spb / 4 : s.spb), strong = t % (s.spb / 4) === 0, pull = at + (rnd() - 0.5) * 5 + (mid - at) * 0.25;
      at = seek(pull, strong ? tones(line[b * 2 + (t >= s.spb / 2 ? 1 : 0)], s.key).map(mod) : scale); out.push([b * s.spb + t, Math.max(1, next - t - 0.3), at, strong ? 0.9 : 0.75]);
    });
  }
  return out;
}

const cache = new WeakMap<Part, { key: string; part: Part }>();
/** Bài kèm giọng dẫn, chỉ để nghe. Mở đầu và kết thì không hát. */
export function withGuide(s: Song, center: number): Song {
  const key = [s.key, s.minor, s.spb, s.style, center].join('|');
  const dress = (p: Part) => { const old = cache.get(p); if (old?.key === key) return old.part; const part = { ...p, tr: { ...p.tr, [GUIDE]: { on: p.kind !== 'intro' && p.kind !== 'outro', seed: 0, notes: guideNotes(s, p, center) } } }; cache.set(p, { key, part }); return part; };
  return { ...s, tracks: [...s.tracks, newTrack(GUIDE, 'lead', GUIDE_INST.id, '', { vol: 72, rev: 28, solo: s.tracks.some(t => t.solo) })], parts: s.parts.map(dress) };
}
