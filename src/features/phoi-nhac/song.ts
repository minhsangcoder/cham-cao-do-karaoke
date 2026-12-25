// Kiểu dữ liệu của một bản phối và các phép sửa thuần (không đụng tới âm thanh hay giao diện).
// Bài gồm các đoạn (parts), xếp thứ tự ở order. Một đoạn dùng lại nhiều lần thì sửa một chỗ là đổi hết.
// Nốt không lưu trong bài: web tự dựng từ hợp âm + kiểu chơi + số biến thể (arrange.ts). Chỉ nốt người dùng sửa tay mới được lưu.
import type { Clip } from './file-rieng/clip.ts';
import type { Sing } from './giong-hat/derive.ts';

/** Hợp âm tính theo tông: r là số nửa cung từ chủ âm, q là loại ('' trưởng, 'm' thứ, 'm7'...), b là nốt trầm nếu khác gốc (C/E). */
export interface Chord { r: number; q: string; b?: number }
/** Một nốt: [bước bắt đầu, dài mấy bước, cao độ MIDI hoặc số thứ tự tiếng trống, độ mạnh 0..1, trượt mấy nửa cung]. */
export type Note = [t: number, d: number, m: number, v: number, slide?: number];
export type Kind = 'drum' | 'bass' | 'chord' | 'lead';
export type PartKind = 'intro' | 'verse' | 'pre' | 'chorus' | 'bridge' | 'outro';
export type Level = 1 | 2 | 3;

export interface Track {
  id: string; kind: Kind; inst: string; play: string;                    // inst: mã nhạc cụ, play: mã kiểu chơi
  vol: number; pan: number; rev: number; echo: number; tone: number; duck: number; // 0..100, riêng pan -100..100
  mute?: boolean; solo?: boolean;
  clip?: Clip;           // có thì tiếng lấy từ file âm thanh của người dùng (file-rieng/), inst chỉ để giữ chỗ
}
export interface Lane { on: boolean; seed: number; play?: string; notes?: Note[] } // một nhạc cụ trong một đoạn. notes: có khi đã sửa tay
export interface Part { id: string; kind: PartKind; bars: number; lv: Level; chords: (Chord | null)[]; tr: Record<string, Lane> } // chords: 2 ô mỗi ô nhịp, null là giữ hợp âm trước
export interface Song {
  v: 1; id: string; name: string; style: string; bpm: number; swing: number; key: number; minor: boolean;
  spb: 16 | 12;          // số bước trong một ô nhịp: 16 là nhịp 4/4, 12 là mỗi phách chia ba (slow rock, 6/8)
  vinyl: number;         // tiếng đĩa than 0..100
  tracks: Track[]; parts: Part[]; order: string[];
  sing?: Sing;           // bản hát mà beat này dựng theo (giong-hat/)
  hand?: boolean;        // bài tự làm từ trang trống: nhạc cụ mới và đoạn mới để trống nốt (hand.ts)
  guide?: string;        // mã bước đang làm khi theo hướng dẫn từng bước (tap-lam/)
}

export const PART_NAME: Record<PartKind, string> = { intro: 'Mở đầu', verse: 'Lời', pre: 'Chuẩn bị', chorus: 'Điệp khúc', bridge: 'Cầu nối', outro: 'Kết' };
export const LANES = ['kick', 'snare', 'rim', 'clap', 'hat', 'ohat', 'ride', 'crash', 'tom1', 'tom2', 'tom3', 'tamb', 'shaker', 'conga1', 'conga2', 'bongo1', 'bongo2', 'cowbell', 'clave',
  'maraca', 'cabasa', 'guiro', 'tri', 'timb1', 'timb2', 'agogo1', 'agogo2', 'block1', 'block2', 'casta', 'vibra', 'splash', 'china', 'bell', 'pedal'] as const; // thêm tiếng mới thì nối vào cuối, vì bài đã lưu ghi số thứ tự
/** Số tiếng trống hiện ở chế độ Người mới, các tiếng sau đó dành cho Dân chuyên. */
export const BASIC_LANES = 19;
export type LaneId = typeof LANES[number];
export const LANE_NAME: Record<LaneId, string> = {
  kick: 'Trống cái', snare: 'Trống lẫy', rim: 'Gõ vành', clap: 'Vỗ tay', hat: 'Chập đóng', ohat: 'Chập mở', ride: 'Chập ride', crash: 'Chập crash', tom1: 'Tom cao', tom2: 'Tom vừa', tom3: 'Tom trầm',
  tamb: 'Lục lạc', shaker: 'Shaker', conga1: 'Conga cao', conga2: 'Conga trầm', bongo1: 'Bongo cao', bongo2: 'Bongo trầm', cowbell: 'Chuông bò', clave: 'Phách gỗ',
  maraca: 'Maraca', cabasa: 'Cabasa', guiro: 'Guiro', tri: 'Kẻng tam giác', timb1: 'Timbale cao', timb2: 'Timbale trầm', agogo1: 'Agogo cao', agogo2: 'Agogo trầm', block1: 'Mõ cao', block2: 'Mõ trầm', casta: 'Castanet', vibra: 'Vibraslap', splash: 'Chập splash', china: 'Chập china', bell: 'Núm ride', pedal: 'Chập đạp',
};

