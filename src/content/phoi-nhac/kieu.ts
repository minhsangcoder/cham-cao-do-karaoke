// Kiểu chơi có sẵn cho từng loại nhạc cụ, viết bằng chuỗi ký hiệu trên lưới một ô nhịp: 16 bước (nhịp 4/4) hoặc 12 bước (mỗi phách chia ba).
// Chuỗi dài gấp 2, gấp 4 thì là mẫu 2 hay 4 ô nhịp. features/phoi-nhac/arrange.ts đọc các chuỗi này rồi dựng thành nốt.
import type { LaneId } from '../../features/phoi-nhac/song.ts';

type Lanes = Partial<Record<LaneId, string>>;
/** Trống. X rất mạnh, x mạnh, o vừa, - rất nhẹ, 2 3 4 là rền mấy tiếng trong một bước, . là nghỉ.
 * low: bản nhẹ (bỏ trống thì chỉ giữ chập và gõ). high: tiếng thêm vào khi căng. fill: câu dồn cuối đoạn. */
export interface DrumPlay { id: string; name: string; spb: 16 | 12; lanes: Lanes; low?: Lanes; high?: Lanes; fill?: 'tom' | 'snare' | 'clap' | 'roll' }

export const DRUM: DrumPlay[] = [
  { id: 'pop', name: 'Pop', spb: 16, lanes: { kick: 'X......xX.x.....', snare: '....X.......X...', hat: 'x-o-x-o-x-o-x-o-' }, low: { kick: 'x.......x.......', rim: '....x.......x...', hat: 'x...o...x...o...' }, high: { ohat: '..............x.', tamb: '..x...x...x...x.' }, fill: 'tom' },
  { id: 'ballad', name: 'Ballad', spb: 16, lanes: { kick: 'X.....x.x.......', snare: '....X.......X...', hat: 'x.o.x.o.x.o.x.o.' }, low: { kick: 'x...............', rim: '........x.......', hat: 'o...o...o...o...' }, high: { kick: 'X.....x.X.x.....', ride: 'x.o.x.o.x.o.x.o.', hat: undefined }, fill: 'tom' },
  { id: 'moc', name: 'Mộc nhẹ', spb: 16, lanes: { kick: 'x.......x.x.....', rim: '....x.......x...', shaker: 'x-o-x-o-x-o-x-o-' }, low: { shaker: 'x-o-x-o-x-o-x-o-' }, high: { tamb: '....x.......x...', snare: '....o.......o...' } },
  { id: 'lofi', name: 'Lo-fi', spb: 16, lanes: { kick: 'X......x..x.....X.....x...x.....', snare: '....x.......x......-x.......x.-.', hat: 'x.o.x.o.x.oox.o.' }, low: { kick: 'x.........x.....', hat: 'o...o...o...o...' }, high: { ohat: '......x.........', shaker: '-o-o-o-o-o-o-o-o' } },
  { id: 'rnb', name: 'R&B', spb: 16, lanes: { kick: 'X..x......x.....X..x..x...x.....', snare: '....X.......X...', hat: 'x-x2x-x-x-x2x-xx' }, low: { kick: 'x.........x.....', rim: '....x.......x...', hat: 'o...o...o...o...' }, high: { clap: '....x.......x...', ohat: '..............x.' }, fill: 'clap' },
  { id: 'trap', name: 'Trap', spb: 16, lanes: { kick: 'X.....x...x.....X..x......x.....', clap: '........X.......', snare: '........x.......', hat: 'x.x.x.x.x.x.2.x.x.x.x.3.x.x.x.4.' }, low: { hat: 'x...x...x...x...', clap: '........o.......' }, high: { ohat: '......x.........', hat: 'xoxox2x.xoxox3x.xoxox2x.x3xox4xo' }, fill: 'roll' },
  { id: 'drill', name: 'Drill', spb: 16, lanes: { kick: 'X.....x....x....X..x......x.....', snare: '........X...................X...', hat: 'x..x..x.x..x..x.x..x..x.x..x.3x.' }, low: { hat: 'x..x..x.x..x..x.' }, high: { clap: '........x...................x...', ohat: '..............x.' }, fill: 'roll' },
  { id: 'boombap', name: 'Boom bap', spb: 16, lanes: { kick: 'X.x.......x..x..X......x..x.....', snare: '....X..-.-..X...', hat: 'x.o.x.o.x.o.x.o.' }, low: { hat: 'x.o.x.o.x.o.x.o.', kick: 'x.........x.....' }, high: { ohat: '..............x.', tamb: '....x.......x...' }, fill: 'snare' },
  { id: 'house', name: 'House', spb: 16, lanes: { kick: 'X...X...X...X...', clap: '....X.......X...', ohat: '..x...x...x...x.', hat: 'o-.-o-.-o-.-o-.-' }, low: { hat: '..x...x...x...x.', shaker: '-o-o-o-o-o-o-o-o' }, high: { shaker: 'o-xoo-xoo-xoo-xo', ride: '..o...o...o...o.' }, fill: 'snare' },
  { id: 'dance', name: 'Chachacha', spb: 16, lanes: { kick: 'X...X...X...X...', snare: '....x.......x...', cowbell: 'x...x...x...x...', conga1: '....x.......x...', conga2: '............o.x.', shaker: 'o.x.o.x.o.x.o.x.' }, low: { cowbell: 'o...o...o...o...', shaker: 'o.x.o.x.o.x.o.x.' }, high: { ohat: '..x...x...x...x.', bongo1: '......xx......xx' }, fill: 'tom' },
  { id: 'dembow', name: 'Reggaeton', spb: 16, lanes: { kick: 'X...X...X...X...', snare: '...x..x....x..x.', hat: 'x.o.x.o.x.o.x.o.' }, low: { rim: '...x..x....x..x.' }, high: { shaker: 'o-x-o-x-o-x-o-x-', clap: '......x.......x.' }, fill: 'clap' },
  { id: 'bolero', name: 'Bolero', spb: 16, lanes: { kick: 'x.......x...x...', conga1: '....x.x.......x.', conga2: 'x.......x...x...', shaker: 'x.oox.o.x.oox.o.', rim: '....o.......o...' }, low: { shaker: 'x.o.x.o.x.o.x.o.', conga2: 'x.......x...x...' }, high: { snare: '....o.......o...', bongo1: '......x.......xx' } },
  { id: 'rock', name: 'Rock', spb: 16, lanes: { kick: 'X.....x.X.x.....', snare: '....X.......X...', hat: 'x.o.x.o.x.o.x.o.' }, low: { kick: 'X...X...X...X...', hat: 'x...x...x...x...' }, high: { hat: undefined, crash: 'x.......o.......', ride: 'X.x.X.x.X.x.X.x.' }, fill: 'tom' },
  { id: 'funk', name: 'Funk, city pop', spb: 16, lanes: { kick: 'X..x..x...x..x..', snare: '....X..-.-..X..-', hat: 'xoxoxoxoxoxoxoxo' }, low: { kick: 'x.......x.......', hat: 'x.o.x.o.x.o.x.o.', rim: '....x.......x...' }, high: { ohat: '..............x.', tamb: '....x.......x...', cowbell: 'o...o...o...o...' }, fill: 'tom' },
  { id: 'chia3', name: 'Slow rock', spb: 12, lanes: { kick: 'X.....X.x...', snare: '...X.....X..', hat: 'xooxooxooxoo' }, low: { kick: 'x.....x.....', rim: '...x.....x..', hat: 'x..x..x..x..' }, high: { ride: 'xooxooxooxoo', hat: undefined, tamb: '...x.....x..' }, fill: 'tom' },
  { id: 'sau8', name: '6/8 thong thả', spb: 12, lanes: { kick: 'X....x......', snare: '......X.....', hat: 'x.o.o.x.o.o.' }, low: { hat: 'o.o.o.o.o.o.', rim: '......x.....' }, high: { ride: 'x.o.o.x.o.o.', ohat: '..........x.' }, fill: 'tom' },
];

