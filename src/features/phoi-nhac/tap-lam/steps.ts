// Hướng dẫn từng bước ngay trong Phối nhạc: xem bước nào đã xong, còn thiếu nốt nào, làm hộ một bước, và mở bài ở đúng bước. Nội dung các bước ở content/tu-lam-beat/buoc.ts.
import { STEPS, type Step } from '../../../content/tu-lam-beat/buoc.ts';
import { notesOf } from '../arrange.ts';
import { mod } from '../chords.ts';
import { addTrack, blankSong } from '../hand.ts';
import { editLane, type Note, type Part, type Song, type Track } from '../song.ts';
import type { beatStore } from '../store.ts';

export { STEPS };
export const stepOf = (id?: string) => STEPS.find(s => s.id === id);

/** Nốt của bước tính theo La thứ. Bài đã đổi tông thì dời theo. */
const moved = (s: Song, step: Step): Note[] => {
  const d = step.kind === 'drum' ? 0 : mod(s.key - 9 + 5) - 5; return (step.want ?? []).map(n => { const c = [...n] as Note; c[2] += d; return c; });
};
const fits = (kind: Track['kind'], a: Note, w: Note) => (kind === 'drum' ? a[2] === w[2] && Math.floor(a[0]) === w[0] : mod(a[2] - w[2]) === 0 && Math.abs(a[0] - w[0]) < 0.5);
const left = (s: Song, step: Step): Note[] => {
  const t = s.tracks.find(x => x.kind === step.kind && !x.clip), have = t ? notesOf(s, s.parts[0], t) : []; return moved(s, step).filter(w => !have.some(n => fits(step.kind!, n, w)));
};

/** Mọi nốt mà bước đang làm cần có trên bảng đang mở. Chỉ tính cho đoạn đầu tiên của bài tập. */
export function goal(s: Song, p: Part, t: Track): Note[] {
  const step = stepOf(s.guide); if (!step?.want || step.kind !== t.kind || p.id !== s.parts[0].id || s.tracks.find(x => x.kind === t.kind && !x.clip)?.id !== t.id) return [];
  return moved(s, step);
}

/** Các chỗ còn phải đặt nốt (vẽ khung nét đứt). */
export const missing = (s: Song, p: Part, t: Track, notes: Note[]) => goal(s, p, t).filter(w => !notes.some(n => fits(t.kind, n, w)));

/** Đã xong bao nhiêu phần: [xong, tổng]. Bước chỉ cần đọc và làm thử thì tổng là 0. */
export function progress(s: Song, step: Step): [number, number] {
  if (step.want) return [step.want.length - left(s, step).length, step.want.length]; if (step.check) return [+step.check(s), 1]; return [0, 0];
}
export const isDone = (s: Song, step: Step) => { const [a, b] = progress(s, step); return a >= b; };

/** Làm hộ một bước. */
export function apply(s: Song, step: Step): Song {
  if (step.make) return step.make(s); if (!step.want) return s;
  const own = s.tracks.some(t => t.kind === step.kind && !t.clip) ? s : addTrack(s, s.parts[0].id, step.kind!, true), t = own.tracks.find(x => x.kind === step.kind && !x.clip)!, p = own.parts[0];
  return editLane(own, p.id, t.id, { on: true, notes: [...notesOf(own, p, t), ...left(own, step)].sort((a, b) => a[0] - b[0]) });
}

/** Bài tập ngay trước bước `id`: mọi bước trước đó đã làm xong. */
export function songAt(id: string): Song {
  const n = Math.max(0, STEPS.findIndex(s => s.id === id)); return { ...STEPS.slice(0, n).reduce(apply, blankSong({ name: 'Beat đầu tay' })), guide: STEPS[n].id };
}

/** Mở hướng dẫn ở bước `id`. Đang làm dở và đã qua các bước trước thì làm tiếp trên bài đó, không thì mở bài làm sẵn tới đấy. */
export function startGuide(st: ReturnType<typeof beatStore>, id: string, fresh = false) {
  const step = stepOf(id) ?? STEPS[0], now = st.state.song, before = STEPS.slice(0, STEPS.indexOf(step));
  if (!fresh && now?.guide && before.every(x => isDone(now, x))) st.edit(s => ({ ...s, guide: step.id })); else st.open(songAt(step.id));
  show(st, step);
}
/** Mở sẵn đúng đoạn và đúng bảng nhạc cụ mà bước này cần. */
export function show(st: ReturnType<typeof beatStore>, step: Step) {
  const s = st.state.song; if (!s) return; if (step.want) { const at = s.order.indexOf(s.parts[0].id); if (at >= 0 && at !== st.state.at) st.pick(at); st.set({ open: s.tracks.find(t => t.kind === step.kind && !t.clip)?.id ?? null }); } else if (step.close) st.set({ open: null });
}
