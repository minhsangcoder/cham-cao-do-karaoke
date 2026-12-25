// Dựng bài từ một công thức viết tay (content/tu-lam-beat/cong-thuc.ts), và lấy bài mẫu cho hình minh họa trong bài học.
import { RECIPES } from '../../../content/tu-lam-beat/cong-thuc.ts';
import { gridNotes } from '../../lam-beat/song.ts';
import { newTrack, readProg } from '../build.ts';
import { voicing } from '../chords.ts';
import { chordLine } from '../arrange.ts';
import { newId, type Note, type Part, type Song } from '../song.ts';
import { apply, songAt, stepOf } from './steps.ts';

export function recipeSong(id: string): Song | null {
  const r = RECIPES.find(x => x.id === id); if (!r) return null; const pid = newId(), chords = readProg(r.chords, r.minor);
  const part: Part = { id: pid, kind: 'chorus', bars: chords.length / 2, lv: 2, chords, tr: {} }, key = r.minor ? 9 : 0, total = part.bars * 16; let prev: number[] | null = null;
  // Mỗi hợp âm đánh ở các bước trong chordHits, ngân tới tiếng sau
  const line = chordLine(part, r.minor), pads: Note[] = Array.from({ length: part.bars }, (_, b) => { prev = voicing(line[b * 2], key, 62, prev); return r.chordHits.flatMap((t, i) => prev!.map((m): Note => [b * 16 + t, (r.chordHits[i + 1] ?? 16) - t, m, 0.7])); }).flat();
  const beat = gridNotes(r.drums), len = r.drums[0][1].length, drums = Array.from({ length: total / len }, (_, k) => beat.map(([t, ...x]): Note => [t + k * len, ...x])).flat();
  const all: [keyof typeof r.inst, Note[]][] = [['drum', drums], ['chord', pads], ['bass', r.bass.map(n => [...n] as Note)], ['lead', r.lead.map(n => [...n] as Note)]];
  part.tr = Object.fromEntries(all.map(([k, notes]) => [k, { on: true, seed: 0, notes: notes.sort((a, b) => a[0] - b[0]) }]));
  return { v: 1, id: newId(), name: r.name, style: 'vpop', hand: true, bpm: r.bpm, swing: r.swing ?? 0, key, minor: r.minor, spb: 16, vinyl: r.vinyl ?? 0, tracks: all.map(([k]) => newTrack(k, k, r.inst[k], { drum: 'pop', chord: 'giu', bass: 'pop', lead: 'dap' }[k], r.mix[k])), parts: [part], order: [pid] };
}

/** Bài sau khi làm xong bước `id`, hoặc bài của công thức `id`. */
export function sampleSong(id: string): Song {
  const step = stepOf(id); if (step) return apply(songAt(id), step); const s = recipeSong(id); if (!s) throw new Error('Không có bài mẫu ' + id); return s;
}