/** Bass. 1 gốc, 3 quãng ba, 5 quãng năm, 7 quãng bảy, 8 gốc cao, a nốt dẫn sang hợp âm sau, s gốc rồi trượt tới hợp âm sau, . ngân tiếp, _ nghỉ.
 * calm: bản nhẹ. len: ngân bao nhiêu phần của nốt. low: nốt thấp nhất. */
export interface BassPlay { id: string; name: string; spb: 16 | 12; pat: string; calm?: string; len?: number; low?: number }
export const BASS: BassPlay[] = [
  { id: 'giu', name: 'Giữ dài', spb: 16, pat: '1...............' },
  { id: 'ballad', name: 'Ballad', spb: 16, pat: '1.....5.1.....a.', calm: '1...............' },
  { id: 'pop', name: 'Pop lệch phách', spb: 16, pat: '1..1..1.1..1..a.', calm: '1.......1.......' },
  { id: 'moc8', name: 'Đều móc đơn', spb: 16, pat: '1.1.1.1.1.1.1.a.', calm: '1.......1.......', len: 0.85 },
  { id: 'nhun', name: 'Nhún nhẹ', spb: 16, pat: '1......11..5..a.', calm: '1.........1.....' },
  { id: 'di-bo', name: 'Đi bộ (walking)', spb: 16, pat: '1...3...5...a...', calm: '1.......5.......', len: 0.9 },
  { id: 'rnb', name: 'R&B', spb: 16, pat: '1..1._....1..81.1..1._8...1..5a.', calm: '1.........1.....', len: 0.88 },
  { id: 'funk', name: 'Funk', spb: 16, pat: '1._1_81_._1._85a', calm: '1..1....1..1....', len: 0.7 },
  { id: 'quang8', name: 'Quãng tám', spb: 16, pat: '1.8.1.8.1.8.1.8.', calm: '1.......1.......', len: 0.7 },
  { id: 'ngoai', name: 'Ngoài phách', spb: 16, pat: '_.1._.1._.1._.1.', calm: '1...............', len: 0.8 },
  { id: '808', name: '808 trap', spb: 16, pat: '1.....1...1.....1..1......1...s.', calm: '1...............', len: 1, low: 26 },
  { id: 'drill', name: '808 trượt', spb: 16, pat: '1.....1....1....1..1......s.....', calm: '1...............', len: 1, low: 26 },
  { id: 'boombap', name: 'Boom bap', spb: 16, pat: '1.1._.....1..5..1..._..11..._.a.', calm: '1.........1.....', len: 0.9 },
  { id: 'bolero', name: 'Bolero', spb: 16, pat: '1.......5...1...', calm: '1.......5.......', len: 0.8 },
  { id: 'dance', name: 'Chachacha', spb: 16, pat: '1...1...5...5.a.', calm: '1.......5.......', len: 0.7 },
  { id: 'chia3', name: 'Slow rock', spb: 12, pat: '1....55....a', calm: '1.....5.....' },
  { id: 'giu12', name: 'Giữ dài', spb: 12, pat: '1...........' },
];

