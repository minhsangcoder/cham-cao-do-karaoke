// File âm thanh của người dùng làm một lớp trong beat: kiểu dữ liệu, đoán cách dùng, và tính khúc nào của file kêu ở bước nào. Thuần tính toán.
import { FILE_INST, instOf } from '../../../content/phoi-nhac/nhac-cu.ts';
import { newTrack } from '../build.ts';
import { partSteps, songParts, type Lane, type Part, type Song, type Track } from '../song.ts';

/** mode: 'lap' phát lặp theo ô nhịp, 'tieng' đặt từng tiếng trên bảng nốt. from, to: phần giữ lại của file (giây). */
export interface Clip {
  file: string; name: string; dur: number; mode: 'lap' | 'tieng'; from: number; to: number;
  bpm?: number;          // tốc độ gốc của file; có thì kéo cho khớp tốc độ bài, không thì phát nguyên tốc độ
  semi: number;          // cao độ, nửa cung
  gain: number;          // cân cho to ngang các nhạc cụ khác
  full?: boolean;        // từng tiếng: ngân hết tiếng, không cắt theo độ dài nốt
}
/** Nốt phát file đúng độ cao thật (Đô 4). */
export const BASE = 60;
export const isLoop = (t: Track) => t.clip?.mode === 'lap';
export const trackName = (t: Track) => t.clip?.name ?? instOf(t.inst).name;

const barsIn = (c: Clip, bpm: number) => (c.to - c.from) * (c.bpm ?? bpm) / 240;
/** File dài mấy ô nhịp của bài, làm tròn lên. Dư chút xíu ở cuối thì bỏ qua. */
export const clipBars = (c: Clip, bpm: number) => Math.max(1, Math.ceil(barsIn(c, bpm) - 0.03));
/** Phần giữ lại vừa khít số ô nhịp, nên lặp nối đuôi được. */
export const isTight = (c: Clip) => !!c.bpm && Math.abs(barsIn(c, 0) - clipBars(c, 0)) <= 0.03;
/** Nói file dài đúng `bars` ô nhịp thì tốc độ gốc là bao nhiêu. */
export const bpmFor = (c: Pick<Clip, 'from' | 'to'>, bars: number) => bars * 240 / (c.to - c.from);
/** File dài mấy ô thì tốc độ gốc gần tốc độ bài nhất. */
export const guessBars = (sec: number, bpm: number) => [1, 2, 4, 8, 16, 32].reduce((a, b) => { const off = (n: number) => Math.abs(Math.log2(n * 240 / sec / bpm)); return off(b) < off(a) ? b : a; });

/** Đoán cách dùng một file vừa chọn. from: chỗ bắt đầu có tiếng. */
export function newClip(file: string, name: string, dur: number, from: number, gain: number, bpm: number): Clip {
  const base = { file, name: name.replace(/\.[^.]{2,4}$/, '').slice(0, 60) || 'File của bạn', dur, from, to: dur, semi: 0, gain }, sec = dur - from;
  if (sec < 1.5) return { ...base, mode: 'tieng', full: true };
  const said = Number(/(\d{2,3}(?:\.\d+)?)[\s_-]*bpm/i.exec(name)?.[1] ?? /(?:^|[\s_-])(\d{2,3})(?=[\s_.-])/.exec(name)?.[1] ?? 0);
  if (said >= 50 && said <= 200) {
    const n = sec * said / 240, whole = Math.round(n), tight = whole > 0 && Math.abs(n - whole) < 0.06, sure = /bpm/i.test(name);
    if (tight) return { ...base, mode: 'lap', to: Math.min(dur, from + whole * 240 / said), bpm: whole * 240 / Math.min(sec, whole * 240 / said) }; if (sure) return { ...base, mode: 'lap', bpm: said };
  }
  return { ...base, mode: 'lap', ...(sec <= 20 ? { bpm: bpmFor(base, guessBars(sec, bpm)) } : {}) };
}

/** Thêm lớp mới. File dài hơn đoạn thì cho chạy suốt bài, ngắn thì chỉ bật ở đoạn đang mở. */
export function addClip(s: Song, part: string, clip: Clip, id: string): Song {
  const p = s.parts.find(x => x.id === part)!, all = clip.mode === 'lap' && clipBars(clip, s.bpm) > p.bars, lane = (x: Part): Lane => ({ on: all || x.id === part, seed: 0, notes: [] });
  return { ...s, tracks: [...s.tracks, { ...newTrack(id, 'lead', FILE_INST.id, '', { rev: 0 }), clip }], parts: s.parts.map(x => ({ ...x, tr: { ...x.tr, [id]: lane(x) } })) };
}

/** Một khúc: kêu từ bước t, dài d bước, lấy từ bước `skip` của file. more: file còn tiếp ngay sau khúc này. */
export interface Piece { t: number; d: number; skip: number; more: boolean }
/** Các khúc của một file lặp. File ngắn thì mỗi đoạn lặp lại từ đầu, file dài hơn đoạn thì các đoạn liền nhau chạy nối tiếp. */
export function pieces(s: Song, t: Track, mode: 'doan' | 'bai', at: number): Piece[] {
  if (!t.clip) return []; const len = clipBars(t.clip, s.bpm) * s.spb, out: Piece[] = []; let base = 0, run = 0;
  songParts(s).forEach((p, i) => {
    const n = partSteps(s, p), start = base; base += n; if (!p.tr[t.id]?.on) { run = 0; return; }
    let skip = len > n ? run : 0; for (let a = 0; a < n;) { const d = Math.min(n - a, len - skip); if (mode === 'bai' || i === at) out.push({ t: (mode === 'bai' ? start : 0) + a, d, skip, more: skip + d < len }); a += d; skip = (skip + d) % len; }
    run = skip;
  });
  return out;
}
