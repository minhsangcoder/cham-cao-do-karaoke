// Ba công thức chép tay để tự làm lại từ trang trống ở bài 11. Hợp âm viết ở Đô trưởng hoặc La thứ, mỗi từ một ô nhịp.
// drums: mỗi hàng một tiếng, 16 ký hiệu một ô nhịp. chordHits: các bước đánh hợp âm trong mỗi ô. bass, lead: [bước, dài, cao độ MIDI, độ mạnh].
import type { Kind, LaneId, Note, Track } from '../../features/phoi-nhac/song.ts';

export interface Recipe { id: string; name: string; bpm: number; minor: boolean; swing?: number; vinyl?: number; chords: string; inst: Record<Kind, string>; mix: Record<Kind, Partial<Track>>; drums: [LaneId, string][]; chordHits: number[]; bass: Note[]; lead: Note[] }
const at = (bar: number, ns: [number, number, number][], v = 0.76): Note[] => ns.map(([t, d, m]) => [bar * 16 + t, d, m, v]);

export const RECIPES: Recipe[] = [
  { id: 'tay-ballad', name: 'Ballad tự làm', bpm: 72, minor: false, chords: 'C G Am F', inst: { drum: 'trong-that', bass: 'bass', chord: 'piano', lead: 'violin' }, mix: { drum: { vol: 58, rev: 22 }, bass: { vol: 66, rev: 0 }, chord: { vol: 66, rev: 26 }, lead: { vol: 58, rev: 45 } },
    drums: [['hat', 'x.x.x.x.x.x.x.x.'], ['snare', '....X.......X...'], ['kick', 'X.......X.x.....']], chordHits: [0, 4, 8, 12],
    bass: [...at(0, [[0, 8, 36], [8, 8, 36]]), ...at(1, [[0, 8, 31], [8, 8, 31]]), ...at(2, [[0, 8, 33], [8, 8, 33]]), ...at(3, [[0, 8, 29], [8, 8, 31]])],
    lead: [...at(0, [[4, 4, 76], [8, 8, 79]]), ...at(1, [[4, 4, 74], [8, 8, 71]]), ...at(2, [[4, 4, 72], [8, 8, 76]]), ...at(3, [[4, 4, 72], [8, 8, 69]])] },
  { id: 'tay-lofi', name: 'Lo-fi tự làm', bpm: 78, minor: true, swing: 55, vinyl: 45, chords: 'Dm7 G7 Cmaj7 Am7', inst: { drum: 'trong-lofi', bass: 'bass-dung', chord: 'dan-dien', lead: 'chuong' }, mix: { drum: { vol: 66, rev: 10 }, bass: { vol: 72, rev: 0, tone: 60 }, chord: { vol: 66, rev: 20, tone: 62 }, lead: { vol: 50, rev: 45, tone: 70 } },
    drums: [['hat', 'x.o.x.o.x.o.x.o.'], ['snare', '....x.......x...'], ['kick', 'X......xX.......']], chordHits: [0, 6],
    bass: [...at(0, [[0, 6, 38], [7, 1, 38], [8, 6, 45]]), ...at(1, [[0, 6, 31], [7, 1, 31], [8, 6, 38]]), ...at(2, [[0, 6, 36], [7, 1, 36], [8, 6, 43]]), ...at(3, [[0, 6, 33], [7, 1, 33], [8, 6, 40]])],
    lead: [...at(0, [[8, 2, 81], [10, 6, 77]], 0.6), ...at(2, [[8, 2, 79], [10, 6, 76]], 0.6)] },
  { id: 'tay-trap', name: 'Trap tự làm', bpm: 140, minor: true, chords: 'Am Am F E', inst: { drum: 'trong-808', bass: 'bass-808', chord: 'piano', lead: 'chuong-fm' }, mix: { drum: { vol: 66, rev: 6 }, bass: { vol: 74, rev: 0 }, chord: { vol: 52, rev: 35, tone: 65 }, lead: { vol: 64, rev: 35, echo: 25 } },
    drums: [['hat', 'x.x.x.x.x.x.2.x.x.x.x.3.x.x.x.4.'], ['clap', '........X...............X.......'], ['kick', 'X.....x...x.....X..x......x.....']], chordHits: [0],
    bass: [...at(0, [[0, 6, 33], [6, 4, 33], [10, 6, 33]], 0.9), ...at(1, [[0, 3, 33], [3, 7, 33], [10, 6, 31]], 0.9), ...at(2, [[0, 6, 29], [6, 4, 29], [10, 6, 29]], 0.9), ...at(3, [[0, 3, 28], [3, 7, 28], [10, 6, 28]], 0.9)],
    lead: [...at(0, [[0, 4, 76], [4, 4, 72], [8, 4, 74], [12, 4, 71]]), ...at(1, [[0, 8, 69]]), ...at(2, [[0, 4, 77], [4, 4, 72], [8, 4, 74], [12, 4, 72]]), ...at(3, [[0, 8, 71], [8, 8, 68]])] },
];
