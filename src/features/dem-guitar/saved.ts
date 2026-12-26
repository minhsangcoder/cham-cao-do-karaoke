// Kho các bài đã nghe để đệm: bản đệm (kèm chỗ người dùng sửa), điệu, capo, điểm từng bước và tiếng của bài. Chỉ nằm trên máy (IndexedDB).
import { useSyncExternalStore } from 'react';
import type { StepId } from '../../content/dem-guitar/dieu';
import { toWav } from '../../lib/audio';
import { openStore } from '../../lib/idb';
import type { Chart } from './chart';

export interface Song { id: string; name: string; t: number; chart: Chart; strum: string; capo: number; best: Partial<Record<StepId, number>>; audio?: Blob }

const run = openStore('mv-gym-dem-guitar', 'songs');
let songs: Song[] = [], loading: Promise<void> | null = null; const listeners = new Set<() => void>();
const set = (x: Song[]) => { songs = x; listeners.forEach(f => f()); };
const load = () => { loading ??= run<Song[]>('readonly', s => s.getAll()).then(old => { const have = new Set(songs.map(s => s.id)); set([...songs, ...old.filter(s => !have.has(s.id))].sort((a, b) => b.t - a.t)); }).catch(() => { /* trình duyệt chặn bộ nhớ: bài chỉ còn tới khi đóng trang */ }); };
const subscribe = (f: () => void) => { listeners.add(f); load(); return () => { listeners.delete(f); }; };
export const useSongs = () => useSyncExternalStore(subscribe, () => songs);

const put = (s: Song) => run('readwrite', st => st.put(s)).then(() => true, () => false);
/** Thêm bài mới. x: tiếng mono 22050 Hz, dùng khi file là video để khỏi cất cả hình. Trả về false nếu máy không cho cất. */
export async function addSong(s: Omit<Song, 'audio'>, file: File, x: Float32Array): Promise<boolean> {
  const src = file.type.startsWith('audio/') ? file : toWav(x, 22050), full = { ...s, audio: new Blob([src], { type: src.type }) };
  set([full, ...songs]); return put(full);
}
/** Sửa một bài rồi cất lại. */
export function patchSong(id: string, p: Partial<Song>) { const next = songs.map(s => (s.id === id ? { ...s, ...p } : s)); set(next); const s = next.find(v => v.id === id); if (s) void put(s); }
export function dropSong(id: string) { set(songs.filter(s => s.id !== id)); void run('readwrite', s => s.delete(id)).catch(() => { /* đã bỏ khỏi danh sách đang hiện */ }); }