/** Mã ngắn không trùng cho bài, đoạn, nhạc cụ. */
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const partSteps = (s: Song, p: Part) => p.bars * s.spb;
export const stepSec = (s: Song) => 60 / s.bpm / (s.spb / 4);
export const songParts = (s: Song) => s.order.map(id => s.parts.find(p => p.id === id)!).filter(Boolean);
export const songSteps = (s: Song) => songParts(s).reduce((n, p) => n + partSteps(s, p), 0);
export const songSec = (s: Song) => songSteps(s) * stepSec(s);

/** Đung đưa (swing): bước lẻ trong mỗi cặp bước bị đẩy trễ. swing 0..100, 100 là chia ba hẳn. */
export function swung(t: number, s: Pick<Song, 'swing' | 'spb'>) {
  if (s.spb !== 16 || !s.swing) return t;
  const a = s.swing / 300, base = Math.floor(t / 2) * 2, p = t - base; return base + (p < 1 ? p * (1 + a) : 1 + a + (p - 1) * (1 - a));
}

// Phép sửa: luôn trả về bài mới, bài cũ giữ nguyên để hoàn tác được
export const editPart = (s: Song, id: string, f: (p: Part) => Part): Song => ({ ...s, parts: s.parts.map(p => (p.id === id ? f(p) : p)) });
export const editTrack = (s: Song, id: string, c: Partial<Track>): Song => ({ ...s, tracks: s.tracks.map(t => (t.id === id ? { ...t, ...c } : t)) });
export const editLane = (s: Song, part: string, track: string, c: Partial<Lane>): Song =>
  editPart(s, part, p => ({ ...p, tr: { ...p.tr, [track]: { ...(p.tr[track] ?? { on: true, seed: 0 }), ...c } } }));

/** Đổi số ô nhịp: dài ra thì lặp lại hợp âm từ đầu đoạn, nốt sửa tay cũng lặp theo. */
export function setBars(s: Song, id: string, bars: number): Song {
  return editPart(s, id, p => {
    const n = Math.max(1, Math.min(16, bars)), old = p.chords.length, len = p.bars * s.spb, to = n * s.spb;
    const chords = Array.from({ length: n * 2 }, (_, i) => p.chords[i % old]);
    const tr = Object.fromEntries(Object.entries(p.tr).map(([k, l]) => [k, l.notes ? { ...l, notes: Array.from({ length: Math.ceil(to / len) }, (_, r) => l.notes!.map(([t, ...x]) => [t + r * len, ...x] as Note)).flat().filter(x => x[0] < to) } : l]));
    return { ...p, bars: n, chords, tr };
  });
}

/** Đổi tông: hợp âm tự đi theo vì tính theo chủ âm, chỉ cần dời nốt đã sửa tay (theo đường gần nhất). Trống và tiếng gõ từ file thì giữ nguyên. */
export function setKey(s: Song, key: number): Song {
  const d = ((key - s.key + 18) % 12) - 6; if (!d) return s;
  const drum = new Set(s.tracks.filter(t => t.kind === 'drum' || t.clip?.full).map(t => t.id));
  return { ...s, key, parts: s.parts.map(p => ({ ...p, tr: Object.fromEntries(Object.entries(p.tr).map(([k, l]) => [k, l.notes && !drum.has(k) ? { ...l, notes: l.notes.map(n => { const c = [...n] as Note; c[2] += d; return c; }) } : l])) })) };
}

/** Thêm một lần nữa đoạn `id` vào sau vị trí `at`. own: tách thành đoạn riêng để sửa mà không đổi các lần khác. */
export function repeatPart(s: Song, at: number, own: boolean): Song {
  const p = s.parts.find(x => x.id === s.order[at]); if (!p) return s;
  const id = own ? newId() : p.id; return { ...s, parts: own ? [...s.parts, { ...p, id }] : s.parts, order: s.order.toSpliced(at + 1, 0, id) };
}
/** Tách lần xuất hiện này thành đoạn riêng. */
export function splitPart(s: Song, at: number): Song {
  const p = s.parts.find(x => x.id === s.order[at]); if (!p) return s;
  const id = newId(); return { ...s, parts: [...s.parts, { ...p, id }], order: s.order.with(at, id) };
}
export function dropPart(s: Song, at: number): Song {
  if (s.order.length < 2) return s;
  const order = s.order.toSpliced(at, 1); return { ...s, order, parts: s.parts.filter(p => order.includes(p.id)) };
}
export function movePart(s: Song, at: number, by: number): Song {
  const to = at + by; if (to < 0 || to >= s.order.length) return s;
  const order = [...s.order]; [order[at], order[to]] = [order[to], order[at]]; return { ...s, order };
}
export function dropTrack(s: Song, id: string): Song {
  return { ...s, tracks: s.tracks.filter(t => t.id !== id), parts: s.parts.map(p => { const tr = { ...p.tr }; delete tr[id]; return { ...p, tr }; }) };
}
