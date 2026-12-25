// Các bước làm một beat từ trang trống, dùng cho hướng dẫn trong Phối nhạc và hình minh họa trong khóa Tự làm beat.
// at: thẻ cần cuộn tới (mặc định là Nhạc cụ, hoặc bảng nốt khi có want).
// want: nốt phải đặt vào đoạn đầu tiên (La thứ, 4 ô nhịp, vòng Am F C G). check: xem bài đã đạt chưa. make: cách làm hộ. Không có cả hai thì chỉ đọc và làm thử.
import { addTrack } from '../../features/phoi-nhac/hand.ts';
import { voicing } from '../../features/phoi-nhac/chords.ts';
import { editLane, editPart, LANES, movePart, repeatPart, songParts, type Kind, type LaneId, type Note, type Part, type Song } from '../../features/phoi-nhac/song.ts';

export interface Step { id: string; lesson: string; title: string; how: string; kind?: Kind; want?: Note[]; check?: (s: Song) => boolean; make?: (s: Song) => Song; close?: boolean; at?: 'pn-bang' | 'pn-sap-xep' | 'pn-doan' | 'pn-xuat' }

const hits = (lane: LaneId, at: number[], v = 0.84): Note[] => at.map(t => [t, 1, LANES.indexOf(lane), v]);
const has = (kind: Kind) => (s: Song) => s.tracks.some(t => t.kind === kind && !t.clip), add = (kind: Kind) => (s: Song) => (has(kind)(s) ? s : addTrack(s, s.parts[0].id, kind, true));
const idOf = (s: Song, kind: Kind) => s.tracks.find(t => t.kind === kind && !t.clip)?.id ?? '', plays = (s: Song, p: Part | undefined, kind: Kind) => !!p?.tr[idOf(s, kind)]?.on;
const off = (s: Song, p: Part, kinds: Kind[]) => kinds.reduce((x, k) => (idOf(x, k) ? editLane(x, p.id, idOf(x, k), { on: false }) : x), s);

const EVEN = [0, 2, 4, 6, 8, 10, 12, 14], KICK = [0, 8, 10], SNARE = [4, 12], BARS = [0, 16, 32, 48];
const LOOP: [number, string][] = [[0, 'm'], [8, ''], [3, ''], [10, '']]; // Am F C G tính từ La
let prev: number[] | null = null;
const CHORDS: Note[] = LOOP.flatMap(([r, q], i) => { prev = voicing({ r, q }, 9, 62, prev); return prev.map((m): Note => [i * 16, 16, m, 0.7]); });
const tune = (bar: number, ns: [number, number, number][]): Note[] => ns.map(([t, d, m]) => [bar * 16 + t, d, m, 0.75]);