/** Hợp âm, mỗi chuỗi là một lớp chơi cùng lúc. X x o cả hợp âm (mạnh, vừa, nhẹ), l nốt trầm tay trái, h hai nốt trên,
 * 0 nốt trầm rồi 1 2 3.. là rải từng nốt đi lên, D U quạt xuống lên (d u nhẹ), c chặn dây, . ngân tiếp, _ nghỉ.
 * calm, full: bản nhẹ và bản căng. ring: nốt rải ngân thêm tới chừng này bước. */
export interface ChordPlay { id: string; name: string; spb: 16 | 12; pat: string[]; calm?: string[]; full?: string[]; len?: number; ring?: number }
export const CHORD: ChordPlay[] = [
  { id: 'giu', name: 'Giữ dài', spb: 16, pat: ['x...............'] },
  { id: 'ballad', name: 'Ballad (rải)', spb: 16, pat: ['l.......l.......', '_.1.2.3.4.3.2.3.'], calm: ['l...............', 'x.......o.......'], full: ['l.......l.....l.', 'x...o.o.x...o.o.'], ring: 6 },
  { id: 'phach', name: 'Đập từng phách', spb: 16, pat: ['l.......l.......', 'x...o...x...o...'], calm: ['l...............', 'x...............'], full: ['l.....l.l.....l.', 'X...x...X...x...'] },
  { id: 'lech', name: 'Nhấn lệch phách', spb: 16, pat: ['l.......l.......', 'x..x..x...x.x...'], calm: ['x...............'], full: ['l.......l.......', 'X..x..x.o.x.X.o.'], len: 0.85 },
  { id: 'rai', name: 'Rải đều', spb: 16, pat: ['0.1.2.3.4.3.2.1.'], calm: ['0...1...2...3...'], ring: 8 },
  { id: 'rai16', name: 'Rải nhanh', spb: 16, pat: ['1234321234543212'], calm: ['1.2.3.4.3.2.3.2.'], ring: 3 },
  { id: 'nhay', name: 'Nảy 3-3-2', spb: 16, pat: ['1..2..3.4..3..2.'], calm: ['1.......3.......'], ring: 3 },
  { id: 'quat', name: 'Quạt pop', spb: 16, pat: ['D...D.U...U.D.U.'], calm: ['D.......D.......'], full: ['D..uD.U.d.U.D.Uu'] },
  { id: 'quat-nhanh', name: 'Quạt dày', spb: 16, pat: ['D.duD.du_.uuD.du'], calm: ['D.......D.......'], len: 0.8 },
  { id: 'lofi', name: 'Lo-fi', spb: 16, pat: ['x.....o...x.....x.....o......o..'], calm: ['x...............'], len: 0.92 },
  { id: 'rnb', name: 'R&B', spb: 16, pat: ['x..o._....x..o._'], calm: ['x...............'], len: 0.8 },
  { id: 'house', name: 'Nhấn house', spb: 16, pat: ['x..x..x._.x..x._'], calm: ['x...............'], len: 0.55 },
  { id: 'ngoai', name: 'Nhấn ngoài phách', spb: 16, pat: ['_.o._.o._.o._.o.'], len: 0.6 },
  { id: 'funk', name: 'Gảy funk', spb: 16, pat: ['x_o_xo_o_ox_o_xo'], calm: ['x...............'], len: 0.45 },
  { id: 'bit', name: 'Chặn dây đều', spb: 16, pat: ['x.o.x.o.x.o.x.o.'], len: 0.7 },
  { id: 'bolero', name: 'Bolero', spb: 16, pat: ['0...c.c.0...0.c.'], calm: ['0...c...0...c...'], ring: 3 },
  { id: 'dance', name: 'Chachacha', spb: 16, pat: ['_...x.x._...x.x.'], calm: ['x...............'], len: 0.5 },
  { id: 'chia3', name: 'Slow rock', spb: 12, pat: ['l.....l.....', 'xooxooxooxoo'], calm: ['0.1.2.3.2.1.'], len: 0.9, ring: 6 },
  { id: 'rai12', name: 'Rải chia ba', spb: 12, pat: ['012343012343'], calm: ['0..1..2..3..'], ring: 6 },
  { id: 'quat12', name: 'Quạt 6/8', spb: 12, pat: ['D.du.uD.du.u'], calm: ['D.....D.....'] },
  { id: 'giu12', name: 'Giữ dài', spb: 12, pat: ['x...........'] },
];

