// Chọn các rãnh MIDI từ kết quả phân tích: giai điệu, bass và hợp âm. Phần ghi file ở lib/midi.ts.
import type { MidiTrack } from '../../lib/midi';
import { voicing, type Chord } from './chords';
import type { MNote } from './melody';

/** Ghép các rãnh có sẵn từ kết quả phân tích. */
export function analysisTracks(melody: MNote[] | null, melodyName: string, bass: MNote[] | null, chords: Chord[]): MidiTrack[] {
  const out: MidiTrack[] = [];
  if (melody?.length) out.push({ name: melodyName, program: 0, channel: 0, notes: melody });
  if (bass?.length) out.push({ name: 'Bass', program: 33, channel: 1, notes: bass.map(n => ({ ...n, midi: n.midi < 28 ? n.midi + 12 : n.midi })) });
  if (chords.length) out.push({ name: 'Hợp âm', program: 0, channel: 2, notes: chords.flatMap(c => voicing(c).map(m => ({ t0: c.t0, t1: c.t1, midi: m, vel: 60 }))) });
  return out;
}