export const STEPS: Step[] = [
  { id: 'them-trong', lesson: 'trong-dau-tien', title: 'Thêm bộ trống', how: 'Kéo tới thẻ Nhạc cụ, bấm nút + Trống. Bảng nốt của trống mở ra ngay bên dưới, mỗi hàng là một tiếng.', check: has('drum'), make: add('drum'), close: true },
  { id: 'kick', lesson: 'trong-dau-tien', title: 'Đặt trống cái', how: 'Bấm vào 2 khung nét đứt ở hàng Trống cái. Đó là phách 1 và phách 3 của ô nhịp đầu. Bấm nhầm thì bấm lại lần nữa để bỏ.', kind: 'drum', want: hits('kick', [0, 8], 0.95) },
  { id: 'snare', lesson: 'trong-dau-tien', title: 'Đặt trống lẫy', how: 'Bấm 2 khung nét đứt ở hàng Trống lẫy, là phách 2 và phách 4. Xong thì bấm nút nghe ở thanh trên, bạn sẽ nghe bùm, chát, bùm, chát.', kind: 'drum', want: hits('snare', SNARE) },
  { id: 'hat', lesson: 'trong-dau-tien', title: 'Đặt chập', how: 'Bấm 8 khung ở hàng Chập đóng, cách một ô lại một tiếng. Cứ để nhạc chạy, bấm tới đâu nghe tới đó.', kind: 'drum', want: hits('hat', EVEN, 0.65) },
  { id: 'kick-lech', lesson: 'trong-co-hon', title: 'Thêm một tiếng trống cái lệch phách', how: 'Bấm khung nét đứt ngay sau phách 3 ở hàng Trống cái. Một tiếng nhỏ này làm nhịp bớt cứng và muốn nhún theo.', kind: 'drum', want: hits('kick', [10]) },
  { id: 'lap-trong', lesson: 'trong-co-hon', title: 'Lặp ô 1 ra cả đoạn', how: 'Đoạn có 4 ô nhịp mà mới có trống ở ô 1. Mở ô chọn Lặp nốt phía trên bảng, chọn Ô 1 ra cả đoạn.', at: 'pn-bang', kind: 'drum', want: [16, 32, 48].flatMap(b => [...hits('kick', KICK.map(t => b + t)), ...hits('snare', SNARE.map(t => b + t)), ...hits('hat', EVEN.map(t => b + t), 0.65)]) },
  { id: 'don-trong', lesson: 'trong-co-hon', title: 'Dồn trống ở cuối', how: 'Kéo bảng sang phải tới cuối ô 4, bấm 2 khung nét đứt ở hàng Trống lẫy. Ba tiếng dồn báo cho người nghe biết sắp quay lại từ đầu.', kind: 'drum', want: hits('snare', [61, 62], 0.65) },
  { id: 'them-dan', lesson: 'hop-am', title: 'Thêm đàn chơi hợp âm', how: 'Ở thẻ Nhạc cụ, bấm Thêm nhạc cụ rồi bấm + Hợp âm.', check: has('chord'), make: add('chord'), close: true },
  { id: 'hop-am', lesson: 'hop-am', title: 'Đặt 4 hợp âm', how: 'Mỗi ô nhịp có 3 khung nét đứt xếp chồng, là 3 nốt của một hợp âm. Bấm vào một khung bất kỳ, web đặt đủ cả 3 nốt. Kéo bảng sang phải để làm tiếp 3 ô còn lại.', kind: 'chord', want: CHORDS },
  { id: 'them-bass', lesson: 'bass', title: 'Thêm bass', how: 'Bấm Thêm nhạc cụ, rồi bấm + Bass.', check: has('bass'), make: add('bass'), close: true },
  { id: 'bass-goc', lesson: 'bass', title: 'Đặt nốt gốc cho bass', how: 'Bấm khung nét đứt ở đầu mỗi ô nhịp. Bốn nốt này là A, F, C, G, đúng tên của bốn hợp âm.', kind: 'bass', want: BARS.map((t, i): Note => [t, 8, [33, 29, 36, 31][i], 0.86]) },
  { id: 'bass-kick', lesson: 'bass', title: 'Cho bass đi cùng trống cái', how: 'Bấm thêm 4 khung ở giữa mỗi ô nhịp, đúng chỗ tiếng trống cái lệch phách. Bass và trống cái đánh cùng lúc thì beat mới chắc.', kind: 'bass', want: BARS.map((t, i): Note => [t + 10, 4, [33, 29, 36, 31][i], 0.8]) },
  { id: 'them-giai-dieu', lesson: 'giai-dieu', title: 'Thêm nhạc cụ giai điệu', how: 'Bấm Thêm nhạc cụ, rồi bấm + Giai điệu. Muốn đổi tiếng khác thì chọn ở ô Nhạc cụ.', check: has('lead'), make: add('lead'), close: true },
  { id: 'cau-hoi', lesson: 'giai-dieu', title: 'Viết câu hỏi', how: 'Đặt 8 nốt theo khung nét đứt ở ô 1 và ô 2. Khung dài là nốt ngân lâu, khung ngắn là nốt lướt qua. Đặt xong bấm nghe.', kind: 'lead', want: [...tune(0, [[0, 4, 76], [4, 2, 74], [6, 2, 72], [8, 8, 76]]), ...tune(1, [[0, 4, 72], [4, 2, 74], [6, 2, 72], [8, 8, 69]])] },
  { id: 'cau-tra-loi', lesson: 'giai-dieu', title: 'Viết câu trả lời', how: 'Đặt tiếp 8 nốt ở ô 3 và ô 4. Nhịp giống hệt câu trước, chỉ đổi vài nốt, nên người nghe thấy quen mà không chán.', kind: 'lead', want: [...tune(2, [[0, 4, 76], [4, 2, 74], [6, 2, 72], [8, 8, 79]]), ...tune(3, [[0, 4, 74], [4, 2, 72], [6, 2, 71], [8, 8, 74]])] },
  { id: 'chep-doan', lesson: 'dung-bai', title: 'Chép thành đoạn Lời', how: 'Đoạn vừa làm là Điệp khúc. Ở thẻ Sắp xếp bài, bấm Chép thành đoạn mới. Rồi ở thẻ của đoạn mới, đổi ô chọn đầu tiên từ Điệp khúc sang Lời.', close: true, at: 'pn-sap-xep',
    check: s => songParts(s).some(p => p.kind === 'verse'), make: s => { const x = repeatPart(s, 0, true); return editPart(x, x.order[1], p => ({ ...p, kind: 'verse' })); } },
  { id: 'bot-loi', lesson: 'dung-bai', title: 'Bớt nhạc cụ ở Lời', how: 'Ở bảng Sắp xếp bài, tìm cột Lời, bấm ô ở hàng nhạc cụ giai điệu cho tắt màu cam. Lời vắng hơn thì điệp khúc vào mới thấy to.', at: 'pn-sap-xep',
    check: s => songParts(s).some(p => p.kind === 'verse' && !plays(s, p, 'lead')), make: s => { const p = songParts(s).find(x => x.kind === 'verse'); return p ? off(s, p, ['lead']) : s; } },
  { id: 'mo-dau', lesson: 'dung-bai', title: 'Làm đoạn Mở đầu', how: 'Bấm Chép thành đoạn mới lần nữa, đổi loại đoạn thành Mở đầu, rồi tắt trống và bass ở cột đó. Chỉ còn đàn chơi một mình.', at: 'pn-sap-xep',
    check: s => songParts(s).some(p => p.kind === 'intro' && !plays(s, p, 'drum') && !plays(s, p, 'bass')),
    make: s => { const at = s.order.findIndex(id => s.parts.find(p => p.id === id)?.kind === 'verse'), i = at < 0 ? 0 : at, x = repeatPart(s, i, true), id = x.order[i + 1]; return off(editPart(x, id, p => ({ ...p, kind: 'intro' })), x.parts.find(p => p.id === id)!, ['drum', 'bass', 'lead']); } },
  { id: 'xep-thu-tu', lesson: 'dung-bai', title: 'Xếp thứ tự các đoạn', how: 'Bấm tên một đoạn, rồi dùng hai mũi tên ở góc thẻ đoạn để dời. Xếp thành Mở đầu, Lời, Điệp khúc. Xong thì chọn Cả bài ở thanh trên và bấm nghe.', at: 'pn-doan',
    check: s => { const k = songParts(s).map(p => p.kind), a = k.indexOf('intro'), b = k.indexOf('verse'), c = k.lastIndexOf('chorus'); return a === 0 && b > a && c > b; },
    make: s => { const rank = (x: Song, i: number) => ['intro', 'verse', 'chorus'].indexOf(songParts(x)[i].kind); let x = s; for (let n = 0; n < x.order.length; n++) for (let i = 0; i + 1 < x.order.length; i++) if (rank(x, i) > rank(x, i + 1)) x = movePart(x, i, 1); return x; } },
  { id: 'can-to-nho', lesson: 'chinh-tieng', title: 'Cân to nhỏ', how: 'Bấm nghe, rồi kéo thanh trượt cạnh từng nhạc cụ. Trống và bass rõ nhất, đàn nhỏ hơn làm nền, giai điệu nổi vừa phải.', close: true,
    check: s => s.tracks.some(t => t.vol !== 60), make: s => ({ ...s, tracks: s.tracks.map(t => ({ ...t, vol: { drum: 68, bass: 70, chord: 50, lead: 58 }[t.kind] })) }) },
  { id: 'tai-ve', lesson: 'chinh-tieng', title: 'Đặt tên và tải về', how: 'Kéo tới thẻ Xong rồi, đặt tên bài, bấm M4A hoặc WAV để tải về, hay bấm Hát lên beat này để thu giọng. Chúc mừng, bạn vừa tự làm xong một beat.', at: 'pn-xuat' },
];