/** Giai điệu: [bước, dài, bậc trong thang 5 âm (0 là chủ âm, 5 là chủ âm cao)]. bars: mẫu dài mấy ô nhịp. base: chủ âm nằm ở nốt nào. */
export interface LeadPlay { id: string; name: string; spb: 16 | 12; bars: number; base?: number; notes: [number, number, number][] }
export const LEAD: LeadPlay[] = [
  { id: 'bay', name: 'Câu bay bổng', spb: 16, bars: 4, notes: [[0, 3, 2], [3, 3, 3], [6, 7, 4], [14, 2, 3], [16, 3, 2], [19, 3, 1], [22, 8, 2], [32, 3, 2], [35, 3, 3], [38, 7, 5], [46, 2, 4], [48, 6, 3], [54, 2, 2], [56, 8, 1]] },
  { id: 'nhun', name: 'Câu nhún', spb: 16, bars: 2, notes: [[0, 2, 0], [3, 2, 2], [6, 2, 3], [8, 2, 2], [11, 2, 3], [14, 2, 4], [16, 3, 3], [19, 3, 2], [24, 6, 0]] },
  { id: 'dap', name: 'Câu đáp thưa', spb: 16, bars: 4, notes: [[10, 2, 3], [12, 4, 4], [24, 2, 4], [26, 2, 3], [28, 4, 2], [42, 2, 3], [44, 4, 5], [56, 2, 3], [58, 2, 2], [60, 4, 0]] },
  { id: 'ngan', name: 'Ngân dài', spb: 16, bars: 4, notes: [[0, 15, 2], [16, 15, 3], [32, 15, 4], [48, 11, 3], [60, 4, 2]] },
  { id: 'roi', name: 'Rơi từng nốt', spb: 16, bars: 4, notes: [[0, 2, 5], [2, 2, 4], [4, 2, 3], [6, 2, 2], [8, 6, 3], [16, 2, 4], [18, 2, 3], [20, 2, 2], [22, 2, 1], [24, 6, 2], [32, 2, 5], [34, 2, 4], [36, 2, 3], [38, 2, 4], [40, 6, 5], [48, 4, 3], [52, 4, 2], [56, 8, 0]] },
  { id: 'chuong', name: 'Chuông thưa', spb: 16, bars: 2, base: 84, notes: [[0, 4, 4], [6, 4, 3], [16, 4, 2], [22, 4, 3], [28, 4, 0]] },
  { id: 'toi', name: 'Riff tối', spb: 16, bars: 2, notes: [[0, 2, 0], [3, 2, 0], [6, 2, 1], [8, 4, 0], [14, 2, -1], [16, 2, 0], [19, 2, 2], [22, 2, 1], [24, 6, -1]] },
  { id: 'dan-ca', name: 'Âm hưởng dân ca', spb: 16, bars: 4, notes: [[0, 4, 2], [4, 1, 3], [5, 3, 2], [8, 4, 1], [12, 4, 0], [16, 6, 1], [22, 2, 2], [24, 8, 3], [32, 3, 4], [35, 1, 5], [36, 4, 4], [40, 4, 3], [44, 4, 2], [48, 3, 1], [51, 1, 2], [52, 4, 1], [56, 8, 0]] },
  { id: 'tim', name: 'Câu trữ tình', spb: 16, bars: 4, notes: [[2, 2, 0], [4, 4, 2], [8, 6, 3], [14, 2, 4], [16, 8, 3], [26, 2, 2], [28, 4, 1], [34, 2, 1], [36, 4, 2], [40, 6, 4], [46, 2, 3], [48, 12, 2]] },
  { id: 'ngan12', name: 'Ngân dài', spb: 12, bars: 4, notes: [[0, 11, 2], [12, 11, 3], [24, 11, 4], [36, 9, 3]] },
  { id: 'bay12', name: 'Câu bay bổng', spb: 12, bars: 4, notes: [[0, 3, 2], [3, 2, 3], [5, 1, 4], [6, 6, 5], [12, 3, 4], [15, 3, 3], [18, 6, 2], [24, 3, 2], [27, 2, 3], [29, 1, 4], [30, 6, 5], [36, 3, 3], [39, 3, 2], [42, 6, 0]] },
  { id: 'dap12', name: 'Câu đáp thưa', spb: 12, bars: 2, notes: [[9, 2, 3], [11, 1, 4], [12, 6, 5], [18, 3, 4], [21, 3, 3]] },
];

export const PLAYS = { drum: DRUM, bass: BASS, chord: CHORD, lead: LEAD };
